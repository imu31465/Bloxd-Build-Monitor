# Changed — Bundle Modifications Report (Part 006 / 082)

- **Updated at**: `2026-12-08T00:22 JST`
- **Part**: `6 / 82` (**293** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 005](part-005.md) · [Part 007 →](part-007.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/117.js` (g2svyd.62c6887b → c6caxy.bad429cd · continued)

- **File**: `bundles/bloxd.io/chunks/js/117.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41)

#### 6. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L41-L74` → after: `L150-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L150-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L150-L168) · [Before (L41-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L41-L74)

```diff
-     const Os = 16,
-       zs = {
-         idle: 0,
-         Gx: 1,
-         uY: 2,
-         aY: 3,
-         iT: 4
-       },
-       hs = {
-         none: 0,
-         skipped: 1,
-         paced: 2,
-         drawn: 3
-       },
-       ps = {
-         lockGained: 1,
- ... (18 more removed lines; see GitHub link above)
+   },
+   42856: (bb, Lb, Qb) => {
+     function Yb(bb, Lb) {
+       return Object.values({
+         ...bb,
+         ...Lb
+       }).filter((bb => null !== bb))
+     }
+     Qb.d(Lb, {
+       e: () => Yb
+     })
+   },
+   43518: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Sb
+     });
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L77` → after: `L171-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L171-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L171-L176) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L77)

```diff
-       return "js" === ss ? ps.jsClient : ps.wasmClient
+       if (bb === Yb.e) return 0;
+       const Lb = (0, Hb.c)(bb);
+       if (void 0 !== Lb && Lb <= Vb.MAX_BLOCK_ID) return Lb;
+       const Qb = (0, Hb.c)(bb.split("|")[0]);
+       if (void 0 !== Qb && Qb <= Vb.MAX_BLOCK_ID && (0, Vb.rootMetaDescOf)(Qb) === bb) return Qb;
+       throw new Error(`Invalid block name. You sent ${bb}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
```

#### 8. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L80-L81` → after: `L185-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L185-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L185-L189) · [Before (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L80-L81)

```diff
-       constructor() {
-         this.steps = new Ps(Os, xs), this.events = new Ps(qs.length, xs), this.frames = new Ps(fs.length, xs), this.cameraSets = new Ps(Es.e, 256), this.changes = new Ps(Ts.length, 256)
+       constructor(bb) {
+         this.screen = bb, this.hidesHud = !1
+       }
+       show(bb, Lb) {
+         this.screen.setFade(bb.colour, bb.alpha), this.screen.setLetterbox(!0 === Lb.letterbox, bb.alpha < 1), this.setHudHidden(!0 === Lb.hideHud)
```

#### 9. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L84` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L237) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L84)

```diff
-     const Xs = new class {
+     class rb {
```

#### 10. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L86` → after: `L239-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L239-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L239-L242) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L86)

```diff
-         this.rings = null, this.sample = new Float64Array(qs.length), this.startedClient = null, this.startedAtMs = 0
+         this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.fR = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
+           colour: Yb.f,
+           alpha: 0
+         }
```

#### 11. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L88-L89` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L244-L245) · [Before (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L88-L89)

```diff
-       get client() {
-         return this.startedClient
+       getScreen() {
+         return this.screen
```

#### 12. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L91-L92` → after: `L247-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L247-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L247-L251) · [Before (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L91-L92)

```diff
-       start(ss, Cs) {
-         this.startedClient = ss, this.startedAtMs = performance.now(), null !== this.rings ? this.change(Ms(ss)) : Cs && this.allocate()
+       fadeOut(bb) {
+         !this.isGoingOut() && this.sinceTurnMs < Yb.m.minFadeTurnMs ? this.waiting = {
+           turn: "out",
+           transition: bb
+         } : (this.waiting = null, this.startOut(bb))
```

#### 13. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L94-L95` → after: `L253-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L253-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L253-L257) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L94-L95)

```diff
-       lockGained() {
-         this.allocate(), this.change(ps.lockGained)
+       fadeIn(bb) {
+         this.isGoingOut() ? this.sinceTurnMs < Yb.m.minFadeTurnMs ? this.waiting = {
+           turn: "in",
+           minMs: bb
+         } : (this.waiting = null, this.startIn(bb)) : this.waiting = null
```

#### 14. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L97-L98` → after: `L259-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L259-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L259-L265) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L97-L98)

```diff
-       allocate() {
-         null === this.rings && (this.rings = new ws, null !== this.startedClient && this.changeAt(this.startedAtMs, Ms(this.startedClient), 1))
+       advance(bb) {
+         const Lb = this.waiting;
+         if (null === Lb) return this.step(bb);
+         const Qb = Yb.m.minFadeTurnMs - this.sinceTurnMs;
+         if (Qb > bb) return this.step(bb);
+         const Vb = this.step(Qb);
+         return this.waiting = null, "out" === Lb.turn ? this.startOut(Lb.transition) : this.startIn(Lb.minMs), this.step(bb - Qb) || Vb
```

#### 15. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L100-L102` → after: `L267-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L267-L268) · [Before (L100-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L100-L102)

```diff
-       step(ss, Cs) {
-         var ts;
-         ss[Cs + 6] !== zs.iT && (null === (ts = this.rings) || void 0 === ts || ts.steps.push(ss, Cs))
+       isGoingOut() {
+         return "out" === this.phase || "hold" === this.phase
```

#### 16. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L104-L130` → after: `L270-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L270-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L270-L335) · [Before (L104-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L104-L130)

```diff
-       cameraSet(ss, Cs) {
-         var ts;
-         null === (ts = this.rings) || void 0 === ts || ts.cameraSets.push(ss, Cs)
-       }
-       mouseMove(ss, Cs) {
-         const ts = this.rings;
-         if (null === ts) return;
-         const ks = this.sample;
-         ks[0] = ss.timeStamp, ks[1] = performance.now(), ks[2] = ss.movementX, ks[3] = ss.movementY, ks[4] = Cs ? 1 : 0, ts.events.push(ks)
-       }
-       frame(ss, Cs, ts, ks) {
-         const os = this.rings;
-         if (null === os || ks === hs.none) return;
-         const Es = this.sample;
-         Es[0] = performance.now(), Es[1] = ss, Es[2] = Cs, Es[3] = ts, Es[4] = ks, os.frames.push(Es)
-       }
- ... (11 more removed lines; see GitHub link above)
+       startOut(bb) {
+         ("in" === this.phase || null === this.phase && this.clearMs < Yb.m.minFadeTurnMs) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = bb.colour), this.outMs = bb.outMs, this.holdMs = bb.holdMs, this.inMs = bb.inMs
+       }
+       startIn(bb) {
+         this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(bb, this.inMs)
+       }
+       step(bb) {
+         const Lb = this.screen;
+         this.sinceTurnMs += bb, null === this.phase && (this.clearMs += bb);
+         let Qb = !1,
+           Vb = bb;
+         if ("out" === this.phase) {
+           const Yb = (1 - Lb.alpha) * this.outMs;
+           if (Lb.alpha = Sb(Lb.alpha, 1, bb, this.outMs), Lb.alpha < 1) return !1;
+           this.phase = "hold", this.fR = 0, Vb = Math.max(0, bb - Yb), Qb = !0
+         }
+ ... (50 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L132-L133` → after: `L337-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L337-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L337-L345) · [Before (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L132-L133)

```diff
-         const ts = this.rings;
-         return [`look records (${this.startedClient}): ${Ds.join(",")}`, ...null !== (ss = null === ts || void 0 === ts ? void 0 : ts.steps.lines()) && void 0 !== ss ? ss : [], `mousemove events: ${qs.join(",")}`, ...null !== (Cs = null === ts || void 0 === ts ? void 0 : ts.event … [truncated]
+         this.placeGoal(null !== (Yb = this.settings.fov) && void 0 !== Yb ? Yb : this.IF.getBaseFov()), this.goal[4] = (0, Vb.x)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
+         const Sb = null !== (Hb = this.settings.smoothMs) && void 0 !== Hb ? Hb : 400;
+         !this.started || Sb < 1 ? (Xb(this.goal, this.smoothed), this.Xk.fill(0), this.started = !0) : Tb(this.smoothed, this.Xk, this.goal, Sb, bb), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, Vb.i)(this.smoothed[5]), Lb.apply(this.angles, Qb);
+         const rb = (0, Vb.h)(Qb.heading, Qb.pitch, this.forward);
+         for (let Vb = 0; Vb < 3; Vb++) Qb.position[Vb] = this.smoothed[Vb] - rb[Vb] * this.smoothed[3];
+         Qb.fov = Gb(this.settings, this.IF)
+       }
+       continueFrom(bb) {
+         bb instanceof kb && (Xb(bb.goal, this.goal), Xb(bb.smoothed, this.smoothed), Xb(bb.Xk, this.Xk), this.framedTargets = bb.framedTargets, this.started = bb.started)
```

#### 18. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L135` → after: `L347-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L347-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L347-L350) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L135)

```diff
-       toJson(ss, Cs) {
+       reset() {
+         this.Xk.fill(0), this.started = !1
+       }
+       placeGoal(bb) {
```

#### 19. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L137-L172` → after: `L352-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L352-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L352-L410) · [Before (L137-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L137-L172)

```diff
-         const os = ss - 6e4,
-           Es = this.rings,
-           Ps = function(ss, Cs) {
-             var ts;
-             let ks = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-             const Es = null !== (ts = null === ss || void 0 === ss ? void 0 : ss.rows(ks, os)) && void 0 !== ts ? ts : [];
-             return {
-               columns: Cs,
-               fromMs: 0 === Es.length ? null : Es[0][ks],
-               rows: Es
-             }
-           };
-         return {
-           version: ks.e,
-           client: null !== (ts = this.startedClient) && void 0 !== ts ? ts : "not started",
-           savedAt: (new Date).toISOString(),
- ... (20 more removed lines; see GitHub link above)
+         let Qb = 0;
+         for (const Ab of this.settings.targets) {
+           const bb = this.targets.currentAimPoint(Ab);
+           bb && (0, fb.i)(bb, this.pointAt(Qb++))
+         }
+         if (Qb > 0) this.framedTargets = !0;
+         else if (!this.framedTargets) {
+           const bb = this.targets.aimPoint(this.IF.localPlayerId);
+           bb && (0, fb.i)(bb, this.pointAt(Qb++))
+         }
+         const Yb = this.goal;
+         if (0 === Qb) return void(Yb[3] = this.withinDistances(Yb[3]));
+         for (let fb = 0; fb < 3; fb++) {
+           let bb = 1 / 0,
+             Lb = -1 / 0;
+           for (let Yb = 0; Yb < Qb; Yb++) bb = Math.min(bb, this.points[Yb][fb]), Lb = Math.max(Lb, this.points[Yb][fb]);
+ ... (43 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L175-L179` → after: `L414-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L414-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L414-L429) · [Before (L175-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L175-L179)

```diff
-       save(ss) {
-         const Cs = JSON.stringify(this.toJson(performance.now(), ss));
-         (0, os.c)(new Blob([Cs], {
-           type: "application/json"
-         }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
+       clampOffsets(bb) {
+         if (bb.maxYaw >= 180) this.yawOffset = (0, Vb.w)(0, this.yawOffset);
+         else {
+           const Lb = (0, Fb.i)(bb.maxYaw);
+           this.yawOffset = Math.max(-Lb, Math.min(Lb, this.yawOffset))
+         }
+         const Lb = (0, Fb.i)(bb.maxPitch);
+         this.pitchOffset = Math.max(-Lb, Math.min(Lb, this.pitchOffset))
+       }
+       apply(bb, Lb) {
+         this.pointedAt && this.limits && (this.yawOffset = (0, Vb.w)(bb.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - bb.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
+         const Qb = (0, Vb.i)(bb.pitch + this.pitchOffset);
+         this.pitchOffset = Qb - bb.pitch, Lb.heading = (0, Vb.s)(bb.heading + this.yawOffset), Lb.pitch = Qb
+       }
+       unapply(bb, Lb) {
+         Lb.heading = (0, Vb.s)(bb.heading - this.yawOffset), Lb.pitch = (0, Vb.i)(bb.pitch - this.pitchOffset)
```

#### 21. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L182-L197` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L432) · [Before (L182-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L182-L197)

```diff
-   },
-   39342: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       LOOK_DEBUG_HEADER: () => ps,
-       endLookDebugTake: () => Ms,
-       noteLookDroppedCopy: () => ws,
-       saveLookCapture: () => Xs,
-       startLookDebug: () => Ts
-     });
-     var ks = ts(6665),
-       os = ts(4391),
-       Es = ts(2291);
-     const Ps = new Map(Object.entries(ks.j).map((ss => {
-       let [Cs, ts] = ss;
-       return [ts, Cs]
-     })));
+     const ab = 1e-6;
```

#### 22. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L200` → after: `L435-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L435-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L435-L446) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L200)

```diff
-       return (0, Es.C)(ss).toFixed(1)
+       return Math.sqrt(bb[0] * bb[0] + bb[1] * bb[1] + bb[2] * bb[2])
+     }
+ 
+     function Nb(bb, Lb, Qb, Yb, Vb) {
+       const Hb = Vb * Vb,
+         Sb = Hb * Vb;
+       return (2 * Sb - 3 * Hb + 1) * bb + (Sb - 2 * Hb + Vb) * Lb + (-2 * Sb + 3 * Hb) * Qb + (Sb - Hb) * Yb
+     }
+ 
+     function sb(bb, Lb, Qb, Yb, Vb) {
+       const Hb = Vb * Vb;
+       return (6 * Hb - 6 * Vb) * bb + (3 * Hb - 4 * Vb + 1) * Lb + (-6 * Hb + 6 * Vb) * Qb + (3 * Hb - 2 * Vb) * Yb
```

#### 23. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L204` → after: `L450-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L450-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L450-L453) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L204)

```diff
-       return `camera set by ${Ps.get(ss[Cs+1])}: heading ${`${Os(ss[Cs+2])} -> ${Os(ss[Cs+4])}`} deg, pitch ${`${Os(ss[Cs+3])} -> ${Os(ss[Cs+5])}`} deg, at ${ss[Cs].toFixed(1)} ms`
+       const Qb = Lb[0] - bb[0],
+         Yb = Lb[1] - bb[1],
+         Vb = Lb[2] - bb[2];
+       return Math.sqrt(Qb * Qb + Yb * Yb + Vb * Vb)
```

#### 24. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L209-L210` → after: `L456-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L456-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L456-L498) · [Before (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L209-L210)

```diff
-     function xs(ss) {
-       return Number.isFinite(ss) ? String(Math.round(10 * ss) / 10) : String(ss)
+     function zb(bb, Lb, Qb, Yb, Vb, Hb) {
+       for (let Sb = 0; Sb < 3; Sb++) Hb[Sb] = Vb ? bb[Sb] * Yb : Qb[Sb] - Lb[Sb];
+       return Vb && function(bb, Lb) {
+         const Qb = lb(bb);
+         if (Qb > Lb) {
+           const Yb = Lb / Qb;
+           bb[0] *= Yb, bb[1] *= Yb, bb[2] *= Yb
+         }
+       }(Hb, 3 * xb(Lb, Qb)), Hb
+     }
+ 
+     function Pb(bb, Lb, Qb, Yb) {
+       for (let Vb = 0; Vb < 3; Vb++) Yb[Vb] = 6 * (Lb[Vb] - bb[Vb]) - 2 * Qb[Vb];
+       if (lb(Yb) < ab)
+         for (let Vb = 0; Vb < 3; Vb++) Yb[Vb] = Lb[Vb] - bb[Vb];
+       return Yb
+ ... (27 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L214` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L502) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L214)

```diff
-       return Number.isFinite(ss) ? ss.toFixed(1) : String(ss)
+       return Math.abs(bb.pitch) >= Vb.b
```

#### 26. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L217-L218` → after: `L505-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L505-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L505-L541) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L217-L218)

```diff
-       constructor() {
-         this.frames = 0, this.looked = 0, this.idle = 0, this.uY = 0, this.pastLimit = 0, this.lockSkips = 0, this.iT = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned  … [truncated]
+       constructor(bb, Lb, Qb, Yb, Vb) {
+         this.nodes = bb, this.prevNodes = Qb, this.nextNodes = Yb, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
+           heading: 0,
+           pitch: 0
+         }, this.fromAngles = {
+           heading: 0,
+           pitch: 0
+         }, this.toAngles = {
+           heading: 0,
+           pitch: 0
+         }, this.afterAngles = {
+           heading: 0,
+           pitch: 0
+         }, this.borrowedAngles = {
+           heading: 0,
+           pitch: 0
+ ... (21 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L220-L221` → after: `L543-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L543-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L543-L545) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L220-L221)

```diff
-       moved() {
-         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.uY > 0 || this.dropped > 0 || this.cameraSets > 0
+       borrowHeading(bb, Lb, Qb, Yb) {
+         const Vb = this.borrowedAngles;
+         return !(bb < 0 || "none" === this.rawNodeAngles(bb, Lb, Qb, Vb) || Kb(Vb)) && (Yb.heading = Vb.heading, !0)
```

#### 28. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L223-L224` → after: `L547-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L547-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L547-L562) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L223-L224)

```diff
-       unlooked() {
-         return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
+       rawNodeAngles(bb, Lb, Qb, Yb) {
+         const Hb = this.nodes[bb].keyframe;
+         if (Hb.lookDirection) return (0, Vb.n)(Hb.lookDirection, Yb), "aim";
+         if (void 0 !== Hb.lookAt) {
+           const bb = Qb(Hb.lookAt);
+           if (bb) return (0, Vb.r)(Lb, bb, Yb), "aim"
+         }
+         const Sb = this.tangents[bb];
+         return Sb ? ((0, Vb.l)(Sb, Yb), "tangent") : "none"
+       }
+       liveTangent(bb, Lb) {
+         const Qb = this.nodes[bb.index].position,
+           Yb = this.nodes[bb.toIndex].position,
+           Hb = this.derivative;
+         for (let Vb = 0; Vb < 3; Vb++) Hb[Vb] = sb(Qb[Vb], bb.fromTangent[Vb], Yb[Vb], bb.toTangent[Vb], bb.u);
+         return lb(Hb) > 1e-9 ? ((0, Vb.n)(Hb, Lb), !0) : !(xb(Qb, Yb) < ab) && ((0, Vb.n)(Pb(Qb, Yb, bb.u < .5 ? bb.toTangent : bb.fromTangent, Hb), Lb), !0)
```

#### 29. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L226-L227` → after: `L564-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L564-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L564-L575) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L226-L227)

```diff
-       inputWorthLogging() {
-         return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
+       nodeTangent(bb, Lb, Qb) {
+         var Yb;
+         const Hb = bb[Qb];
+         if (lb(Hb) > 1e-9) return (0, Vb.n)(Hb, {
+           heading: 0,
+           pitch: 0
+         });
+         const Sb = null !== (Yb = this.restDirectionTo(Qb, Qb + 1, bb, Lb)) && void 0 !== Yb ? Yb : this.restDirectionTo(Qb, Qb - 1, bb, Lb);
+         return Sb ? (0, Vb.n)(Sb, {
+           heading: 0,
+           pitch: 0
+         }) : null
```

#### 30. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L229-L230` → after: `L577-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L577-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L577-L582) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L229-L230)

```diff
-       hasEvent() {
-         return this.uY > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
+       restDirectionTo(bb, Lb, Qb, Yb) {
+         const Vb = this.nodes[bb],
+           Hb = this.nodes[Lb];
+         if (!Hb || xb(Vb.position, Hb.position) < ab) return null;
+         const [Sb, rb] = Lb > bb ? [Vb, Hb] : [Hb, Vb], fb = zb(Qb[Lb], Sb.position, rb.position, rb.timeMs - Sb.timeMs, Yb, [0, 0, 0]);
+         return Pb(Sb.position, rb.position, fb, [0, 0, 0])
```

#### 31. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L234-L264` → after: `L597-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L597-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L597-L613) · [Before (L234-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L234-L264)

```diff
-       constructor() {
-         var ss = this;
-         this.topicOn = (0, os.p)("look"), this.remote = (0, os.s)(), this.tally = new qs, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(Cs) {
-           let ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-           if (hs.k.step(Cs, ts), !ss.topicOn) return;
-           const ks = Cs[ts],
-             os = Cs[ts + 1],
-             Es = Cs[ts + 2],
-             Ps = Cs[ts + 3],
-             Os = Cs[ts + 4],
-             zs = Cs[ts + 5],
-             ps = Cs[ts + 6],
-             qs = Cs[ts + 7],
-             fs = Cs[ts + 8],
-             Hs = Cs[ts + 9],
-             Ts = ss.tally;
- ... (15 more removed lines; see GitHub link above)
+       constructor(bb, Lb, Qb) {
+         if (this.smooth = Lb, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
+             index: 0,
+             toIndex: 0,
+             u: 0,
+             segmentMs: 0,
+             curved: !1,
+             beforeIndex: -1,
+             afterIndex: -1,
+             beforeMs: 0,
+             afterMs: 0,
+             fromTangent: [0, 0, 0],
+             toTangent: [0, 0, 0]
+           }, 0 === bb.length) throw new Error("A camera path needs at least one keyframe");
+         for (let Hb = 1; Hb < bb.length; Hb++)
+           if (!(bb[Hb].timeMs > bb[Hb - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
+ ... (1 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L266-L294` → after: `L615-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L615-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L615-L619) · [Before (L266-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L266-L294)

```diff
-           const ts = null !== document.pointerLockElement;
-           if (hs.k.mouseMove(ss, ts), !this.topicOn) return;
-           const ks = this.tally,
-             {
-               movementX: os,
-               movementY: Es
-             } = ss;
-           ks.events++, ks.pointers.set(this.pointerType, (null !== (Cs = ks.pointers.get(this.pointerType)) && void 0 !== Cs ? Cs : 0) + 1);
-           const Ps = Math.max(Math.abs(os), Math.abs(Es));
-           ks.eventMax = Math.max(ks.eventMax, Ps), Ps > 0 && ("touch" !== this.pointerType || this.pointerMoved) && ks.pointerMoves++, Ps >= 200 && (ks.bigEvents++, this.eventOutlier(`big mousemove (${os}, ${Es}) at ${Ds(ss.timeStamp)} ms, lock ${ts?"hO":"free"}`))
-         }, this.onLockChange = () => {
-           const ss = document.pointerLockElement;
-           ss ? hs.k.lockGained() : hs.k.change(hs.e.lockLost), this.topicOn && (0, os.k)("look", `pointer lock ${ss?`gained (${ss.tagName.toLowerCase()})`:"lost"} at ${Ds(performance.now())} ms`)
-         }, this.onLockError = () => {
-           hs.k.change(hs.e.lockError), this.topicOn && (0, os.k)("look", `pointer lock request failed at ${Ds(performance.now())} ms`)
-         }, this.onVisibility = () => {
- ... (13 more removed lines; see GitHub link above)
+           return {
+             timeMs: bb.timeMs,
+             position: [...bb.position],
+             keyframe: bb,
+             easing: (0, Hb.o)(null !== (Lb = bb.easing) && void 0 !== Lb ? Lb : "linear")
```

#### 33. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L296-L300` → after: `L621-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L621-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L621-L698) · [Before (L296-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L296-L300)

```diff
-           const Cs = ss.looked > 0 ? ss.dtSum / ss.looked : NaN,
-             ts = [`${ss.frames} frames (${ss.looked} looked, ${ss.idle} idle${"wasm"===hs.k.client?`, ${ss.iT} carried`:""})`, `dt avg ${Ds(Cs)} min ${Ds(ss.dtMin)} max ${Ds(ss.dtMax)}, ${ss.longFrames} long`, `${ss.events} mousemoves (max ${xs(ss.eventMax)} px, ${ss.bigEvents} b … [truncated]
-           ss.dropped > 0 && ts.push(`${ss.dropped} doubled spike copies dropped`), ss.cameraSets > 0 && ts.push(`${ss.cameraSets} camera sets`), ss.cameraSetsLost > 0 && ts.push(`${ss.cameraSetsLost} camera set records lost`), ss.lost > 0 && ts.push(`${ss.lost} records lost`), ss … [truncated]
-           const ks = [];
-           ss.events > 0 && ks.push(`moves by pointer: ${Array.from(ss.pointers,(ss=>{let[Cs,ts]=ss;return`${Cs} ${ts}`})).join(", ")}`), "wasm" === hs.k.client && ks.push(`menu ${ss.menuFrames}, frozen ${ss.frozenFrames}, lockless ${ss.locklessFrames} frames`, `moves dropped: unp … [truncated]
+         }));
+         const Yb = this.nodes[0],
+           Vb = this.nodes[this.nodes.length - 1],
+           Sb = Qb && this.nodes.length > 1;
+         Sb && !Mb(Yb.keyframe, Vb.keyframe) && this.nodes.push({
+           ...Yb,
+           timeMs: Vb.timeMs + (Vb.timeMs - Yb.timeMs) / (this.nodes.length - 1)
+         }), this.loopMs = Sb ? this.nodes[this.nodes.length - 1].timeMs - Yb.timeMs : 0, this.prevNodes = this.nodes.map(((bb, Lb) => this.neighbour(Lb, -1))), this.nextNodes = this.nodes.map(((bb, Lb) => this.neighbour(Lb, 1))), this.prevGaps = this.prevNodes.map(((bb, Lb) => bb … [truncated]
+           const Qb = this.prevNodes[Lb],
+             Yb = this.nextNodes[Lb];
+           return function(bb, Lb, Qb, Yb, Vb, Hb) {
+             if (Hb[0] = 0, Hb[1] = 0, Hb[2] = 0, !bb && !Qb) return Hb;
+             const Sb = null !== bb && void 0 !== bb ? bb : gb(null !== Qb && void 0 !== Qb ? Qb : Lb, Lb),
+               rb = null !== Qb && void 0 !== Qb ? Qb : gb(null !== bb && void 0 !== bb ? bb : Lb, Lb),
+               fb = bb ? Yb : Vb,
+               mb = Qb ? Vb : Yb,
+ ... (62 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L303-L308` → after: `L703-L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L703-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L703-L833) · [Before (L303-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L303-L308)

```diff
-       start(ss, Cs) {
-         if (hs.k.start(ss, null !== document.pointerLockElement), this.takes = Cs, this.topicOn) {
-           const {
-             screen: Cs
-           } = window;
-           (0, os.k)("look", `start: ${ss} client, dpr ${window.devicePixelRatio}, screen ${Cs.width}x${Cs.height}, pointer lock ${document.pointerLockElement?"hO":"free"}`)
+     }
+ 
+     function jb(bb, Lb, Qb) {
+       return null !== Qb && Number.isFinite(Qb) ? (bb.set(Lb, Qb), Qb) : bb.get(Lb)
+     }
+     class Ib {
+       constructor(bb) {
+         this.IF = bb, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = Lb => bb.getEntityPosition(Lb), this.readAimP … [truncated]
+       }
+       aimPoint(bb) {
+         return "string" !== typeof bb ? (0, fb.q)(bb, 3) ? bb : null : this.resolve(bb, this.readAimPoint, this.lastAimPoints)
+       }
+       currentAimPoint(bb) {
+         const Lb = "string" === typeof bb ? this.IF.getEntityAimPoint(bb) : bb;
+         return Lb && (0, fb.q)(Lb, 3) ? Lb : null
+       }
+ ... (115 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L310-L319` → after: `L835-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L835-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L835-L845) · [Before (L310-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L310-L319)

```diff
-         if (!this.started) {
-           if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
-               capture: !0,
-               passive: !0
-             }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilityc … [truncated]
-             for (const ss of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(ss, this.onPointer, {
-               capture: !0,
-               passive: !0
-             });
-           this.topicOn && !this.remote && (0, os.g)("look", (() => hs.k.dumpText()))
+         if (wb) {
+           const Lb = this.targets.lookHeading(mb),
+             Qb = this.targets.pitch(mb),
+             Yb = 1 - Math.exp(-bb / 50),
+             Hb = (0, Vb.s)(this.eyeHeading + (0, Vb.w)(this.eyeHeading, Lb) * Yb),
+             Sb = this.eyePitch + (Qb - this.eyePitch) * Yb,
+             rb = mb !== this.IF.localPlayerId && Number.isFinite(Hb) && Number.isFinite(Sb) && !Xb;
+           this.eyeHeading = rb ? Hb : (0, Vb.s)(Lb), this.eyePitch = rb ? Sb : Qb, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
+         } else {
+           var sb;
+           this.eyeHeading = NaN, this.eyePitch = NaN, Cb(Nb, rb.lookDirection, null !== (sb = rb.lookAt) && void 0 !== sb ? sb : mb, this.targets, this.base)
```

#### 36. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L322-L324` → after: `L849-L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L849-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L849-L850) · [Before (L322-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L322-L324)

```diff
-       outlier(ss) {
-         const Cs = this.tally;
-         Cs.outliers >= 20 ? Cs.suppressed++ : (Cs.outliers++, (0, os.k)("look", ss))
+       continueFrom(bb) {
+         bb instanceof ub && (0, Yb.v)(bb.settings.target, this.settings.target) && ((0, Vb.l)(bb.base, this.base), (0, fb.i)(bb.goal, this.goal), (0, fb.i)(bb.lastFeet, this.lastFeet), this.foundFeet = bb.foundFeet, (0, fb.i)(bb.smoothed, this.smoothed), (0, fb.i)(bb.Xk, this.Xk) … [truncated]
```

#### 37. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L326-L328` → after: `L852-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L852-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L852-L853) · [Before (L326-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L326-L328)

```diff
-       eventOutlier(ss) {
-         const Cs = this.tally;
-         Cs.eventLines >= 10 ? Cs.suppressed++ : (Cs.eventLines++, (0, os.k)("look", ss))
+       reset(bb) {
+         tb(this.base, bb), this.Xk.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
```

#### 38. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L330-L340` → after: `L855-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L855-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L855-L878) · [Before (L330-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L330-L340)

```diff
-       takeRecords() {
-         if (null === this.takes) return;
-         const ss = this.takes.look();
-         if (ss.length >= ps) {
-           this.counted(hs.e.stepsLost, ss[0]), this.counted(hs.e.droppedCopies, ss[1]);
-           for (let Cs = ps; Cs + hs.f <= ss.length; Cs += hs.f) this.record(ss, Cs)
-         }
-         const Cs = this.takes.cameraSets();
-         if (Cs.length >= ks.b) {
-           this.counted(hs.e.cameraSetsLost, Cs[0]);
-           for (let ss = ks.b; ss + ks.e <= Cs.length; ss += ks.e) hs.k.cameraSet(Cs, ss), this.topicOn && (this.tally.cameraSets++, this.outlier(zs(Cs, ss)))
+       pullIn(bb, Lb, Qb) {
+         const Yb = this.targets.aimPoint(bb),
+           Vb = Qb.position,
+           Hb = Yb ? xb(Yb, Vb) : NaN;
+         if (!Yb || !(Hb > 0)) return this.pull.reset(), 1;
+         const Sb = this.toCamera;
+         for (let fb = 0; fb < 3; fb++) Sb[fb] = (Vb[fb] - Yb[fb]) / Hb;
+         const rb = this.pull.update(function(bb, Lb, Qb, Yb) {
+           const Vb = bb.raycastTerrain(Lb, Qb, Yb);
+           return null !== Vb && Number.isFinite(Vb) ? Math.min(Yb, Math.max(0, Vb - .2)) : Yb
+         }(this.IF, Yb, Sb, Hb), Hb, Sb, Lb);
+         if (rb >= Hb) return 1;
+         for (let fb = 0; fb < 3; fb++) Vb[fb] = Yb[fb] + Sb[fb] * rb;
+         return rb / Hb
+       }
+       placeGoal(bb, Lb) {
+ ... (8 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L343-L344` → after: `L888-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L888-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L888-L891) · [Before (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L343-L344)

```diff
-       droppedCopy() {
-         this.counted(hs.e.droppedCopies, 1)
+       update(bb, Lb, Qb) {
+         this.elapsedMs += bb;
+         const Yb = Gb(this.settings, this.IF);
+         this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, Yb, this.base) : this.base.fov = Yb, (0, fb.i)(this.base.position, Qb.position), Qb.fov = this.base.fov, Lb.apply(this.base, Qb)
```

#### 40. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L346-L350` → after: `L893-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L893-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L893-L894) · [Before (L346-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L346-L350)

```diff
-       counted(ss, Cs) {
-         if (0 === Cs) return;
-         if (hs.k.change(ss, Cs), !this.topicOn) return;
-         const ts = this.tally;
-         ss === hs.e.droppedCopies ? ts.dropped += Cs : ss === hs.e.stepsLost ? ts.lost += Cs : ts.cameraSetsLost += Cs
+       continueFrom(bb) {
+         bb instanceof cb && (0, Yb.v)(bb.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = bb.elapsedMs, (0, fb.e)(bb.base, this.base))
```

#### 41. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L352-L353` → after: `L896-L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L896-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L896-L897) · [Before (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L352-L353)

```diff
-       endTake() {
-         this.takeRecords(), this.takes = null
+       reset(bb) {
+         tb(this.base, bb), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
```

#### 42. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L358-L360` → after: `L901-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L901-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L901-L902) · [Before (L358-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L358-L360)

```diff
-     function Ts(ss) {
-       let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       return Hs ??= new fs, Hs.start(ss, Cs), Hs.record
+     function yb(bb, Lb) {
+       return (0, Yb.y)(bb, Lb)
```

#### 43. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L362-L365` → after: `L904-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L904-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L904-L927) · [Before (L362-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L362-L365)

```diff
- 
-     function Ms() {
-       var ss;
-       null === (ss = Hs) || void 0 === ss || ss.endTake()
+     class Wb {
+       constructor(bb, Lb, Qb) {
+         var Yb;
+         this.settings = bb, this.IF = Lb, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
+         const Vb = null !== Qb && Qb.settings.mode === bb.mode,
+           Hb = Vb ? Qb.pose : Lb.getDefaultPose();
+         this.pose = (0, fb.e)(Hb, (0, fb.l)()), this.lastGoodPose = (0, fb.e)(Vb ? Qb.lastGoodPose : Hb, (0, fb.l)()), this.look = new ib(bb.playerLook), this.targets = null !== (Yb = null === Qb || void 0 === Qb ? void 0 : Qb.targets) && void 0 !== Yb ? Yb : new Ib(Lb);
+         const Sb = (0, fb.e)(Hb, (0, fb.l)());
+         Vb && Qb.look.unapply(Sb, Sb), this.mode = function(bb, Lb, Qb, Yb) {
+           switch (bb.mode) {
+             case "fixed":
+               return new qb(bb, Lb, Qb, Yb);
+             case "follow":
+               return new ub(bb, Lb, Qb, Yb);
+             case "path":
+               return new cb(bb, Lb, Qb, Yb);
+ ... (8 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L368-L370` → after: `L930-L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L930-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L930-L931) · [Before (L368-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L368-L370)

```diff
-     function ws() {
-       var ss;
-       null === (ss = Hs) || void 0 === ss || ss.droppedCopy()
+     function Db(bb) {
+       return [0, 0, bb[2], bb[3]]
```

#### 45. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L372-L382` → after: `L933-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L933-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L933-L1024) · [Before (L372-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L372-L382)

```diff
-     async function Xs(ss) {
-       var Cs;
-       null === (Cs = Hs) || void 0 === Cs || Cs.takeRecords();
-       const {
-         clientHintsRead: ks,
-         debugDeviceLines: os
-       } = await ts.e(38).then((() => ts(36272)));
-       await ks, hs.k.save({
-         ...ss,
-         device: os()
-       })
+     class Ub {
+       constructor(bb) {
+         this.IF = bb, this.settings = {
+           mode: "default"
+         }, this.pending = null, this.fade = new rb, this.shot = null, this.blend = null, this.mixed = (0, fb.l)(), this.output = (0, fb.l)(), this.hasOutput = !1, this.loadingPositions = [], this.loadingSlots = Array.from({
+           length: 3
+         }, (() => [0, 0, 0]))
+       }
+       setSettings(bb) {
+         const Lb = (0, mb.c)(bb);
+         if ((0, Yb.v)(Lb, this.pending ? this.pending.settings : this.settings)) return;
+         const Qb = yb(this.settings, Lb);
+         if (void 0 !== Lb.transition && !Qb) return this.pending = {
+           settings: Lb,
+           shot: "default" === Lb.mode ? null : new Wb(Lb, this.IF, null)
+         }, void this.fade.fadeOut(Lb.transition);
+ ... (76 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L385` → after: `L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L1027) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L385)

```diff
-   6665: (ss, Cs, ts) => {
+   42873: (bb, Lb, Qb) => {
```

#### 47. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L415-L421` → after: `L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L1031) · [Before (L415-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L415-L421)

```diff
-       ec: () => Gs,
-       fb: () => cs,
-       g: () => ms,
-       gc: () => ds,
-       j: () => As,
-       jb: () => Ks,
-       jc: () => os,
+       i: () => Sb,
```

#### 48. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L423-L427` → after: `L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L1033) · [Before (L423-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L423-L427)

```diff
-       lb: () => bs,
-       lc: () => sC,
-       n: () => fs,
-       nb: () => Rs,
-       pb: () => Ys,
+       m: () => mb,
```

#### 49. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L429-L435` → after: `L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L1035) · [Before (L429-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L429-L435)

```diff
-       r: () => es,
-       sb: () => Qs,
-       v: () => vs,
-       wb: () => is,
-       y: () => ns,
-       z: () => Ps,
-       zb: () => Ls
+       r: () => Ab
```

#### 50. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L437-L739` → after: `L1037-L1822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1037-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L1037-L1822) · [Before (L437-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L437-L739)

```diff
-     const ks = 32,
-       os = 33.333333333333336,
-       Es = {
-         AbiVersion: 0,
-         Status: 1,
-         LastError: 2,
-         ErrorCount: 3,
-         FrameIndex: 4,
-         TicksRun: 5,
-         TicksDropped: 6,
-         Alpha: 7,
-         NetOutPtr: 8,
-         NetOutLen: 9,
-         WorkerOutPtr: 10,
-         WorkerOutLen: 11,
-         EventsPtr: 12,
- ... (287 more removed lines; see GitHub link above)
+     var Yb = Qb(40235);
+     const Vb = {
+       Qv: 0,
+       bR: 0
+     };
+ 
+     function Hb() {
+       return {
+         position: [0, 0, 0],
+         heading: 0,
+         pitch: 0,
+         fov: 0
+       }
+     }
+ 
+     function Sb(bb, Lb) {
+ ... (770 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L741` → after: `L1824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L1824) · [Before (L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L741)

```diff
-       Ys = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShi … [truncated]
+       Vb = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustom … [truncated]
```

#### 52. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L743-L754` → after: `L1826-L1886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1826-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L1826-L1886) · [Before (L743-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L743-L754)

```diff
-         SkyTable: 600,
-         SkyImagesReady: 601,
-         SkyTableHeaderBytes: 8,
-         SkyTableEntryBytes: 92,
-         SkyImagesReadyBytes: 32,
-         KindNone: 0,
-         KindCustom: 1,
-         KindEarth: 2,
-         AddedId: 65534,
-         MaxAdded: 32,
-         CubeFaces: 6,
-         Failed: 0
+         forward: [21, 46],
+         backward: [31, 49],
+         left: [30, 47],
+         right: [32, 48],
+         sprint: [50, 51],
+         jump: [59],
+         crouch: [52, 41, 60, 61, 62, 53],
+         "primary-fire": [1],
+         "alt-fire": [3, 22],
+         SpecialAction1: [23],
+         SpecialAction2: [33],
+         ReloadGun: [23],
+         DropItem: [20],
+         "mid-fire": [2, 4],
+         Zoom: [42],
+         SwapCameraZoom: [29, 7],
+ ... (45 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L757-L781` → after: `L1889-L1894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1889-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L1889-L1894) · [Before (L757-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L757-L781)

```diff
-         Bytes: 88,
-         Inclination: 0,
-         Turbidity: 1,
-         Luminance: 2,
-         Rayleigh: 3,
-         MieCoefficient: 4,
-         MieDirectionalG: 5,
-         Distance: 6,
-         Azimuth: 7,
-         Params: 8,
-         SunPosition: 256,
-         CameraOffsetX: 512,
-         CameraOffsetY: 1024,
-         CameraOffsetZ: 2048,
-         Up: 4096,
-         VertexTint: 8192,
- ... (9 more removed lines; see GitHub link above)
+         jump: [188],
+         crouch: [189],
+         SwapCameraZoom: [190],
+         Zoom: [191],
+         "primary-fire": [195],
+         "alt-fire": [196]
```

#### 54. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L783-L939` → after: `L1896-L2085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1896-L2085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L1896-L2085) · [Before (L783-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L783-L939)

```diff
-       Ns = {
-         None: 0,
-         InputOverCapacity: 1,
-         InputTruncated: 2,
-         InputUnknownKind: 3,
-         InputNonFinite: 4,
-         NetOverCapacity: 16,
-         NetTruncated: 17,
-         NetOversize: 18,
-         NetBadKind: 19,
-         NetConnUnknown: 20,
-         NetConnBackwards: 21,
-         WorkerOverCapacity: 32,
-         WorkerTruncated: 33,
-         WorkerUnknownKind: 34,
-         TimeNonFinite: 48,
- ... (141 more removed lines; see GitHub link above)
+       rb = [16]
+   },
+   6832: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => rb,
+       e: () => Sb,
+       i: () => mb
+     });
+     var Yb = Qb(3789),
+       Vb = Qb(3796);
+     const Hb = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);
+ 
+     function Sb(bb) {
+       return bb instanceof HTMLElement && (!!(bb.isContentEditable || bb instanceof HTMLTextAreaElement || bb instanceof HTMLSelectElement) || bb instanceof HTMLInputElement && !Hb.has(bb.type))
+     }
+ 
+ ... (174 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L941-L966` → after: `L2087-L2183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2087-L2183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L2087-L2183) · [Before (L941-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L941-L966)

```diff
-       ms = 8,
-       sC = {
-         GameCodeMessage: 4,
-         NewOtherEntitySettings: 23,
-         NewClientOptions: 37,
-         Chat: 64,
-         ChatRemoved: 108,
-         UiRequestPopup: 8,
-         TaskProgress: 9,
-         CustomKillfeed: 15,
-         TopRightHelper: 24,
-         NewUiRequest: 51,
-         PlayerKilled: 61,
-         OverShopInfo: 43,
-         ShowShopTutorial: 76,
-         SetCookie: 0,
- ... (10 more removed lines; see GitHub link above)
+       Vb = "/textures/dayNight/sun.png",
+       Hb = "/textures/dayNight/moon.png",
+       Sb = "/textures/dayNight/stars",
+       rb = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
+   },
+   42085: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => fb,
+       f: () => Hb,
+       i: () => rb,
+       k: () => Sb,
+       l: () => mb
+     });
+     const Yb = 64,
+       Vb = 8e3,
+       Hb = 20,
+ ... (81 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L968` → after: `L2185-L2187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2185-L2187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L2185-L2187) · [Before (L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L968)

```diff
-       CC = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
+       Ab = "^-[1-9][0-9]*$",
+       Fb = "^#[0-9a-fA-F]{6}$",
+       wb = "#000000"
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/118.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/118.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29)

#### 1. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L4-L133` → after: `L4-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L4-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/118.js#L4-L20) · [Before (L4-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/118.js#L4-L133)

```diff
-   53950: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       CLASSIC_MAX_PLAYERS: () => cs.c,
-       DOCS_AGENT_PART_CHARS: () => WC.c,
-       DOCS_LLMS_FULL_TXT_PATH: () => WC.f,
-       DOCS_LLMS_TXT_PATH: () => WC.i,
-       DOCS_LLMS_TXT_URL: () => WC.j,
-       ROOT_LLMS_TXT_PATH: () => WC.l,
-       allGamemodeSettings: () => ks.d,
-       arcadeModeStaticConfig: () => Hs.c,
-       arenaStaticConfig: () => zC,
-       backroomsStaticConfig: () => OC.e,
-       battleBoxStaticConfig: () => DC,
-       bedwarsStaticConfig: () => Fs.b,
-       bloxdAggregatorConfig: () => Os.d,
-       bloxdPreprodAggregatorConfig: () => zs.e,
- ... (114 more removed lines; see GitHub link above)
+   6805: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       A: () => eb,
+       B: () => Kb,
+       E: () => ab,
+       G: () => Sb,
+       K: () => rb,
+       N: () => gb,
+       c: () => Pb,
+       f: () => Nb,
+       g: () => Mb,
+       j: () => pb,
+       k: () => ib,
+       n: () => xb,
+       o: () => lb,
+       s: () => sb,
+ ... (1 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L135-L189` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/118.js#L22) · [Before (L135-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/118.js#L135-L189)

```diff
-     var ks = ts(108),
-       os = ts(39568),
-       Es = ts(1294),
-       Ps = ts(1317),
-       Os = ts(1287),
-       zs = ts(1269),
-       hs = ts(1278),
-       ps = ts(1267),
-       xs = ts(1259),
-       Ds = ts(112),
-       qs = ts(143),
-       fs = ts(118),
-       Hs = ts(121),
-       Ts = ts(128),
-       Ms = ts(136),
-       ws = ts(150),
- ... (39 more removed lines; see GitHub link above)
+     var Yb = Qb(6811);
```

#### 3. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L191-L201` → after: `L24-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/118.js#L24-L423) · [Before (L191-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/118.js#L191-L201)

```diff
-         type: "Arena",
-         title: "Battle Arena",
-         description: "Fight for glory in a 2v2v2v2v2v2v2v2 arena!",
-         smallPicture: "battle_arena",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+       lockPointer: () => !1,
+       unlockPointer: () => {},
+       leaveGame: () => {}
+     };
+     let Hb = Vb;
+ 
+     function Sb(bb) {
+       Hb = null !== bb && void 0 !== bb ? bb : Vb
+     }
+ 
+     function rb() {
+       return Hb
+     }
+     const fb = new Set,
+       mb = new Set;
+     let Ab = -1;
+ ... (384 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L204-L215` → after: `L426-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L426-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/118.js#L426-L431) · [Before (L204-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/118.js#L204-L215)

```diff
-         type: "Arena",
-         title: "Goldrush",
-         description: "Who is the best miner?\nMine gold and deposit it at your spawn, but beware of others killing you",
-         smallPicture: "goldrushThumbnail",
-         largePicture: "goldrushThumbnailLarge",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+         jump: [188],
+         crouch: [189],
+         SwapCameraZoom: [190],
+         Zoom: [191],
+         "primary-fire": [195],
+         "alt-fire": [196]
```

#### 5. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L217-L243` → after: `L433-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L433-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/118.js#L433-L474) · [Before (L217-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/118.js#L217-L243)

```diff
-       pC = {
-         type: "Arena",
-         title: "Walls",
-         description: "Prepare with your team before the walls comes down and you need to fight to the death!",
-         smallPicture: "wallsThumbnail2",
-         thumbnailUseLongRatio: !1,
-         badges: [],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
-       },
-       xC = {
-         type: "Arena",
-         title: "Dodge Bow",
-         description: "Runners use speed and cover to survive until the timer ends. Hunters use bows, trying to eliminate all runners before time runs out.",
-         smallPicture: "image-c",
- ... (11 more removed lines; see GitHub link above)
+       rb = [16]
+   },
+   44832: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Sb,
+       i: () => Hb,
+       j: () => Vb
+     });
+     let Yb = null;
+ 
+     function Vb(bb) {
+       Yb = bb
+     }
+ 
+     function Hb(bb) {
+       Yb === bb && (Yb = null)
+ ... (26 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L245-L261` → after: `L476-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/118.js#L476-L477) · [Before (L245-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/118.js#L245-L261)

```diff
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
-       },
-       DC = {
-         type: "Arena",
-         title: "BattleBox",
-         description: "Battle other teams in rounds!",
-         largePicture: "bloxd_battlebox_thumbnail_large",
-         smallPicture: "bloxd_battlebox_thumbnail_small",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         countdownInformation: {
-           type: "releaseCountdown",
-           previewText: "general:comingSoon",
-           countdownStartTime: new Date("2025-08-13T12:00:00Z"),
- ... (1 more removed lines; see GitHub link above)
+         Vb = bb => {
+           Qb(bb.target)
```

#### 7. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L263-L317` → after: `L479-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/118.js#L479-L480) · [Before (L263-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/118.js#L263-L317)

```diff
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: ""
-       },
-       qC = {
-         type: "Simulator",
-         title: "game:petSim",
-         description: "game:petSimDescription",
-         smallPicture: "bloxd_pet_sim_thumbnail_small_1",
-         largePicture: "bloxd_pet_sim_thumbnail_large_1",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
- ... (39 more removed lines; see GitHub link above)
+         Hb = bb => {
+           Qb(bb.relatedTarget)
```

#### 8. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L319-L356` → after: `L482-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/118.js#L482-L483) · [Before (L319-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/118.js#L319-L356)

```diff
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
-       },
-       MC = {
-         type: "Arena",
-         title: "Capture the Flag",
-         description: "Capture the flag to win! It's that simple!",
-         smallPicture: "bloxd_capture_the_flag_thumbnail_small",
-         largePicture: "bloxd_capture_the_flag_thumbnail_large",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: []
-       },
-       wC = {
- ... (22 more removed lines; see GitHub link above)
+         rb = () => {
+           Qb(document.activeElement)
```

#### 9. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L358-L453` → after: `L485-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L485-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/118.js#L485-L502) · [Before (L358-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/118.js#L358-L453)

```diff
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
-       },
-       AC = {
-         type: "Arena",
-         title: "The Pit",
-         description: "Jump in the pit, beat everyone else!",
-         smallPicture: "thePitThumbnail",
-         thumbnailUseLongRatio: !1,
-         badges: [],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
-       },
-       SC = {
- ... (80 more removed lines; see GitHub link above)
+         fb = {
+           capture: !0,
+           passive: !0
+         };
+       return document.addEventListener("focusin", Vb, fb), document.addEventListener("focusout", Hb, fb), document.addEventListener("keydown", rb, fb), Qb(document.activeElement), () => {
+         document.removeEventListener("focusin", Vb, fb), document.removeEventListener("focusout", Hb, fb), document.removeEventListener("keydown", rb, fb)
+       }
+     }
+     const fb = new Map;
+ 
+     function mb(bb, Lb) {
+       var Qb;
+       let Yb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
+       fb.set(Yb, (null !== (Qb = fb.get(Yb)) && void 0 !== Qb ? Qb : 0) & ~bb | Lb & bb);
+       let Hb = 0;
+       for (const Vb of fb.values()) Hb |= Vb;
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L455` → after: `L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/118.js#L504) · [Before (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/118.js#L455)

```diff
-   6698: (ss, Cs, ts) => {
+   44786: (bb, Lb, Qb) => {
```

#### 11. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L457-L458` → after: `L506-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L506-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/118.js#L506-L519) · [Before (L457-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/118.js#L457-L458)

```diff
-       c: () => os,
-       f: () => zs,
+       $: () => Ob,
+       C: () => gb,
+       E: () => zb,
+       G: () => pb,
+       K: () => Nb,
+       O: () => sb,
+       S: () => kb,
+       T: () => Jb,
+       X: () => ob,
+       Y: () => Gb,
+       cb: () => ab,
+       e: () => Vb,
+       gb: () => ib,
+       h: () => Ib,
```

#### 12. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L460-L462` → after: `L521-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L521-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/118.js#L521-L525) · [Before (L460-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/118.js#L460-L462)

```diff
-       j: () => Ps,
-       l: () => Os,
-       n: () => Ts,
+       ib: () => lb,
+       jb: () => xb,
+       k: () => Mb,
+       m: () => Xb,
+       o: () => Tb,
```

#### 13. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L464-L466` → after: `L527-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L527-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/118.js#L527-L529) · [Before (L464-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/118.js#L464-L466)

```diff
-       s: () => xs,
-       w: () => Hs,
-       x: () => qs
+       t: () => Pb,
+       v: () => Eb,
+       z: () => eb
```

#### 14. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L468-L481` → after: `L531-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L531-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/118.js#L531-L561) · [Before (L468-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/118.js#L468-L481)

```diff
-     var ks = ts(733);
-     const os = 24e3,
-       Es = "/docs/llms.txt",
-       Ps = `${ks.c}${Es}`,
-       Os = "/llms.txt",
-       zs = "/docs/llms-full.txt";
- 
-     function hs(ss) {
-       return ss || "index"
-     }
- 
-     function ps(ss) {
-       return `/docs/${hs(ss)}.md`
-     }
+     var Yb = Qb(3493);
+     const Vb = {
+       Chat: 49,
+       UiRequestResponded: 91,
+       CodeCollab: 89,
+       SetCustomLobbyBlock: 60,
+       UpdateBook: 56,
+       UpdateBoard: 33,
+       UpdateMyCosmetic: 45,
+       PlayEmote: 90,
+       ReqDiscordReportKey: 9,
+       UserReport: 11,
+       LobbyReport: 12,
+       CustomGameReport: 13,
+       IgnoreUser: 34,
+       ShopMenuChanged: 26,
+ ... (15 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L484-L516` → after: `L564-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L564-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/118.js#L564-L697) · [Before (L484-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/118.js#L484-L516)

```diff
-       return `/docs/${hs(ss)}/${Cs+1}.md`
-     }
-     const Ds = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;
- 
-     function qs(ss) {
-       const Cs = Ds.exec(ss);
-       return null === Cs ? null : {
-         name: Cs[1],
-         part: void 0 === Cs[2] ? null : Number(Cs[2])
-       }
-     }
-     const fs = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;
- 
-     function Hs(ss) {
-       const Cs = fs.exec(ss);
-       if (null === Cs) return null;
- ... (17 more removed lines; see GitHub link above)
+       return !ArrayBuffer.isView(bb) || bb instanceof DataView ? Array.isArray(bb) ? bb.map((bb => Lb(bb))) : bb : Array.from(bb, (bb => Lb(bb)))
+     }
+ 
+     function Sb(bb) {
+       if ("string" !== typeof bb) return bb;
+       for (let Lb = 0; Lb < bb.length; Lb++) {
+         const Qb = bb.charCodeAt(Lb);
+         if (Qb >= 55296 && Qb <= 57343) return fb.decode(rb.encode(bb))
+       }
+       return bb
+     }
+     const rb = new TextEncoder,
+       fb = new TextDecoder;
+ 
+     function mb(bb) {
+       return bb
+ ... (118 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/119.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/119.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050)

#### 1. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/119.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/119.js#L3)

```diff
- export const ids = [11, 15, 16, 18, 19, 21, 23, 25, 26, 29, 32, 119];
+ export const ids = [119];
```

#### 2. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5-L29146` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/119.js#L4) · [Before (L5-L29146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/119.js#L5-L29146)

```diff
-   42934: () => {
-     "undefined" === typeof window || window.global || (window.global = window.globalThis || {})
-   },
-   42955: (ss, Cs, ts) => {
-     var ks = [],
-       os = [],
-       Es = [],
-       Ps = [],
-       Os = [],
-       zs = [],
-       hs = [],
-       ps = [],
-       xs = [],
-       Ds = [],
-       qs = [],
-       fs = [],
- ... (29126 more removed lines; see GitHub link above)
+   6817: (bb, Lb, Qb) => {
```

#### 3. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29149` → after: `L36-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/119.js#L36-L39) · [Before (L29149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/119.js#L29149)

```diff
-       i: () => os,
+       gb: () => kb,
+       h: () => vb,
+       hb: () => Tb,
+       ib: () => Mb,
```

#### 4. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29151-L29155` → after: `L41-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L41-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/119.js#L41-L264) · [Before (L29151-L29155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/119.js#L29151-L29155)

```diff
-       l: () => xs
-     });
-     var ks = ts(40273);
-     const os = 0,
-       Es = 3,
+       kb: () => jb,
+       mb: () => Ib,
+       n: () => nb,
+       o: () => Gb,
+       ob: () => ob,
+       p: () => gb,
+       pb: () => Eb,
+       rb: () => Db,
+       t: () => Zb,
+       tb: () => yb,
+       vb: () => qb,
+       wb: () => Ob,
+       x: () => Pb,
+       xb: () => tb
+     });
+     const Yb = 32,
+ ... (208 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29157-L29181` → after: `L266-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L266-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/119.js#L266-L649) · [Before (L29157-L29181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/119.js#L29157-L29181)

```diff
-       Os = new Map([
-         [os, ks.c.ALPHA_ONEONE],
-         [1, ks.c.ALPHA_COMBINE],
-         [2, ks.c.ALPHA_ADD],
-         [Es, ks.c.ALPHA_MULTIPLY],
-         [-1, ks.c.ALPHA_SUBTRACT]
-       ]);
- 
-     function zs(ss) {
-       var Cs;
-       return null !== (Cs = Os.get(ss)) && void 0 !== Cs ? Cs : ss
-     }
-     const hs = [Es, 2],
-       ps = new Map;
- 
-     function xs(ss) {
- ... (9 more removed lines; see GitHub link above)
+       Jb = 4,
+       eb = 65535,
+       Kb = {
+         Open: 1,
+         TooLarge: 2,
+         NothingStaged: 3,
+         NotPlayback: 4,
+         NotOpen: 5,
+         BadValue: 6,
+         Crop: 7,
+         NotLive: 8,
+         ModuleLoad: 9,
+         ModuleTrap: 10,
+         Port: 11
+       },
+       pb = {
+ ... (368 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29183-L29245` → after: `L651-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L651-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/119.js#L651-L653) · [Before (L29183-L29245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/119.js#L29183-L29245)

```diff
-       k: () => Os
-     });
-     var ks = ts(8576),
-       os = ts(41953);
-     const Es = new Map,
-       Ps = new Map;
- 
-     function Os(ss) {
-       const Cs = JSON.stringify(ss),
-         ts = Es.get(Cs);
-       if (void 0 !== ts) return ts;
-       const ks = Es.size + 1;
-       return Es.set(Cs, ks), Ps.set(ks, ss), ks
-     }
- 
-     function zs(ss) {
- ... (47 more removed lines; see GitHub link above)
+       hd: () => Yb.Fb,
+       he: () => iL,
+       ic: () => Nb,
```

#### 7. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29249-L29251` → after: `L664-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L664-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/119.js#L664-L671) · [Before (L29249-L29251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/119.js#L29249-L29251)

```diff
-       p: () => ks,
-       q: () => fs,
-       r: () => xs,
+       nb: () => Yb.J,
+       p: () => Yb.h,
+       pc: () => Vb.i,
+       pd: () => Yb.Qb,
+       pe: () => Zb,
+       qd: () => Yb.Sb,
+       rb: () => yb,
+       rd: () => Yb.Tb,
```

#### 8. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29254-L29339` → after: `L679-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L679-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/119.js#L679-L693) · [Before (L29254-L29339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/119.js#L29254-L29339)

```diff
-       x: () => Hs
-     });
-     const ks = [128, 64, 128],
-       os = [ks[0] / 2, ks[1] / 2, ks[2] / 2],
-       Es = 16,
-       Ps = 128,
-       Os = 64,
-       zs = 5,
-       hs = 16 + 32 * zs;
- 
-     function ps(ss) {
-       return [Math.floor(ss[0]) - os[0], Math.floor(ss[1]) - os[1], Math.floor(ss[2]) - os[2]]
-     }
- 
-     function xs(ss, Cs) {
-       const ts = ks,
- ... (70 more removed lines; see GitHub link above)
+       uc: () => HL,
+       ud: () => eb,
+       vb: () => vb,
+       vc: () => Yb.ib,
+       w: () => jb,
+       we: () => Eb,
+       xb: () => Yb.M,
+       xd: () => Yb.Vb,
+       yc: () => Yb.kb
+     });
+     var Yb = Qb(6817),
+       Vb = Qb(3789);
+     const Hb = Math.round(1e3 / Yb._b),
+       Sb = 4,
+       rb = 2;
```

#### 9. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29341-L29348` → after: `L695-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/119.js#L695-L696) · [Before (L29341-L29348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/119.js#L29341-L29348)

```diff
-     function Es(ss, Cs, ts, ks, os) {
-       for (let Es = 0; Es < 24; Es += 4) {
-         const Ps = ss[Es],
-           Os = ss[Es + 1],
-           zs = ss[Es + 2];
-         if (Ps * (Ps >= 0 ? Cs + os : Cs) + Os * (Os >= 0 ? ts + os : ts) + zs * (zs >= 0 ? ks + os : ks) + ss[Es + 3] < 0) return !1
-       }
-       return !0
+     function fb() {
+       return crypto.getRandomValues(new Uint32Array(rb))
```

#### 10. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29362-L29382` → after: `L699-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L699-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/119.js#L699-L701) · [Before (L29362-L29382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/119.js#L29362-L29382)

```diff
-         texture: 20,
-         declaration: "@group(3) @binding(20) var bloxdSkyCellTexture: texture_2d<f32>;",
-         size: 512,
-         workgroups: 64,
-         bindings: {
-           out: 0
-         },
-         entries: {
-           bake: "bloxdSkyCellsBake"
-         },
-         reach: {
-           texture: 21,
-           declaration: "@group(3) @binding(21) var bloxdSkyCellReachTexture: texture_2d<f32>;",
-           format: "rgba16float",
-           workgroups: 16,
-           entry: "bloxdSkyCellsReach",
- ... (5 more removed lines; see GitHub link above)
+         Ok: 0,
+         Errors: 1,
+         Fatal: 2
```

#### 11. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29384-L29427` → after: `L703-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L703-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/119.js#L703-L709) · [Before (L29384-L29427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/119.js#L29384-L29427)

```diff
-       os = "fn bloxdFragmentBlockPosition(position: vec3f, normal: vec3f) -> vec3i {\n\treturn vec3i();\n}\nfn bloxdShadow() -> f32 {\n\treturn f32();\n}\nfn bloxdAirShadow(t: f32) -> f32 {\n\treturn f32();\n}\nfn bloxdAirShadowSteps(offset: f32, count: u32) -> f32 {\n\treturn f3 … [truncated]
-       Es = "@group(0) @binding(0) var bloxdSkyCellsValues: texture_2d<f32>;\n@group(0) @binding(1) var bloxdSkyCellsReachOut: texture_storage_2d<rgba16float, write>;\nvar<workgroup> bloxdSkyCellsValued: array<atomic<u32>, 124>;\nvar<workgroup> bloxdSkyCellsAlong: array<u32, 1984> … [truncated]
-   },
-   42819: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Ps,
-       f: () => xs
-     });
-     var ks = ts(11557),
-       os = ts(11580),
-       Es = ts(11597);
-     const Ps = [0, 0, 0, 1, 1, 1],
-       Os = (0, os.d)([
-         [2, 0, 2, 6, 6, 6]
-       ]),
-       zs = (0, os.d)([
- ... (28 more removed lines; see GitHub link above)
+       Ab = 16,
+       Fb = {
+         Draws: 1,
+         NetAll: 2,
+         StopForSends: 4
+       },
+       wb = 3,
```

#### 12. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29429-L29475` → after: `L711-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L711-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/119.js#L711-L715) · [Before (L29429-L29475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/119.js#L29429-L29475)

```diff
-         starter_path: {
-           title: "Starter Path",
-           steps: [{
-             key: "sell",
-             goal: "sell",
-             text: "Sell your dirt at Instant Sell",
-             icon: "Dirt"
-           }, {
-             key: "portal",
-             goal: "portal",
-             text: "Jump into the portal to go out into the world",
-             icon: "Compass"
-           }, {
-             key: "logs",
-             goal: "logs",
-             amount: 4,
- ... (31 more removed lines; see GitHub link above)
+         ShowFog: 1,
+         Lighting: 2,
+         ChunkFade: 4,
+         CellLight: 8,
+         CellLightUnlit: 16
```

#### 13. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29479-L29511` → after: `L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/119.js#L719) · [Before (L29479-L29511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/119.js#L29479-L29511)

```diff
-       return "logs" === ss.goal ? ss.amount : 1
-     }
-     const Os = [{
-       title: "Starter Path done!",
-       text: "+100 gold. The world is yours.",
-       icon: "Gold Coin"
-     }, {
-       title: "Starter kit",
-       text: "A pickaxe, an axe and food to get you going",
-       icon: "Wood Pickaxe"
-     }, {
-       title: "Come back tomorrow",
-       text: `A free ${os} is waiting for you`,
-       icon: os
-     }, {
-       title: "Welcome back!",
- ... (17 more removed lines; see GitHub link above)
+       return (bb.nametagsHidden ? zb.NametagsHidden : 0) | (bb.crouchToggle ? zb.CrouchToggle : 0) | (bb.bhopDisabled ? zb.BhopDisabled : 0) | (bb.disableBobbing ? zb.DisableBobbing : 0) | (bb.hitFreezeOff ? zb.HitFreezeOff : 0) | (bb.hitFreezeFull ? zb.HitFreezeFull : 0) | (null … [truncated]
```

#### 14. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29515-L29518` → after: `L758-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L758-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/119.js#L758-L763) · [Before (L29515-L29518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/119.js#L29515-L29518)

```diff
-       if ("object" === typeof ss && null !== ss && !Object.isFrozen(ss)) {
-         Object.freeze(ss);
-         for (const Cs of Object.keys(ss)) Es(ss[Cs])
-       }
+       const Lb = {
+         off: 0,
+         lit: Xb.CellLight,
+         all: Xb.CellLight | Xb.CellLightUnlit
+       } [bb.cellLight];
+       return (bb.showFog ? Xb.ShowFog : 0) | (bb.lighting ? Xb.Lighting : 0) | (bb.chunkFade ? Xb.ChunkFade : 0) | Lb
```

#### 15. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L38578-L38930` → after: `L766-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L766-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/119.js#L766-L809) · [Before (L38578-L38930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/119.js#L38578-L38930)

```diff
-       "Moonstone Pickaxe": [{
-         item: "Moonstone",
-         amt: 2
-       }],
-       "Moonstone Axe": [{
-         item: "Moonstone",
-         amt: 2
-       }],
-       "Diamond Helmet": [{
-         item: "Diamond",
-         amt: 3
-       }],
-       "Diamond Chestplate": [{
-         item: "Diamond",
-         amt: 6
-       }],
- ... (337 more removed lines; see GitHub link above)
+         ResetFirst: 1,
+         AdStart: 2,
+         PreventMovement: 4,
+         AdEnd: 8,
+         PayloadMaxBytes: 1 << 20
+       },
+       zb = {
+         NametagsHidden: 1,
+         CrouchToggle: 2,
+         BhopDisabled: 4,
+         DisableBobbing: 8,
+         EzTowering: 16,
+         EzBridging: 32,
+         ShowChunkBorders: 64,
+         TouchWalk: 128,
+         EdgeGuard: 256,
+ ... (28 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L38933` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/119.js#L812) · [Before (L38933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/119.js#L38933)

```diff
-       return hs(ss, Cs, 2)
+       return (bb | Lb << 8) >>> 0
```

#### 17. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L38950-L38951` → after: `L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/119.js#L816) · [Before (L38950-L38951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/119.js#L38950-L38951)

```diff
-       var Cs;
-       return null !== (Cs = ks.get(ss)) && void 0 !== Cs ? Cs : ss
+       return 255 & bb
```

#### 18. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L38985` → after: `L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/119.js#L820) · [Before (L38985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/119.js#L38985)

```diff
-       return Es(ss).then(ts)
+       return bb >>> 8
```

#### 19. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L38989-L38995` → after: `L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/119.js#L824) · [Before (L38989-L38995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/119.js#L38989-L38995)

```diff
-       return Promise.resolve().then((() => {
-         if (!ts.o(ks, ss)) {
-           var Cs = new Error("Cannot find module '" + ss + "'");
-           throw Cs.code = "MODULE_NOT_FOUND", Cs
-         }
-         return ks[ss]
-       }))
+       return bb + 3 & -4
```

#### 20. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L38997-L39038` → after: `L826-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L826-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/119.js#L826-L857) · [Before (L38997-L39038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/119.js#L38997-L39038)

```diff
-     os.keys = () => Object.keys(ks), os.resolve = Es, os.id = 42444, ss.exports = os
-   },
-   42007: (ss, Cs, ts) => {
-     var ks = {
-       "./animator.ts": 40158,
-       "./autoRemoveMesh.ts": 42010,
-       "./autoRotate.js": 41970,
-       "./bullet.js": 42013,
-       "./cameraShake.ts": 42017,
-       "./cape.ts": 41976,
-       "./crouchingHandler.ts": 42036,
-       "./doOnFirstTick.ts": 42025,
-       "./entityMultilineText.ts": 42038,
-       "./entityName.ts": 42056,
-       "./flashingMeshOverlay.js": 42065,
-       "./floating.ts": 42077,
- ... (26 more removed lines; see GitHub link above)
+     const hb = 16777216,
+       tb = 20;
+     const Cb = 8,
+       qb = 8,
+       ub = 16777216,
+       cb = {
+         JobResult: 1,
+         WorkerStarted: 2,
+         WorkerLost: 3,
+         WorldgenResult: 4,
+         WorldgenStarted: 5,
+         WorldgenLost: 6
+       },
+       yb = {
+         Ok: 0,
+         Refused: 1,
+ ... (16 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L39041-L39042` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/119.js#L860) · [Before (L39041-L39042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/119.js#L39041-L39042)

```diff
-       var Cs = Es(ss);
-       return ts(Cs)
+       return bb === Ub.WorldgenSeed || bb === Ub.Generate
```

#### 22. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L39046-L39050` → after: `L942-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L942-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/119.js#L942-L944) · [Before (L39046-L39050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/119.js#L39046-L39050)

```diff
-       if (!ts.o(ks, ss)) {
-         var Cs = new Error("Cannot find module '" + ss + "'");
-         throw Cs.code = "MODULE_NOT_FOUND", Cs
-       }
-       return ks[ss]
+       for (const [Lb, Qb] of Object.entries(Yb.n))
+         if (Qb === bb) return Lb;
+       return `Unknown${bb}`
```

#### 23. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L39063-L39064` → after: `L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/119.js#L947) · [Before (L39063-L39064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/119.js#L39063-L39064)

```diff
-     function Es() {
-       const ss = () => (0, ks.z)();
+     function aL(bb) {
```

#### 24. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L39066-L39097` → after: `L949-L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L949-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/119.js#L949-L957) · [Before (L39066-L39097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/119.js#L39066-L39097)

```diff
-         memoryBytes: () => (0, ks.u)().buffer.byteLength,
-         reserveUpFront: Cs => ss().sx(Cs),
-         reserveAhead: Cs => ss().ip(Cs),
-         setCeiling: Cs => {
-           ss().tx(Cs)
-         },
-         lowWater: () => os[ss().oh()] ?? "none",
-         stats: () => function(ss) {
-           const Cs = new Uint32Array((0, ks.u)().buffer, ss, 17),
-             ts = ss => Cs[ss] ?? 0,
-             os = ss => ({
-               upFront: ts(ss),
-               ahead: ts(ss + 1),
-               onDemandInFrame: ts(ss + 2),
-               onDemand: ts(ss + 3)
-             });
- ... (16 more removed lines; see GitHub link above)
+         status: bb[Yb.I.Status],
+         lastError: bb[Yb.I.LastError],
+         lastErrorDetail: bb[Yb.I.LastErrorDetail],
+         errorCount: bb[Yb.I.ErrorCount],
+         frameIndex: bb[Yb.I.FrameIndex],
+         tickIndex: bb[Yb.I.TickIndex],
+         renderPending: bb[Yb.I.RenderPending],
+         firstView: bb[Yb.I.FirstView],
+         chunksCancelled: bb[Yb.I.ChunksCancelled]
```

#### 25. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L39101` → after: `L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/119.js#L961) · [Before (L39101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/119.js#L39101)

```diff
-   8576: (ss, Cs, ts) => {
+   6811: (bb, Lb, Qb) => {
```

#### 26. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L39104-L39110` → after: `L964-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L964-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/119.js#L964-L965) · [Before (L39104-L39110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/119.js#L39104-L39110)

```diff
-       h: () => Es,
-       l: () => Ps,
-       m: () => os,
-       o: () => hs,
-       p: () => ps,
-       t: () => Os,
-       x: () => zs
+       f: () => Hb,
+       j: () => Vb
```

#### 27. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L39112-L39125` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/119.js#L967) · [Before (L39112-L39125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/119.js#L39112-L39125)

```diff
-     const ks = ["terrain", "liquid", "model", "sky"],
-       os = "bloxdSkyLight",
-       Es = "bloxdSky",
-       Ps = "bloxdDefaultSkyLight";
- 
-     function Os() {
-       const ss = [];
-       for (const Cs of [!1, !0])
-         for (const ts of ks) ss.push({
-           strict: Cs,
-           program: ts
-         });
-       return ss
-     }
+     var Yb = Qb(6814);
```

#### 28. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L39128` → after: `L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/119.js#L970) · [Before (L39128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/119.js#L39128)

```diff
-       return `${ss.strict?"strict":"allow"}.${ss.program}`
+       return "none" !== bb
```

#### 29. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L39131-L39132` → after: `L973-L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L973-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/119.js#L973-L982) · [Before (L39131-L39132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/119.js#L39131-L39132)

```diff
-     function hs(ss) {
-       return !ss.hooks.vertex && !ss.hooks.surface && !ss.hooks.light
+     function Hb(bb, Lb) {
+       if (!bb) return "none";
+       switch (Lb) {
+         case Yb.U.Drawn:
+           return "drawn";
+         case Yb.U.Paced:
+           return "paced";
+         default:
+           return "skipped"
+       }
```

#### 30. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L39135-L39136` → after: `L985-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L985-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/119.js#L985-L986) · [Before (L39135-L39136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/119.js#L39135-L39136)

```diff
-     function ps(ss, Cs) {
-       return "off" !== Cs && (null === ss || ss.some((ss => ss.key.strict === ("strict" === Cs) && !hs(ss))))
+     function Sb(bb) {
+       return "drawn" === bb
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/120.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/120.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72)

#### 1. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L4-L11` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/120.js#L4-L10) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/120.js#L4-L11)

```diff
-   6727: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       Howl: () => os.Howl,
-       Howler: () => os.Howler,
-       howlerOutput: () => zs,
-       musicOutput: () => As,
-       readyAudioContext: () => Ss,
-       whenAudioOutput: () => Ts
+   39730: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Ab,
+       f: () => rb,
+       i: () => mb,
+       j: () => fb,
+       k: () => lb
```

#### 2. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13-L48` → after: `L12-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L12-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/120.js#L12-L74) · [Before (L13-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/120.js#L13-L48)

```diff
-     var ks, os = ts(6731),
-       Es = ts(5368),
-       Ps = ts(6144);
-     const Os = os.Howler,
-       zs = Os;
- 
-     function hs() {
-       var ss, Cs;
-       if (Os.ctx || !Os.usingWebAudio || "undefined" === typeof AudioContext || !(0, Ps.k)()) return;
-       const ts = navigator.audioSession;
-       let ks;
-       "auto" === (null === ts || void 0 === ts ? void 0 : ts.type) && (ts.type = "ambient");
-       try {
-         ks = new AudioContext({
-           sampleRate: 44100
-         })
- ... (20 more removed lines; see GitHub link above)
+     var Yb = Qb(753),
+       Vb = Qb(2184),
+       Hb = Qb(6817);
+     class Sb {
+       constructor(bb, Lb) {
+         this.width = bb, this.capacity = Lb, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(bb * Lb)
+       }
+       push(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const Qb = this.data,
+           Yb = this.next * this.width;
+         for (let Vb = 0; Vb < this.width; Vb++) Qb[Yb + Vb] = bb[Lb + Vb];
+         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
+       }
+       rows() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+ ... (47 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L51-L52` → after: `L77-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L77-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/120.js#L77-L197) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/120.js#L51-L52)

```diff
-       Os.ctx && Os.masterGain ? ss() : fs.push(ss)
-     }
+       return "js" === bb ? Ab.jsClient : Ab.wasmClient
+     }
+     class ab {
+       constructor() {
+         this.steps = new Sb(rb, Fb), this.events = new Sb(Xb.length, Fb), this.frames = new Sb(Gb.length, Fb), this.cameraSets = new Sb(Hb.e, 256), this.changes = new Sb(kb.length, 256)
+       }
+     }
+     const lb = new class {
+       constructor() {
+         this.rings = null, this.sample = new Float64Array(Xb.length), this.startedClient = null, this.startedAtMs = 0
+       }
+       get client() {
+         return this.startedClient
+       }
+       start(bb, Lb) {
+         this.startedClient = bb, this.startedAtMs = performance.now(), null !== this.rings ? this.change(ib(bb)) : Lb && this.allocate()
+ ... (105 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L54-L64` → after: `L199-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L199-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/120.js#L199-L256) · [Before (L54-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/120.js#L54-L64)

```diff
-     function Ms() {
-       for (; Os._html5AudioPool.length < Os.html5PoolSize;) {
-         const ss = new Audio;
-         ss._unlocked = !0, Os._releaseHtml5Audio(ss)
-       }
-       for (const Cs of Os._howls)
-         if (!Cs._webAudio)
-           for (const ts of Cs._getSoundIds()) {
-             var ss;
-             const ks = null === (ss = Cs._soundById(ts)) || void 0 === ss ? void 0 : ss._node;
-             ks && !ks._unlocked && (ks._unlocked = !0, ks.load())
+     function rb(bb) {
+       return (0, Hb.H)(bb).toFixed(1)
+     }
+ 
+     function fb(bb, Lb) {
+       return `camera set by ${Sb.get(bb[Lb+1])}: heading ${`${rb(bb[Lb+2])} -> ${rb(bb[Lb+4])}`} deg, pitch ${`${rb(bb[Lb+3])} -> ${rb(bb[Lb+5])}`} deg, at ${bb[Lb].toFixed(1)} ms`
+     }
+     var mb = Qb(39730);
+     const Ab = 2;
+ 
+     function Fb(bb) {
+       return Number.isFinite(bb) ? String(Math.round(10 * bb) / 10) : String(bb)
+     }
+ 
+     function wb(bb) {
+       return Number.isFinite(bb) ? bb.toFixed(1) : String(bb)
+ ... (42 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L66-L74` → after: `L258-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L258-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/120.js#L258-L300) · [Before (L66-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/120.js#L66-L74)

```diff
-     }
-     Os._setup = function() {
-       if (null === Hs || void 0 === Hs || Hs.call(this), Os.ctx && Os.masterGain && fs.length > 0) {
-         const Cs = fs;
-         fs = [];
-         for (const ts of Cs) try {
-           ts()
-         } catch (ss) {
-           console.error("Audio output waiter failed", ss)
+           kb.looked++, Number.isFinite(Vb) && (kb.dtMin = Math.min(kb.dtMin, Vb), kb.dtMax = Math.max(kb.dtMax, Vb), kb.dtSum += Vb, Vb > 0 && (kb.peakRate = Math.max(kb.peakRate, Math.hypot(rb, fb) / Vb))), kb.raw[0] += Hb, kb.raw[1] += Sb, 0 === Hb && 0 === Sb || kb.rawFrames++ … [truncated]
+           const ib = Math.abs(Hb) > Tb || Math.abs(Sb) > Tb,
+             ab = `raw (${Fb(Hb)}, ${Fb(Sb)}) over ${wb(Vb)} ms, limit ${Fb(Tb)}, filter v (${Xb.toFixed(3)}, ${Gb.toFixed(3)}) px/ms, at ${wb(Yb)} ms`;
+           Ab === mb.j.S_ ? (kb.S_++, bb.outlier(`spike put right: ${ab} -> turned (${Fb(rb)}, ${Fb(fb)})`)) : ib ? (kb.pastLimit++, bb.outlier(`kept past limit: ${ab}`)) : Vb > 50 && (kb.longFrames++, bb.remote || bb.outlier(`long frame: ${ab}, turned in full`))
+         }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = bb => {
+           this.pointerType = bb.pointerType, this.pointerMoved = "pointermove" === bb.type
+         }, this.onMouseMove = bb => {
+           var Lb;
+           const Qb = null !== document.pointerLockElement;
+           if (mb.k.mouseMove(bb, Qb), !this.topicOn) return;
+           const Yb = this.tally,
+             {
+               movementX: Vb,
+               movementY: Hb
+             } = bb;
+           Yb.events++, Yb.pointers.set(this.pointerType, (null !== (Lb = Yb.pointers.get(this.pointerType)) && void 0 !== Lb ? Lb : 0) + 1);
+ ... (27 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L77-L116` → after: `L303-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L303-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/120.js#L303-L356) · [Before (L77-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/120.js#L77-L116)

```diff
-     }, (0, Ps.k)() && (Os._unlockAudio = () => {
-       const ss = Os.ctx;
-       if (Os._audioUnlocked || !ss) return;
-       Os.autoUnlock = !1;
-       const Cs = ss.createBuffer(1, 1, 22050);
-       Os._scratchBuffer = Cs;
-       const ts = new AbortController;
-       let ks = "afterPaint";
-       const os = () => {
-           var ks;
-           if (Os._audioUnlocked) return;
-           null === (ks = Os._autoResume) || void 0 === ks || ks.call(Os);
-           const os = ss.createBufferSource();
-           os.buffer = Cs, os.connect(ss.destination), os.start(0), ss.resume().catch((() => {})), os.onended = () => {
-             os.disconnect(0), Os._audioUnlocked = !0, ts.abort();
-             for (const ss of Os._howls) ss._emit("unlock")
- ... (24 more removed lines; see GitHub link above)
+       start(bb, Lb) {
+         if (mb.k.start(bb, null !== document.pointerLockElement), this.takes = Lb, this.topicOn) {
+           const {
+             screen: Lb
+           } = window;
+           (0, Vb.j)("look", `start: ${bb} client, dpr ${window.devicePixelRatio}, screen ${Lb.width}x${Lb.height}, pointer lock ${document.pointerLockElement?"zA":"free"}`)
+         }
+         if (!this.started) {
+           if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
+               capture: !0,
+               passive: !0
+             }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilityc … [truncated]
+             for (const bb of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(bb, this.onPointer, {
+               capture: !0,
+               passive: !0
+             });
+ ... (38 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L118-L148` → after: `L358-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L358-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/120.js#L358-L360) · [Before (L118-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/120.js#L118-L148)

```diff
-     function As() {
-       Ss();
-       const {
-         ctx: ss,
-         masterGain: Cs
-       } = Os;
-       return ss && Cs ? {
-         ctx: ss,
-         destination: Cs,
-         holdAwake: ss => {
-           var Cs, ts;
-           (ws += ss ? 1 : -1, ss) ? null === (Cs = Os._autoResume) || void 0 === Cs || Cs.call(Os): null === (ts = Os._autoSuspend) || void 0 === ts || ts.call(Os)
-         },
-         sleep: () => {
-           var Cs;
-           if (ws > 0 || "suspending" === Os.state || "running" !== ss.state) return;
- ... (15 more removed lines; see GitHub link above)
+     function kb(bb) {
+       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       return Tb ??= new Gb, Tb.start(bb, Lb), Tb.record
```

#### 8. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L153-L155` → after: `L365-L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L365-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/120.js#L365-L968) · [Before (L153-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/120.js#L153-L155)

```diff
-       (Os.volume(), Os.ctx && Os.autoUnlock) && (null === (ss = Os._unlockAudio) || void 0 === ss || ss.call(Os))
-     }
-     Xs && (Os._autoSuspend = () => ws > 0 ? os.Howler : Xs())
+       null === (bb = Tb) || void 0 === bb || bb.endTake()
+     }
+ 
+     function ab() {
+       var bb;
+       null === (bb = Tb) || void 0 === bb || bb.droppedCopy()
+     }
+     async function lb(bb) {
+       var Lb;
+       null === (Lb = Tb) || void 0 === Lb || Lb.takeRecords();
+       const {
+         clientHintsRead: Yb,
+         debugDeviceLines: Vb
+       } = await Qb.e(38).then((() => Qb(36545)));
+       await Yb, mb.k.save({
+         ...bb,
+ ... (588 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/121.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/121.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a)

#### 1. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/121.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/121.js#L2)

```diff
- export const ids = [120, 121];
+ export const ids = [121];
```

#### 2. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/121.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/121.js#L4)

```diff
-   39399: (ss, Cs, ts) => {
+   54649: (bb, Lb, Qb) => {
```

#### 3. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6-L7` → after: `L6-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/121.js#L6-L133) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/121.js#L6-L7)

```diff
-       countDecodesAs: () => xs,
-       decodedAudio: () => Ds
+       CLASSIC_MAX_PLAYERS: () => jb.b,
+       DOCS_AGENT_PART_CHARS: () => hL.e,
+       DOCS_LLMS_FULL_TXT_PATH: () => hL.g,
+       DOCS_LLMS_TXT_PATH: () => hL.h,
+       DOCS_LLMS_TXT_URL: () => hL.k,
+       ROOT_LLMS_TXT_PATH: () => hL.l,
+       allGamemodeSettings: () => Yb.d,
+       arcadeModeStaticConfig: () => Tb.b,
+       arenaStaticConfig: () => SL,
+       backroomsStaticConfig: () => HL.b,
+       battleBoxStaticConfig: () => AL,
+       bedwarsStaticConfig: () => pb.d,
+       bloxdAggregatorConfig: () => rb.d,
+       bloxdPreprodAggregatorConfig: () => fb.c,
+       bloxdStagingAggregatorConfig: () => mb.c,
+       bridgeBattleStaticConfig: () => Cb.d,
+ ... (112 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L9-L13` → after: `L135-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L135-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/121.js#L135-L189) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/121.js#L9-L13)

```diff
-     var ks = ts(4763),
-       os = ts(6727);
-     const Es = os.Howler,
-       Ps = new Map;
-     let Os = 0;
+     var Yb = Qb(127),
+       Vb = Qb(39933),
+       Hb = Qb(1353),
+       Sb = Qb(1374),
+       rb = Qb(1344),
+       fb = Qb(1334),
+       mb = Qb(1341),
+       Ab = Qb(1326),
+       Fb = Qb(1319),
+       wb = Qb(142),
+       Xb = Qb(172),
+       Gb = Qb(145),
+       Tb = Qb(153),
+       kb = Qb(161),
+       ib = Qb(164),
+       ab = Qb(177),
+ ... (39 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L15-L19` → after: `L191-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L191-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/121.js#L191-L481) · [Before (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/121.js#L15-L19)

```diff
-         song: 0,
-         sound: 0
-       },
-       hs = new WeakMap,
-       ps = new WeakSet;
+         type: "Arena",
+         title: "Battle Arena",
+         description: "Fight for glory in a 2v2v2v2v2v2v2v2 arena!",
+         smallPicture: "battle_arena",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+       },
+       rL = {
+         type: "Arena",
+         title: "Goldrush",
+         description: "Who is the best miner?\nMine gold and deposit it at your spawn, but beware of others killing you",
+ ... (275 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L22-L29` → after: `L484-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L484-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/121.js#L484-L492) · [Before (L22-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/121.js#L22-L29)

```diff
-       return hs.set(ss, Cs), ss
-     }
- 
-     function Ds() {
-       return {
-         bytes: Os,
-         songsDecoded: zs.song,
-         soundsDecoded: zs.sound
+       return `/docs/${mb(bb)}/${Lb+1}.md`
+     }
+     const wb = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;
+ 
+     function Xb(bb) {
+       const Lb = wb.exec(bb);
+       return null === Lb ? null : {
+         name: Lb[1],
+         part: void 0 === Lb[2] ? null : Number(Lb[2])
```

#### 7. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L32-L74` → after: `L495-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L495-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/121.js#L495-L505) · [Before (L32-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/121.js#L32-L74)

```diff
- 
-     function qs(ss) {
-       if (ps.has(ss)) return;
-       ps.add(ss);
-       const Cs = 1 === ss.decodeAudioData.length,
-         ts = ss.decodeAudioData.bind(ss);
-       ss.decodeAudioData = (ss, ks, os) => {
-         const ps = ss => {
-           const Cs = Es._howls.filter((ss => "loaded" !== ss._state));
-           try {
-             null === ks || void 0 === ks || ks(ss)
-           } finally {
-             const ts = Cs.find((ss => "loaded" === ss._state));
-             void 0 !== ts && "string" === typeof ts._src && function(ss, Cs, ts) {
-               var ks;
-               Os += ts - (null !== (ks = Ps.get(Cs)) && void 0 !== ks ? ks : 0), Ps.set(Cs, ts);
- ... (27 more removed lines; see GitHub link above)
+     const Gb = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;
+ 
+     function Tb(bb) {
+       const Lb = Gb.exec(bb);
+       if (null === Lb) return null;
+       const [, Qb = "", Yb] = Lb;
+       return void 0 === Yb ? Ab(Qb) : Fb(Qb, Number(Yb) - 1)
+     }
+ 
+     function kb(bb) {
+       return `/docsHtml/${mb(bb)}.html`
```

#### 8. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L77-L84` → after: `L508-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L508-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/121.js#L508-L510) · [Before (L77-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/121.js#L77-L84)

```diff
-   6727: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       Howl: () => os.Howl,
-       Howler: () => os.Howler,
-       howlerOutput: () => zs,
-       musicOutput: () => As,
-       readyAudioContext: () => Ss,
-       whenAudioOutput: () => Ts
+   39933: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Vb
```

#### 9. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L86-L92` → after: `L512-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L512-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/121.js#L512-L514) · [Before (L86-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/121.js#L86-L92)

```diff
-     var ks, os = ts(6731),
-       Es = ts(5368),
-       Ps = ts(6144);
-     const Os = os.Howler,
-       zs = Os;
- 
-     function hs() {
+     var Yb = Qb(127);
+ 
+     function Vb(bb) {
```

#### 10. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L94-L228` → after: `L516-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/121.js#L516-L517) · [Before (L94-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/121.js#L94-L228)

```diff
-       if (Os.ctx || !Os.usingWebAudio || "undefined" === typeof AudioContext || !(0, Ps.k)()) return;
-       const ts = navigator.audioSession;
-       let ks;
-       "auto" === (null === ts || void 0 === ts ? void 0 : ts.type) && (ts.type = "ambient");
-       try {
-         ks = new AudioContext({
-           sampleRate: 44100
-         })
-       } catch {
-         return
-       }
-       const os = ks.createGain();
-       os.gain.setValueAtTime(Os._muted ? 0 : null !== (ss = Os._volume) && void 0 !== ss ? ss : 1, ks.currentTime), os.connect(ks.destination), Os.ctx = ks, Os.masterGain = os, null === (Cs = Os._setup) || void 0 === Cs || Cs.call(Os)
-     }
-     Os._mobileUnloaded = !0;
-     const ps = Os.volume.bind(os.Howler);
- ... (119 more removed lines; see GitHub link above)
+       return null !== (Lb = null === (Qb = (0, Yb.n)(bb)) || void 0 === Qb ? void 0 : Qb.defaultListedVariation) && void 0 !== Lb ? Lb : bb
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/122.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/122.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260)

#### 1. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/122.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/122.js#L2)

```diff
- export const ids = [120, 121, 122];
+ export const ids = [122];
```

#### 2. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L4-L90` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/122.js#L4) · [Before (L4-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/122.js#L4-L90)

```diff
-   39399: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       countDecodesAs: () => xs,
-       decodedAudio: () => Ds
-     });
-     var ks = ts(4763),
-       os = ts(6727);
-     const Es = os.Howler,
-       Ps = new Map;
-     let Os = 0;
-     const zs = {
-         song: 0,
-         sound: 0
-       },
-       hs = new WeakMap,
-       ps = new WeakSet;
- ... (71 more removed lines; see GitHub link above)
+   6887: (bb, Lb, Qb) => {
```

#### 3. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L99-L101` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/122.js#L15-L17) · [Before (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/122.js#L99-L101)

```diff
-     var ks, os = ts(6731),
-       Es = ts(5368),
-       Ps = ts(6144);
+     var Yb, Vb = Qb(6896),
+       Hb = Qb(5503),
+       Sb = Qb(6276);
```

#### 4. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L107` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/122.js#L23) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/122.js#L107)

```diff
-       if (Os.ctx || !Os.usingWebAudio || "undefined" === typeof AudioContext || !(0, Ps.k)()) return;
+       if (rb.ctx || !rb.usingWebAudio || "undefined" === typeof AudioContext || !(0, Sb.g)()) return;
```

#### 5. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L119` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/122.js#L35) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/122.js#L119)

```diff
-       os.gain.setValueAtTime(Os._muted ? 0 : null !== (ss = Os._volume) && void 0 !== ss ? ss : 1, ks.currentTime), os.connect(ks.destination), Os.ctx = ks, Os.masterGain = os, null === (Cs = Os._setup) || void 0 === Cs || Cs.call(Os)
+       Vb.gain.setValueAtTime(rb._muted ? 0 : null !== (bb = rb._volume) && void 0 !== bb ? bb : 1, Yb.currentTime), Vb.connect(Yb.destination), rb.ctx = Yb, rb.masterGain = Vb, null === (Lb = rb._setup) || void 0 === Lb || Lb.call(rb)
```

#### 6. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L163` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/122.js#L79) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/122.js#L163)

```diff
-     }, (0, Ps.k)() && (Os._unlockAudio = () => {
+     }, (0, Sb.g)() && (rb._unlockAudio = () => {
```

#### 7. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L188` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/122.js#L104) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/122.js#L188)

```diff
-           } else "afterPaint" === ks && (ks = "queued", (0, Es.b)(Cs.timeStamp, (() => {
+           } else "afterPaint" === Yb && (Yb = "queued", (0, Hb.e)(Lb.timeStamp, (() => {
```

#### 8. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L196` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/122.js#L112) · [Before (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/122.js#L196)

```diff
-       for (const Es of Ps.c) document.addEventListener(Es, hs, {
+       for (const Hb of Sb.b) document.addEventListener(Hb, mb, {
```

#### 9. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L220` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/122.js#L136) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/122.js#L220)

```diff
-           Os._suspendTimer && (clearTimeout(Os._suspendTimer), Os._suspendTimer = null), null === (Cs = Os._autoSuspend) || void 0 === Cs || Cs.call(Os);
+           sb(), null === (Lb = rb._autoSuspend) || void 0 === Lb || Lb.call(rb);
```

#### 10. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L230-L233` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/122.js#L146) · [Before (L230-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/122.js#L230-L233)

```diff
-         wake: () => {
-           var Cs;
-           "running" !== ss.state && (null === (Cs = Os._autoResume) || void 0 === Cs || Cs.call(Os), ss.resume().catch((() => {})))
-         }
+         wake: xb
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/123.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/123.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496)

#### 1. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/123.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/123.js#L3)

```diff
- export const ids = [123];
+ export const ids = [122, 123];
```

#### 2. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L5-L68` → after: `L4-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L4-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/123.js#L4-L40) · [Before (L5-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/123.js#L5-L68)

```diff
-   6731: (ss, Cs, ts) => {
-     var ks;
-     ! function() {
-       var os = function() {
-         this.init()
-       };
-       os.prototype = {
-         init: function() {
-           var ss = this || Es;
-           return ss._counter = 1e3, ss._html5AudioPool = [], ss.html5PoolSize = 10, ss._codecs = {}, ss._howls = [], ss._muted = !1, ss._volume = 1, ss._canPlayEvent = "canplaythrough", ss._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, s … [truncated]
-         },
-         volume: function(ss) {
-           var Cs = this || Es;
-           if (ss = parseFloat(ss), Cs.ctx || qs(), "undefined" !== typeof ss && ss >= 0 && ss <= 1) {
-             if (Cs._volume = ss, Cs._muted) return Cs;
-             Cs.usingWebAudio && Cs.masterGain.gain.setValueAtTime(ss, Es.ctx.currentTime);
- ... (48 more removed lines; see GitHub link above)
+   39772: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       countDecodesAs: () => Fb,
+       decodedAudio: () => wb
+     });
+     var Yb = Qb(5095),
+       Vb = Qb(6887);
+     const Hb = Vb.Howler,
+       Sb = new Map;
+     let rb = 0;
+     const fb = {
+         song: 0,
+         sound: 0
+       },
+       mb = new WeakMap,
+       Ab = new WeakSet;
+ ... (21 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L70-L561` → after: `L42-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L42-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/123.js#L42-L50) · [Before (L70-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/123.js#L70-L561)

```diff
-             Cs = "undefined" !== typeof Audio ? new Audio : null
-           } catch (ps) {
-             return ss
-           }
-           if (!Cs || "function" !== typeof Cs.canPlayType) return ss;
-           var ts = Cs.canPlayType("audio/mpeg;").replace(/^no$/, ""),
-             ks = ss._navigator ? ss._navigator.userAgent : "",
-             os = ks.match(/OPR\/([0-6].)/g),
-             Ps = os && parseInt(os[0].split("/")[1], 10) < 33,
-             Os = -1 !== ks.indexOf("Safari") && -1 === ks.indexOf("Chrome"),
-             zs = ks.match(/Version\/(.*?) /),
-             hs = Os && zs && parseInt(zs[1], 10) < 15;
-           return ss._codecs = {
-             mp3: !(Ps || !ts && !Cs.canPlayType("audio/mp3;").replace(/^no$/, "")),
-             mpeg: !!ts,
-             opus: !!Cs.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
- ... (476 more removed lines; see GitHub link above)
+             null === Yb || void 0 === Yb || Yb(bb)
+           } finally {
+             const Qb = Lb.find((bb => "loaded" === bb._state));
+             void 0 !== Qb && "string" === typeof Qb._src && function(bb, Lb, Qb) {
+               var Yb;
+               rb += Qb - (null !== (Yb = Sb.get(Lb)) && void 0 !== Yb ? Yb : 0), Sb.set(Lb, Qb);
+               const Vb = mb.get(bb);
+               void 0 !== Vb && fb[Vb]++
+             }(Qb, Qb._src, bb.length * bb.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
```

#### 4. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L730-L887` → after: `L54-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L54-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/123.js#L54-L149) · [Before (L730-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/123.js#L730-L887)

```diff
-       void 0 === (ks = function() {
-         return {
-           Howler: Es,
-           Howl: Ps
-         }
-       }.apply(Cs, [])) || (ss.exports = ks), Cs.Howler = Es, Cs.Howl = Ps, "undefined" !== typeof ts.g ? (ts.g.HowlerGlobal = os, ts.g.Howler = Es, ts.g.Howl = Ps, ts.g.Sound = Os) : "undefined" !== typeof window && (window.HowlerGlobal = os, window.Howler = Es, window.Howl = Ps, … [truncated]
-     }(),
-     function() {
-       var ss;
-       HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(ss) {
-         var Cs = this;
-         if (!Cs.ctx || !Cs.ctx.listener) return Cs;
-         for (var ts = Cs._howls.length - 1; ts >= 0; ts--) Cs._howls[ts].stereo(ss);
-         return Cs
-       }, HowlerGlobal.prototype.pos = function(ss, Cs, ts) {
-         var ks = this;
- ... (142 more removed lines; see GitHub link above)
+         if (!Lb) return Qb(bb, Ab, Vb);
+         const Fb = Qb(bb).then(Ab);
+         return Fb.catch((bb => {
+           null === Vb || void 0 === Vb || Vb(bb)
+         })), Fb
+       }
+     }(0, Yb.g)(wb);
+     const Gb = Vb.Howl.prototype,
+       Tb = Gb.init;
+     Gb.init = function(bb) {
+       return Vb.Howler.volume(), Hb.ctx && Xb(Hb.ctx), Tb.call(this, bb)
+     };
+     const kb = Gb.unload;
+     Gb.unload = function() {
+       const bb = this._src,
+         Lb = kb.call(this);
+ ... (80 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L893` → after: `L152-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L152-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/123.js#L152-L250) · [Before (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/123.js#L893)

```diff
-     }()
+     }, (0, Sb.g)() && (rb._unlockAudio = () => {
+       const bb = rb.ctx;
+       if (rb._audioUnlocked || !bb) return;
+       rb.autoUnlock = !1;
+       const Lb = bb.createBuffer(1, 1, 22050);
+       rb._scratchBuffer = Lb;
+       const Qb = new AbortController;
+       let Yb = "afterPaint";
+       const Vb = () => {
+           var Yb;
+           if (rb._audioUnlocked) return;
+           null === (Yb = rb._autoResume) || void 0 === Yb || Yb.call(rb);
+           const Vb = bb.createBufferSource();
+           Vb.buffer = Lb, Vb.connect(bb.destination), Vb.start(0), bb.resume().catch((() => {})), Vb.onended = () => {
+             Vb.disconnect(0), rb._audioUnlocked = !0, Qb.abort();
+             for (const bb of rb._howls) bb._emit("unlock")
+ ... (83 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/124.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/124.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c)

#### 1. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/124.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/124.js#L2)

```diff
- export const ids = [124];
+ export const ids = [122, 123, 124];
```

#### 2. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/124.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/124.js#L4)

```diff
-   6748: (ss, Cs, ts) => {
+   39772: (bb, Lb, Qb) => {
```

#### 3. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L6-L39` → after: `L6-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L6-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/124.js#L6-L281) · [Before (L6-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/124.js#L6-L39)

```diff
-       default: () => As
-     });
-     var ks = ts(1853),
-       os = ts(49),
-       Es = ts(1428),
-       Ps = ts(1343),
-       Os = ts(1334),
-       zs = ts(2568),
-       hs = ts(1839),
-       ps = ts(1778),
-       xs = ts(1331),
-       Ds = ts(12),
-       qs = ts(1766),
-       fs = ts(1679),
-       Hs = ts(4155),
-       Ts = ts(1870),
- ... (18 more removed lines; see GitHub link above)
+       countDecodesAs: () => Fb,
+       decodedAudio: () => wb
+     });
+     var Yb = Qb(5095),
+       Vb = Qb(6887);
+     const Hb = Vb.Howler,
+       Sb = new Map;
+     let rb = 0;
+     const fb = {
+         song: 0,
+         sound: 0
+       },
+       mb = new WeakMap,
+       Ab = new WeakSet;
+ 
+     function Fb(bb, Lb) {
+ ... (260 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L41-L42` → after: `L283-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L283-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/124.js#L283-L450) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/124.js#L41-L42)

```diff
- 
-     function As() {
+       rb(0)
+     }
+     Qb.d(Lb, {
+       d: () => Yb
+     })
+   },
+   39785: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Yb
+     });
+     const Yb = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
+   },
+   39821: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Hb,
+       d: () => rb,
+ ... (152 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L44-L57` → after: `L452-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L452-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/124.js#L452-L503) · [Before (L44-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/124.js#L44-L57)

```diff
-         t: ss
-       } = (0, Es.F)(), Cs = (0, hs.useNavigatePreserveSearch)(), ts = (0, ks.r)(), {
-         isUserContextUpdating: As
-       } = (0, Ps.b)(), Ss = (0, zs.e)("studio"), us = (0, Os.k)(), ns = (vs = ts.pathname).startsWith(Ts.t) ? null : vs.startsWith(Xs.docs) ? "docs" : vs.startsWith(Xs.leaderboard) ? "leaderboard" : "myGames";
-       var vs;
-       const ls = function(ss) {
-         return ss.startsWith(Ts.t) ? {
-           title: "studio:backToStudio",
-           icon: "arrow-left",
-           to: Xs.myGames
-         } : {
-           title: "studio:leaveStudio",
-           icon: "left-from-bracket",
-           to: "/"
+         hz: Vb,
+         dry: fb,
+         wet: mb
+       } = Hb[Qb], Ab = bb.createBiquadFilter();
+       Ab.type = "lowpass", Ab.frequency.value = Vb;
+       const Fb = bb.createGain();
+       if (Fb.gain.value = fb, Ab.connect(Fb).connect(Lb), mb > 0) {
+         const Qb = bb.createConvolver();
+         Qb.buffer = function(bb) {
+           const Lb = Math.round(Sb * bb.sampleRate),
+             Qb = bb.createBuffer(2, Lb, bb.sampleRate);
+           for (let Yb = 0; Yb < 2; Yb++) {
+             const bb = Qb.getChannelData(Yb);
+             for (let Qb = 0; Qb < Lb; Qb++) bb[Qb] = (2 * Math.random() - 1) * (1 - Qb / Lb) ** 3
+           }
+           return Qb
+ ... (36 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L59-L111` → after: `L505-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L505-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/124.js#L505-L673) · [Before (L59-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/124.js#L59-L111)

```diff
-       }(ts.pathname);
-       return (0, os.useEffect)((() => {
-         Ds.c.set({
-           gameState: "studio",
-           openEverythingMenuName: null
-         })
-       }), []), (0, Ms.jsxs)("div", {
-         className: "StudioLayout AnimFadeIn",
-         children: [Ss && (0, Ms.jsx)("aside", {
-           className: "StudioLayoutLeft",
-           children: (0, Ms.jsx)(Hs.d, {})
-         }), (0, Ms.jsxs)("div", {
-           className: "StudioLayoutRight",
-           children: [(0, Ms.jsxs)("div", {
-             className: "StudioTop",
-             children: [(0, Ms.jsx)(xs.b, {
- ... (37 more removed lines; see GitHub link above)
+         return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, bb)) && (this.voices.push(bb), !0)
+       }
+       dropLeastWorth(bb, Lb) {
+         let Qb = null,
+           Yb = 1 / 0;
+         for (const Vb of bb) {
+           if (!Vb.canStop()) continue;
+           const bb = Hb(Vb, Lb.startMs);
+           bb < Yb && (Qb = Vb, Yb = bb)
+         }
+         return !(!Qb || Lb.loudness < Yb) && (this.voices.splice(this.voices.indexOf(Qb), 1), Qb.stop(), !0)
+       }
+     }
+   },
+   39815: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+ ... (153 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/125.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/125.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c)

#### 1. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/125.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/125.js#L2)

```diff
- export const ids = [125];
+ export const ids = [122, 125];
```

#### 2. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/125.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/125.js#L4-L6)

```diff
-   6763: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Ds
+   39894: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       recoverAudio: () => rb
```

#### 3. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L8-L16` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/125.js#L8-L11) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/125.js#L8-L16)

```diff
-     var ks = ts(1325),
-       os = ts.n(ks),
-       Es = ts(1679),
-       Ps = ts(1778),
-       Os = ts(5448),
-       zs = ts(763),
-       hs = ts(4445),
-       ps = ts(5469),
-       xs = ts(1516);
+     var Yb = Qb(5503),
+       Vb = Qb(6887),
+       Hb = Qb(6276);
+     let Sb = null;
```

#### 4. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L19-L20` → after: `L14-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L14-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/125.js#L14-L154) · [Before (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/125.js#L19-L20)

```diff
-       let {
-         game: Cs
+       var Lb;
+       const Qb = Vb.howlerOutput.ctx;
+       if (!Qb) return;
+       if (null === (Lb = Sb) || void 0 === Lb || Lb.abort(), Sb = null, "hidden" !== document.visibilityState && ("running" === Qb.state ? (0, Vb.howlerResumed)() : (0, Vb.resumeHowler)(), bb()), "running" === Qb.state) return;
+       const rb = new AbortController;
+       Sb = rb;
+       const fb = bb => {
+         "running" !== Qb.state ? (0, Yb.e)(bb.timeStamp, Vb.resumeHowler) : rb.abort()
+       };
+       for (const Yb of Hb.c) document.addEventListener(Yb, fb, {
+         capture: !0,
+         signal: rb.signal
+       });
+       Qb.addEventListener("statechange", (() => {
+         "running" === Qb.state && rb.abort()
+       }), {
+ ... (125 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L22-L304` → after: `L156-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L156-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/125.js#L156-L208) · [Before (L22-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/125.js#L22-L304)

```diff
-       const ts = (0, zs.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         ks = (0, hs.f)(Cs, ts),
-         Ds = (0, Os.f)(ks),
-         qs = void 0 !== Ds.blurhash;
-       return (0, xs.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [Ds.isLoading && !qs && (0, xs.jsx)(Ps.b, {
-           loaderType: "Secondary"
-         }), !Ds.failed && (null !== Ds.src || qs) && (0, xs.jsx)("div", {
-           className: os()("SchematicImage", ps.l, {
-             SchematicImageFadeIn: Ds.fadeIn && !qs
-           }),
-           style: (0, ps.i)(Ds),
-           children: (0, xs.jsx)(ps.e, {
-             image: Ds
-           })
- ... (267 more removed lines; see GitHub link above)
+       return bb && Lb ? {
+         ctx: bb,
+         destination: Lb,
+         holdAwake: bb => {
+           var Lb, Qb;
+           (ab += bb ? 1 : -1, bb) ? null === (Lb = rb._autoResume) || void 0 === Lb || Lb.call(rb): null === (Qb = rb._autoSuspend) || void 0 === Qb || Qb.call(rb)
+         },
+         sleep: () => {
+           var Lb;
+           if (ab > 0 || "suspending" === rb.state || "running" !== bb.state) return;
+           sb(), null === (Lb = rb._autoSuspend) || void 0 === Lb || Lb.call(rb);
+           const Qb = rb._suspendTimer;
+           if (null === Qb || void 0 === Qb) return;
+           clearTimeout(Qb), rb._suspendTimer = null, rb.state = "suspending";
+           const Yb = () => {
+             var bb, Lb;
+ ... (37 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/126.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/126.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b)

#### 1. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L4-L94` → after: `L5-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L5-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/126.js#L5-L9) · [Before (L4-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/126.js#L4-L94)

```diff
-   6763: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Ds
-     });
-     var ks = ts(1325),
-       os = ts.n(ks),
-       Es = ts(1679),
-       Ps = ts(1778),
-       Os = ts(5448),
-       zs = ts(763),
-       hs = ts(4445),
-       ps = ts(5469),
-       xs = ts(1516);
- 
-     function Ds(ss) {
-       let {
- ... (75 more removed lines; see GitHub link above)
+   6896: (bb, Lb, Qb) => {
+     var Yb;
+     ! function() {
+       var Vb = function() {
+         this.init()
```

#### 2. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L96-L191` → after: `L11-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L11-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/126.js#L11-L163) · [Before (L96-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/126.js#L96-L191)

```diff
- 
-     function Rs(ss) {
-       let {
-         position: Cs
-       } = ss;
-       const ts = vs.b[Cs];
-       return (0, Vs.jsxs)("td", {
-         className: Es()("StudioLeaderboardPosition", {
-           StudioLeaderboardTopPosition: void 0 !== ts,
-           [`StudioLeaderboardTopPosition${Cs}`]: void 0 !== ts
-         }),
-         children: [void 0 !== ts && (0, Vs.jsx)("img", {
-           className: "StudioLeaderboardPositionItem",
-           src: ts,
-           alt: ""
-         }), Cs]
- ... (80 more removed lines; see GitHub link above)
+       Vb.prototype = {
+         init: function() {
+           var bb = this || Hb;
+           return bb._counter = 1e3, bb._html5AudioPool = [], bb.html5PoolSize = 10, bb._codecs = {}, bb._howls = [], bb._muted = !1, bb._volume = 1, bb._canPlayEvent = "canplaythrough", bb._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, b … [truncated]
+         },
+         volume: function(bb) {
+           var Lb = this || Hb;
+           if (bb = parseFloat(bb), Lb.ctx || Xb(), "undefined" !== typeof bb && bb >= 0 && bb <= 1) {
+             if (Lb._volume = bb, Lb._muted) return Lb;
+             Lb.usingWebAudio && Lb.masterGain.gain.setValueAtTime(bb, Hb.ctx.currentTime);
+             for (var Qb = 0; Qb < Lb._howls.length; Qb++)
+               if (!Lb._howls[Qb]._webAudio)
+                 for (var Yb = Lb._howls[Qb]._getSoundIds(), Vb = 0; Vb < Yb.length; Vb++) {
+                   var Sb = Lb._howls[Qb]._soundById(Yb[Vb]);
+                   Sb && Sb._node && (Sb._node.volume = Sb._volume * bb)
+                 }
+ ... (137 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L193-L205` → after: `L165-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L165-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/126.js#L165-L206) · [Before (L193-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/126.js#L193-L205)

```diff
-       }), [vs, ms, sC, rs, Zs, Es]);
-       const CC = null !== (ss = null === Qs || void 0 === Qs ? void 0 : Qs.results) && void 0 !== ss ? ss : null,
-         tC = function(ss, Cs, ts) {
-           const [os, Es] = (0, ks.useState)({}), Ps = ts ? (null !== ss && void 0 !== ss ? ss : []).flatMap((ss => "firstPartyGame" === ss.type ? [(0, Os.f)(ss.gameNameWithVariation, !0)] : [])).join(",") : "", zs = (0, ks.useMemo)((() => "" === Ps ? [] : Ps.split(",")), [Ps]);
-           return (0, ks.useEffect)((() => {
-             if (0 === zs.length) return void Es({});
-             let ss = !1;
-             return xs.e.getGamesByAnalyticsIds(Cs, zs).then((Cs => {
-               ss || Es(Cs)
-             })).catch((ss => {
-               console.error("Failed to load first party discoverability for the studio leaderboard", ss)
-             })), () => {
-               ss = !0
+       };
+       var Hb = new Vb,
+         Sb = function(bb) {
+           bb.src && 0 !== bb.src.length ? this.init(bb) : console.error("An array of source files must be passed with any new Howl.")
+         };
+       Sb.prototype = {
+         init: function(bb) {
+           var Lb = this;
+           return Hb.ctx || Xb(), Lb._autoplay = bb.autoplay || !1, Lb._format = "string" !== typeof bb.format ? bb.format : [bb.format], Lb._html5 = bb.html5 || !1, Lb._muted = bb.mute || !1, Lb._loop = bb.loop || !1, Lb._pool = bb.pool || 5, Lb._preload = "boolean" !== typeof bb … [truncated]
+             method: bb.xhr && bb.xhr.method ? bb.xhr.method : "GET",
+             headers: bb.xhr && bb.xhr.headers ? bb.xhr.headers : null,
+             withCredentials: !(!bb.xhr || !bb.xhr.withCredentials) && bb.xhr.withCredentials
+           }, Lb._duration = 0, Lb._state = "unloaded", Lb._sounds = [], Lb._endTimers = {}, Lb._queue = [], Lb._playLock = !1, Lb._onend = bb.onend ? [{
+             AF: bb.onend
+           }] : [], Lb._onfade = bb.onfade ? [{
+             AF: bb.onfade
+ ... (26 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L207-L227` → after: `L208-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L208-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/126.js#L208-L227) · [Before (L207-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/126.js#L207-L227)

```diff
-           }), [zs, Cs]), os
-         }(CC, Es, Ns),
-         kC = null !== CC ? function(ss, Cs, ts, ks, os) {
-           return ss.map(((ss, Es) => {
-             var Ps;
-             const zs = ks + Es + 1;
-             if ("customGame" === ss.type) {
-               const Cs = ss.preview;
-               return {
-                 key: Cs.schematicId,
-                 position: zs,
-                 thumbnail: (0, Vs.jsx)(fs.c, {
-                   game: Cs
-                 }),
-                 name: Cs.name,
-                 owner: ss.owner,
- ... (5 more removed lines; see GitHub link above)
+           }), Lb._preload && "none" !== Lb._preload && Lb.load(), Lb
+         },
+         load: function() {
+           var bb = this,
+             Lb = null;
+           if (Hb.noAudio) bb._emit("loaderror", null, "No audio support.");
+           else {
+             "string" === typeof bb._src && (bb._src = [bb._src]);
+             for (var Qb = 0; Qb < bb._src.length; Qb++) {
+               var Yb, Vb;
+               if (bb._format && bb._format[Qb]) Yb = bb._format[Qb];
+               else {
+                 if ("string" !== typeof(Vb = bb._src[Qb])) {
+                   bb._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
+                   continue
+                 }(Yb = /^data:audio\/([^;,]+);/i.exec(Vb)) || (Yb = /\.([^.]+)$/.exec(Vb.split("?", 1)[0])), Yb && (Yb = Yb[1].toLowerCase())
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L230-L244` → after: `L230-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L230-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/126.js#L230-L242) · [Before (L230-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/126.js#L230-L244)

```diff
-             const hs = ss.gameNameWithVariation,
-               ps = (0, Os.f)(hs, !0);
-             return {
-               key: hs,
-               position: zs,
-               thumbnail: (0, Vs.jsx)(ns.d, {
-                 game: hs
-               }),
-               name: (0, ls.o)(hs, os),
-               owner: null,
-               category: (0, ls.f)(hs),
-               ccu: (0, us.d)(hs, Cs),
-               favourites: null,
-               discoverability: null !== (Ps = ts[ps]) && void 0 !== Ps ? Ps : null,
-               url: (0, ls.q)(ps)
+             if (Lb) return bb._src = Lb, bb._state = "loading", "https:" === window.location.protocol && "http:" === Lb.slice(0, 5) && (bb._html5 = !0, bb._webAudio = !1), new rb(bb), bb._webAudio && mb(bb), bb;
+             bb._emit("loaderror", null, "No codec support for selected audio sources.")
+           }
+         },
+         play: function(bb, Lb) {
+           var Qb = this,
+             Yb = null;
+           if ("number" === typeof bb) Yb = bb, bb = null;
+           else {
+             if ("string" === typeof bb && "loaded" === Qb._state && !Qb._sprite[bb]) return null;
+             if ("undefined" === typeof bb && (bb = "__default", !Qb._playLock)) {
+               for (var Vb = 0, Sb = 0; Sb < Qb._sounds.length; Sb++) Qb._sounds[Sb].KF && !Qb._sounds[Sb]._ended && (Vb++, Yb = Qb._sounds[Sb]._id);
+               1 === Vb ? bb = null : Yb = null
```

#### 6. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L246-L302` → after: `L244-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L244-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/126.js#L244-L700) · [Before (L246-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/126.js#L246-L302)

```diff
-           }))
-         }(CC, Ks, tC, (Zs - 1) * as, ts) : [],
-         oC = !Ys && null === Qs,
-         EC = !oC && !Ys && 0 === kC.length,
-         PC = null !== (Cs = null === Qs || void 0 === Qs ? void 0 : Qs.totalPages) && void 0 !== Cs ? Cs : 1;
-       return (0, Vs.jsxs)("div", {
-         className: "StudioPage StudioLeaderboard",
-         children: [(0, Vs.jsx)("div", {
-           className: "StudioPageHeader",
-           children: (0, Vs.jsx)("h1", {
-             className: "StudioPageTitle",
-             children: ts("studio:leaderboard")
-           })
-         }), (0, Vs.jsxs)("div", {
-           className: "StudioLeaderboardBanner",
-           children: [!sC && (0, Vs.jsx)("div", {
- ... (41 more removed lines; see GitHub link above)
+           }
+           var rb = Yb ? Qb._soundById(Yb) : Qb._inactiveSound();
+           if (!rb) return null;
+           if (Yb && !bb && (bb = rb._sprite || "__default"), "loaded" !== Qb._state) {
+             rb._sprite = bb, rb._ended = !1;
+             var fb = rb._id;
+             return Qb._queue.push({
+               event: "play",
+               action: function() {
+                 Qb.play(fb)
+               }
+             }), fb
+           }
+           if (Yb && !rb.KF) return Lb || Qb._loadQueue("play"), rb._id;
+           Qb._webAudio && Hb._autoResume();
+           var mb = Math.max(0, rb._seek > 0 ? rb._seek : Qb._sprite[bb][0] / 1e3),
+ ... (441 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L304-L392` → after: `L702-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L702-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/126.js#L702-L776) · [Before (L304-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/126.js#L304-L392)

```diff
-             children: (0, Ps.jb)(ss)
-           }, ss)))]
-         }), oC && (0, Vs.jsx)("div", {
-           className: "StudioPageLoader AnimFadeIn",
-           children: (0, Vs.jsx)(Xs.b, {})
-         }), Ys && (0, Vs.jsx)("div", {
-           className: "StudioPageMessage AnimFadeIn",
-           children: ts("studio:failedToLoadLeaderboard")
-         }), EC && (0, Vs.jsx)("div", {
-           className: "StudioPageMessage AnimFadeIn",
-           children: ts("studio:leaderboardEmpty")
-         }), !oC && !Ys && !EC && (0, Vs.jsx)("div", {
-           className: "StudioLeaderboardTableScroll AnimFadeIn",
-           children: (0, Vs.jsx)(ws.d, {
-             className: "StudioTable",
-             columns: [{
- ... (73 more removed lines; see GitHub link above)
+             Yb = function(bb) {
+               bb && Lb._sounds.length > 0 ? (fb[Lb._src] = bb, wb(Lb, bb)) : Qb()
+             };
+           "undefined" !== typeof Promise && 1 === Hb.ctx.decodeAudioData.length ? Hb.ctx.decodeAudioData(bb).then(Yb).catch(Qb) : Hb.ctx.decodeAudioData(bb, Yb, Qb)
+         },
+         wb = function(bb, Lb) {
+           Lb && !bb._duration && (bb._duration = Lb.duration), 0 === Object.keys(bb._sprite).length && (bb._sprite = {
+             __default: [0, 1e3 * bb._duration]
+           }), "loaded" !== bb._state && (bb._state = "loaded", bb._emit("load"), bb._loadQueue())
+         },
+         Xb = function() {
+           if (Hb.usingWebAudio) {
+             try {
+               "undefined" !== typeof AudioContext ? Hb.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? Hb.ctx = new webkitAudioContext : Hb.usingWebAudio = !1
+             } catch (Vb) {
+               Hb.usingWebAudio = !1
+ ... (59 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L394-L467` → after: `L778-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L778-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/126.js#L778-L858) · [Before (L394-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/126.js#L394-L467)

```diff
-         })]
-       })
-     }
-   },
-   6773: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Ps,
-       e: () => Es
-     });
-     var ks = ts(1870),
-       os = ts(1516);
- 
-     function Es(ss) {
-       let {
-         thumbnail: Cs,
-         name: ts
- ... (58 more removed lines; see GitHub link above)
+         }), Yb;
+         var Vb = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
+         if ("undefined" === typeof Qb) {
+           if ("number" !== typeof bb) return Yb._stereo;
+           Yb._stereo = bb, Yb._pos = [bb, 0, 0]
+         }
+         for (var Hb = Yb._getSoundIds(Qb), Sb = 0; Sb < Hb.length; Sb++) {
+           var rb = Yb._soundById(Hb[Sb]);
+           if (rb) {
+             if ("number" !== typeof bb) return rb._stereo;
+             rb._stereo = bb, rb._pos = [bb, 0, 0], rb._node && (rb._pannerAttr.panningModel = "equalpower", rb._panner && rb._panner.pan || Lb(rb, Vb), "spatial" === Vb ? "undefined" !== typeof rb._panner.positionX ? (rb._panner.positionX.setValueAtTime(bb, Howler.ctx.currentTime … [truncated]
+           }
+         }
+         return Yb
+       }, Howl.prototype.pos = function(bb, Qb, Yb, Vb) {
+         var Hb = this;
+ ... (65 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L469-L485` → after: `L860-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L860-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/126.js#L860-L893) · [Before (L469-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/126.js#L469-L485)

```diff
-         }), (0, Ps.jsx)("tbody", {
-           children: ts.map(((ss, Cs) => (0, Ps.jsx)(ks.Fragment, {
-             children: Os(ss, Cs)
-           }, os(ss))))
-         })]
-       })
-     }
-   },
-   6757: () => {},
-   8329: ss => {
-     ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
-   },
-   8338: ss => {
-     ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2Whx … [truncated]
-   },
-   8340: ss => {
- ... (1 more removed lines; see GitHub link above)
+         } else 2 === Hb.length && (bb = Hb[0], Qb = parseInt(Hb[1], 10));
+         for (var Sb = Vb._getSoundIds(Qb), rb = 0; rb < Sb.length; rb++)
+           if (Yb = Vb._soundById(Sb[rb])) {
+             var fb = Yb._pannerAttr;
+             fb = {
+               coneInnerAngle: "undefined" !== typeof bb.coneInnerAngle ? bb.coneInnerAngle : fb.coneInnerAngle,
+               coneOuterAngle: "undefined" !== typeof bb.coneOuterAngle ? bb.coneOuterAngle : fb.coneOuterAngle,
+               coneOuterGain: "undefined" !== typeof bb.coneOuterGain ? bb.coneOuterGain : fb.coneOuterGain,
+               distanceModel: "undefined" !== typeof bb.distanceModel ? bb.distanceModel : fb.distanceModel,
+               maxDistance: "undefined" !== typeof bb.maxDistance ? bb.maxDistance : fb.maxDistance,
+               refDistance: "undefined" !== typeof bb.refDistance ? bb.refDistance : fb.refDistance,
+               rolloffFactor: "undefined" !== typeof bb.rolloffFactor ? bb.rolloffFactor : fb.rolloffFactor,
+               panningModel: "undefined" !== typeof bb.panningModel ? bb.panningModel : fb.panningModel
+             };
+             var mb = Yb._panner;
+             mb ? (mb.coneInnerAngle = fb.coneInnerAngle, mb.coneOuterAngle = fb.coneOuterAngle, mb.coneOuterGain = fb.coneOuterGain, mb.distanceModel = fb.distanceModel, mb.maxDistance = fb.maxDistance, mb.refDistance = fb.refDistance, mb.rolloffFactor = fb.rolloffFactor, mb.pann … [truncated]
+ ... (18 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/127.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/127.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009)

#### 1. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/127.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/127.js#L4-L6)

```diff
-   6763: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Ds
+   6902: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       default: () => Nb
```

#### 2. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8-L16` → after: `L8-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/127.js#L8-L40) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/127.js#L8-L16)

```diff
-     var ks = ts(1325),
-       os = ts.n(ks),
-       Es = ts(1679),
-       Ps = ts(1778),
-       Os = ts(5448),
-       zs = ts(763),
-       hs = ts(4445),
-       ps = ts(5469),
-       xs = ts(1516);
+     var Yb = Qb(1905),
+       Vb = Qb(73),
+       Hb = Qb(1477),
+       Sb = Qb(1400),
+       rb = Qb(1395),
+       fb = Qb(2612),
+       mb = Qb(1889),
+       Ab = Qb(1821),
+       Fb = Qb(1390),
+       wb = Qb(23),
+       Xb = Qb(1811),
+       Gb = Qb(1729),
+       Tb = Qb(4631),
+       kb = Qb(1916),
+       ib = Qb(1569);
+     const ab = [{
+ ... (17 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L18-L72` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/127.js#L42) · [Before (L18-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/127.js#L18-L72)

```diff
-     function Ds(ss) {
-       let {
-         game: Cs
-       } = ss;
-       const ts = (0, zs.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         ks = (0, hs.f)(Cs, ts),
-         Ds = (0, Os.f)(ks),
-         qs = void 0 !== Ds.blurhash;
-       return (0, xs.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [Ds.isLoading && !qs && (0, xs.jsx)(Ps.b, {
-           loaderType: "Secondary"
-         }), !Ds.failed && (null !== Ds.src || qs) && (0, xs.jsx)("div", {
-           className: os()("SchematicImage", ps.l, {
-             SchematicImageFadeIn: Ds.fadeIn && !qs
-           }),
- ... (39 more removed lines; see GitHub link above)
+     function Nb() {
```

#### 4. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L75-L111` → after: `L45-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L45-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/127.js#L45-L57) · [Before (L75-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/127.js#L75-L111)

```diff
-       } = (0, zs.F)(), [As, Ss] = (0, ks.useState)(!1), [us, ns] = (0, ks.useState)(null), [vs, ls] = (0, ks.useState)(null), Vs = (0, ks.useRef)(null);
-       async function Gs(ss) {
-         Ss(!0);
-         try {
-           const Cs = await (0, hs.r)(ss);
-           if ("customGame" === ws && (0, ps.i)(Cs)) return void ns(Xs(ps.c));
-           if (void 0 !== Ms) {
-             const ss = JSON.stringify(Cs).length / 1048576;
-             if (ss > Ms) return void ns(Xs("customTexturePack:packTooBig", {
-               size: ss.toFixed(1),
-               max: Ms
-             }))
-           }
-           ns(null), ls(null), os(Cs), Vs.current = Cs,
-             function(ss, Cs) {
-               const ks = ss.modelOverrides;
- ... (21 more removed lines; see GitHub link above)
+       } = (0, Hb.F)(), Lb = (0, mb.useNavigatePreserveSearch)(), Qb = (0, Yb.v)(), {
+         isUserContextUpdating: Nb
+       } = (0, Sb.e)(), sb = (0, fb.d)("studio"), xb = (0, rb.k)(), zb = (Pb = Qb.pathname).startsWith(kb.t) ? null : Pb.startsWith(lb.docs) ? "docs" : Pb.startsWith(lb.leaderboard) ? "leaderboard" : "myGames";
+       var Pb;
+       const gb = function(bb) {
+         return bb.startsWith(kb.t) ? {
+           title: "studio:backToStudio",
+           icon: "arrow-left",
+           to: lb.myGames
+         } : {
+           title: "studio:leaveStudio",
+           icon: "left-from-bracket",
+           to: "/"
```

#### 5. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L113-L141` → after: `L59-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L59-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/127.js#L59-L69) · [Before (L113-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/127.js#L113-L141)

```diff
-       }
-       const {
-         getRootProps: as,
-         getInputProps: Fs,
-         isDragActive: Bs,
-         open: bs
-       } = (0, Ps.b)({
-         onDrop: Gs,
-         noClick: !0,
-         noKeyboard: !0,
-         useFsAccessApi: !1,
-         disabled: Ts
-       });
-       return (0, Hs.jsxs)("div", {
-         className: "CustomTexturePackContainer",
-         children: [(0, Hs.jsxs)("div", {
- ... (13 more removed lines; see GitHub link above)
+       }(Qb.pathname);
+       return (0, Vb.useEffect)((() => {
+         wb.c.set({
+           gameState: "studio",
+           openEverythingMenuName: null
+         })
+       }), []), (0, ib.jsxs)("div", {
+         className: "StudioLayout AnimFadeIn",
+         children: [sb && (0, ib.jsx)("aside", {
+           className: "StudioLayoutLeft",
+           children: (0, ib.jsx)(Tb.d, {})
```

#### 6. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L143-L164` → after: `L71-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L71-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/127.js#L71-L97) · [Before (L143-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/127.js#L143-L164)

```diff
-           ...as({
-             className: Es()("CustomTextureFolderUpload", {
-               ActiveDrag: Bs,
-               Disabled: Ts
-             })
-           }),
-           children: [(0, Hs.jsx)("input", {
-             ...Fs({
-               webkitdirectory: "true"
-             })
-           }), As && (0, Hs.jsx)("div", {
-             className: "CustomTextureFolderUploadLoading",
-             children: (0, Hs.jsx)(Os.b, {})
-           }), !As && !Bs && Cs && (0, Hs.jsxs)(Hs.Fragment, {
-             children: [(0, Hs.jsx)("div", {
-               className: "CustomTextureFolderUploadIcon Active",
- ... (6 more removed lines; see GitHub link above)
+           className: "StudioLayoutRight",
+           children: [(0, ib.jsxs)("div", {
+             className: "StudioTop",
+             children: [(0, ib.jsx)(Fb.d, {
+               show: !0,
+               socialBarIsDocked: sb
+             }), (0, ib.jsxs)("nav", {
+               className: "StudioNav",
+               children: [(0, ib.jsx)(Xb.c, {
+                 icon: gb.icon,
+                 onClick: () => {
+                   Lb(gb.to)
+                 },
+                 children: bb(gb.title)
+               }), (0, ib.jsx)("div", {
+                 className: "StudioNavTabs",
+ ... (11 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L166-L174` → after: `L99-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L99-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/127.js#L99-L106) · [Before (L166-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/127.js#L166-L174)

```diff
-           }), !As && (Bs || !Cs) && (0, Hs.jsxs)(Hs.Fragment, {
-             children: [(0, Hs.jsx)("div", {
-               className: "CustomTextureFolderUploadIcon",
-               children: (0, Hs.jsx)(xs.c, {
-                 name: "up-from-bracket"
-               })
-             }), (0, Hs.jsx)("div", {
-               className: "CustomTextureFolderUploadInstructions",
-               children: Xs((0, fs.h)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
+           }), (0, ib.jsxs)("main", {
+             className: "StudioBottom",
+             children: [Nb && (0, ib.jsx)("div", {
+               className: "StudioCentredMessage",
+               children: (0, ib.jsx)(Ab.c, {})
+             }), !Nb && (0, ib.jsx)("div", {
+               className: "StudioContent",
+               children: (0, ib.jsx)(Yb.g, {})
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/128.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/128.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf)

#### 1. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L4-L101` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/128.js#L4) · [Before (L4-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/128.js#L4-L101)

```diff
-   6792: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => xs,
-       g: () => ps,
-       k: () => Ds
-     });
-     ts(6796);
-     var ks = ts(1428),
-       os = ts(1325),
-       Es = ts.n(os),
-       Ps = ts(1649),
-       Os = (ts(49), ts(5747)),
-       zs = ts(1679),
-       hs = ts(1516);
- 
-     function ps(ss) {
- ... (82 more removed lines; see GitHub link above)
+   6921: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L105` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/128.js#L8) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/128.js#L105)

```diff
-     var ks = ts(1325),
+     var Yb = Qb(1385),
```

#### 3. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L107-L138` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/128.js#L10-L16) · [Before (L107-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/128.js#L107-L138)

```diff
-       Es = ts(6071),
-       Ps = ts(1428),
-       Os = ts(1516);
-     const zs = [...Es.o, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
- 
-     function hs(ss) {
-       const {
-         disabled: Cs,
-         hideWrapper: ts
-       } = ss, {
-         t: ks
-       } = (0, Ps.F)(), hs = ss.advancedMode ? zs.map((Cs => [Cs, ss.callbacks[Cs]])) : Es.o.map((Cs => [Cs, ss.callbacks[Cs]])), xs = (0, Os.jsx)("div", {
-         className: os()("PluginsGrid", {
-           SectionBody: !ts
-         }),
-         children: hs.map((ss => {
- ... (16 more removed lines; see GitHub link above)
+       Hb = Qb(1729),
+       Sb = Qb(1821),
+       rb = Qb(4551),
+       fb = Qb(810),
+       mb = Qb(4515),
+       Ab = Qb(5607),
+       Fb = Qb(1569);
```

#### 4. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L142-L147` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/128.js#L20) · [Before (L142-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/128.js#L142-L147)

```diff
-         plugin: Cs,
-         callbacks: {
-           isEnabled: ts,
-           wG: ks
-         },
-         disabled: Es
+         game: Lb
```

#### 5. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L149-L151` → after: `L22-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/128.js#L22-L25) · [Before (L149-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/128.js#L149-L151)

```diff
-       const {
-         t: zs
-       } = (0, Ps.F)(), hs = ts();
+       const Qb = (0, fb.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         Yb = (0, mb.g)(Lb, Qb),
+         wb = (0, rb.c)(Yb),
+         Xb = void 0 !== wb.blurhash;
```

#### 6. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L153-L166` → after: `L27-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L27-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/128.js#L27-L41) · [Before (L153-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/128.js#L153-L166)

```diff
-         className: os()("PluginCard", {
-           PluginCardEnabled: hs,
-           PluginCardDisabledForm: Es
-         }),
-         "data-pad-focusable": !0,
-         "aria-disabled": Es || void 0,
-         onClick: () => {
-           Es || ks(!hs)
-         },
-         children: [(0, Os.jsx)("div", {
-           className: "PluginCardIcon",
-           children: (0, Os.jsx)("img", {
-             src: `/textures/games/classic/customGames/${Cs}.png`,
-             alt: Cs
+         className: "SchematicImageContainer",
+         children: [wb.isLoading && !Xb && (0, Fb.jsx)(Sb.c, {
+           loaderType: "Secondary"
+         }), !wb.failed && (null !== wb.src || Xb) && (0, Fb.jsx)("div", {
+           className: Vb()("SchematicImage", Ab.e, {
+             SchematicImageFadeIn: wb.fadeIn && !Xb
+           }),
+           style: (0, Ab.d)(wb),
+           children: (0, Fb.jsx)(Ab.b, {
+             image: wb
+           })
+         }), wb.failed && (0, Fb.jsx)("div", {
+           className: "SchematicImageError",
+           children: (0, Fb.jsx)(Hb.b, {
+             name: "face-dizzy"
```

#### 7. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L247-L250` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/128.js#L47-L49) · [Before (L247-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/128.js#L247-L250)

```diff
-   6809: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => As,
-       f: () => Ss
+   6909: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       default: () => gb
```

#### 8. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L252-L253` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/128.js#L51-L53) · [Before (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/128.js#L252-L253)

```diff
-     var ks = ts(49),
-       os = ts(1325),
+     Qb(6917);
+     var Yb = Qb(73),
+       Vb = Qb(1385),
```

#### 9. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L255-L344` → after: `L55-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L55-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/128.js#L55-L72) · [Before (L255-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/128.js#L255-L344)

```diff
-       Ps = ts(66),
-       Os = ts(3411),
-       zs = ts(1428),
-       hs = ts(6792),
-       ps = ts(1679),
-       xs = ts(1645),
-       Ds = ts(1766),
-       qs = ts(6018),
-       fs = ts(6813),
-       Hs = ts(1516);
- 
-     function Ts(ss) {
-       return (0, Ps.createPortal)((0, Hs.jsx)(xs.b, {
-         ...ss
-       }), document.body)
-     }
- ... (74 more removed lines; see GitHub link above)
+       Sb = Qb(430),
+       rb = Qb(1360),
+       fb = Qb(424),
+       mb = Qb(1477),
+       Ab = Qb(1400),
+       Fb = Qb(1868),
+       wb = Qb(6921),
+       Xb = Qb(1811),
+       Gb = Qb(6928),
+       Tb = Qb(1821),
+       kb = Qb(1889),
+       ib = Qb(6212),
+       ab = Qb(1729),
+       lb = Qb(1353),
+       Nb = Qb(4014),
+       sb = Qb(6934),
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L349` → after: `L77-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L77-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/128.js#L77-L81) · [Before (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/128.js#L349)

```diff
-       } = (0, zs.F)(), [Cs, ts] = (0, ks.useState)(!1);
+       } = (0, mb.F)(), Lb = (0, kb.useNavigatePreserveSearch)(), Qb = (0, Nb.j)(), Vb = (0, Yb.useMemo)((() => [...lb.c].sort(((Lb, Yb) => {
+         var Vb, Hb;
+         const Sb = (null !== (Vb = (0, Nb.c)(Yb, Qb)) && void 0 !== Vb ? Vb : 0) - (null !== (Hb = (0, Nb.c)(Lb, Qb)) && void 0 !== Hb ? Hb : 0);
+         return 0 !== Sb ? Sb : (0, xb.o)(Lb, bb).localeCompare((0, xb.o)(Yb, bb))
+       }))), [Qb, bb]);
```

#### 11. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L440-L819` → after: `L84-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L84-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/128.js#L84-L87) · [Before (L440-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/128.js#L440-L819)

```diff
-           className: "ManageStackedFieldLabel",
-           children: Cs
-         }), ks, ts && (0, As.jsx)("div", {
-           className: "ManageStackedFieldCaption",
-           children: ts
-         })]
-       })
-     }
- 
-     function ns(ss) {
-       let {
-         label: Cs,
-         caption: ts,
-         disabled: ks,
-         children: os
-       } = ss;
- ... (364 more removed lines; see GitHub link above)
+           className: "StudioPageHeader",
+           children: (0, zb.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: bb("studio:firstPartyGames")
```

#### 12. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L821-L929` → after: `L89-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L89-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/128.js#L89-L104) · [Before (L821-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/128.js#L821-L929)

```diff
-         }), (0, As.jsxs)("label", {
-           className: "ThumbnailUploadCheckbox",
-           children: [(0, As.jsx)("input", {
-             type: "checkbox",
-             checked: Ss,
-             onChange: ss => {
-               us(ss.target.checked)
-             }
-           }), Ds("thumbnail:setAsThumbnailOnceApproved")]
-         }), as && (0, As.jsx)("div", {
-           className: "ThumbnailUploadWarning",
-           children: Ds("thumbnail:heavyCompressionWarning")
-         }), Vs && (0, As.jsx)("div", {
-           className: "ThumbnailUploadError",
-           children: Vs
-         }), (0, As.jsx)(Es.h, {
- ... (93 more removed lines; see GitHub link above)
+         }), (0, zb.jsx)(Gb.e, {
+           className: "StudioTable AnimFadeIn",
+           columns: [{
+             key: "game",
+             header: bb("general:game")
+           }, {
+             key: "ccu",
+             header: bb("studio:metricCcu")
+           }],
+           rows: Vb,
+           getRowKey: bb => bb,
+           renderRow: Yb => {
+             var Vb;
+             return (0, zb.jsxs)("tr", {
+               onClick: () => {
+                 Lb((0, xb.p)((0, rb.e)(Yb, !0)))
```

#### 13. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L931-L1112` → after: `L106-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L106-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/128.js#L106-L114) · [Before (L931-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/128.js#L931-L1112)

```diff
-               onThumbnailReady: async (ss, Cs, ts) => {
-                 await Es(ss, Cs, ts), fs(!0), Xs.current = setTimeout(os, rs)
-               }
-             })]
-           }), (0, As.jsxs)("div", {
-             className: "ThumbnailUploadPolicy",
-             children: [(0, As.jsx)("h3", {
-               className: "ThumbnailUploadPolicyTitle",
-               children: Ps("thumbnail:uploadPolicy")
-             }), (0, As.jsx)(Rs.b, {
-               allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
-               notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
-             }), (0, As.jsxs)("label", {
-               className: qs()("ThumbnailUploadCheckbox Policy", {
-                 ValidationError: Ms && !Hs
-               }),
- ... (166 more removed lines; see GitHub link above)
+               children: [(0, zb.jsx)("td", {
+                 children: (0, zb.jsx)(sb.f, {
+                   thumbnail: (0, zb.jsx)(sb.d, {
+                     game: Yb
+                   }),
+                   name: (0, xb.o)(Yb, bb)
+                 })
+               }), (0, zb.jsx)("td", {
+                 children: (0, fb.N)(null !== (Vb = (0, Nb.c)(Yb, Qb)) && void 0 !== Vb ? Vb : 0)
```

#### 14. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1114-L1117` → after: `L116-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/128.js#L116-L117) · [Before (L1114-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/128.js#L1114-L1117)

```diff
-             }, ss)))
-           }), (0, As.jsxs)("div", {
-             children: [null !== Es.example && null === ks.reason && `${os(Es.example)} `, os(Es.fix)]
-           })]
+             })
+           }
```

#### 15. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1123-L1142` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/128.js#L122) · [Before (L1123-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/128.js#L1123-L1142)

```diff
-     function sC(ss) {
-       return null !== ss.preview ? ss.preview : ss.approved ? `${ms.clientSideServerUrls.s3Url}/${(0,Vs.e)(ss.id)}` : null
-     }
- 
-     function CC(ss) {
-       return null !== ss.pendingKey ? {
-         pendingKey: ss.pendingKey
-       } : {
-         thumbnailId: ss.id
-       }
-     }
- 
-     function tC(ss) {
-       var Cs, ts;
-       let {
-         schematicData: Ps,
- ... (4 more removed lines; see GitHub link above)
+     function gb() {
```

#### 16. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1145` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/128.js#L125) · [Before (L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/128.js#L1145)

```diff
-       } = (0, Os.F)(), {
+       } = (0, mb.F)(), Lb = (0, kb.useNavigatePreserveSearch)(), {
```

#### 17. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1148-L1177` → after: `L128-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L128-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/128.js#L128-L143) · [Before (L1148-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/128.js#L1148-L1177)

```diff
-       } = (0, Fs.b)(), Ms = (0, as.e)(), [ws, Xs] = (0, ks.useState)([]), [Ss, us] = (0, ks.useState)([]), [ns, vs] = (0, ks.useState)(!0), [ls, Vs] = (0, ks.useState)(!1), [bs, cs] = (0, ks.useState)(null !== (Cs = Ps.customThumbnailId) && void 0 !== Cs ? Cs : null), [Ks, Rs] =  … [truncated]
- 
-       function rs(ss, Cs) {
-         Ws.current && (clearTimeout(Ws.current), Ws.current = null), Rs(ss), null !== ss && Cs && (Ws.current = setTimeout((() => {
-           Rs(null), Ws.current = null
-         }), 5e3))
-       }(0, ks.useEffect)((() => () => {
-         clearTimeout(ys.current), clearTimeout(Ws.current)
-       }), []);
-       const Is = (0, ks.useCallback)((() => {
-         vs(!0), Gs.e.getOwnedThumbnails(Hs).then((ss => {
-           const Cs = [],
-             ts = [];
-           for (const ks of ss.thumbnails) ks.rejection ? Cs.push({
-             thumbnail: ks,
-             rejection: ks.rejection
- ... (14 more removed lines; see GitHub link above)
+       } = (0, Ab.e)(), {
+         isCreating: lb,
+         create: Nb
+       } = (0, ib.d)(), [gb, Jb] = (0, Yb.useState)(null), [eb, Kb] = (0, Yb.useState)(null), [pb, Mb] = (0, Yb.useState)(!1);
+       (0, Yb.useEffect)((() => {
+         Vb || (Mb(!1), Fb.c.getPublishedGamePreviews(Qb, {
+           searchQuery: null,
+           pageNumber: 1,
+           pageSize: 50,
+           onlyFavouriteGames: !1,
+           onlyOwnedGames: !0,
+           onlyApprovedGames: !1,
+           schematicIdsToExclude: [],
+           gameCategories: [],
+           upAndComing: !1
+         }).then((bb => {
```

#### 18. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1179-L1195` → after: `L145-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L145-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/128.js#L145-L147) · [Before (L1179-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/128.js#L1179-L1195)

```diff
-             text: fs("thumbnail:uploadedAwaitingModeration"),
-             type: "success"
-           }, !0), Is()
-         }))
-       }
- 
-       function ds() {
-         gs.current = Date.now(), ys.current = null;
-         const ss = Us.current;
-         Us.current = null, rs({
-           text: fs("thumbnail:settingThumbnail"),
-           type: "info"
-         }, !1), Gs.e.setSchematicThumbnail(Hs, Ps.schematicId, ss).then((() => {
-           Ms.current && (rs({
-             text: fs("thumbnail:thumbnailUpdated"),
-             type: "success"
- ... (1 more removed lines; see GitHub link above)
+             ...bb,
+             results: (0, Sb.eb)(bb.results)
+           })
```

#### 19. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1197-L1217` → after: `L149-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L149-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/128.js#L149-L161) · [Before (L1197-L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/128.js#L1197-L1217)

```diff
-           Ms.current && (rs({
-             text: ss.errorMessageForUser ? fs(ss.errorMessageForUser, ss.errorMessageTranslationParams) : fs("thumbnail:failedToSetThumbnail"),
-             type: "error"
-           }, !0), cs(Ls.current))
-         }))
-       }
- 
-       function Ns(ss) {
-         cs(ss), Us.current = ss;
-         const Cs = Date.now() - gs.current;
-         Cs >= 1e3 ? ds() : (rs({
-           text: fs("thumbnail:settingThumbnail"),
-           type: "info"
-         }, !1), ys.current || (ys.current = setTimeout((() => {
-           ds()
-         }), 1e3 - Cs)))
- ... (5 more removed lines; see GitHub link above)
+           console.error("Failed to get owned published games", bb), Mb(!0)
+         })), Fb.c.getOwnedUnpublishedGames(Qb).then((bb => {
+           Kb(bb)
+         })).catch((bb => {
+           console.error("Failed to get owned unpublished games", bb), Mb(!0)
+         })))
+       }), [Vb, Qb]);
+       const ob = null !== gb && null !== eb ? [...gb.results, ...eb] : [],
+         jb = !pb && (null === gb || null === eb),
+         Ib = !jb && !pb && 0 === ob.length,
+         Eb = !Vb && Qb.playerHasRank("developer");
+       return (0, zb.jsxs)("div", {
+         className: "StudioPage StudioGameList",
```

#### 20. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1219-L1222` → after: `L163-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L163-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/128.js#L163-L172) · [Before (L1219-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/128.js#L1219-L1222)

```diff
-           className: "SectionTitle",
-           children: [fs("thumbnail:gameThumbnail"), Ks && (0, As.jsx)("span", {
-             className: qs()("ThumbnailActionMsg", `ThumbnailActionMsg--${Ks.type}`),
-             children: Ks.text
+           className: "StudioPageHeader",
+           children: [(0, zb.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: bb("studio:myGames")
+           }), (0, zb.jsxs)(Xb.m, {
+             onClick: Nb,
+             loading: lb,
+             children: [(0, zb.jsx)(ab.b, {
+               name: "plus"
+             }), " ", bb("homePage:createCustomGame")]
```

#### 21. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1224-L1325` → after: `L174-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L174-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/128.js#L174-L204) · [Before (L1224-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/128.js#L1224-L1325)

```diff
-         }), (0, As.jsxs)("div", {
-           className: "SectionBody",
-           children: [Ss.length > 0 && (0, As.jsx)(es, {
-             rejectedThumbnails: Ss,
-             isAcknowledging: ls,
-             onAcknowledge: async function() {
-               Vs(!0);
-               const ss = await Promise.allSettled(Ss.map((ss => {
-                 let {
-                   thumbnail: Cs
-                 } = ss;
-                 return Gs.e.deleteSchematicThumbnail(Hs, CC(Cs))
-               })));
-               if (!Ms.current) return;
-               Vs(!1);
-               const Cs = ss.filter((ss => "rejected" === ss.status));
- ... (86 more removed lines; see GitHub link above)
+         }), jb && (0, zb.jsx)("div", {
+           className: "StudioPageLoader AnimFadeIn",
+           children: (0, zb.jsx)(Tb.c, {})
+         }), pb && (0, zb.jsx)("div", {
+           className: "StudioPageMessage AnimFadeIn",
+           children: bb("studio:failedToLoadGames")
+         }), Ib && (0, zb.jsx)("div", {
+           className: "StudioPageMessage AnimFadeIn",
+           children: bb("studio:noGamesYet")
+         }), !jb && !pb && !Ib && (0, zb.jsx)(Gb.e, {
+           className: "StudioTable AnimFadeIn",
+           columns: [{
+             key: "game",
+             header: bb("general:game")
+           }, {
+             key: "status",
+ ... (15 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1327-L1350` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/128.js#L206-L207) · [Before (L1327-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/128.js#L1327-L1350)

```diff
-                 xs && function(ss) {
-                   let {
-                     schematicId: Cs,
-                     ownedThumbnailCount: ts,
-                     onThumbnailReady: ks,
-                     onClose: Es
-                   } = ss;
-                   os.NotificationProvider.showCustomPopup({
-                     body: ss => (0, As.jsx)(Zs, {
-                       schematicId: Cs,
-                       ownedThumbnailCount: ts,
-                       onClose: ss,
-                       onThumbnailReady: ks
-                     }),
-                     middleScreenPopupClassName: "SchematicThumbnailPopup",
-                     onClose: Es,
- ... (8 more removed lines; see GitHub link above)
+                 var bb;
+                 bb = Qb.schematicId, Lb((0, xb.p)((0, rb.c)(bb)))
```

#### 23. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1352-L1356` → after: `L209-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L209-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/128.js#L209-L227) · [Before (L1352-L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/128.js#L1352-L1356)

```diff
-               children: [(0, As.jsx)(ps.c, {
-                 name: "plus"
-               }), (0, As.jsx)("div", {
-                 className: "ThumbnailGridItemLabel",
-                 children: fs("thumbnail:uploadThumbnail")
+               children: [(0, zb.jsx)("td", {
+                 children: (0, zb.jsx)(sb.f, {
+                   thumbnail: (0, zb.jsx)(wb.d, {
+                     game: Qb
+                   }),
+                   name: Qb.name
+                 })
+               }), (0, zb.jsx)("td", {
+                 children: (0, zb.jsx)("span", {
+                   className: Hb()("StudioGameListStatusChip", {
+                     StudioGameListStatusChipPublished: "published" === Yb,
+                     StudioGameListStatusChipTakenDown: "takenDown" === Yb
+                   }),
+                   children: (0, xb.d)(bb, Yb)
+                 })
+               }), (0, zb.jsx)("td", {
+ ... (3 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1411-L1423` → after: `L230-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/128.js#L230-L231) · [Before (L1411-L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/128.js#L1411-L1423)

```diff
-           }), Object.values(kC.q).map((ss => (0, As.jsx)(EC.h, {
-             id: ss,
-             isSelected: ss === zs,
-             setSelected: ws,
-             disabled: !Ts
-           }, ss)))]
-         }), zs === kC.q.CUSTOM && (0, As.jsx)(PC.b, {
-           folderName: ps,
-           onTexturePackUpdated: ws,
-           disabled: !Ts,
-           maxFileSizeMb: 25,
-           packOwner: "customGame"
-         })]
+           }
+         }), Eb && (0, zb.jsx)(Pb, {})]
```

#### 25. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1426` → after: `L234-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L234-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/128.js#L234-L241) · [Before (L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/128.js#L1426)

```diff
-     var zC = ts(6935);
+   },
+   6934: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Sb,
+       f: () => Hb
+     });
+     var Yb = Qb(1916),
+       Vb = Qb(1569);
```

#### 26. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1431-L1433` → after: `L245-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/128.js#L245-L246) · [Before (L1431-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/128.js#L1431-L1433)

```diff
-         gameCategory: ts,
-         setGameCategory: ks,
-         disabled: os
+         thumbnail: Lb,
+         name: Qb
```

#### 27. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1437-L1623` → after: `L249-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L249-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/128.js#L249-L255) · [Before (L1437-L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/128.js#L1437-L1623)

```diff
-         className: "GameCategoryPicker",
-         children: [(0, As.jsx)(Ms.g, {
-           label: "worldBuilder:gameCategoryGroup",
-           className: "GameCategoryGroup",
-           disabled: os,
-           children: (0, As.jsx)(ws.b, {
-             options: fs.Z.map((ss => ({
-               value: ss,
-               label: fs.V[ss]
-             }))),
-             value: Ps,
-             onChange: ss => {
-               ss.value !== Ps && ks(fs.S[ss.value][0])
-             }
-           })
-         }), (0, As.jsx)(Ms.g, {
- ... (171 more removed lines; see GitHub link above)
+         className: "StudioTableGameCell",
+         children: [(0, Vb.jsx)("div", {
+           className: "StudioTableThumbnail",
+           children: Lb
+         }), (0, Vb.jsx)("span", {
+           className: "StudioTableGameName",
+           children: Qb
```

#### 28. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1630-L1634` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/128.js#L262) · [Before (L1630-L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/128.js#L1630-L1634)

```diff
-         schematic: Cs,
-         onSchematicUpdate: ts,
-         onClose: ks,
-         inSourceWorld: Es,
-         presetGameCategory: Ps
+         game: Lb
```

#### 29. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1636-L1646` → after: `L264-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L264-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/128.js#L264-L267) · [Before (L1636-L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/128.js#L1636-L1646)

```diff
-       os.NotificationProvider.showCustomPopup({
-         body: ss => (0, As.jsx)(qC, {
-           schematic: Cs,
-           onSchematicUpdate: ts,
-           onClose: ss,
-           inSourceWorld: Es,
-           presetGameCategory: Ps
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: ks,
-         unlockPointerKey: "schematicPagePopup"
+       return (0, Vb.jsx)("img", {
+         className: "StudioTableThumbnailImage",
+         src: (0, Yb.n)(Lb),
+         alt: ""
```

#### 30. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1650` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/128.js#L271) · [Before (L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/128.js#L1650)

```diff
-   6807: (ss, Cs, ts) => {
+   6928: (bb, Lb, Qb) => {
```

#### 31. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1652` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/128.js#L273) · [Before (L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/128.js#L1652)

```diff
-       d: () => qs
+       e: () => rb
```

#### 32. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1654` → after: `L275-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/128.js#L275-L276) · [Before (L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/128.js#L1654)

```diff
-     var ks = ts(1325),
+     var Yb = Qb(73),
+       Vb = Qb(1385),
```

#### 33. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1656-L1663` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/128.js#L278) · [Before (L1656-L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/128.js#L1656-L1663)

```diff
-       Es = ts(1428),
-       Ps = ts(1679),
-       Os = ts(1766),
-       zs = ts(1649),
-       hs = ts(1778),
-       ps = ts(6809),
-       xs = ts(6820),
-       Ds = ts(1516);
+       Sb = Qb(1569);
```

#### 34. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1667-L1669` → after: `L282-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L282-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/128.js#L282-L286) · [Before (L1667-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/128.js#L1667-L1669)

```diff
-         editor: Cs,
-         className: ts,
-         publishRefusal: ks = null
+         columns: Lb,
+         rows: Qb,
+         getRowKey: Vb,
+         renderRow: rb,
+         className: fb
```

#### 35. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1671-L1699` → after: `L288-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L288-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/128.js#L288-L294) · [Before (L1671-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/128.js#L1671-L1699)

```diff
-       const {
-         t: qs
-       } = (0, Es.F)(), {
-         schematicData: fs,
-         formEnabled: Hs,
-         publishFormEnabled: Ts,
-         publishSuspendedUntil: Ms
-       } = Cs, ws = !Hs || !Ts, Xs = (0, xs.i)();
-       return (0, Ds.jsxs)("div", {
-         className: os()("PublishButtonContainer", ts),
-         children: [Cs.canEditSourceWorld && (0, Ds.jsxs)(Os.c, {
-           onClick: Cs.editSourceWorld,
-           disabled: !Hs,
-           children: [(0, Ds.jsx)(Ps.c, {
-             name: "edit"
-           }), " ", qs("worldBuilder:editSourceWorld")]
- ... (13 more removed lines; see GitHub link above)
+       return (0, Sb.jsxs)("table", {
+         className: Hb()("Table", fb),
+         children: [(0, Sb.jsx)("thead", {
+           children: (0, Sb.jsx)("tr", {
+             children: Lb.map((bb => (0, Sb.jsx)("th", {
+               children: bb.header
+             }, bb.key)))
```

#### 36. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1701-L1729` → after: `L296-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L296-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/128.js#L296-L299) · [Before (L1701-L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/128.js#L1701-L1729)

```diff
-         }), !0 === fs.gamePublished && (0, Ds.jsxs)(Ds.Fragment, {
-           children: [(0, Ds.jsx)(zs.g, {
-             tooltipInner: (0, Ds.jsx)("div", {
-               className: "PublishButtonTooltip",
-               children: qs("worldBuilder:unpublishAsGameDescription")
-             }),
-             children: (0, Ds.jsxs)(Os.H, {
-               onClick: Cs.unpublishSchematic,
-               disabled: ws,
-               children: [(0, Ds.jsx)(Ps.c, {
-                 name: "rocket-launch"
-               }), " ", qs("worldBuilder:unpublishAsGame"), " ", (0, Ds.jsx)(Ps.c, {
-                 name: "info-circle"
-               })]
-             })
-           }), (0, Ds.jsxs)(Os.c, {
- ... (13 more removed lines; see GitHub link above)
+         }), (0, Sb.jsx)("tbody", {
+           children: Qb.map(((bb, Lb) => (0, Sb.jsx)(Yb.Fragment, {
+             children: rb(bb, Lb)
+           }, Vb(bb))))
```

#### 37. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1734-L1993` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/128.js#L304) · [Before (L1734-L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/128.js#L1734-L1993)

```diff
-   6861: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => Ps,
-       e: () => Es
-     });
-     var ks = ts(1438),
-       os = ts(1824);
-     async function Es(ss, Cs) {
-       try {
-         return await os.e.getGame(ss, Cs, !0)
-       } catch (ts) {
-         if ((0, os.g)(ts)) throw ts;
-         return console.error("Failed to get game, asking again", ts), await os.e.getGame(ss, Cs, !0)
-       }
-     }
-     async function Ps(ss) {
- ... (244 more removed lines; see GitHub link above)
+   6917: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/129.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/129.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15)

#### 1. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L4-L204` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/129.js#L4) · [Before (L4-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/129.js#L4-L204)

```diff
-   39266: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => zs
-     });
-     var ks = ts(1325),
-       os = ts.n(ks),
-       Es = ts(49),
-       Ps = ts(6018),
-       Os = ts(1516);
- 
-     function zs(ss) {
-       let {
-         locked: Cs,
-         children: ts
-       } = ss;
-       const ks = (0, Es.useRef)(null),
- ... (185 more removed lines; see GitHub link above)
+   6921: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L208` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/129.js#L8) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/129.js#L208)

```diff
-     var ks = ts(1325),
+     var Yb = Qb(1385),
```

#### 3. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L210-L215` → after: `L10-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L10-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/129.js#L10-L118) · [Before (L210-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/129.js#L210-L215)

```diff
-       Es = ts(6071),
-       Ps = ts(1428),
-       Os = ts(1516);
-     const zs = [...Es.o, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
- 
-     function hs(ss) {
+       Hb = Qb(1729),
+       Sb = Qb(1821),
+       rb = Qb(4551),
+       fb = Qb(810),
+       mb = Qb(4515),
+       Ab = Qb(5607),
+       Fb = Qb(1569);
+ 
+     function wb(bb) {
+       let {
+         game: Lb
+       } = bb;
+       const Qb = (0, fb.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         Yb = (0, mb.g)(Lb, Qb),
+         wb = (0, rb.c)(Yb),
+         Xb = void 0 !== wb.blurhash;
+ ... (93 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L217-L251` → after: `L120-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L120-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/129.js#L120-L146) · [Before (L217-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/129.js#L217-L251)

```diff
-         disabled: Cs,
-         hideWrapper: ts
-       } = ss, {
-         t: ks
-       } = (0, Ps.F)(), hs = ss.advancedMode ? zs.map((Cs => [Cs, ss.callbacks[Cs]])) : Es.o.map((Cs => [Cs, ss.callbacks[Cs]])), xs = (0, Os.jsx)("div", {
-         className: os()("PluginsGrid", {
-           SectionBody: !ts
-         }),
-         children: hs.map((ss => {
-           let [ts, ks] = ss;
-           return (0, Os.jsx)(ps, {
-             plugin: ts,
-             callbacks: ks,
-             disabled: Cs
-           }, ts)
-         }))
- ... (19 more removed lines; see GitHub link above)
+         playsPerDay: Qb,
+         avgPlaytimeMinutes: Vb,
+         retention: Hb
+       } = null === Lb ? Ib : (0, wb.m)(Lb);
+       return (0, Jb.jsxs)(Yb.Fragment, {
+         children: [(0, Jb.jsx)("td", {
+           children: null !== Qb ? (0, wb.e)(Qb) : "-"
+         }), (0, Jb.jsx)("td", {
+           children: null !== Vb ? (0, wb.h)(Vb) : "-"
+         }), (0, Jb.jsx)("td", {
+           children: null !== Hb ? (0, wb.l)(Hb) : "-"
+         })]
+       })
+     }
+ 
+     function Bb(bb) {
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L254` → after: `L149-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L149-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/129.js#L149-L250) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/129.js#L254)

```diff
-       } = (0, Ps.F)(), hs = ts();
+       } = (0, Ab.F)(), Vb = (0, Nb.useNavigatePreserveSearch)(), {
+         userContext: Hb,
+         isUserContextUpdating: Pb
+       } = (0, Xb.e)(), Ib = (0, xb.j)(), [hb, tb] = (0, sb.k)(), Cb = (qb = hb.get(pb), eb.some((bb => bb.scope === qb)) ? qb : ob);
+       var qb;
+       const ub = function(bb) {
+           return Sb.W.includes(bb) ? bb : null
+         }(hb.get(Mb)),
+         cb = (0, sb.e)(hb.get(sb.d)),
+         [yb, Wb] = (0, Yb.useState)(null),
+         [Db, Ub] = (0, Yb.useState)(!1);
+ 
+       function Zb(bb) {
+         tb((Lb => {
+           (0, sb.g)(Lb, pb, bb.scope === ob ? null : bb.scope), (0, sb.g)(Lb, Mb, bb.category), (0, sb.j)(Lb, bb.page)
+         }))
+ ... (86 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L256-L264` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/129.js#L252) · [Before (L256-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/129.js#L256-L264)

```diff
-         className: os()("PluginCard", {
-           PluginCardEnabled: hs,
-           PluginCardDisabledForm: Es
-         }),
-         "data-pad-focusable": !0,
-         "aria-disabled": Es || void 0,
-         onClick: () => {
-           Es || ks(!hs)
-         },
+         className: "StudioPage StudioLeaderboard",
```

#### 7. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L266-L269` → after: `L254-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L254-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/129.js#L254-L257) · [Before (L266-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/129.js#L266-L269)

```diff
-           className: "PluginCardIcon",
-           children: (0, Os.jsx)("img", {
-             src: `/textures/games/classic/customGames/${Cs}.png`,
-             alt: Cs
+           className: "StudioPageHeader",
+           children: (0, Jb.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: Qb("studio:leaderboard")
```

#### 8. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L272-L275` → after: `L260-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L260-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/129.js#L260-L264) · [Before (L272-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/129.js#L272-L275)

```diff
-           className: "PluginCardBody",
-           children: [(0, Os.jsx)("div", {
-             className: "PluginCardTitle",
-             children: zs(xs[Cs])
+           className: "StudioLeaderboardBanner",
+           children: [!Rb && (0, Jb.jsx)("div", {
+             children: Qb("studio:leaderboardBanner")
+           }), Rb && (0, Jb.jsx)("div", {
+             children: Qb("studio:leaderboardDormantBanner")
```

#### 9. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L277-L278` → after: `L266-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L266-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/129.js#L266-L268) · [Before (L277-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/129.js#L277-L278)

```diff
-             className: "PluginCardDescription",
-             children: zs(Ds[Cs])
+             children: Qb("studio:leaderboardMetricsBanner", {
+               days: jb
+             })
```

#### 10. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L281-L282` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/129.js#L417-L418) · [Before (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/129.js#L281-L282)

```diff
-           className: "PluginCardToggleLabel",
-           children: zs(hs ? "general:on" : "general:off")
+           className: "StudioTableGameName",
+           children: Qb
```

#### 11. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L287-L305` → after: `L439-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L439-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/129.js#L439-L444) · [Before (L287-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/129.js#L287-L305)

```diff
-         fallDamage: "classic:enableFallDamage",
-         tpRequests: "classic:enableTpRequests",
-         spawnProtection: "classic:enableSpawnProtection",
-         spawnReset: "classic:enableSpawnReset",
-         smpMarketplace: "classic:enableSmpMarketplace",
-         survivalGuns: "classic:enableSurvivalGuns",
-         dayNight: "classic:enableDayNight"
-       },
-       Ds = {
-         fallDamage: "classic:enableFallDamageDescription",
-         tpRequests: "classic:enableTpRequestsDescription",
-         spawnProtection: "classic:enableSpawnProtectionDescription",
-         spawnReset: "classic:enableSpawnResetDescription",
-         smpMarketplace: "classic:enableSmpMarketplaceDescription",
-         survivalGuns: "classic:enableSurvivalGunsDescription",
-         dayNight: "classic:enableDayNightDescription"
- ... (3 more removed lines; see GitHub link above)
+       1: Qb(8417),
+       2: Qb(8421),
+       3: Qb(8430)
+     }
+   },
+   6928: (bb, Lb, Qb) => {
```

#### 12. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L307-L308` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/129.js#L446) · [Before (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/129.js#L307-L308)

```diff
-       c: () => hs,
-       g: () => ps
+       e: () => rb
```

#### 13. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L310-L311` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/129.js#L448-L449) · [Before (L310-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/129.js#L310-L311)

```diff
-     ts(49);
-     var ks = ts(1325),
+     var Yb = Qb(73),
+       Vb = Qb(1385),
```

#### 14. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L313-L350` → after: `L451-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L451-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/129.js#L451-L472) · [Before (L313-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/129.js#L313-L350)

```diff
-       Es = ts(6071),
-       Ps = ts(392),
-       Os = ts(1428),
-       zs = ts(1516);
- 
-     function hs(ss) {
-       let {
-         value: Cs,
-         onChange: ts,
-         showAll: ks,
-         disabled: hs = !1
-       } = ss;
-       const {
-         t: ps
-       } = (0, Os.F)();
-       return (0, zs.jsxs)("div", {
- ... (22 more removed lines; see GitHub link above)
+       Sb = Qb(1569);
+ 
+     function rb(bb) {
+       let {
+         columns: Lb,
+         rows: Qb,
+         getRowKey: Vb,
+         renderRow: rb,
+         className: fb
+       } = bb;
+       return (0, Sb.jsxs)("table", {
+         className: Hb()("Table", fb),
+         children: [(0, Sb.jsx)("thead", {
+           children: (0, Sb.jsx)("tr", {
+             children: Lb.map((bb => (0, Sb.jsx)("th", {
+               children: bb.header
+ ... (6 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L354-L395` → after: `L476-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L476-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/129.js#L476-L486) · [Before (L354-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/129.js#L354-L395)

```diff
- 
-     function ps(ss) {
-       let {
-         mapTypes: Cs,
-         value: ts,
-         onChange: ks,
-         showAll: hs,
-         disabled: ps = !1,
-         children: xs
-       } = ss;
-       const {
-         t: Ds
-       } = (0, Os.F)();
-       return (0, zs.jsxs)("div", {
-         className: os()("BloxdForm MapTypeForm", {
-           BasicOptions: !hs
- ... (26 more removed lines; see GitHub link above)
+   },
+   6917: () => {},
+   8417: bb => {
+     bb.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
+   },
+   8421: bb => {
+     bb.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2Whx … [truncated]
+   },
+   8430: bb => {
+     bb.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15 … [truncated]
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/130.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/130.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a)

#### 1. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4-L16` → after: `L4-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/130.js#L4-L44) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/130.js#L4-L16)

```diff
-   6859: (ss, Cs) => {
-     Cs.d = function(ss, Cs) {
-       if (ss && Cs) {
-         var ts = Array.isArray(Cs) ? Cs : Cs.split(","),
-           ks = ss.name || "",
-           os = (ss.type || "").toLowerCase(),
-           Es = os.replace(/\/.*$/, "");
-         return ts.some((function(ss) {
-           var Cs = ss.trim().toLowerCase();
-           return "." === Cs.charAt(0) ? ks.toLowerCase().endsWith(Cs) : Cs.endsWith("/*") ? Es === Cs.replace(/\/.*$/, "") : os === Cs
-         }))
-       }
-       return !0
+   6921: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => wb
+     });
+     var Yb = Qb(1385),
+       Vb = Qb.n(Yb),
+       Hb = Qb(1729),
+       Sb = Qb(1821),
+       rb = Qb(4551),
+       fb = Qb(810),
+       mb = Qb(4515),
+       Ab = Qb(5607),
+       Fb = Qb(1569);
+ 
+     function wb(bb) {
+       let {
+ ... (25 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L19` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/130.js#L47) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/130.js#L19)

```diff
-   6828: (ss, Cs, ts) => {
+   7064: (bb, Lb, Qb) => {
```

#### 3. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L23-L35` → after: `L51-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L51-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/130.js#L51-L63) · [Before (L23-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/130.js#L23-L35)

```diff
-     var ks = ts(49),
-       os = ts(6835),
-       Es = ts.n(os);
- 
-     function Ps(ss, Cs, ts, ks) {
-       return new(ts || (ts = Promise))((function(os, Es) {
-         function Ps(ss) {
-           try {
-             zs(ks.next(ss))
-           } catch (Cs) {
-             Es(Cs)
-           }
-         }
+     var Yb = Qb(73),
+       Vb = Qb(1385),
+       Hb = Qb.n(Vb),
+       Sb = Qb(6988),
+       rb = Qb(1821),
+       fb = Qb(1477),
+       mb = Qb(5234),
+       Ab = Qb(5368),
+       Fb = Qb(1729),
+       wb = Qb(5238),
+       Xb = Qb(7066),
+       Gb = Qb(7070),
+       Tb = Qb(1569);
```

#### 4. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L37-L144` → after: `L65-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L65-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/130.js#L65-L77) · [Before (L37-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/130.js#L37-L144)

```diff
-         function Os(ss) {
-           try {
-             zs(ks.throw(ss))
-           } catch (Cs) {
-             Es(Cs)
-           }
-         }
- 
-         function zs(ss) {
-           var Cs;
-           ss.done ? os(ss.value) : (Cs = ss.value, Cs instanceof ts ? Cs : new ts((function(ss) {
-             ss(Cs)
-           }))).then(Ps, Os)
-         }
-         zs((ks = ks.apply(ss, Cs || [])).next())
-       }))
- ... (92 more removed lines; see GitHub link above)
+     function kb(bb) {
+       let {
+         folderName: Lb,
+         onTexturePackUpdated: Vb,
+         disabled: kb = !1,
+         maxFileSizeMb: ib,
+         packOwner: ab
+       } = bb;
+       const {
+         t: lb
+       } = (0, fb.F)(), [Nb, sb] = (0, Yb.useState)(!1), [xb, zb] = (0, Yb.useState)(null), [Pb, gb] = (0, Yb.useState)(null), Jb = (0, Yb.useRef)(null);
+       async function eb(bb) {
+         sb(!0);
```

#### 5. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L146` → after: `L79-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L79-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/130.js#L79-L109) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/130.js#L146)

```diff
-           ks && !ks.done && (ts = Es.return) && ts.call(Es)
+           const Lb = await (0, mb.p)(bb);
+           if ("customGame" === ab && (0, Ab.k)(Lb)) return void zb(lb(Ab.c));
+           if (void 0 !== ib) {
+             const bb = JSON.stringify(Lb).length / 1048576;
+             if (bb > ib) return void zb(lb("customTexturePack:packTooBig", {
+               size: bb.toFixed(1),
+               max: ib
+             }))
+           }
+           zb(null), gb(null), Vb(Lb), Jb.current = Lb,
+             function(bb, Lb) {
+               const Yb = bb.modelOverrides;
+               Yb && Promise.all([Qb.e(261), Qb.e(260)]).then((() => Qb(37042))).then((Qb => {
+                 let {
+                   packDisplayName: Vb,
+                   refusedPackModels: Hb,
+ ... (15 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L148-L255` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/130.js#L111) · [Before (L148-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/130.js#L148-L255)

```diff
-           if (os) throw os.error
-         }
-       }
-       return Ps
-     }
- 
-     function hs(ss, Cs, ts) {
-       if (ts || 2 === arguments.length)
-         for (var ks, os = 0, Es = Cs.length; os < Es; os++) !ks && os in Cs || (ks || (ks = Array.prototype.slice.call(Cs, 0, os)), ks[os] = Cs[os]);
-       return ss.concat(ks || Array.prototype.slice.call(Cs))
-     }
-     Object.create;
-     "function" === typeof SuppressedError && SuppressedError;
-     var ps = new Map([
-       ["aac", "audio/aac"],
-       ["abw", "application/x-abiword"],
- ... (92 more removed lines; see GitHub link above)
+           sb(!1)
```

#### 7. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L268-L273` → after: `L114-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L114-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/130.js#L114-L184) · [Before (L268-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/130.js#L268-L273)

```diff
-       return ts
-     }
-     var Ds = [".DS_Store", "Thumbs.db"];
- 
-     function qs(ss) {
-       return "object" === typeof ss && null !== ss
+       const {
+         getRootProps: Kb,
+         getInputProps: pb,
+         isDragActive: Mb,
+         open: ob
+       } = (0, Sb.c)({
+         onDrop: eb,
+         noClick: !0,
+         noKeyboard: !0,
+         useFsAccessApi: !1,
+         disabled: kb
+       });
+       return (0, Tb.jsxs)("div", {
+         className: "CustomTexturePackContainer",
+         children: [(0, Tb.jsxs)("div", {
+           className: "CustomTextureWarning",
+ ... (55 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L276-L279` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/130.js#L199-L200) · [Before (L276-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/130.js#L276-L279)

```diff
-     function fs(ss) {
-       return ws(ss.target.files).map((function(ss) {
-         return xs(ss)
-       }))
+     function mb() {
+       return !(0, Sb.isMobile)()
```

#### 9. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L283-L313` → after: `L204-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L204-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/130.js#L204-L222) · [Before (L283-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/130.js#L283-L313)

```diff
-       return Ps(this, void 0, void 0, (function() {
-         return Os(this, (function(Cs) {
-           switch (Cs.label) {
-             case 0:
-               return [4, Promise.all(ss.map((function(ss) {
-                 return ss.getFile()
-               })))];
-             case 1:
-               return [2, Cs.sent().map((function(ss) {
-                 return xs(ss)
-               }))]
-           }
-         }))
-       }))
-     }
- 
- ... (15 more removed lines; see GitHub link above)
+       let {
+         disabled: Lb,
+         openFolderPicker: Qb,
+         onFiles: Sb
+       } = bb;
+       const {
+         t: Ab
+       } = (0, Hb.F)(), Fb = (0, Yb.useRef)(null);
+       return (0, fb.jsxs)("div", {
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, fb.jsx)("input", {
+           ref: Fb,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L315-L316` → after: `L224-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L224-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/130.js#L224-L235) · [Before (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/130.js#L315-L316)

```diff
-         }))
-       }))
+         }), mb() && (0, fb.jsx)(Vb.e, {
+           disabled: Lb,
+           onClick: Qb,
+           children: Ab("general:chooseFolder")
+         }), (0, fb.jsx)(Vb.e, {
+           disabled: Lb,
+           onClick: () => {
+             (0, rb.g)(Fb.current)
+           },
+           children: Ab("general:chooseZip")
+         })]
+       })
```

#### 11. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L320-L322` → after: `L258-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L258-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/130.js#L258-L301) · [Before (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/130.js#L320-L322)

```diff
-       return ss.filter((function(ss) {
-         return -1 === Ds.indexOf(ss.name)
-       }))
+       let {
+         label: Lb,
+         onClick: Qb,
+         checked: Yb,
+         circleInfoText: Vb,
+         className: rb,
+         disabled: fb,
+         note: Ab
+       } = bb;
+       return (0, Xb.jsxs)("div", {
+         "aria-disabled": fb || void 0,
+         "data-pad-focusable": !0,
+         className: mb()("SettingBox CheckboxContainer", {
+           [rb]: rb,
+           SettingBoxDisabled: fb
+         }),
+ ... (28 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L326-L331` → after: `L305-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L305-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/130.js#L305-L376) · [Before (L326-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/130.js#L326-L331)

```diff
-       if (null === ss) return [];
-       for (var Cs = [], ts = 0; ts < ss.length; ts++) {
-         var ks = ss[ts];
-         Cs.push(ks)
-       }
-       return Cs
+       let {
+         name: Lb,
+         onChange: Qb,
+         min: Vb,
+         max: Hb,
+         step: rb,
+         initValue: fb,
+         circleInfoText: Ab,
+         format: Fb,
+         formatLabel: wb = Fb,
+         className: Gb,
+         padStep: Tb,
+         disabled: kb = !1,
+         selectableMax: ib,
+         cappedNote: lb,
+         cappedNoteOnPush: Nb = !1,
+ ... (56 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L335-L337` → after: `L381-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L381-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/130.js#L381-L382) · [Before (L335-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/130.js#L335-L337)

```diff
-       if ("function" !== typeof ss.webkitGetAsEntry) return Ss(ss);
-       var Cs = ss.webkitGetAsEntry();
-       return Cs && Cs.isDirectory ? ns(Cs) : Ss(ss)
+       var Lb;
+       return (null !== (Lb = String(bb).split(".")[1]) && void 0 !== Lb ? Lb : "").length
```

#### 14. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L341-L343` → after: `L386-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L386-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/130.js#L386-L504) · [Before (L341-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/130.js#L341-L343)

```diff
-       return ss.reduce((function(ss, Cs) {
-         return hs(hs([], zs(ss), !1), zs(Array.isArray(Cs) ? As(Cs) : [Cs]), !1)
-       }), [])
+       let {
+         value: Lb,
+         min: Qb,
+         max: Hb,
+         step: Sb,
+         onChange: rb,
+         orientation: fb,
+         reverse: mb,
+         setIsChanging: Ab,
+         tooltip: Fb,
+         labels: Gb,
+         handleLabel: Tb,
+         format: ab,
+         onChangeStart: lb,
+         onChangeComplete: Nb,
+         padStep: sb,
+ ... (103 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L345-L350` → after: `L506-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L506-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/130.js#L506-L515) · [Before (L345-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/130.js#L345-L350)

```diff
- 
-     function Ss(ss) {
-       var Cs = ss.getAsFile();
-       if (!Cs) return Promise.reject("".concat(ss, " is not a File"));
-       var ts = xs(Cs);
-       return Promise.resolve(ts)
+     async function lb() {
+       const bb = Ab.NotificationProvider.showPromptPopup({
+         title: "settingsMenu:reloadPagePopupTitle",
+         subtitle: "settingsMenu:reloadPagePopupSubtitle",
+         confirmText: "settingsMenu:reloadPagePopupConfirm",
+         confirmTooltip: "",
+         cancelText: "general:cancel",
+         cancelTooltip: ""
+       });
+       !0 === await bb.getResult() && (0, Fb.reloadBloxd)()
```

#### 16. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L354-L358` → after: `L519-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L519-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/130.js#L519-L540) · [Before (L354-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/130.js#L354-L358)

```diff
-       return Ps(this, void 0, void 0, (function() {
-         return Os(this, (function(Cs) {
-           return [2, ss.isDirectory ? ns(ss) : vs(ss)]
-         }))
-       }))
+       let {
+         label: Lb,
+         options: Qb,
+         value: Yb,
+         onChange: Vb,
+         circleInfoText: Hb
+       } = bb;
+       return (0, Xb.jsxs)("div", {
+         className: "SettingBox SegmentedSettingRow",
+         children: [(0, Xb.jsxs)("div", {
+           className: "SliderText",
+           children: [Lb, Hb && (0, Xb.jsx)(Sb.c, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: Hb
+           })]
+         }), (0, Xb.jsx)(rb.d, {
+ ... (6 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L362-L391` → after: `L563-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L563-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/130.js#L563-L575) · [Before (L362-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/130.js#L362-L391)

```diff
-       var Cs = ss.createReader();
-       return new Promise((function(ss, ts) {
-         var ks = [];
-         ! function os() {
-           var Es = this;
-           Cs.readEntries((function(Cs) {
-             return Ps(Es, void 0, void 0, (function() {
-               var Es, Ps, zs;
-               return Os(this, (function(Os) {
-                 switch (Os.label) {
-                   case 0:
-                     if (Cs.length) return [3, 5];
-                     Os.label = 1;
-                   case 1:
-                     return Os.trys.push([1, 3, , 4]), [4, Promise.all(ks)];
-                   case 2:
- ... (14 more removed lines; see GitHub link above)
+       var Lb;
+       let {
+         setApplySettingsCallback: Qb
+       } = bb;
+       const [, Sb] = (0, Hb.useReducer)((bb => bb + 1), 0), rb = (0, Hb.useRef)(!1), fb = (0, Hb.useRef)(null);
+ 
+       function kb(bb, Lb) {
+         mb.b.setFromJson(bb, "player");
+         const Yb = mb.b.saveTexturePack();
+         if (Xb.I) {
+           const bb = mb.b.toJson();
+           Yb.then((Lb => {
+             Lb && (0, Gb.e)(bb)
```

#### 18. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L393-L441` → after: `L577-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/130.js#L577-L578) · [Before (L393-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/130.js#L393-L441)

```diff
-         }()
-       }))
-     }
- 
-     function vs(ss) {
-       return Ps(this, void 0, void 0, (function() {
-         return Os(this, (function(Cs) {
-           return [2, new Promise((function(Cs, ts) {
-             ss.file((function(ts) {
-               var ks = xs(ts, ss.fullPath);
-               Cs(ks)
-             }), (function(ss) {
-               ts(ss)
-             }))
-           }))]
-         }))
- ... (33 more removed lines; see GitHub link above)
+         } else rb.current ||= Lb, fb.current !== mb.b.getId() || mb.b.getId() === Vb.p.CUSTOM && rb.current ? Qb((() => Fb.k)) : Qb(null);
+         Sb()
```

#### 19. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L443-L472` → after: `L580-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L580-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/130.js#L580-L592) · [Before (L443-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/130.js#L443-L472)

```diff
-       return ss
-     }
- 
-     function Fs(ss, Cs, ts) {
-       return Cs in ss ? Object.defineProperty(ss, Cs, {
-         value: ts,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : ss[Cs] = ts, ss
-     }
- 
-     function Bs(ss, Cs) {
-       return function(ss) {
-         if (Array.isArray(ss)) return ss
-       }(ss) || function(ss, Cs) {
- ... (14 more removed lines; see GitHub link above)
+       async function ab(bb) {
+         if (mb.b.getId() !== bb.metaData.id) {
+           if (mb.b.getId() === Vb.p.CUSTOM && mb.b.getFromFolderName()) {
+             const bb = Ab.NotificationProvider.showPromptPopup({
+               title: "settingsMenu:loseChangesTitle",
+               subtitle: "settingsMenu:loseChangesSubtitle",
+               confirmText: "general:continue",
+               destructive: !0,
+               confirmTooltip: "",
+               cancelText: "general:cancel",
+               cancelTooltip: ""
+             });
+             if (!0 !== await bb.getResult()) return
```

#### 20. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L475-L486` → after: `L596-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L596-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/130.js#L596-L619) · [Before (L475-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/130.js#L475-L486)

```diff
-         return Es
-       }(ss, Cs) || bs(ss, Cs) || function() {
-         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
-     }
- 
-     function bs(ss, Cs) {
-       if (ss) {
-         if ("string" === typeof ss) return cs(ss, Cs);
-         var ts = Object.prototype.toString.call(ss).slice(8, -1);
-         return "Object" === ts && ss.constructor && (ts = ss.constructor.name), "Map" === ts || "Set" === ts ? Array.from(ss) : "Arguments" === ts || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(ts) ? cs(ss, Cs) : void 0
-       }
+       }(0, Hb.useEffect)((() => {
+         fb.current = mb.b.getId()
+       }), []);
+       const lb = Yb.e,
+         Nb = [lb, ...Object.values(Vb.p).filter((bb => bb !== lb))];
+       return (0, Tb.jsx)(Tb.Fragment, {
+         children: (0, Tb.jsxs)("div", {
+           className: "TexturePackCategory SettingsMenuRightInner",
+           children: [(0, Tb.jsx)("div", {
+             className: "TexturePackList",
+             children: Nb.map((bb => (0, Tb.jsx)(ib, {
+               id: bb,
+               isSelected: bb === mb.b.getId(),
+               setSelected: ab
+             }, bb)))
+           }), mb.b.getId() === Vb.p.CUSTOM && (0, Tb.jsx)(wb.b, {
+ ... (8 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L489-L492` → after: `L622-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L622-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/130.js#L622-L663) · [Before (L489-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/130.js#L489-L492)

```diff
-     function cs(ss, Cs) {
-       (null == Cs || Cs > ss.length) && (Cs = ss.length);
-       for (var ts = 0, ks = new Array(Cs); ts < Cs; ts++) ks[ts] = ss[ts];
-       return ks
+     function ib(bb) {
+       let {
+         id: Lb,
+         isSelected: Qb,
+         setSelected: Sb,
+         disabled: mb = !1
+       } = bb;
+       const [Ab, Fb] = (0, Hb.useState)(!0), [wb, Xb] = (0, Hb.useState)(""), [Gb, kb] = (0, Hb.useState)(""), [ib, ab] = (0, Hb.useState)(""), lb = (0, Hb.useRef)({});
+       return (0, Hb.useEffect)((() => {
+         (0, Yb.l)(Lb).then((bb => {
+           var Lb;
+           bb && (lb.current = bb, Fb(!1), Xb(lb.current.metaData.name), kb(lb.current.metaData.author), ab(null !== (Lb = lb.current.metaData.previewImage) && void 0 !== Lb ? Lb : ""))
+         })).catch((bb => {
+           console.warn(`Failed to fetch texture pack ${Lb}`, bb)
+         }))
+       }), [Lb]), (0, Tb.jsxs)("div", {
+ ... (26 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L494-L521` → after: `L665-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L665-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/130.js#L665-L673) · [Before (L494-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/130.js#L494-L521)

```diff
-     var Ks = "file-invalid-type",
-       Rs = "file-too-large",
-       Ls = "file-too-small",
-       gs = "too-many-files",
-       Us = function(ss) {
-         ss = Array.isArray(ss) && 1 === ss.length ? ss[0] : ss;
-         var Cs = Array.isArray(ss) ? "one of ".concat(ss.join(", ")) : ss;
-         return {
-           code: Ks,
-           message: "File type must be ".concat(Cs)
-         }
-       },
-       ys = function(ss) {
-         return {
-           code: Rs,
-           message: "File is larger than ".concat(ss, " ").concat(1 === ss ? "byte" : "bytes")
- ... (12 more removed lines; see GitHub link above)
+   },
+   7066: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => rb,
+       e: () => Sb,
+       i: () => Hb
+     });
+     var Yb = Qb(4869);
+     const Vb = [bb => bb.strict ? "strict" : "nonStrict", bb => bb.program];
```

#### 23. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L524-L536` → after: `L676-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L676-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/130.js#L676-L679) · [Before (L524-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/130.js#L524-L536)

```diff
-       var ts = "application/x-moz-file" === ss.type || (0, ls.d)(ss, Cs);
-       return [ts, ts ? null : Us(Cs)]
-     }
- 
-     function Zs(ss, Cs, ts) {
-       if (Qs(ss.size))
-         if (Qs(Cs) && Qs(ts)) {
-           if (ss.size > ts) return [!1, ys(ts)];
-           if (ss.size < Cs) return [!1, Ws(Cs)]
-         } else {
-           if (Qs(Cs) && ss.size < Cs) return [!1, Ws(Cs)];
-           if (Qs(ts) && ss.size > ts) return [!1, ys(ts)]
-         } return [!0, null]
+       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const Yb = {};
+       for (const Vb in Qb) Yb[Vb] = `\0${Vb}\0`;
+       return bb(Lb, Yb).replace(/\0(\w+)\0/g, ((bb, Lb) => Qb[Lb]))
```

#### 24. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L540` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/130.js#L683) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/130.js#L540)

```diff
-       return void 0 !== ss && null !== ss
+       return null === bb.file ? null : bb.line > 0 ? `${bb.file}:${bb.line}` : bb.file
```

#### 25. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L544` → after: `L687-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L687-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/130.js#L687-L690) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/130.js#L544)

```diff
-       return "function" === typeof ss.isPropagationStopped ? ss.isPropagationStopped() : "undefined" !== typeof ss.cancelBubble && ss.cancelBubble
+       const Lb = new Map(bb.map((bb => [fb(bb).join("."), bb])));
+       if (0 === Lb.size) return [];
+       const Qb = Ab([...Lb.values()]);
+       return 0 === Qb[0].length ? [] : Qb
```

#### 26. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L548-L550` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/130.js#L694) · [Before (L548-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/130.js#L548-L550)

```diff
-       return ss.dataTransfer ? Array.prototype.some.call(ss.dataTransfer.types, (function(ss) {
-         return "Files" === ss || "application/x-moz-file" === ss
-       })) : !!ss.target && !!ss.target.files
+       return Vb.map((Lb => Lb(bb)))
```

#### 27. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L554-L563` → after: `L699-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L699-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/130.js#L699-L707) · [Before (L554-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/130.js#L554-L563)

```diff
-       ss.preventDefault()
-     }
- 
-     function es() {
-       for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
-       return function(ss) {
-         for (var ts = arguments.length, ks = new Array(ts > 1 ? ts - 1 : 0), os = 1; os < ts; os++) ks[os - 1] = arguments[os];
-         return Cs.some((function(Cs) {
-           return !Is(ss) && Cs && Cs.apply(void 0, [ss].concat(ks)), Is(ss)
-         }))
+       const Lb = Vb.map((Lb => new Set(bb.map(Lb)))),
+         Qb = Lb.reduce(((bb, Lb) => bb * Lb.size), 1),
+         Yb = Lb.every(((bb, Lb) => 1 === bb.size || bb.size === mb[Lb]));
+       if (Qb === bb.length && Yb) return [Vb.filter(((bb, Qb) => 1 === Lb[Qb].size)).map((Lb => Lb(bb[0])))];
+       let Hb = null;
+       for (let Sb = 0; Sb < Vb.length; Sb++) {
+         if (1 === Lb[Sb].size) continue;
+         const Qb = Fb(bb, Vb[Sb]).flatMap(Ab);
+         (null === Hb || Qb.length < Hb.length) && (Hb = Qb)
```

#### 28. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L565-L612` → after: `L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/130.js#L709) · [Before (L565-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/130.js#L565-L612)

```diff
-     }
- 
-     function Ns(ss) {
-       return "audio/*" === ss || "video/*" === ss || "image/*" === ss || "text/*" === ss || /\w+\/[-+.\w]+/g.test(ss)
-     }
- 
-     function ms(ss) {
-       return /^.*\.[\w]+$/.test(ss)
-     }
-     var sC = ["children"],
-       CC = ["open"],
-       tC = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
-       kC = ["refKey", "onChange", "onClick"];
- 
-     function oC(ss) {
-       return function(ss) {
- ... (32 more removed lines; see GitHub link above)
+       return Hb
```

#### 29. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L616-L619` → after: `L713-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L713-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/130.js#L713-L717) · [Before (L616-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/130.js#L616-L619)

```diff
-       if (ss) {
-         if ("string" === typeof ss) return OC(ss, Cs);
-         var ts = Object.prototype.toString.call(ss).slice(8, -1);
-         return "Object" === ts && ss.constructor && (ts = ss.constructor.name), "Map" === ts || "Set" === ts ? Array.from(ss) : "Arguments" === ts || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(ts) ? OC(ss, Cs) : void 0
+       const Qb = new Map;
+       for (const Vb of bb) {
+         var Yb;
+         const bb = Lb(Vb);
+         Qb.set(bb, [...null !== (Yb = Qb.get(bb)) && void 0 !== Yb ? Yb : [], Vb])
```

#### 30. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L622` → after: `L721-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L721-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/130.js#L721-L753) · [Before (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/130.js#L622)

```diff
- 
+   },
+   7060: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Hb,
+       g: () => Sb
+     });
+     var Yb = Qb(73);
+     const Vb = new WeakMap,
+       Hb = bb => {
+         var Lb;
+         const Qb = bb.closest("[data-pad-slider]");
+         return Qb && null !== (Lb = Vb.get(Qb)) && void 0 !== Lb ? Lb : null
+       },
+       Sb = (bb, Lb) => {
+         const Qb = (0, Yb.useRef)(Lb);
+         Qb.current = Lb, (0, Yb.useEffect)((() => {
+ ... (17 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L624-L626` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/130.js#L755) · [Before (L624-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/130.js#L624-L626)

```diff
-       (null == Cs || Cs > ss.length) && (Cs = ss.length);
-       for (var ts = 0, ks = new Array(Cs); ts < Cs; ts++) ks[ts] = ss[ts];
-       return ks
+       return Sb(bb, Lb)
```

#### 32. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L630-L637` → after: `L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/130.js#L759) · [Before (L630-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/130.js#L630-L637)

```diff
-       var ts = Object.keys(ss);
-       if (Object.getOwnPropertySymbols) {
-         var ks = Object.getOwnPropertySymbols(ss);
-         Cs && (ks = ks.filter((function(Cs) {
-           return Object.getOwnPropertyDescriptor(ss, Cs).enumerable
-         }))), ts.push.apply(ts, ks)
-       }
-       return ts
+       return Sb(Hb(bb), Hb(Lb))
```

#### 33. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L641-L647` → after: `L763-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L763-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/130.js#L763-L772) · [Before (L641-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/130.js#L641-L647)

```diff
-       for (var Cs = 1; Cs < arguments.length; Cs++) {
-         var ts = null != arguments[Cs] ? arguments[Cs] : {};
-         Cs % 2 ? zC(Object(ts), !0).forEach((function(Cs) {
-           pC(ss, Cs, ts[Cs])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(ts)) : zC(Object(ts)).forEach((function(Cs) {
-           Object.defineProperty(ss, Cs, Object.getOwnPropertyDescriptor(ts, Cs))
-         }))
+       var Lb, Qb, Yb, Vb, Hb;
+       return {
+         textureOverrides: null !== (Lb = bb.textureOverrides) && void 0 !== Lb ? Lb : {},
+         modelOverrides: null !== (Qb = bb.modelOverrides) && void 0 !== Qb ? Qb : {},
+         skyBoxes: null !== (Yb = bb.skyBoxes) && void 0 !== Yb ? Yb : {},
+         customCss: null !== (Vb = bb.customCss) && void 0 !== Vb ? Vb : {
+           fontFaces: [],
+           classStyles: {}
+         },
+         animations: null !== (Hb = bb.animations) && void 0 !== Hb ? Hb : {}
```

#### 34. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L662-L1076` → after: `L777-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L777-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/130.js#L777-L782) · [Before (L662-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/130.js#L662-L1076)

```diff
-       if (null == ss) return {};
-       var ts, ks, os = function(ss, Cs) {
-         if (null == ss) return {};
-         var ts, ks, os = {},
-           Es = Object.keys(ss);
-         for (ks = 0; ks < Es.length; ks++) ts = Es[ks], Cs.indexOf(ts) >= 0 || (os[ts] = ss[ts]);
-         return os
-       }(ss, Cs);
-       if (Object.getOwnPropertySymbols) {
-         var Es = Object.getOwnPropertySymbols(ss);
-         for (ks = 0; ks < Es.length; ks++) ts = Es[ks], Cs.indexOf(ts) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, ts) && (os[ts] = ss[ts])
-       }
-       return os
-     }
-     var DC = (0, ks.forwardRef)((function(ss, Cs) {
-       var ts = ss.children,
- ... (399 more removed lines; see GitHub link above)
+       if (bb === Lb) return !0;
+       if ("object" !== typeof bb || "object" !== typeof Lb || null === bb || null === Lb || Array.isArray(bb) !== Array.isArray(Lb)) return !1;
+       const Qb = bb,
+         Yb = Lb,
+         Vb = Object.keys(Qb);
+       return Vb.length === Object.keys(Yb).length && Vb.every((bb => Object.prototype.hasOwnProperty.call(Yb, bb) && Sb(Qb[bb], Yb[bb])))
```

#### 35. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1079-L1111` → after: `L798-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L798-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/130.js#L798-L800) · [Before (L1079-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/130.js#L1079-L1111)

```diff
-     function TC(ss, Cs) {
-       switch (Cs.type) {
-         case "focus":
-           return hC(hC({}, ss), {}, {
-             RJ: !0
-           });
-         case "blur":
-           return hC(hC({}, ss), {}, {
-             RJ: !1
-           });
-         case "openDialog":
-           return hC(hC({}, fC), {}, {
-             isFileDialogActive: !0
-           });
-         case "closeDialog":
-           return hC(hC({}, ss), {}, {
- ... (17 more removed lines; see GitHub link above)
+     function Sb(bb) {
+       Hb = {
+         pack: bb.metaData.id === Yb.c ? null : bb
```

#### 36. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1115` → after: `L804-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L804-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/130.js#L804-L806) · [Before (L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/130.js#L1115)

```diff
-     function MC() {}
+     function rb(bb) {
+       return !(null === Hb || !(0, Vb.f)(Hb.pack, bb)) && (Hb = null, !0)
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/131.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/131.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430)

#### 1. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L4-L35` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L4-L17) · [Before (L4-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L4-L35)

```diff
-   6890: (ss, Cs, ts) => {
-     function ks(ss) {
-       return ks = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
-         return typeof ss
-       } : function(ss) {
-         return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
-       }, ks(ss)
-     }
-     Object.defineProperty(Cs, "__esModule", {
-       value: !0
-     }), Cs.default = void 0;
-     var os = xs(ts(1325)),
-       Es = function(ss, Cs) {
-         if (!Cs && ss && ss.__esModule) return ss;
-         if (null === ss || "object" !== ks(ss) && "function" !== typeof ss) return {
-           default: ss
- ... (16 more removed lines; see GitHub link above)
+   6948: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Fb,
+       d: () => Ab,
+       g: () => wb
+     });
+     Qb(6950);
+     var Yb = Qb(1477),
+       Vb = Qb(1385),
+       Hb = Qb.n(Vb),
+       Sb = Qb(1710),
+       rb = (Qb(73), Qb(5878)),
+       fb = Qb(1729),
+       mb = Qb(1569);
```

#### 2. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L38-L43` → after: `L20-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L20-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L20-L51) · [Before (L38-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L38-L43)

```diff
-       if ("function" !== typeof WeakMap) return null;
-       var Cs = new WeakMap,
-         ts = new WeakMap;
-       return (ps = function(ss) {
-         return ss ? ts : Cs
-       })(ss)
+       let {
+         children: Lb,
+         label: Qb,
+         className: Vb,
+         circleInfoText: rb,
+         disabled: Ab,
+         onLabelClick: Fb
+       } = bb;
+       const {
+         t: wb
+       } = (0, Yb.F)(), Xb = (0, mb.jsxs)("div", {
+         className: Hb()("Label", {
+           ClickableLabel: void 0 !== Fb
+         }),
+         onClick: Fb,
+         children: [wb(Qb), rb && (0, mb.jsx)(fb.b, {
+ ... (16 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L47-L49` → after: `L55-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L55-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L55-L74) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L47-L49)

```diff
-       return ss && ss.__esModule ? ss : {
-         default: ss
-       }
+       let {
+         checked: Lb,
+         setChecked: Qb,
+         disabled: Yb = !1
+       } = bb;
+       return (0, mb.jsx)("div", {
+         className: "OtherInput ClickableOtherInput",
+         "data-pad-focusable": !0,
+         "aria-disabled": Yb || void 0,
+         onClick: bb => {
+           Yb || Qb(!Lb)
+         },
+         children: (0, mb.jsx)(rb.c, {
+           checked: Lb,
+           onChange: bb => {
+             Qb(bb.target.checked)
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L52-L88` → after: `L77-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L77-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L77-L88) · [Before (L52-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L52-L88)

```diff
-     function Ds(ss, Cs) {
-       var ts = "undefined" !== typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
-       if (!ts) {
-         if (Array.isArray(ss) || (ts = function(ss, Cs) {
-             if (!ss) return;
-             if ("string" === typeof ss) return qs(ss, Cs);
-             var ts = Object.prototype.toString.call(ss).slice(8, -1);
-             "Object" === ts && ss.constructor && (ts = ss.constructor.name);
-             if ("Map" === ts || "Set" === ts) return Array.from(ss);
-             if ("Arguments" === ts || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(ts)) return qs(ss, Cs)
-           }(ss)) || Cs && ss && "number" === typeof ss.length) {
-           ts && (ss = ts);
-           var ks = 0,
-             os = function() {};
-           return {
-             s: os,
- ... (21 more removed lines; see GitHub link above)
+     function wb(bb) {
+       let {
+         checked: Lb,
+         setChecked: Qb,
+         disabled: Yb
+       } = bb;
+       return (0, mb.jsx)("div", {
+         className: Hb()("SwitchContainer", {
+           SwitchContainerDisabled: Yb
+         }),
+         onClick: () => {
+           Yb || Qb(!Lb)
```

#### 5. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L90-L92` → after: `L90-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L90-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L90-L145) · [Before (L90-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L90-L92)

```diff
-         n: function() {
-           var ss = ts.next();
-           return Ps = ss.done, ss
+         children: (0, mb.jsx)(rb.c, {
+           className: "SwitchCheckbox",
+           checked: Lb,
+           onChange: bb => {
+             Qb(bb.target.checked)
+           },
+           disabled: !!Yb
+         })
+       })
+     }
+   },
+   6959: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => mb
+     });
+     var Yb = Qb(1385),
+ ... (40 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L94-L95` → after: `L147-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L147-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L147-L160) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L94-L95)

```diff
-         e: function(ss) {
-           Os = !0, Es = ss
+         disabled: Hb
+       } = bb;
+       const {
+         t: fb
+       } = (0, Sb.F)(), mb = Qb();
+       return (0, rb.jsxs)("div", {
+         className: Vb()("PluginCard", {
+           PluginCardEnabled: mb,
+           PluginCardDisabledForm: Hb
+         }),
+         "data-pad-focusable": !0,
+         "aria-disabled": Hb || void 0,
+         onClick: () => {
+           Hb || Yb(!mb)
```

#### 7. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L97-L103` → after: `L162-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L162-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L162-L199) · [Before (L97-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L97-L103)

```diff
-         f: function() {
-           try {
-             Ps || null == ts.return || ts.return()
-           } finally {
-             if (Os) throw Es
-           }
-         }
+         children: [(0, rb.jsx)("div", {
+           className: "PluginCardIcon",
+           children: (0, rb.jsx)("img", {
+             src: `/textures/games/classic/customGames/${Lb}.png`,
+             alt: Lb
+           })
+         }), (0, rb.jsxs)("div", {
+           className: "PluginCardBody",
+           children: [(0, rb.jsx)("div", {
+             className: "PluginCardTitle",
+             children: fb(Fb[Lb])
+           }), (0, rb.jsx)("div", {
+             className: "PluginCardDescription",
+             children: fb(wb[Lb])
+           })]
+         }), (0, rb.jsx)("span", {
+ ... (22 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L107-L110` → after: `L230-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L230-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L230-L244) · [Before (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L107-L110)

```diff
-     function qs(ss, Cs) {
-       (null == Cs || Cs > ss.length) && (Cs = ss.length);
-       for (var ts = 0, ks = new Array(Cs); ts < Cs; ts++) ks[ts] = ss[ts];
-       return ks
+     function mb(bb) {
+       let {
+         allowed: Lb,
+         notAllowed: Qb
+       } = bb;
+       return (0, rb.jsxs)("ul", {
+         className: "PolicyList",
+         children: [Lb.map((bb => (0, rb.jsx)(fb, {
+           textKey: bb,
+           allowed: !0
+         }, bb))), Qb.map((bb => (0, rb.jsx)(fb, {
+           textKey: bb,
+           allowed: !1
+         }, bb)))]
+       })
```

#### 9. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L113-L117` → after: `L266-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L266-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L266-L269) · [Before (L113-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L113-L117)

```diff
-     function fs(ss, Cs) {
-       for (var ts = 0; ts < Cs.length; ts++) {
-         var ks = Cs[ts];
-         ks.enumerable = ks.enumerable || !1, ks.configurable = !0, "value" in ks && (ks.writable = !0), Object.defineProperty(ss, ks.key, ks)
-       }
+     function kb(bb) {
+       return (0, Sb.createPortal)((0, Tb.jsx)(Fb.c, {
+         ...bb
+       }), document.body)
```

#### 10. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L120-L123` → after: `L274-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L274-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L274-L295) · [Before (L120-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L120-L123)

```diff
-     function Hs(ss, Cs) {
-       return Hs = Object.setPrototypeOf || function(ss, Cs) {
-         return ss.__proto__ = Cs, ss
-       }, Hs(ss, Cs)
+     function lb(bb) {
+       let {
+         onScrolledToEnd: Lb
+       } = bb;
+       const Qb = (0, Yb.useRef)(null),
+         {
+           after: Vb
+         } = (0, Xb.i)(Qb, "y");
+       return (0, Yb.useEffect)((() => {
+         Vb || null === Lb || void 0 === Lb || Lb()
+       }), [Vb, Lb]), (0, Tb.jsx)("div", {
+         ref: Qb,
+         className: Hb()("PublishingPolicyRows", {
+           PublishingPolicyRowsMoreBelow: Vb
+         }),
+         tabIndex: 0,
+ ... (6 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L127-L148` → after: `L299-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L299-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L299-L343) · [Before (L127-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L127-L148)

```diff
-       var Cs = function() {
-         if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
-         if (Reflect.construct.sham) return !1;
-         if ("function" === typeof Proxy) return !0;
-         try {
-           return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
-         } catch (ss) {
-           return !1
-         }
-       }();
-       return function() {
-         var ts, os = ws(ss);
-         if (Cs) {
-           var Es = ws(this).constructor;
-           ts = Reflect.construct(os, arguments, Es)
-         } else ts = os.apply(this, arguments);
- ... (6 more removed lines; see GitHub link above)
+       let {
+         onAnswer: Lb
+       } = bb;
+       const [Qb, Vb] = (0, Yb.useState)(!1), [Hb, Sb] = (0, Yb.useState)(!1), rb = (0, Yb.useCallback)((() => {
+         Sb(!0)
+       }), []);
+       return (0, Tb.jsx)(kb, {
+         close: () => {
+           Lb(!1)
+         },
+         disableExitButton: !0,
+         body: (0, Tb.jsxs)(Fb.g, {
+           className: "PublishingPolicyPopup",
+           title: "worldBuilder:publishingPolicy",
+           padStartsOn: "content",
+           confirm: {
+ ... (29 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L152-L153` → after: `L399-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L399-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L399-L428) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L152-L153)

```diff
-       if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-       return ss
+       let {
+         icon: Lb,
+         title: Qb,
+         disabled: Yb,
+         children: Vb
+       } = bb;
+       return (0, Nb.jsxs)("div", {
+         className: Xb()("ManageCard", {
+           ManageCardDisabled: Yb
+         }),
+         children: [(0, Nb.jsxs)("div", {
+           className: "ManageCardHead",
+           children: [(0, Nb.jsx)("div", {
+             className: "ManageCardIcon",
+             children: (0, Nb.jsx)(Ab.b, {
+               name: Lb
+ ... (14 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L157-L183` → after: `L432-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L432-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L432-L513) · [Before (L157-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L157-L183)

```diff
-       return ws = Object.setPrototypeOf ? Object.getPrototypeOf : function(ss) {
-         return ss.__proto__ || Object.getPrototypeOf(ss)
-       }, ws(ss)
-     }
- 
-     function Xs(ss, Cs, ts) {
-       return Cs in ss ? Object.defineProperty(ss, Cs, {
-         value: ts,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : ss[Cs] = ts, ss
-     }
-     var As = {
-         orientation: {
-           horizontal: {
- ... (11 more removed lines; see GitHub link above)
+       let {
+         label: Lb,
+         caption: Qb,
+         children: Yb
+       } = bb;
+       return (0, Nb.jsxs)("div", {
+         className: "ManageStackedField",
+         children: [(0, Nb.jsx)("div", {
+           className: "ManageStackedFieldLabel",
+           children: Lb
+         }), Yb, Qb && (0, Nb.jsx)("div", {
+           className: "ManageStackedFieldCaption",
+           children: Qb
+         })]
+       })
+     }
+ ... (66 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L185-L198` → after: `L515-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L515-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L515-L697) · [Before (L185-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L185-L198)

```diff
-       },
-       Ss = function(ss) {
-         ! function(ss, Cs) {
-           if ("function" !== typeof Cs && null !== Cs) throw new TypeError("Super expression must either be null or a function");
-           Object.defineProperty(ss, "prototype", {
-             value: Object.create(Cs && Cs.prototype, {
-               constructor: {
-                 value: ss,
-                 writable: !0,
-                 configurable: !0
-               }
-             }),
-             writable: !1
-           }), Cs && Hs(ss, Cs)
+       };
+       return (0, Nb.jsxs)(Nb.Fragment, {
+         children: [!1 === Yb.schematicContainsSpawnBlock && (0, Nb.jsx)("div", {
+           className: "ManageWarningBanner",
+           children: fb("worldBuilder:mustContainSpawnBlock")
+         }), (0, Nb.jsxs)("div", {
+           className: "ManageSettingsGrid",
+           children: [(0, Nb.jsxs)(sb, {
+             icon: "globe",
+             title: fb("worldBuilder:worldRulesSection"),
+             disabled: !Sb,
+             children: [(0, Nb.jsx)(zb, {
+               label: fb("classic:defaultGamemode"),
+               caption: fb("classic:defaultGamemodeDescription"),
+               disabled: mb,
+               children: (0, Nb.jsx)(ab.e, {
+ ... (167 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L200` → after: `L699-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L699-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L699-L706) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L200)

```diff
-         var Cs, ts, ks, Es = Ts(Ps);
+       if (Math.ceil(.75 * Vb.length) > Yb) throw new Cb;
+       return {
+         base64Jpg: Vb,
+         heavilyCompressed: Hb < Bb
+       }
+     }
+     class tb extends Error {}
+     class Cb extends Error {}
```

#### 16. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L202-L217` → after: `L708-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L708-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L708-L795) · [Before (L202-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L202-L217)

```diff
-         function Ps(ss, Cs) {
-           var ts;
-           return function(ss, Cs) {
-             if (!(ss instanceof Cs)) throw new TypeError("Cannot call a class as a function")
-           }(this, Ps), Xs(Ms(ts = Es.call(this, ss, Cs)), "handleFormat", (function(ss) {
-             var Cs = ts.props.format;
-             return Cs ? Cs(ss) : ss
-           })), Xs(Ms(ts), "handleUpdate", (function() {
-             if (ts.slider) {
-               var ss = ts.props.orientation,
-                 Cs = (0, zs.capitalize)(As.orientation[ss].dimension),
-                 ks = ts.slider["offset".concat(Cs)],
-                 os = ts.handle["offset".concat(Cs)];
-               ts.setState({
-                 limit: ks - os,
-                 grab: os / 2
+     function qb(bb) {
+       var Lb;
+       let {
+         schematicId: Qb,
+         hasReadUploadPolicy: Vb,
+         onPolicyValidationError: fb,
+         onThumbnailReady: mb
+       } = bb;
+       const {
+         t: wb
+       } = (0, rb.F)(), [Gb, Tb] = (0, Yb.useState)(null), [kb, ib] = (0, Yb.useState)(""), [ab, lb] = (0, Yb.useState)(""), [sb, xb] = (0, Yb.useState)(!0), [zb, Pb] = (0, Yb.useState)(!1), gb = (0, Yb.useRef)(!1), [Jb, eb] = (0, Yb.useState)(null), [Kb, pb] = (0, Yb.useState)(!1 … [truncated]
+         getRootProps: Eb,
+         getInputProps: Ob,
+         isDragActive: Bb
+       } = (0, ob.c)({
+         accept: {
+ ... (72 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L220-L352` → after: `L829-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L829-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L829-L841) · [Before (L220-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L220-L352)

```diff
-           })), Xs(Ms(ts), "handleStart", (function(ss) {
-             var Cs = ts.props.onChangeStart;
-             document.addEventListener("mousemove", ts.handleDrag), document.addEventListener("mouseup", ts.handleEnd), ts.setState({
-               active: !0
-             }, (function() {
-               Cs && Cs(ss)
-             }))
-           })), Xs(Ms(ts), "handleDrag", (function(ss) {
-             ss.stopPropagation();
-             var Cs = ts.props.onChange,
-               ks = ss.target,
-               os = ks.className,
-               Es = ks.classList,
-               Ps = ks.dataset;
-             if (Cs && "rangeslider__labels" !== os) {
-               var Os = ts.position(ss);
- ... (117 more removed lines; see GitHub link above)
+           }), wb("thumbnail:setAsThumbnailOnceApproved")]
+         }), Kb && (0, Nb.jsx)("div", {
+           className: "ThumbnailUploadWarning",
+           children: wb("thumbnail:heavyCompressionWarning")
+         }), Jb && (0, Nb.jsx)("div", {
+           className: "ThumbnailUploadError",
+           children: Jb
+         }), (0, Nb.jsx)(Hb.m, {
+           disabled: zb,
+           className: "ThumbnailUploadButton",
+           onClick: async () => {
+             if (jb(!0), !gb.current && Gb && yb && Vb) {
+               gb.current = !0, Pb(!0), eb(null);
```

#### 18. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L354-L368` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L843) · [Before (L354-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L354-L368)

```diff
-                 for (Gs.s(); !(Vs = Gs.n()).done;) {
-                   var as = Vs.value,
-                     Fs = this.getPositionFromValue(as),
-                     Bs = this.coordinates(Fs),
-                     bs = Xs({}, Ts, "".concat(Bs.label, "px"));
-                   vs.push((0, hs.jsx)("li", {
-                     className: (0, os.default)("rangeslider__label-item"),
-                     "data-value": as,
-                     onMouseDown: this.handleDrag,
-                     onTouchStart: this.handleStart,
-                     onTouchEnd: this.handleEnd,
-                     style: bs,
-                     children: this.props.labels[as]
-                   }, as))
-                 }
+                 await mb(Gb.base64Jpg, cb, sb ? Qb : null)
```

#### 19. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L370` → after: `L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L845) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L370)

```diff
-                 Gs.e(cs)
+                 eb(bb.errorMessageForUser ? wb(bb.errorMessageForUser, bb.errorMessageTranslationParams) : wb("thumbnail:failedToUploadImage"))
```

#### 20. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L372` → after: `L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L847) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L372)

```diff
-                 Gs.f()
+                 gb.current = !1, Pb(!1)
```

#### 21. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L374-L377` → after: `L849-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L849-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L849-L929) · [Before (L374-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L374-L377)

```diff
-             }
-             return (0, hs.jsxs)("div", {
-               ref: function(Cs) {
-                 ss.slider = Cs
+             } else Vb || fb()
+           },
+           children: wb(zb ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
+         })]
+       })
+     }
+     const ub = 2e3;
+ 
+     function cb(bb) {
+       let {
+         schematicId: Lb,
+         ownedThumbnailCount: Qb,
+         onClose: Vb,
+         onThumbnailReady: Hb
+       } = bb;
+       const {
+ ... (65 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L379-L465` → after: `L931-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L931-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L931-L960) · [Before (L379-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L379-L465)

```diff
-               className: (0, os.default)("rangeslider", "rangeslider-".concat(ks), {
-                 "rangeslider-reverse": Os
-               }, Es),
-               onMouseDown: this.handleDrag,
-               onMouseUp: this.handleEnd,
-               onTouchStart: this.handleStart,
-               onTouchEnd: this.handleEnd,
-               "aria-valuemin": ps,
-               "aria-valuemax": xs,
-               "aria-valuenow": ts,
-               "aria-orientation": ks,
-               children: [(0, hs.jsx)("div", {
-                 className: "rangeslider__fill",
-                 style: Ss
-               }), (0, hs.jsxs)("div", {
-                 ref: function(Cs) {
- ... (71 more removed lines; see GitHub link above)
+               onThumbnailReady: async (bb, Lb, Qb) => {
+                 await Hb(bb, Lb, Qb), Gb(!0), lb.current = setTimeout(Vb, ub)
+               }
+             })]
+           }), (0, Nb.jsxs)("div", {
+             className: "ThumbnailUploadPolicy",
+             children: [(0, Nb.jsx)("h3", {
+               className: "ThumbnailUploadPolicyTitle",
+               children: Sb("thumbnail:uploadPolicy")
+             }), (0, Nb.jsx)(Eb.c, {
+               allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
+               notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
+             }), (0, Nb.jsxs)("label", {
+               className: Xb()("ThumbnailUploadCheckbox Policy", {
+                 ValidationError: ib && !Tb
+               }),
+ ... (14 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L471` → after: `L963-L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L963-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L963-L1069) · [Before (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L471)

```diff
-     function os() {}
+     function yb(bb) {
+       let {
+         imageUrl: Lb,
+         thumbnailName: Qb,
+         onClose: Yb
+       } = bb;
+       const {
+         t: Vb
+       } = (0, rb.F)();
+       return (0, Nb.jsxs)("div", {
+         className: "ThumbnailDeleteConfirm",
+         children: [(0, Nb.jsx)("div", {
+           className: "ThumbnailDeleteConfirmTitle",
+           children: Vb("thumbnail:deleteThumbnail")
+         }), (0, Nb.jsxs)("div", {
+           className: "ThumbnailDeleteConfirmImageContainer",
+ ... (91 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L473-L478` → after: `L1071-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1071-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L1071-L1076) · [Before (L473-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L473-L478)

```diff
-     function Es() {}
-     Es.resetWarningCache = os, ss.exports = function() {
-       function ss(ss, Cs, ts, os, Es, Ps) {
-         if (Ps !== ks) {
-           var Os = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw Os.name = "Invariant Violation", Os
+     function nb(bb) {
+       var Lb;
+       let {
+         rejected: {
+           thumbnail: Qb,
+           rejection: Yb
```

#### 25. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L483` → after: `L1186-L1201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1186-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L1186-L1201) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L483)

```diff
-         return ss
+         Bb.current = Date.now(), tb.current = null;
+         const bb = hb.current;
+         hb.current = null, ub({
+           text: Gb("thumbnail:settingThumbnail"),
+           type: "info"
+         }, !1), eb.c.setSchematicThumbnail(Tb, Sb.schematicId, bb).then((() => {
+           ib.current && (ub({
+             text: Gb("thumbnail:thumbnailUpdated"),
+             type: "success"
+           }, !0), Ob.current = bb, mb("customThumbnailId", bb), mb("customThumbnailBlurhash", void 0), mb("customThumbnailVariants", void 0))
+         })).catch((bb => {
+           ib.current && (ub({
+             text: bb.errorMessageForUser ? Gb(bb.errorMessageForUser, bb.errorMessageTranslationParams) : Gb("thumbnail:failedToSetThumbnail"),
+             type: "error"
+           }, !0), jb(Ob.current))
+         }))
```

#### 26. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L485-L509` → after: `L1203-L1361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1203-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L1203-L1361) · [Before (L485-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L485-L509)

```diff
-       ss.isRequired = ss;
-       var ts = {
-         array: ss,
-         bigint: ss,
-         bool: ss,
-         func: ss,
-         number: ss,
-         object: ss,
-         string: ss,
-         symbol: ss,
-         any: ss,
-         arrayOf: Cs,
-         element: ss,
-         elementType: ss,
-         instanceOf: Cs,
-         node: ss,
- ... (9 more removed lines; see GitHub link above)
+ 
+       function nb(bb) {
+         jb(bb), hb.current = bb;
+         const Lb = Date.now() - Bb.current;
+         Lb >= 1e3 ? Ub() : (ub({
+           text: Gb("thumbnail:settingThumbnail"),
+           type: "info"
+         }, !1), tb.current || (tb.current = setTimeout((() => {
+           Ub()
+         }), 1e3 - Lb)))
+       }
+       return (0, Yb.useEffect)((() => {
+         !1 === kb && Wb()
+       }), [kb, Wb]), (0, Nb.jsxs)("div", {
+         className: "BloxdForm ThumbnailSection",
+         children: [(0, Nb.jsxs)("div", {
+ ... (143 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L511-L537` → after: `L1363-L1405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1363-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L1363-L1405) · [Before (L511-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L511-L537)

```diff
-   },
-   6835: (ss, Cs, ts) => {
-     ss.exports = ts(6844)()
-   },
-   6851: ss => {
-     ss.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
-   },
-   6894: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       default: () => vs
-     });
-     var ks = function() {
-         if ("undefined" !== typeof Map) return Map;
- 
-         function ss(ss, Cs) {
-           var ts = -1;
- ... (11 more removed lines; see GitHub link above)
+     var LL = Qb(2737),
+       QL = Qb(7019),
+       YL = Qb(7023),
+       VL = Qb(7064);
+ 
+     function HL(bb) {
+       let {
+         schematicData: Lb,
+         setTexturePack: Qb,
+         initializeTexturePack: Vb,
+         publishFormEnabled: Hb
+       } = bb;
+       const {
+         t: Sb
+       } = (0, rb.F)(), [fb, mb] = (0, Yb.useState)(null), [Ab, Fb] = (0, Yb.useState)(null), [wb, Gb] = (0, Yb.useState)(!1), Tb = (0, Kb.e)(), kb = Hb && !wb, ib = Lb.customTexturePackKey;
+ 
+ ... (27 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L539-L583` → after: `L1407-L1426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1407-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L1407-L1426) · [Before (L539-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L539-L583)

```diff
-             enumerable: !0,
-             configurable: !0
-           }), Cs.prototype.get = function(Cs) {
-             var ts = ss(this.__entries__, Cs),
-               ks = this.__entries__[ts];
-             return ks && ks[1]
-           }, Cs.prototype.set = function(Cs, ts) {
-             var ks = ss(this.__entries__, Cs);
-             ~ks ? this.__entries__[ks][1] = ts : this.__entries__.push([Cs, ts])
-           }, Cs.prototype.delete = function(Cs) {
-             var ts = this.__entries__,
-               ks = ss(ts, Cs);
-             ~ks && ts.splice(ks, 1)
-           }, Cs.prototype.has = function(Cs) {
-             return !!~ss(this.__entries__, Cs)
-           }, Cs.prototype.clear = function() {
- ... (29 more removed lines; see GitHub link above)
+             children: (0, Nb.jsx)("div", {
+               className: "TexturePackName",
+               children: "No Override"
+             })
+           }), Object.values(LL.p).map((bb => (0, Nb.jsx)(YL.f, {
+             id: bb,
+             isSelected: bb === fb,
+             setSelected: ab,
+             disabled: !kb
+           }, bb)))]
+         }), fb === LL.p.CUSTOM && (0, Nb.jsx)(VL.b, {
+           folderName: Ab,
+           onTexturePackUpdated: ab,
+           disabled: !kb,
+           maxFileSizeMb: 25,
+           packOwner: "customGame"
+ ... (4 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L585-L586` → after: `L1428-L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1428-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L1428-L1449) · [Before (L585-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L585-L586)

```diff
-             function Os() {
-               Ps(Es)
+     function rL(bb) {
+       var Lb;
+       let {
+         gameCategory: Qb,
+         setGameCategory: Yb,
+         disabled: Vb
+       } = bb;
+       const Sb = null !== (Lb = (0, Gb.ob)(Qb)) && void 0 !== Lb ? Lb : "other";
+       return (0, Nb.jsxs)("div", {
+         className: "GameCategoryPicker",
+         children: [(0, Nb.jsx)(ib.d, {
+           label: "worldBuilder:gameCategoryGroup",
+           className: "GameCategoryGroup",
+           disabled: Vb,
+           children: (0, Nb.jsx)(ab.e, {
+             options: Gb.ab.map((bb => ({
+ ... (6 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L589-L595` → after: `L1471-L1518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1471-L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L1471-L1518) · [Before (L589-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L589-L595)

```diff
-             function zs() {
-               var ss = Date.now();
-               if (ts) {
-                 if (ss - os < 2) return;
-                 ks = !0
-               } else ts = !0, ks = !1, setTimeout(Os, Cs);
-               os = ss
+     function mL(bb) {
+       let {
+         editor: Lb,
+         onClose: Qb
+       } = bb;
+       const {
+         t: Yb
+       } = (0, rb.F)(), {
+         schematicData: Vb,
+         updateSchematicData: Hb,
+         publishFormEnabled: fb,
+         formEnabled: mb
+       } = Lb;
+       return (0, Nb.jsxs)(Nb.Fragment, {
+         children: [(0, Nb.jsxs)(sb, {
+           icon: "pen-to-square",
+ ... (32 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L597-L641` → after: `L1520-L1534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1520-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L1520-L1534) · [Before (L597-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L597-L641)

```diff
-             return zs
-           }(this.refresh.bind(this), 20)
-         }
-         return ss.prototype.addObserver = function(ss) {
-           ~this.observers_.indexOf(ss) || this.observers_.push(ss), this.connected_ || this.connect_()
-         }, ss.prototype.removeObserver = function(ss) {
-           var Cs = this.observers_,
-             ts = Cs.indexOf(ss);
-           ~ts && Cs.splice(ts, 1), !Cs.length && this.connected_ && this.disconnect_()
-         }, ss.prototype.refresh = function() {
-           this.updateObservers_() && this.refresh()
-         }, ss.prototype.updateObservers_ = function() {
-           var ss = this.observers_.filter((function(ss) {
-             return ss.gatherActive(), ss.hasActive()
-           }));
-           return ss.forEach((function(ss) {
- ... (29 more removed lines; see GitHub link above)
+           }), (0, Nb.jsx)(fL.d, {})]
+         }), (0, Nb.jsx)(Pb, {
+           schematicData: Vb,
+           updateSchematicData: Hb,
+           publishFormEnabled: fb,
+           formEnabled: mb
+         }), !0 === Vb.gamePublished && (0, Nb.jsx)(sb, {
+           icon: "palette",
+           title: Yb("worldBuilder:texturePackSection"),
+           disabled: !mb,
+           children: (0, Nb.jsx)(HL, {
+             schematicData: Vb,
+             setTexturePack: Lb.setTexturePack,
+             initializeTexturePack: Lb.initializeTexturePack,
+             publishFormEnabled: fb
```

#### 32. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L643-L649` → after: `L1536-L1538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1536-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L1536-L1538) · [Before (L643-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L643-L649)

```diff
-         }
-         return ss
-       },
-       xs = function(ss) {
-         return ss && ss.ownerDocument && ss.ownerDocument.defaultView || Es
-       },
-       Ds = ws(0, 0, 0, 0);
+         })]
+       })
+     }
```

#### 33. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L652` → after: `L1541-L1579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1541-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L1541-L1579) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L652)

```diff
-       return parseFloat(ss) || 0
+       let {
+         editor: Lb
+       } = bb;
+       const {
+         t: Qb
+       } = (0, rb.F)(), {
+         schematicData: Yb,
+         formEnabled: Vb,
+         hasUnsavedChanges: Sb,
+         publishSuspendedUntil: Fb
+       } = Lb, wb = (0, Ib.j)(), Xb = !0 === Yb.gamePublished ? Fb : null, Gb = Vb && Sb && null === Xb;
+       return (0, Nb.jsxs)("footer", {
+         className: "SchematicPageFooter",
+         children: [null !== Xb && (0, Nb.jsx)("div", {
+           className: "SchematicPageFooterNotice",
+           children: wb(Xb)
+ ... (23 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L656-L659` → after: `L1583-L1625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1583-L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L1583-L1625) · [Before (L656-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L656-L659)

```diff
-       for (var Cs = [], ts = 1; ts < arguments.length; ts++) Cs[ts - 1] = arguments[ts];
-       return Cs.reduce((function(Cs, ts) {
-         return Cs + qs(ss["border-" + ts + "-width"])
-       }), 0)
+       let {
+         schematic: Lb,
+         onSchematicUpdate: Qb,
+         onClose: Vb,
+         inSourceWorld: Sb,
+         presetGameCategory: fb
+       } = bb;
+       const {
+         t: mb
+       } = (0, rb.F)();
+ 
+       function Ab() {
+         null === Vb || void 0 === Vb || Vb()
+       }
+       const Fb = (0, SL.b)(Lb, {
+         onNavigateAway: Ab,
+ ... (27 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L663-L686` → after: `L1629-L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1629-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L1629-L1647) · [Before (L663-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L663-L686)

```diff
-       var Cs = ss.clientWidth,
-         ts = ss.clientHeight;
-       if (!Cs && !ts) return Ds;
-       var ks = xs(ss).getComputedStyle(ss),
-         os = function(ss) {
-           for (var Cs = {}, ts = 0, ks = ["top", "right", "bottom", "left"]; ts < ks.length; ts++) {
-             var os = ks[ts],
-               Es = ss["padding-" + os];
-             Cs[os] = qs(Es)
-           }
-           return Cs
-         }(ks),
-         Es = os.left + os.right,
-         Ps = os.top + os.bottom,
-         Os = qs(ks.width),
-         zs = qs(ks.height);
- ... (8 more removed lines; see GitHub link above)
+       let {
+         schematic: Lb,
+         onSchematicUpdate: Qb,
+         onClose: Yb,
+         inSourceWorld: Hb,
+         presetGameCategory: Sb
+       } = bb;
+       Vb.NotificationProvider.showCustomPopup({
+         body: bb => (0, Nb.jsx)(FL, {
+           schematic: Lb,
+           onSchematicUpdate: Qb,
+           onClose: bb,
+           inSourceWorld: Hb,
+           presetGameCategory: Sb
+         }),
+         middleScreenPopupClassName: "SchematicPopup",
+ ... (3 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L688-L692` → after: `L1649-L1663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1649-L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L1649-L1663) · [Before (L688-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L688-L692)

```diff
-     var Ts = "undefined" !== typeof SVGGraphicsElement ? function(ss) {
-       return ss instanceof xs(ss).SVGGraphicsElement
-     } : function(ss) {
-       return ss instanceof xs(ss).SVGElement && "function" === typeof ss.getBBox
-     };
+   },
+   6968: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Xb
+     });
+     var Yb = Qb(1385),
+       Vb = Qb.n(Yb),
+       Hb = Qb(1477),
+       Sb = Qb(1729),
+       rb = Qb(1811),
+       fb = Qb(1710),
+       mb = Qb(1821),
+       Ab = Qb(6972),
+       Fb = Qb(6985),
+       wb = Qb(1569);
```

#### 37. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L695-L698` → after: `L1666-L1731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1666-L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L1666-L1731) · [Before (L695-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L695-L698)

```diff
-       return os ? Ts(ss) ? function(ss) {
-         var Cs = ss.getBBox();
-         return ws(0, 0, Cs.width, Cs.height)
-       }(ss) : Hs(ss) : Ds
+       let {
+         editor: Lb,
+         className: Qb,
+         publishRefusal: Yb = null
+       } = bb;
+       const {
+         t: Xb
+       } = (0, Hb.F)(), {
+         schematicData: Gb,
+         formEnabled: Tb,
+         publishFormEnabled: kb,
+         publishSuspendedUntil: ib
+       } = Lb, ab = !Tb || !kb, lb = (0, Fb.j)();
+       return (0, wb.jsxs)("div", {
+         className: Vb()("PublishButtonContainer", Qb),
+         children: [Lb.canEditSourceWorld && (0, wb.jsxs)(rb.e, {
+ ... (50 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L701` → after: `L1771-L1803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1771-L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L1771-L1803) · [Before (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L701)

```diff
-     function ws(ss, Cs, ts, ks) {
+     function rb() {
+       let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       const {
+         userContext: Lb
+       } = (0, Sb.e)(), [Qb, Hb] = (0, Yb.useState)((() => ({
+         loading: bb && Lb.isLoggedIn(),
+         eligibility: null
+       })));
+       if ((0, Yb.useEffect)((() => {
+           if (!bb || !Lb.isLoggedIn()) return void Hb({
+             loading: !1,
+             eligibility: null
+           });
+           let Qb = !1;
+           return Vb.c.getCreatorEligibility(Lb).then((bb => {
+             Qb || Hb({
+ ... (17 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L703-L706` → after: `L1805-L1809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1805-L1809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L1805-L1809) · [Before (L703-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L703-L706)

```diff
-         x: ss,
-         y: Cs,
-         width: ts,
-         height: ks
+         loading: Qb.loading,
+         eligibility: {
+           thumbnailUploadWait: null !== fb && fb.until > rb ? fb : null,
+           publishSuspendedUntil: null !== mb && mb > rb ? mb : null
+         }
```

#### 40. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L709-L742` → after: `L1812-L1821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1812-L1821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L1812-L1821) · [Before (L709-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L709-L742)

```diff
-     var Xs = function() {
-         function ss(ss) {
-           this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = ws(0, 0, 0, 0), this.target = ss
-         }
-         return ss.prototype.isActive = function() {
-           var ss = Ms(this.target);
-           return this.contentRect_ = ss, ss.width !== this.broadcastWidth || ss.height !== this.broadcastHeight
-         }, ss.prototype.broadcastRect = function() {
-           var ss = this.contentRect_;
-           return this.broadcastWidth = ss.width, this.broadcastHeight = ss.height, ss
-         }, ss
-       }(),
-       As = function(ss, Cs) {
-         var ts = function(ss) {
-           var Cs = ss.x,
-             ts = ss.y,
- ... (18 more removed lines; see GitHub link above)
+ 
+     function fb() {
+       const {
+         t: bb,
+         selectedLanguage: Lb
+       } = (0, Hb.F)();
+       return (Qb, Yb) => bb(Qb, {
+         date: (0, Hb.f)(Lb.code, Qb, Yb, {
+           dateStyle: "medium",
+           timeStyle: "short"
```

#### 41. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L744-L769` → after: `L1823-L1967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1823-L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L1823-L1967) · [Before (L744-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L744-L769)

```diff
-       },
-       Ss = function() {
-         function ss(ss, Cs, ts) {
-           if (this.activeObservations_ = [], this.observations_ = new ks, "function" !== typeof ss) throw new TypeError("The callback provided as parameter 1 is not a function.");
-           this.callback_ = ss, this.controller_ = Cs, this.callbackCtx_ = ts
-         }
-         return ss.prototype.observe = function(ss) {
-           if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
-           if ("undefined" !== typeof Element && Element instanceof Object) {
-             if (!(ss instanceof xs(ss).Element)) throw new TypeError('parameter 1 is not of type "Element".');
-             var Cs = this.observations_;
-             Cs.has(ss) || (Cs.set(ss, new Xs(ss)), this.controller_.addObserver(this), this.controller_.refresh())
-           }
-         }, ss.prototype.unobserve = function(ss) {
-           if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
-           if ("undefined" !== typeof Element && Element instanceof Object) {
- ... (10 more removed lines; see GitHub link above)
+       })
+     }
+ 
+     function mb() {
+       const {
+         t: bb,
+         selectedLanguage: Lb
+       } = (0, Hb.F)();
+       return Qb => {
+         const Yb = "worldBuilder:publishSuspended";
+         return bb(Yb, {
+           date: (0, Hb.f)(Lb.code, Yb, Qb, {
+             dateStyle: "medium",
+             timeStyle: "short",
+             timeZone: "UTC"
+           })
+ ... (129 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L771-L796` → after: `L1969-L1989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1969-L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L1969-L1989) · [Before (L771-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L771-L796)

```diff
-         }, ss.prototype.broadcastActive = function() {
-           if (this.hasActive()) {
-             var ss = this.callbackCtx_,
-               Cs = this.activeObservations_.map((function(ss) {
-                 return new As(ss.target, ss.broadcastRect())
-               }));
-             this.callback_.call(ss, Cs, ss), this.clearActive()
-           }
-         }, ss.prototype.clearActive = function() {
-           this.activeObservations_.splice(0)
-         }, ss.prototype.hasActive = function() {
-           return this.activeObservations_.length > 0
-         }, ss
-       }(),
-       us = "undefined" !== typeof WeakMap ? new WeakMap : new ks,
-       ns = function ss(Cs) {
- ... (10 more removed lines; see GitHub link above)
+         },
+         askingPublishingPolicy: ob,
+         answerPublishingPolicy: function(bb) {
+           jb(!1), bb && cb(!0, rb.K)
+         },
+         editSourceWorld: function() {
+           Kb("Loading"), wb.d.getSourceWorld(gb.schematicId).then((bb => {
+             Ab.gameBridge.send("leaveGame", {
+               reloadPath: "/"
+             }), (0, mb.i)("other"), Pb((0, Vb.b)("classic", bb)), null === lb || void 0 === lb || lb()
+           })).catch((bb => {
+             console.error("Failed to get source world:", bb), Kb("Error"), setTimeout((() => {
+               Kb("Enter")
+             }), 1e3)
+           }))
+         },
+ ... (5 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L798-L800` → after: `L1991-L1993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1991-L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/131.js#L1991-L1993) · [Before (L798-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/131.js#L798-L800)

```diff
-     }));
-     const vs = "undefined" !== typeof Es.ResizeObserver ? Es.ResizeObserver : ns
-   }
+     }
+   },
+   6950: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/132.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/132.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f)

#### 1. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/132.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/132.js#L2)

```diff
- export const ids = [132, 137];
+ export const ids = [132];
```

#### 2. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L4-L14` → after: `L4-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L4-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/132.js#L4-L63) · [Before (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/132.js#L4-L14)

```diff
-   6844: (ss, Cs, ts) => {
-     var ks = ts(6851);
- 
-     function os() {}
- 
-     function Es() {}
-     Es.resetWarningCache = os, ss.exports = function() {
-       function ss(ss, Cs, ts, os, Es, Ps) {
-         if (Ps !== ks) {
-           var Os = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw Os.name = "Invariant Violation", Os
+   39615: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => fb
+     });
+     var Yb = Qb(1385),
+       Vb = Qb.n(Yb),
+       Hb = Qb(73),
+       Sb = Qb(6157),
+       rb = Qb(1569);
+ 
+     function fb(bb) {
+       let {
+         locked: Lb,
+         children: Qb
+       } = bb;
+       const Yb = (0, Hb.useRef)(null),
+ ... (44 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L48-L176` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/132.js#L271) · [Before (L48-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/132.js#L48-L176)

```diff
-   6835: (ss, Cs, ts) => {
-     ss.exports = ts(6844)()
-   },
-   6851: ss => {
-     ss.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
-   },
-   6920: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => ps,
-       h: () => hs
-     });
-     var ks = ts(49),
-       os = ts(1766),
-       Es = ts(1428),
-       Ps = ts(91),
-       Os = ts(5076),
- ... (113 more removed lines; see GitHub link above)
+   39607: (bb, Lb, Qb) => {
```

#### 4. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L179` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/132.js#L274) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/132.js#L179)

```diff
-       h: () => Ts
+       f: () => Ab
```

#### 5. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L181-L182` → after: `L276-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/132.js#L276-L277) · [Before (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/132.js#L181-L182)

```diff
-     var ks = ts(49),
-       os = ts(1325),
+     Qb(73);
+     var Yb = Qb(1385),
```

#### 6. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L184-L213` → after: `L279-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L279-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/132.js#L279-L293) · [Before (L184-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/132.js#L184-L213)

```diff
-       Ps = ts(6828),
-       Os = ts(1778),
-       zs = ts(1679),
-       hs = ts(1428),
-       ps = ts(8542),
-       xs = ts(5107),
-       Ds = ts(6917),
-       qs = ts(6920),
-       fs = ts(1516);
- 
-     function Hs(ss) {
-       let {
-         busy: Cs,
-         disabled: ts,
-         onFiles: ks
-       } = ss;
- ... (14 more removed lines; see GitHub link above)
+       Hb = Qb(6206),
+       Sb = Qb(430),
+       rb = Qb(1477),
+       fb = Qb(1569);
+ 
+     function mb(bb) {
+       let {
+         value: Lb,
+         onChange: Qb,
+         showAll: Yb,
+         disabled: mb = !1
+       } = bb;
+       const {
+         t: Ab
+       } = (0, rb.F)();
```
