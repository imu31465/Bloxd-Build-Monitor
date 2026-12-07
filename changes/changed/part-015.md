# Changed — Bundle Modifications Report (Part 015 / 082)

- **Updated at**: `2026-12-08T00:22 JST`
- **Part**: `15 / 82` (**303** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 014](part-014.md) · [Part 016 →](part-016.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/269.js` (g2svyd.62c6887b → c6caxy.bad429cd · continued)

- **File**: `bundles/bloxd.io/chunks/js/269.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b)

#### 18. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L191-L198` → after: `L176-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L176-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L176-L198) · [Before (L191-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L191-L198)

```diff
- 
-     function Os() {
-       return Es ??= Promise.all([Ps(), (0, ks.e)()]).then((ss => {
-         let [Cs] = ss;
-         return Cs
-       }), (ss => {
-         throw Es = null, ss
-       })), Es
+     class mb {
+       constructor(bb, Lb) {
+         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new Sb(Lb, {
+           ptr: () => bb.rw(),
+           capacity: () => bb.zfb(),
+           reserve: Lb => bb.Zfb(Lb)
+         }), this.net = new Sb(Lb, {
+           ptr: () => bb.Efb(),
+           capacity: () => bb.Ifb(),
+           reserve: Lb => bb.nfb(Lb)
+         }), this.worker = new Sb(Lb, {
+           ptr: () => bb.gmb(),
+           capacity: () => bb.Pmb(),
+           reserve: Lb => bb.vfb(Lb)
+         }), this.cmd = new Sb(Lb, {
+           ptr: () => bb.Sfb(),
+ ... (7 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L200-L225` → after: `L200-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L200-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L200-L223) · [Before (L200-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L200-L225)

```diff
-   },
-   38922: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => Ss
-     });
-     var ks = ts(5910),
-       os = ts(1478),
-       Es = ts(685),
-       Ps = ts(2425),
-       Os = ts(38924),
-       zs = ts(38915);
-     const hs = 10,
-       ps = 3,
-       xs = 3,
-       Ds = [{
-         healthFraction: .25,
- ... (10 more removed lines; see GitHub link above)
+     var Ab = Qb(5046),
+       Fb = Qb(39109),
+       wb = Qb(3796),
+       Xb = Qb(6811),
+       Gb = Qb(39465);
+     const Tb = 1 << 24,
+       kb = "coreFrame",
+       ib = "fatalStatus",
+       ab = "otherCall",
+       lb = "coreRings",
+       Nb = "netIn",
+       sb = "abi",
+       xb = "netOut",
+       zb = "workerOut",
+       Pb = "worldgenHost",
+       gb = "eventWalker",
+ ... (8 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L227-L228` → after: `L225-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L225-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L225-L238) · [Before (L227-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L227-L228)

```diff
-     function Hs(ss) {
-       return "object" !== typeof ss || null === ss || Array.isArray(ss) ? void 0 : ss
+     function Eb(bb, Lb) {
+       bb.forEachWorkerOut(((Qb, Vb, Hb) => {
+         if ((0, Yb.pe)(Qb)) try {
+           var Sb;
+           null === (Sb = Lb.worldgen) || void 0 === Sb || Sb.take(Qb, Hb)
+         } catch (fb) {
+           bb.crash(Pb, fb)
+         } else try {
+           var rb;
+           null === (rb = Lb.mesh) || void 0 === rb || rb.take(Qb, Vb, Hb)
+         } catch (fb) {
+           bb.crash(Ib, fb)
+         }
+       }))
```

#### 21. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L230` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L240) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L230)

```diff
-     const Ts = new Set(ks.b);
+     const Ob = 1048576;
```

#### 22. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L233` → after: `L243-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L243-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L243-L249) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L233)

```diff
-       return "string" === typeof ss ? (0, zs.v)(ss, Cs) : Cs
+       let Qb = !1;
+       const Yb = () => {
+         Qb = !1, Lb()
+       };
+       return () => {
+         !Qb && bb.cursor >= Ob && (Qb = !0, queueMicrotask(Yb))
+       }
```

#### 23. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L237-L238` → after: `L254-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L254-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L254-L267) · [Before (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L237-L238)

```diff
-       return Ms(ss.width, ps)
-     }
+       return ob.has(bb.site) ? bb.error instanceof WebAssembly.RuntimeError || (0, Vb.h)(bb.error) : !hb.has(bb.site) && bb.error instanceof Error
+     }
+     const Cb = "events",
+       qb = [],
+       ub = "debugLog",
+       cb = "terrainTextures",
+       yb = "sunShadowTextures",
+       Wb = "joinWarm",
+       Db = {
+         Home: 0,
+         Play: 1,
+         Joined: 2
+       },
+       Ub = new TextDecoder;
```

#### 24. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L241-L248` → after: `L270-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L270-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L270-L283) · [Before (L241-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L241-L248)

```diff
-       var ts;
-       const ks = null !== (ts = ss.applyTo) && void 0 !== ts ? ts : "both";
-       return "both" === ks || ks === Cs
-     }
- 
-     function As(ss) {
-       const Cs = ws(ss);
-       return "glow" === ss.style ? Cs * xs : Math.ceil(Cs / 2) + 1
+       const {
+         site: Qb,
+         error: Vb,
+         header: Hb
+       } = bb, Sb = Hb ? (0, Yb.he)(Hb.lastError) : "noFrame", rb = `CORE-${Qb===ib?Sb:Qb}`, fb = null === Vb || void 0 === Vb ? "" : ` ${(0,Fb.i)(Vb)}`, mb = {
+         site: Qb,
+         wasmBuild: Lb.wasm,
+         clientVersion: Lb.client
+       };
+       return Hb && (mb.status = String(Hb.status), mb.lastError = Sb, mb.lastErrorCode = String(Hb.lastError), mb.lastErrorDetail = String(Hb.lastErrorDetail), mb.errorCount = String(Hb.errorCount), mb.frameIndex = String(Hb.frameIndex), mb.tickIndex = String(Hb.tickIndex)), {
+         code: rb,
+         message: `core ${Qb}, last error ${Sb};${fb}`,
+         details: mb
+       }
```

#### 25. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L250-L280` → after: `L285-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L285-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L285-L294) · [Before (L250-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L250-L280)

```diff
- 
-     function Ss(ss, Cs, ts) {
-       var ks, ps;
-       const Ss = null !== (ks = Hs(ss.info)) && void 0 !== ks ? ks : {},
-         us = "string" === typeof ss.name ? ss.name : "",
-         ns = Ss.subtitle;
-       if (Array.isArray(Ss.content) && 0 === Ss.content.length && !(Array.isArray(ns) && ns.length > 0)) return null;
-       const vs = "number" === typeof ss.hideNameSeed ? ss.hideNameSeed : null,
-         ls = "" === us || !0 === ss.mesh ? us : (0, os.d)(us, !ts.canSeeRealPlayerNames, vs);
-       if (!ls && !Ss.content) return null;
-       const Vs = "string" === typeof ss.colour ? ss.colour : "default",
-         Gs = Object.hasOwn(Es.B, Vs) ? Es.B[Vs] : void 0,
-         as = Ss.content ? (0, zs.i)(Ss.content, zs.d.DEFAULT_FONT_SIZE, ts, Gs) : [{
-           kind: "text",
-           text: ls,
-           size: zs.d.DEFAULT_FONT_SIZE,
- ... (15 more removed lines; see GitHub link above)
+     class nb {
+       constructor(bb, Lb, Qb) {
+         let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         this.core = bb, this.memory = Lb, this.handlers = Qb, this.webGpu = Yb, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loa … [truncated]
+           ptr: 0,
+           len: 0,
+           net: qb,
+           netOffsets: this.netOffsets,
+           kind: "none"
+         }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new mb(bb, Lb)
```

#### 26. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L282-L345` → after: `L296-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L296-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L296-L356) · [Before (L282-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L282-L345)

```diff
-       Fs.push(...as);
-       const cs = Bs && "" !== us ? ts.socialBadge(us) : null;
-       null !== cs && Fs.push({
-         kind: "rank",
-         rank: Ps.j[cs]
-       }), "number" === typeof ss.kx && Fs.push({
-         kind: "text",
-         text: ` ${ss.kx}m`,
-         size: zs.d.DEFAULT_FONT_SIZE,
-         colour: "#cef3ff"
-       });
-       const Ks = ns ? (0, zs.i)(ns, zs.d.DEFAULT_SUBTITLE_FONT_SIZE, ts) : null,
-         Rs = "string" === typeof Ss.backgroundColor ? Ss.backgroundColor : "#22283b",
-         Ls = "string" === typeof Ss.subtitleBackgroundColor ? Ss.subtitleBackgroundColor : "#1a1e2d",
-         gs = Hs(Ss.healthbar),
-         Us = Hs(Ss.border),
- ... (48 more removed lines; see GitHub link above)
+       get netKeptFrames() {
+         return this.keptFrames
+       }
+       get netWrittenSinceFrame() {
+         return this.rings.net.cursor - this.netKept
+       }
+       hasPendingCommands() {
+         return this.rings.cmd.cursor > 0
+       }
+       framePaces(bb) {
+         if (this.stopped || this.drawsHeld) return !1;
+         try {
+           return this.core.Nfb(bb)
+         } catch (Lb) {
+           return this.crash(kb, Lb), !1
+         }
+ ... (45 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L348-L390` → after: `L364-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L364-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L364-L399) · [Before (L348-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L348-L390)

```diff
-           if (Us) {
-             const Cs = [];
-             Xs(Us, "nametag") && Cs.push({
-               x: oC,
-               y: EC,
-               width: kC,
-               height: is.height + (Ks ? rs.height : 0)
-             }), ks && Xs(Us, "healthbar") && Cs.push(ks), Cs.length > 0 && function(ss, Cs, ts) {
-               const ks = ws(Cs),
-                 os = ks / 2,
-                 Es = ss => ss.width > 0 && ss.height > 0,
-                 Ps = ts.map((ss => ({
-                   x: ss.x + os,
-                   y: ss.y + os,
-                   width: ss.width - ks,
-                   height: ss.height - ks
- ... (27 more removed lines; see GitHub link above)
+         }
+         sb ??= null === (Qb = this.gameHost) || void 0 === Qb ? void 0 : Qb.takeFault();
+         const Pb = this.stopped || null !== xb || void 0 !== sb;
+         this.rings.reset(Pb ? Sb.cursor : Tb, Pb ? fb.cursor : ab, Pb ? mb.cursor : lb);
+         const eb = null === xb && void 0 === sb,
+           Kb = eb && !this.stopped && wb === Yb.F.Fatal && 0 === this.core.oX(),
+           pb = eb && !Kb ? this.headerView() : null,
+           Mb = Kb ? {
+             ...null !== (ob = this.lastHeader) && void 0 !== ob ? ob : (0, Yb.Me)(new Uint32Array(Yb._)),
+             status: Yb.F.Fatal,
+             lastError: Yb.D.CoreBusy,
+             lastErrorDetail: 0
+           } : null === pb ? null : (0, Yb.Me)(pb);
+         var ob;
+         null !== Mb && (this.lastHeader = Mb);
+         const jb = null !== Mb && wb !== Yb.F.Fatal,
+ ... (20 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L394-L458` → after: `L414-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L414-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L414-L464) · [Before (L394-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L394-L458)

```diff
-     }
-   },
-   38915: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Os,
-       h: () => As,
-       i: () => Hs,
-       k: () => ns,
-       o: () => us,
-       s: () => Ss,
-       v: () => xs,
-       z: () => qs
-     });
-     var ks = ts(685),
-       os = ts(392),
-       Es = ts(2509),
- ... (49 more removed lines; see GitHub link above)
+       handEnvEvents() {
+         for (const Hb of this.graceEvents) {
+           if (this.stopped) return !1;
+           try {
+             var bb, Lb;
+             null === (bb = (Lb = this.handlers).onReconnectGrace) || void 0 === bb || bb.call(Lb, Hb)
+           } catch (Vb) {
+             return this.crashOn(Jb, Vb), !1
+           }
+         }
+         for (const Hb of this.envEvents) {
+           if (this.stopped) return !1;
+           try {
+             var Qb, Yb;
+             null === (Qb = (Yb = this.handlers).onEnvEvent) || void 0 === Qb || Qb.call(Yb, Hb)
+           } catch (Vb) {
+ ... (35 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L460-L468` → after: `L466-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L466-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L466-L473) · [Before (L460-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L460-L468)

```diff
-         if (ps(hs) && "icon" in hs && !("mainRGB" in hs)) {
-           const ss = Ds(hs.style);
-           Es.push({
-             kind: "icon",
-             icon: String(hs.icon),
-             size: xs(null === ss || void 0 === ss ? void 0 : ss.fontSize, Os.DEFAULT_FONT_SIZE),
-             colour: (0, os.jc)(ss)
-           });
-           continue
+         return !0
+       }
+       setHoldDraws(bb) {
+         this.drawsHeld = bb
+       }
+       setUiPrefs(bb) {
+         this.unsentUiPrefs = {
+           ...bb
```

#### 30. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L470-L477` → after: `L475-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L475-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L475-L478) · [Before (L470-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L470-L477)

```diff
-         if (ps(hs) && (0, os.Bb)(hs)) {
-           Es.push({
-             kind: "text",
-             text: "",
-             size: Cs,
-             colour: ks
-           });
-           continue
+       }
+       setEnvPrefs(bb) {
+         this.unsentEnvPrefs = {
+           ...bb
```

#### 31. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L479-L494` → after: `L480-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L480-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L480-L643) · [Before (L479-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L479-L494)

```diff
-         let ss, qs;
-         ps(hs) && (0, os.yb)(hs) ? (ss = ts.keyBindingText(String(hs.action)), qs = Ds(hs.style)) : ps(hs) && "str" in hs ? (ss = hs.str, qs = Ds(hs.style)) : ss = hs;
-         const Hs = xs(null === (Ps = qs) || void 0 === Ps ? void 0 : Ps.fontSize, Cs),
-           Ts = null !== (zs = (0, os.jc)(qs)) && void 0 !== zs ? zs : ks;
-         if (ps(ss) && "string" === typeof ss.translationKey) {
-           const Cs = ts.translate(ss.translationKey, ss.params);
-           if (Cs.some((ss => "string" !== typeof ss))) {
-             for (const ss of Cs) Es.push("string" === typeof ss ? {
-               kind: "text",
-               text: ss,
-               size: Hs,
-               colour: Ts
-             } : {
-               kind: "icon",
-               icon: ss.icon,
-               size: Hs
+       }
+       setLookPrefs(bb) {
+         this.unsentLookPrefs = {
+           ...bb
+         }
+       }
+       queueOptions(bb, Lb) {
+         return !this.isStopped && (Lb.byteLength > Yb.dc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
+           aux: bb,
+           payload: Lb
+         }), !0))
+       }
+       setChunkCap(bb) {
+         return this.callCore("setChunkCap", null, (Lb => Lb.Hmb(bb)))
+       }
+       shedMemory(bb) {
+ ... (148 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L496` → after: `L645-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L645-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L645-L703) · [Before (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L496)

```diff
-             continue
+             null === (Fb = (wb = this.handlers).onCoreErrors) || void 0 === Fb || Fb.call(wb, Lb, Kb(1 + 2 * bb))
+           } else if (eb === Yb.Q.RenderReload) {
+             var Xb, Gb;
+             if (fb !== Yb.ed.BYTES) return this.crash(Cb, `RenderReload at ${Ab} of ${fb} bytes`), qb;
+             null === (Xb = (Gb = this.handlers).onRenderReload) || void 0 === Xb || Xb.call(Gb, Kb(0), Kb(1), Kb(2))
+           } else if (eb === Yb.Q.JoinPreloadEnded) {
+             var Tb, kb;
+             if (fb !== Yb.tb.BYTES) return this.crash(Cb, `JoinPreloadEnded at ${Ab} of ${fb} bytes`), qb;
+             null === (Tb = (kb = this.handlers).onJoinPreloadEnded) || void 0 === Tb || Tb.call(kb, {
+               chunks: Kb(Yb.tb.CHUNKS),
+               bytes: Kb(Yb.tb.BYTES_HELD),
+               asked: Kb(Yb.tb.ASKED),
+               replaced: Kb(Yb.tb.REPLACED),
+               dropped: Kb(Yb.tb.DROPPED)
+             })
+           } else if (eb === Yb.Q.Images) {
+ ... (43 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L499-L504` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L707) · [Before (L499-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L499-L504)

```diff
-         Es.push({
-           kind: "text",
-           text: fs(ss, ts),
-           size: Hs,
-           colour: Ts
-         })
+         return Hb
```

#### 34. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L506-L545` → after: `L709-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L709-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L709-L718) · [Before (L506-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L506-L545)

```diff
-       return Es
-     }
- 
-     function Ts(ss) {
-       return void 0 !== ss && "rank" !== ss.kind
-     }
- 
-     function Ms(ss, Cs) {
-       const ts = Ts(ss),
-         ks = Ts(Cs);
-       return void 0 === ss && !ks || !ts && void 0 === Cs ? 0 : ts !== ks ? .5 * Os.HORIZONTAL_PADDING : 0
-     }
- 
-     function ws(ss) {
-       return "rank" === ss.kind ? Os.DEFAULT_FONT_SIZE : ss.size
-     }
- ... (24 more removed lines; see GitHub link above)
+       takeSends(bb) {
+         this.atSendsStop = !0;
+         try {
+           bb()
+         } catch (Lb) {
+           this.crashOn(Mb, Lb)
+         } finally {
+           this.atSendsStop = !1
+         }
+         return !this.stopped
```

#### 35. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L547-L550` → after: `L720-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L720-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L720-L724) · [Before (L547-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L547-L550)

```diff
-       return {
-         width: Es,
-         height: ks + Os.VERTICAL_PADDING,
-         sizes: os
+       forEachNetOut(bb) {
+         this.forEachOut(xb, "net-out", Yb.cb.NetOutPtr, Yb.cb.NetOutLen, Yb.Wb, 0, ((Lb, Qb, Vb, Hb) => {
+           const Sb = (0, Yb.we)(Qb);
+           Sb === Yb._b.Frame ? bb((0, Yb.te)(Qb), Vb) : this.crash(xb, `net-out record at ${Hb} is kind ${Sb}, not a frame`)
+         }))
```

#### 36. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L552-L558` → after: `L726-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L726-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L726-L731) · [Before (L552-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L552-L558)

```diff
-     }
- 
-     function Ss(ss, Cs, ts, ks, os, Es, Ps) {
-       Cs += Ms(void 0, ss[0]);
-       for (let Os = 0; Os < ss.length; Os++) {
-         const zs = us(ss[Os], Cs, ts, ks, os, Es, Ps);
-         Cs += 0 === zs ? 0 : zs + Ms(ss[Os], ss[Os + 1])
+       forEachWorkerOut(bb) {
+         this.forEachOut(zb, "worker-out", Yb.cb.WorkerOutPtr, Yb.cb.WorkerOutLen, Yb.Pd, 4, ((Lb, Qb, Vb, Hb) => {
+           const Sb = 255 & Lb,
+             rb = Sb === Yb.ce.Init ? this.initOf(Vb, Hb) : Vb;
+           null !== rb && bb(Sb, Lb >>> 8 & 16777215, rb)
+         }))
```

#### 37. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L560-L616` → after: `L733-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L733-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L733-L756) · [Before (L560-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L560-L616)

```diff
-     }
- 
-     function us(ss, Cs, ts, os, ps, xs, Ds, qs) {
-       var fs;
-       if ("icon" === ss.kind) {
-         const ks = (0, Ps.d)(ss.icon);
-         var Hs;
-         if (ks) return function(ss, Cs, ts, ks, os, Es) {
-           const Ps = ks / Math.max(ss.width, ss.height);
-           vs(Es, new Path2D(ss.path), Cs + (ks - ss.width * Ps) / 2, ts + (ks - ss.height * Ps) / 2, Ps, os, "black")
-         }(ks, Cs, ts + Os.VERTICAL_PADDING / 2, ss.size, null !== (Hs = ss.colour) && void 0 !== Hs ? Hs : "white", ps), ss.size;
-         const os = xs.iconImage(ss.icon);
-         return os && Ds.push({
-           image: os,
-           x: Cs,
-           y: ts + Os.VERTICAL_PADDING / 2,
- ... (41 more removed lines; see GitHub link above)
+       initOf(bb, Lb) {
+         const Qb = this.memory().buffer;
+         if (bb.byteLength !== Yb.gb) return this.crash(zb, `worker-out Init record at ${Lb} is ${bb.byteLength} bytes, not a view`), null;
+         const Vb = new DataView(bb.buffer, bb.byteOffset, Yb.gb),
+           Hb = Vb.getUint32(0, !0),
+           Sb = Vb.getUint32(4, !0);
+         return Hb + Sb > Qb.byteLength ? (this.crash(zb, `worker-out Init record at ${Lb} names ${Sb} bytes at ${Hb} outside ${Qb.byteLength} bytes of memory`), null) : new Uint8Array(Qb, Hb, Sb)
+       }
+       forEachOut(bb, Lb, Qb, Vb, Hb, Sb, rb) {
+         if (!this.headerReadable()) return;
+         const fb = this.headerView(),
+           mb = fb[Qb],
+           Ab = fb[Vb];
+         if (0 === Ab) return;
+         const Fb = this.memory().buffer;
+         if (mb % 4 !== 0 || mb + Ab > Fb.byteLength) return void this.crash(bb, `${Lb} of ${Ab} bytes at ${mb} outside ${Fb.byteLength} bytes of memory`);
+ ... (8 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L618-L629` → after: `L758-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L758-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L758-L816) · [Before (L618-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L618-L629)

```diff
-         of ss) Cs.imageSmoothingEnabled = !1, Cs.drawImage(ts, ks, os, Es, Es)
-     }
- 
-     function vs(ss, Cs, ts, ks, os, Es, Ps) {
-       const zs = Os.TEXT_SHADOW_WIDTH;
-       for (const Os of [-1, 1])
-         for (const Es of [-1, 1]) ls(ss, Cs, ts + zs * Os, ks + zs * Es, os, Ps);
-       ls(ss, Cs, ts, ks, os, Es)
-     }
- 
-     function ls(ss, Cs, ts, ks, os, Es) {
-       ss.save(), ss.translate(ts, ks), ss.scale(os, os), ss.fillStyle = Es, ss.fill(Cs), ss.restore()
+       }
+       forEachEvent(bb) {
+         if (this.stopped || null === this.lastHeader) return;
+         const Lb = this.headerView(),
+           Qb = Lb[Yb.cb.EventsPtr],
+           Vb = Lb[Yb.cb.EventsLen];
+         if (0 === Vb) return;
+         const Hb = this.memory().buffer;
+         if (Qb % 4 !== 0 || Qb + Vb > Hb.byteLength) return void this.crash(Cb, `events of ${Vb} bytes at ${Qb} outside ${Hb.byteLength} bytes of memory`);
+         const Sb = new DataView(Hb, Qb, Vb);
+         let rb = 0;
+         for (; rb < Vb;) {
+           const Lb = rb + Yb.O,
+             Qb = Lb <= Vb ? Sb.getUint32(rb, !0) : -1,
+             Hb = Qb >>> 16;
+           if (Qb < 0 || Hb > Vb - Lb) return void this.crash(Cb, `event record at ${rb} overruns its ${Vb} bytes`);
+ ... (43 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L632` → after: `L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L819) · [Before (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L632)

```diff
-   38998: (ss, Cs, ts) => {
+   39465: (bb, Lb, Qb) => {
```

#### 40. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L635-L642` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L822) · [Before (L635-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L635-L642)

```diff
-       f: () => hC,
-       g: () => Ns,
-       k: () => sC,
-       o: () => CC,
-       r: () => tC,
-       v: () => DC,
-       z: () => ms,
-       C: () => ds
+       f: () => Hb
```

#### 41. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L644-L659` → after: `L824-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L824-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L824-L825) · [Before (L644-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L644-L659)

```diff
-     var ks = ts(5910),
-       os = ts(5930),
-       Es = ts(36541),
-       Ps = ts(5215),
-       Os = ts(5213),
-       zs = ts(1702),
-       hs = ts(38902),
-       ps = ts(91),
-       xs = ts(1469),
-       Ds = ts(38924),
-       qs = ts(39006),
-       fs = ts(404),
-       Hs = ts(39015);
-     const Ts = "Jetbrains Mono",
-       Ms = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
-       ws = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02 … [truncated]
+     var Yb = Qb(6655);
+     let Vb = null;
```

#### 42. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L662-L665` → after: `L828-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L828-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L828-L835) · [Before (L662-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L662-L665)

```diff
-       return ss.split(",").map((ss => {
-         const [Cs, ts = Cs] = ss.slice(2).split("-");
-         return [parseInt(Cs, 16), parseInt(ts, 16)]
-       }))
+       Vb = {
+         scanned: !1
+       };
+       try {
+         return bb()
+       } finally {
+         Vb = null
+       }
```

#### 43. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L668-L671` → after: `L850-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L850-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L850-L864) · [Before (L668-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L668-L671)

```diff
-         latin: Xs(Ms),
-         rest: Xs(ws)
-       },
-       Ss = new RegExp(`[${As.rest.map((ss=>{let[Cs,ts]=ss;return`\\u{${Cs.toString(16)}}-\\u{${ts.toString(16)}}`})).join("")}]`, "u");
+       webgpu: "rust_webgpu",
+       webgl: "rust_webgl2",
+       webgl1: "rust_webgl1"
+     }
+   },
+   39109: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => rb,
+       e: () => mb,
+       g: () => Sb,
+       i: () => Fb
+     });
+     var Yb = Qb(39099),
+       Vb = Qb(7);
+     const Hb = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
```

#### 44. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L674-L676` → after: `L867-L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L867-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L867-L869) · [Before (L674-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L674-L676)

```diff
-       return Cs => {
-         console.warn(`[bloxd-wasm-client] the text font's ${ss} file did not load`, Cs)
-       }
+       if (bb instanceof WebAssembly.RuntimeError) return !0;
+       const Lb = bb instanceof Error ? bb.stack : void 0;
+       return "string" === typeof Lb && Hb.test(Lb)
```

#### 45. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L720-L721` → after: `L872-L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L872-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L872-L879) · [Before (L720-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L720-L721)

```diff
-     function ds() {
-       return Is
+     function rb(bb, Lb, Qb) {
+       var Vb;
+       const Sb = bb instanceof Error ? bb.name : "thrown",
+         rb = (bb instanceof Error && null !== (Vb = bb.stack) && void 0 !== Vb ? Vb : "").split("\n").filter((bb => Hb.test(bb))).slice(0, 8).map((bb => bb.trim())),
+         fb = null === Lb ? "wasm memory unknown" : `wasm memory ${Math.round(Lb/2**20)} MB`,
+         mb = null === Qb.panic ? "" : `, panic: ${(0,Yb.f)(Qb.panic)}`,
+         Ab = `${Sb}: ${bb instanceof Error?bb.message:String(bb)}`;
+       return `${(0,Yb.l)(Qb.kind,Qb.refusedBytes)} ${Ab} (${fb})${mb}${rb.length>0?` | ${rb.join(" < ")}`:""}`
```

#### 46. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L723` → after: `L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L881) · [Before (L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L723)

```diff
-     const es = new Set;
+     const fb = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;
```

#### 47. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L726-L727` → after: `L884-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L884-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L884-L891) · [Before (L726-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L726-L727)

```diff
-       return es.add(ss), () => {
-         es.delete(ss)
+       var Lb;
+       let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(bb instanceof Error) || !fb.test(bb.message)) return {};
+       if (!("detached" in Qb)) return {
+         arrayBufferDetached: "absent"
+       };
+       return {
+         arrayBufferDetached: (0, Vb.V)(null === (Lb = (0, Vb.O)(Qb, "detached")) || void 0 === Lb ? void 0 : Lb.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
```

#### 48. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L730-L785` → after: `L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L894) · [Before (L730-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L730-L785)

```diff
- 
-     function ms() {
-       Is++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (vs.clear(), ls.clear(), Vs = !1, Ys = "all") : "none" === Ys && (Ys = "notBoards");
-       for (const ss of es) ss()
-     }(0, Ds.j)((() => {
-       ms(!1)
-     })), (0, zs.p)((() => {
-       (function() {
-         const ss = ys;
-         return ys = !1, ss
-       })() && ms(!1)
-     }));
-     const sC = new class {
-       constructor(ss) {
-         this.loaded = ss, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
-       }
- ... (40 more removed lines; see GitHub link above)
+     const Ab = 500;
```

#### 49. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L788` → after: `L897-L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L897-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L897-L907) · [Before (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L788)

```diff
-       Object.assign(Zs, ss), Zs.loadsFontRest && sC.loadRest(), ms(!1)
+       let Lb = "[object Object]";
+       try {
+         Lb = String(bb)
+       } catch {}
+       if ("[object Object]" !== Lb) return Lb;
+       try {
+         var Qb, Yb;
+         return null !== (Qb = null === (Yb = JSON.stringify(bb)) || void 0 === Yb ? void 0 : Yb.slice(0, Ab)) && void 0 !== Qb ? Qb : Lb
+       } catch {
+         return Lb
+       }
```

#### 50. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L791-L802` → after: `L920-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L920-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L920-L921) · [Before (L791-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L791-L802)

```diff
-     function tC(ss) {
-       if (ss === Qs) return;
-       const Cs = Qs;
-       Qs = ss,
-         function(ss) {
-           if (Vs) return !0;
-           const Cs = ss.flatMap((ss => null === ss ? [] : [(0, fs.Qc)(ss)]));
-           for (const ts of ls)
-             for (const ss of Cs)
-               if (ts.includes(ss)) return !0;
-           return !1
-         }([Cs, ss]) && ms()
+     function Vb(bb, Lb) {
+       return Hb(bb, Lb) ? `trap=alloc_failed ${Lb} bytes` : `trap=${bb}`
```

#### 51. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L805-L807` → after: `L924-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L924-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L924-L925) · [Before (L805-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L805-L807)

```diff
-     function kC(ss) {
-       if ("none" === Ys || null === ss) return;
-       ss(is, "all" === Ys ? 0 : rs, new Uint8Array(0)) && (Ys = "none")
+     function Hb(bb, Lb) {
+       return "unreachable" === bb && Lb > 0
```

#### 52. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L813-L818` → after: `L929-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L929-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L929-L935) · [Before (L813-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L813-L818)

```diff
-       var ks;
-       const os = ts ? `${ss}#${ts.join(",")}` : ss,
-         Es = oC.get(os);
-       if (Es) return Es.image;
-       const Ps = {
-         image: null !== (ks = EC.get(os)) && void 0 !== ks ? ks : null
+       const Yb = function(bb) {
+         return bb instanceof WebAssembly.RuntimeError ? /unreachable/i.test(bb.message) ? "unreachable" : /out of bounds/i.test(bb.message) ? "out_of_bounds" : "runtime_error" : (bb instanceof RangeError || bb instanceof Error && "InternalError" === bb.name) && /call stack|recurs … [truncated]
+       }(bb);
+       if ("unreachable" !== Yb) return {
+         kind: Yb,
+         panic: null,
+         refusedBytes: 0
```

#### 53. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L820-L854` → after: `L937-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L937-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L937-L943) · [Before (L820-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L820-L854)

```diff
-       return oC.set(os, Ps), Cs().then((async ss => {
-         if (null === ss) return null;
-         const Cs = new Image;
-         Cs.crossOrigin = "anonymous", Cs.src = ss, await Cs.decode();
-         const ks = await createImageBitmap(Cs);
-         if (!ts) return ks;
-         try {
-           return function(ss, Cs) {
-             let [ts, ks, os] = Cs;
-             const Es = (0, hs.g)(ss.width, ss.height),
-               {
-                 canvas: Ps
-               } = Es;
-             return Es.drawImage(ss, 0, 0), Es.globalCompositeOperation = "multiply", Es.fillStyle = `rgb(${ts}, ${ks}, ${os})`, Es.fillRect(0, 0, Ps.width, Ps.height), Es.globalCompositeOperation = "destination-in", Es.drawImage(ss, 0, 0), Ps
-           }(ks, ts)
-         } finally {
- ... (19 more removed lines; see GitHub link above)
+       const Vb = Lb(),
+         Hb = Qb();
+       return {
+         kind: Yb,
+         panic: Hb > 0 ? null : Vb,
+         refusedBytes: Hb
+       }
```

#### 54. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L858-L920` → after: `L948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L948) · [Before (L858-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L858-L920)

```diff
-       return OC.has(ss) ? PC(`icon:${ss}`, (async () => {
-         var Cs, ts;
-         return null !== (Cs = null === (ts = (0, qs.j)()) || void 0 === ts ? void 0 : ts.textureUrl(ss)) && void 0 !== Cs ? Cs : (await (0, Gs.c)()).ingameIconUrl(ss)
-       })) : null
-     }
-     let xC = "unasked";
-     const DC = {
-       get canSeeRealPlayerNames() {
-         return ps.featureFlags.canSeeRealPlayerNames
-       },
-       get canSeePlayerWrittenText() {
-         return ps.featureFlags.canSeePlayerWrittenText
-       },
-       get localPlayerDbId() {
-         return Qs
-       },
- ... (47 more removed lines; see GitHub link above)
+       return bb.replace(/\s*\n\s*/g, " / ").slice(0, rb)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/270.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/270.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3)

#### 1. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L4-L10368` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/270.js#L4-L16) · [Before (L4-L10368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/270.js#L4-L10368)

```diff
-   56502: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Ts,
-       f: () => Os,
-       g: () => Ps,
-       k: () => hs
-     });
-     var ks = ts(40275),
-       os = ts(41907),
-       Es = ts(41899);
- 
-     function Ps(ss, Cs, ts, ks) {
-       const os = Es.x;
-       Cs.fill(0), ss.gravity.toArray(Cs, os.gravity), ss.colorDead.toArray(Cs, os.colorDead), ts[os.ramp] = ss.useRampGradients ? 1 : 0;
-       const Ps = ss.getColorGradients(),
-         Os = Ds(ss, Ps, "colour", ks);
- ... (10349 more removed lines; see GitHub link above)
+   39142: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       ITEM_FILES_WITHOUT_SPRITE: () => rb,
+       ITEM_SPRITES: () => Hb,
+       ITEM_SPRITES_WITHOUT_FILE: () => Sb,
+       ITEM_SPRITE_RUNS: () => Vb,
+       MAX_SPRITE_ITEM_ID: () => Yb
+     });
+     const Yb = 10217,
+       Vb = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
+       Hb = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
+       Sb = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
+       rb = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/271.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/271.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c)

#### 1. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L4` → after: `L4-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L4-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/271.js#L4-L131) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/271.js#L4)

```diff
-   39225: (ss, Cs, ts) => {
+   39145: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       capturePreviewPicture: () => ab,
+       holdPreviewsLow: () => Hb.d,
+       openLiveFigure: () => ib,
+       pageRenderBackend: () => Xb.E,
+       rasterNametag: () => wb.rasterNametag,
+       yoursOnly: () => Gb
+     });
+     var Yb = Qb(36893),
+       Vb = Qb(36881),
+       Hb = Qb(39147),
+       Sb = Qb(39152),
+       rb = Qb(4768),
+       fb = Qb(5524);
+     var mb = Qb(39157),
+ ... (112 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L11-L16` → after: `L139-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L139-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/271.js#L139-L143) · [Before (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/271.js#L11-L16)

```diff
-       i: () => ps,
-       k: () => Os,
-       o: () => Ps,
-       p: () => hs,
-       s: () => ks,
-       v: () => Es
+       f: () => rb,
+       j: () => Sb,
+       m: () => mb,
+       n: () => Yb,
+       o: () => Hb
```

#### 3. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L31-L32` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/271.js#L158-L159) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/271.js#L31-L32)

```diff
-         title: `wasmUnsupported:${ss}Title`,
-         help: `wasmUnsupported:${ss}Help${Cs?"App":""}`,
+         title: `wasmUnsupported:${bb}Title`,
+         help: `wasmUnsupported:${bb}Help${Lb?"App":""}`,
```

#### 4. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L51` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/271.js#L178) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/271.js#L51)

```diff
-         help: Cs ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${ss}StillHelp`
+         help: Lb ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${bb}StillHelp`
```

#### 5. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L58` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/271.js#L185) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/271.js#L58)

```diff
-         title: `wasmUnsupported:${ss}Title`,
+         title: `wasmUnsupported:${bb}Title`,
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/272.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/272.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf)

#### 1. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/272.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/272.js#L4)

```diff
-   39243: (ss, Cs, ts) => {
+   39186: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/272.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/272.js#L6)

```diff
-       CreateCustomLobby: () => Fs
+       rasterNametag: () => Sb
```

#### 3. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L8-L46` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/272.js#L8-L13) · [Before (L8-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/272.js#L8-L46)

```diff
-     ts(39245);
-     var ks = ts(6071),
-       os = ts(49),
-       Es = ts(2025),
-       Ps = ts(1325),
-       Os = ts.n(Ps),
-       zs = ts(5070),
-       hs = ts(1350),
-       ps = ts(1438),
-       xs = ts(6027),
-       Ds = ts(1766),
-       qs = ts(39253),
-       fs = ts(1428),
-       Hs = ts(103),
-       Ts = ts(1839),
-       Ms = ts(12),
- ... (23 more removed lines; see GitHub link above)
+     var Yb = Qb(39189),
+       Vb = Qb(39195),
+       Hb = Qb(39291);
+     async function Sb(bb) {
+       var Lb;
+       await Hb.n.load();
```

#### 4. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L48-L51` → after: `L15-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L15-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/272.js#L15-L23) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/272.js#L48-L51)

```diff
-         baseOptions: {
-           gameNameWithVariation: is ? "classic" : Bs,
-           name: "",
-           visibility: "unlisted"
+           name: bb.name,
+           info: null,
+           colour: null !== (Lb = bb.nameColour) && void 0 !== Lb ? Lb : "default",
+           ranks: bb.ranks,
+           effects: [],
+           health: null,
+           CS: null,
+           hideNameSeed: null,
+           player: !bb.isYou && void 0 === bb.relation
```

#### 5. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L53-L79` → after: `L25-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/272.js#L25-L27) · [Before (L53-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/272.js#L53-L79)

```diff
-         listedOptions: {
-           description: "",
-           color: "",
-           emojis: ""
-         },
-         mapOptions: {
-           mapType: "classic_creativeFlat" === Bs ? "flat" : "default",
-           schematicIdList: []
-         },
-         worldOptions: null
-       };
-       is && (Is.worldOptions = {
-         defaultGamemode: cs,
-         disableProtectors: !1,
-         spawnProtection: !0,
-         disableTpRequests: !1,
- ... (11 more removed lines; see GitHub link above)
+         Sb = document.createElement("canvas");
+       Sb.getContext("2d", {
+         willReadFrequently: !0
```

#### 6. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L81-L90` → after: `L29-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L29-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/272.js#L29-L33) · [Before (L81-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/272.js#L81-L90)

```diff
-       const [Ys, ds] = (0, os.useState)(Is), [es, Ns] = (0, os.useState)(null);
- 
-       function ms(ss, Cs) {
-         ds({
-           ...Ys,
-           baseOptions: {
-             ...Ys.baseOptions,
-             [ss]: Cs
-           }
-         })
+       const [rb, fb] = (0, Vb.e)((0, Vb.h)(Yb.b.Nametag, Qb), Sb, !0);
+       return 0 === rb || 0 === fb ? null : {
+         src: Sb.toDataURL("image/png"),
+         width: rb,
+         height: fb
```

#### 7. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L477-L705` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/272.js#L36) · [Before (L477-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/272.js#L477-L705)

```diff
-   },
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
- ... (213 more removed lines; see GitHub link above)
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/273.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/273.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325)

#### 1. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/273.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/273.js#L4)

```diff
-   39253: (ss, Cs, ts) => {
+   39327: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/273.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/273.js#L6-L7)

```diff
-       e: () => ps,
-       g: () => Ds
+       b: () => rb,
+       e: () => Sb
```

#### 3. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L9-L15` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/273.js#L9-L11) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/273.js#L9-L15)

```diff
-     var ks = ts(49),
-       os = ts(1636),
-       Es = ts(1428),
-       Ps = ts(1778),
-       Os = ts(5434),
-       zs = ts(6787),
-       hs = ts(1516);
+     var Yb = Qb(5363);
+     let Vb = null,
+       Hb = null;
```

#### 4. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L17-L51` → after: `L13-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L13-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/273.js#L13-L31) · [Before (L17-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/273.js#L17-L51)

```diff
-     function ps(ss) {
-       let {
-         loading: Cs,
-         schematics: ts,
-         onSchematicPicked: ks,
-         selectedSchematicIdList: os = [],
-         disableAutoExport: zs
-       } = ss;
-       const {
-         t: ps
-       } = (0, Es.F)();
-       return (0, hs.jsxs)("div", {
-         className: "SchematicList",
-         children: [Cs && (0, hs.jsx)(Ps.b, {}), !Cs && 0 === ts.length && (0, hs.jsx)("div", {
-           className: "NoSchematicsText",
-           children: ps("worldBuilder:noSavedSchematic")
- ... (19 more removed lines; see GitHub link above)
+     function Sb() {
+       return Hb ??= Qb.e(270).then((() => Qb(39142))).then((bb => {
+         let {
+           ITEM_SPRITES: Lb,
+           ITEM_SPRITES_WITHOUT_FILE: Qb,
+           ITEM_FILES_WITHOUT_SPRITE: Hb
+         } = bb;
+         Vb = function(bb, Lb, Qb) {
+           const Vb = new Set,
+             Hb = (0, Yb.u)(Lb);
+           let Sb = 0;
+           for (const [Yb, rb] of bb.entries()) Yb === Hb[Sb] ? Sb++ : Vb.add(rb);
+           if ("" !== Qb)
+             for (const rb of Qb.split(Yb.o)) Vb.add(rb);
+           return Vb
+         }(Lb.split(Yb.o), Qb, Hb)
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L55-L93` → after: `L35-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L35-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/273.js#L35-L43) · [Before (L55-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/273.js#L55-L93)

```diff
-       let {
-         ownedSchematics: Cs,
-         currentWorldSchematicId: ts,
-         onClose: os
-       } = ss;
-       const {
-         t: Ps
-       } = (0, Es.F)(), [Os, xs] = (0, ks.useState)(null);
-       return (0, hs.jsxs)("div", {
-         className: "SchematicListWindow",
-         children: [null === Os && (0, hs.jsxs)(hs.Fragment, {
-           children: [(0, hs.jsx)("h1", {
-             className: "SchematicPopupTitle",
-             children: Ps("worldBuilder:schematicList")
-           }), (0, hs.jsx)("h2", {
-             className: "SchematicPopupSubtitle",
- ... (23 more removed lines; see GitHub link above)
+       var Lb, Qb;
+       return null !== (Lb = null === (Qb = Vb) || void 0 === Qb ? void 0 : Qb.has(bb)) && void 0 !== Lb && Lb
+     }
+   },
+   39200: (bb, Lb, Qb) => {
+     function Yb(bb, Lb, Qb) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(bb, Lb).getContext("2d", Qb);
+       const Yb = document.createElement("canvas");
+       return Yb.width = bb, Yb.height = Lb, Yb.getContext("2d", Qb)
```

#### 6. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L96-L111` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/273.js#L46-L47) · [Before (L96-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/273.js#L96-L111)

```diff
-     function Ds(ss) {
-       let {
-         ownedSchematics: Cs,
-         currentWorldSchematicId: ts,
-         onClose: ks
-       } = ss;
-       os.NotificationProvider.showCustomPopup({
-         body: ss => (0, hs.jsx)(xs, {
-           ownedSchematics: Cs,
-           currentWorldSchematicId: ts,
-           onClose: ss
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: ks,
-         unlockPointerKey: "schematicListPopup"
-       })
+     function Vb(bb, Lb) {
+       return bb.getContext("2d", Lb)
```

#### 7. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L114-L116` → after: `L54-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L54-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/273.js#L54-L59) · [Before (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/273.js#L114-L116)

```diff
-   56394: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       runClientGameMessage: () => Fs
+   39218: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => xb,
+       f: () => eb,
+       g: () => Kb,
+       i: () => pb
```

#### 8. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L118-L120` → after: `L61-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L61-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/273.js#L61-L72) · [Before (L118-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/273.js#L118-L120)

```diff
-     var ks = ts(2869),
-       os = ts(2908),
-       Es = ts(1619),
+     var Yb = Qb(39226),
+       Vb = Qb(8962),
+       Hb = Qb(9065),
+       Sb = Qb(39231),
+       rb = Qb(39238),
+       fb = Qb(39242),
+       mb = Qb(9416),
+       Ab = Qb(9551),
+       Fb = Qb(39251),
+       wb = Qb(9768),
+       Xb = Qb(8813),
+       Gb = Qb(9975),
```

#### 9. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L122-L131` → after: `L74-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L74-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/273.js#L74-L98) · [Before (L122-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/273.js#L122-L131)

```diff
-       Os = ts(6828),
-       zs = ts(1325),
-       hs = ts.n(zs),
-       ps = ts(49),
-       xs = ts(1636),
-       Ds = ts(1766),
-       qs = ts(404),
-       fs = ts(1428),
-       Hs = ts(1679),
-       Ts = ts(1516);
+       kb = Qb(39255),
+       ib = Qb(10004),
+       ab = Qb(39261),
+       lb = Qb(39270),
+       Nb = Qb(445);
+     const sb = {
+         redTeam: Hb.f,
+         blueTeam: kb.g,
+         greenTeam: lb.f,
+         yellowTeam: ib.f,
+         cyanTeam: fb.e,
+         whiteTeam: Xb.faPlus,
+         pinkTeam: Ab.d,
+         grayTeam: Fb.d,
+         blackTeam: Tb.f,
+         orangeTeam: ab.f,
+ ... (9 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L134-L145` → after: `L101-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L101-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/273.js#L101-L113) · [Before (L134-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/273.js#L134-L145)

```diff
-       let {
-         onFilePicked: Cs
-       } = ss;
-       const {
-         t: ts
-       } = (0, fs.F)(), [ks, os] = (0, ps.useState)(null), {
-         getRootProps: Es,
-         getInputProps: Ps,
-         isDragActive: zs
-       } = (0, Os.b)({
-         onDrop: ss => {
-           ss.length > 0 && os(ss[0])
+       return `team-${bb.iconName}`
+     }
+     const Pb = new Map;
+     for (const [Mb, ob] of Object.entries(sb)) {
+       const bb = zb(ob),
+         Lb = Nb.G[Mb];
+       Lb && Pb.set(Lb.toLowerCase(), {
+         icon: bb,
+         mainRGB: "transparent",
+         chatTag: [],
+         nameTag: {
+           iconRGB: "white",
+           iconShadowRGB: "black"
```

#### 11. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L147-L193` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/273.js#L115) · [Before (L147-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/273.js#L147-L193)

```diff
-         useFsAccessApi: !1
-       }), xs = ks && ks.size > 1024 * qs.Fd;
-       return (0, Ts.jsxs)("div", {
-         className: "SchematicUploadContainer",
-         children: [(0, Ts.jsxs)("div", {
-           ...Es({
-             className: hs()("SchematicUpload", {
-               ActiveDrag: zs
-             })
-           }),
-           children: [(0, Ts.jsx)("input", {
-             ...Ps({
-               accept: ".bloxdschem"
-             })
-           }), !zs && ks ? (0, Ts.jsxs)(Ts.Fragment, {
-             children: [(0, Ts.jsx)("div", {
- ... (31 more removed lines; see GitHub link above)
+         visible: !0
```

#### 12. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L198-L238` → after: `L122-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L122-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/273.js#L122-L125) · [Before (L198-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/273.js#L198-L238)

```diff
-       let {
-         ownedSchematics: Cs,
-         onClose: ts,
-         onChosenPreset: ks,
-         onChosenFile: os
-       } = ss;
-       const {
-         t: Es
-       } = (0, fs.F)();
-       return (0, Ts.jsxs)(Ts.Fragment, {
-         children: [(0, Ts.jsx)("h1", {
-           className: "SchematicPopupTitle",
-           children: Es("worldBuilder:loadSchematic")
-         }), (0, Ts.jsx)("h2", {
-           className: "SchematicPopupSubtitle",
-           children: Es("worldBuilder:chooseOneOfYourSchematics")
- ... (25 more removed lines; see GitHub link above)
+       if (bb !== gb) {
+         gb = bb;
+         for (const bb of Jb) bb()
+       }
```

#### 13. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L247-L305` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/273.js#L130) · [Before (L247-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/273.js#L247-L305)

```diff
-       let {
-         ownedSchematics: ts,
-         onClose: ks,
-         onChosenEdit: os,
-         onChosenNew: Es,
-         onChosenDownload: Os
-       } = ss;
-       const {
-         t: zs
-       } = (0, fs.F)(), [hs, xs] = (0, ps.useState)("choose"), [qs, Hs] = (0, ps.useState)(null), [Ms, ws] = (0, ps.useState)(null);
-       return (0, Ts.jsxs)(Ts.Fragment, {
-         children: [(0, Ts.jsx)("h1", {
-           className: "SchematicPopupTitle",
-           children: zs("worldBuilder:saveSchematic")
-         }), "choose" === hs && (0, Ts.jsxs)(Ts.Fragment, {
-           children: [(0, Ts.jsx)("h2", {
- ... (43 more removed lines; see GitHub link above)
+       return "string" === typeof bb && gb && null !== (Lb = Pb.get(bb.toLowerCase())) && void 0 !== Lb ? Lb : null
```

#### 14. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L309-L389` → after: `L134-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L134-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/273.js#L134-L204) · [Before (L309-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/273.js#L309-L389)

```diff
-       let {
-         type: Cs,
-         prepopName: ts,
-         ownedSchematics: ks,
-         onSubmit: os,
-         onBack: Es
-       } = ss;
-       const {
-         t: Ps
-       } = (0, fs.F)(), [Os, zs] = (0, ps.useState)(""), [xs, qs] = (0, ps.useState)(""), [Hs, Ms] = (0, ps.useState)(null), [ws, Xs] = (0, ps.useState)(!0), ns = ss => {
-         var os;
-         ss = null !== (os = ss) && void 0 !== os ? os : Os;
-         const Es = (0, us.rb)(ss, "new" === Cs || "existing" === Cs && ss !== ts);
-         return Es ? (Ms(Ps(Es.translationKey, Es.params)), !1) : "new" === Cs && ks.find((Cs => Cs.name === ss)) ? (Ms(Ps("worldBuilder:schematicAlreadyExists")), !1) : (Ms(null), !0)
-       };
-       return (0, Ts.jsxs)("div", {
- ... (65 more removed lines; see GitHub link above)
+       return Jb.add(bb), () => {
+         Jb.delete(bb)
+       }
+     }
+   },
+   39211: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Vb,
+       e: () => Sb
+     });
+     var Yb = Qb(10106);
+ 
+     function Vb(bb) {
+       const [Lb, Qb, , , Yb] = bb.icon;
+       return {
+         width: Lb,
+ ... (55 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L391-L394` → after: `L206-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L206-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/273.js#L206-L245) · [Before (L391-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/273.js#L391-L394)

```diff
-     var ls = ts(1438),
-       Vs = ts(2083),
-       Gs = ts(39904),
-       as = ts(1350);
+ 
+     function rb() {
+       return Hb ??= Promise.all([Sb(), (0, Yb.e)()]).then((bb => {
+         let [Lb] = bb;
+         return Lb
+       }), (bb => {
+         throw Hb = null, bb
+       })), Hb
+     }
+   },
+   39215: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => sb
+     });
+     var Yb = Qb(6040),
+       Vb = Qb(1534),
+ ... (24 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L397-L446` → after: `L248-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L248-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/273.js#L248-L386) · [Before (L397-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/273.js#L397-L446)

```diff
-       if ("devDownloadJson" !== ss) ! function(ss, Cs) {
-         const ts = ls.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, Es.b)().websocketUrl);
-         let Os = !1;
-         const zs = async (ss, Cs) => {
-           if (Os) return;
-           Os = !0;
-           const {
-             gameNameWithVariation: ks,
-             lobbyName: Ps
-           } = (0, Es.b)(), zs = {
-             gameNameWithVariation: ks,
-             lobbyName: Ps
-           };
-           return await (0, as.postJsonWithMetricsCookiesAndJsonResponse)(`${ts}/schematic/${ss}`, os.I[ss].toBuffer({
-             ...zs,
-             ...Cs
- ... (34 more removed lines; see GitHub link above)
+       return "string" === typeof bb ? (0, fb.v)(bb, Lb) : Lb
+     }
+ 
+     function ab(bb) {
+       return ib(bb.width, Ab)
+     }
+ 
+     function lb(bb, Lb) {
+       var Qb;
+       const Yb = null !== (Qb = bb.applyTo) && void 0 !== Qb ? Qb : "both";
+       return "both" === Yb || Yb === Lb
+     }
+ 
+     function Nb(bb) {
+       const Lb = ab(bb);
+       return "glow" === bb.style ? Lb * Fb : Math.ceil(Lb / 2) + 1
+ ... (123 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L448-L472` → after: `L388-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L388-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/273.js#L388-L511) · [Before (L448-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/273.js#L448-L472)

```diff
-               } = Cs;
-               const os = ks.lx.from(ts);
-               (0, Vs.downloadBlob)(new Blob([os], {
-                 type: "application/octet-stream"
-               }), `${ss}.bloxdschem`)
-             }))
-           },
-           onClose: () => {
-             zs("cancel", {})
-           },
-           onChosenEdit: (ss, Cs, ts, ks) => {
-             zs("save-to-profile", {
-               schematicId: ss,
-               name: Cs,
-               description: ts,
-               includeLobbyCode: ks
- ... (9 more removed lines; see GitHub link above)
+               };
+               if (bb.save(), bb.strokeStyle = Lb.colour, bb.lineWidth = Yb, bb.lineJoin = "round", "glow" === Lb.style) bb.shadowColor = Lb.colour, bb.shadowBlur = Yb * Fb, rb(Sb), rb(Sb);
+               else if ("double" === Lb.style) {
+                 rb(Sb);
+                 const bb = Yb + 2;
+                 rb(Sb.map((Lb => ({
+                   x: Lb.x + bb,
+                   y: Lb.y + bb,
+                   width: Lb.width - 2 * bb,
+                   height: Lb.height - 2 * bb
+                 }))))
+               } else rb(Sb);
+               bb.restore()
+             }(bb, hb, Lb)
+           }(0, fb.o)(Lb, bb);
+           for (let Vb = 0; Vb < tb.length; Vb++) {
+ ... (108 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L474-L480` → after: `L513-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L513-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/273.js#L513-L599) · [Before (L474-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/273.js#L474-L480)

```diff
-         });
-         else if ("Plugin|WorldBuilder|LoadSchematic" === ss) ! function(ss) {
-           let {
-             ownedSchematics: Cs,
-             onChosenFile: ts,
-             onChosenPreset: ks,
-             onClose: os
+         }
+         Hb.push({
+           kind: "text",
+           text: Gb(bb, Qb),
+           size: Tb,
+           colour: kb
+         })
+       }
+       return Hb
+     }
+ 
+     function kb(bb) {
+       return void 0 !== bb && "rank" !== bb.kind
+     }
+ 
+     function ib(bb, Lb) {
+ ... (71 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L482-L496` → after: `L601-L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L601-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/273.js#L601-L844) · [Before (L482-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/273.js#L482-L496)

```diff
-           xs.NotificationProvider.showCustomPopup({
-             body: ss => (0, Ts.jsx)(ws, {
-               ownedSchematics: Cs,
-               onChosenFile: ts,
-               onChosenPreset: ks,
-               onClose: ss
-             }),
-             middleScreenPopupClassName: "SchematicPopup",
-             onClose: os,
-             unlockPointerKey: "schematicLoaderPopup"
-           })
-         }({
-           ownedSchematics: Cs,
-           onChosenFile: async ss => {
-             const Cs = ks.lx.from(await ss.arrayBuffer()),
+           if (wb.icon === Yb.m) return void(0, Hb.f)(rb, Lb, Qb, Vb, Sb, ((bb, Lb, Qb, Yb, Vb, Hb) => {
+             Pb(rb, bb, Lb, Qb, Yb, Vb, Hb)
+           }));
+           rb.fillStyle = wb.mainRGB, rb.fillRect(Lb, Qb, Vb, Sb);
+           const Xb = mb.rankIcon(wb.icon);
+           if (!Xb) return;
+           const Gb = fb / Xb.height,
+             Tb = Lb + (Vb - Xb.width * Gb) / 2,
+             kb = Qb + (Sb - fb) / 2;
+           Pb(rb, new Path2D(Xb.path), Tb, kb, Gb, (null === (Ab = wb.nameTag) || void 0 === Ab ? void 0 : Ab.iconRGB) || "white", (null === (Fb = wb.nameTag) || void 0 === Fb ? void 0 : Fb.iconShadowRGB) || "black")
+         }(bb, Lb, Qb, Sb, Vb, Ab, Fb), Sb
+       }
+       if (0 === bb.text.length) return 0;
+       const kb = mb(bb.size);
+       Ab.font = kb;
+       const ib = null !== Xb && void 0 !== Xb ? Xb : Ab.measureText(bb.text).width;
+ ... (228 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L498-L542` → after: `L846-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L846-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/273.js#L846-L934) · [Before (L498-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/273.js#L498-L542)

```diff
-                 gameNameWithVariation: Ps,
-                 lobbyName: Os
-               } = (0, Es.b)();
-             await (0, as.postBinaryWithMetricsCookiesAndCustomResponse)(`${ts}/schematic/upload-schematic`, os.I["upload-schematic"].toBuffer({
-               gameNameWithVariation: Ps,
-               lobbyName: Os,
-               schematic: Cs
-             }), {
-               retries: 1
-             }, as.HttpPayloadType.json)
-           },
-           onChosenPreset: ss => {
-             zs("load-from-profile", {
-               schematicId: ss
-             })
-           },
- ... (29 more removed lines; see GitHub link above)
+                 canvas: Sb
+               } = Hb;
+             return Hb.drawImage(bb, 0, 0), Hb.globalCompositeOperation = "multiply", Hb.fillStyle = `rgb(${Qb}, ${Yb}, ${Vb})`, Hb.fillRect(0, 0, Sb.width, Sb.height), Hb.globalCompositeOperation = "destination-in", Hb.drawImage(bb, 0, 0), Sb
+           }(Yb, Qb)
+         } finally {
+           Yb.close()
+         }
+       })).then((bb => {
+         QL.get(Vb) === Sb && YL.delete(Vb), bb !== Sb.image && (Sb.image = bb, vb(!1))
+       }), (Lb => {
+         console.warn(`[bloxd-wasm-client] text icon ${bb} did not load`, Lb), QL.get(Vb) === Sb && (QL.delete(Vb), YL.delete(Vb), null !== Sb.image && vb(!1))
+       })), Sb.image
+     }(0, Xb.c)((() => {
+       YL.clear();
+       for (const [bb, {
+           image: Lb
+ ... (73 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/274.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/274.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3)

#### 1. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/274.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/274.js#L2)

```diff
- export const ids = [66, 274];
+ export const ids = [274];
```

#### 2. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L4-L6891` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/274.js#L4-L8) · [Before (L4-L6891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/274.js#L4-L6891)

```diff
-   41834: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => os,
-       f: () => Es
-     });
-     const ks = new WeakMap;
- 
-     function os(ss, Cs) {
-       return ks.set(ss, Cs), ss
-     }
- 
-     function Es(ss) {
-       var Cs;
-       return null !== (Cs = ks.get(ss)) && void 0 !== Cs ? Cs : null
-     }
-   },
- ... (6872 more removed lines; see GitHub link above)
+   39200: (bb, Lb, Qb) => {
+     function Yb(bb, Lb, Qb) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(bb, Lb).getContext("2d", Qb);
+       const Yb = document.createElement("canvas");
+       return Yb.width = bb, Yb.height = Lb, Yb.getContext("2d", Qb)
```

#### 3. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L6895-L7248` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/274.js#L12) · [Before (L6895-L7248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/274.js#L6895-L7248)

```diff
-       return Cs.justBought ? ss.justBought : Cs.soldOut ? ss.soldOut : ss.buy
-     }
- 
-     function rE(ss) {
-       let {
-         keys: Cs,
-         deal: ts,
-         pending: ks,
-         boughtCount: os,
-         onBuy: Es
-       } = ss;
-       const {
-         t: Ps
-       } = (0, qo.F)(), Os = function(ss) {
-         return ss.prices.every((ss => {
-           let {
- ... (338 more removed lines; see GitHub link above)
+       return bb.getContext("2d", Lb)
```

#### 4. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L7250` → after: `L14-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L14-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/274.js#L14-L19) · [Before (L7250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/274.js#L7250)

```diff
- 
+     Qb.d(Lb, {
+       b: () => Vb,
+       d: () => Yb
+     })
+   },
+   39304: (bb, Lb, Qb) => {
```

#### 5. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L7252-L7688` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/274.js#L21) · [Before (L7252-L7688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/274.js#L7252-L7688)

```diff
-       return (0, Ho.jsx)("span", {
-         className: "SkyblockLampLightSparkle",
-         "aria-hidden": "true",
-         children: [0, 1, 2, 3, 4, 5].map((ss => (0, Ho.jsx)("i", {
-           style: {
-             "--sparkle-index": ss
-           }
-         }, ss)))
-       })
-     }
- 
-     function sP(ss) {
-       var Cs;
-       let {
-         charm: ts,
-         view: ks,
- ... (421 more removed lines; see GitHub link above)
+       return Qb(39310)
```

#### 6. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L7691-L8500` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/274.js#L24-L25) · [Before (L7691-L8500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/274.js#L7691-L8500)

```diff
-     function OP(ss) {
-       let {
-         controller: Cs
-       } = ss;
-       const {
-         t: ts
-       } = (0, qo.F)(), ks = (0, fo.g)(fk, Cs.getSnapshot());
-       if (!ks.enabled) return null;
-       const os = ks.freshCount > 0 ? ts("skyblockGame:reachLogOpenNews", {
-         count: ks.freshCount
-       }) : ts("skyblockGame:reachLogOpen");
-       return (0, Ho.jsx)(zo.d, {
-         placement: "statBars",
-         children: (0, Ho.jsxs)("button", {
-           type: "button",
-           className: Po()("SkyblockReachLogButton", ks.freshCount > 0 && "HasNews", ks.pending && "Pending"),
- ... (794 more removed lines; see GitHub link above)
+     function Vb() {
+       return Qb(39319)
```

#### 7. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L8537` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/274.js#L29) · [Before (L8537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/274.js#L8537)

```diff
-       return "next" === ss.phase ? "\u2192" : RP[ss.kind]
+       return ["pl", "ru", "tr", "uk", "vi"].includes(bb)
```

#### 8. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L8539-L8605` → after: `L31-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L31-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/274.js#L31-L37) · [Before (L8539-L8605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/274.js#L8539-L8605)

```diff
-     const gP = (0, vs.memo)((function(ss) {
-       let {
-         controller: Cs,
-         display: ts
-       } = ss;
-       const ks = (0, fo.g)(dC, Cs.getNotificationSnapshot()),
-         [os, Es] = (0, vs.useState)(!1);
-       return (0, fo.e)("qteStateUpdated", (ss => {
-         Es(ss.isActive)
-       })), (0, Ho.jsxs)("div", {
-         className: "SkyblockQuestNotificationAnchor" + (os ? " UnderQte" : ""),
-         role: "status",
-         "aria-live": "polite",
-         "aria-atomic": "true",
-         children: [ks && (0, Ho.jsxs)("div", {
-           className: `SkyblockQuestNotification ${ks.kind} ${ks.phase}`,
- ... (51 more removed lines; see GitHub link above)
+     Qb.d(Lb, {
+       e: () => Hb,
+       g: () => Yb,
+       i: () => Vb
+     })
+   },
+   39571: (bb, Lb, Qb) => {
```

#### 9. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L8607-L8608` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/274.js#L39) · [Before (L8607-L8608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/274.js#L8607-L8608)

```diff
-       const Cs = parseInt(ss.replace("#", ""), 16);
-       return `${Cs>>16&255}, ${Cs>>8&255}, ${255&Cs}`
+       return "fetch" === bb || "timeout" === bb || "integrity" === bb ? "download" : "browser"
```

#### 10. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L8610-L8660` → after: `L41-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L41-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/274.js#L41-L69) · [Before (L8610-L8660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/274.js#L8610-L8660)

```diff
-     const yP = (0, vs.memo)((function(ss) {
-       let {
-         controller: Cs
-       } = ss;
-       const {
-         t: ts
-       } = (0, qo.F)(), ks = (0, fo.g)(St, Cs.getSnapshot());
-       if (!ks) return null;
-       const os = "arrival" === ks.phase;
-       return (0, Ho.jsxs)("div", {
-         className: Po()("SkyblockPortalTransit", {
-           Departure: !os,
-           Arrival: os
-         }),
-         style: {
-           "--portal-rgb": UP(ks.colour),
- ... (35 more removed lines; see GitHub link above)
+     Qb.d(Lb, {
+       b: () => Vb,
+       c: () => fb,
+       e: () => Ab,
+       f: () => rb,
+       j: () => Sb,
+       m: () => mb,
+       n: () => Yb,
+       o: () => Hb
+     });
+     const Vb = "https://discord.gg/playbloxd";
+ 
+     function Hb(bb, Lb) {
+       return "download" === bb ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+ ... (13 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L8662-L8679` → after: `L71-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L71-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/274.js#L71-L77) · [Before (L8662-L8679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/274.js#L8662-L8679)

```diff
-         x: window.innerWidth - 48,
-         y: 48
-       }
-     }
- 
-     function iP(ss) {
-       return {
-         x: ss.left + ss.width / 2,
-         y: ss.top + ss.height / 2
-       }
-     }
- 
-     function rP() {
-       var ss;
-       const Cs = null === (ss = document.querySelector(".HotBar")) || void 0 === ss ? void 0 : ss.getBoundingClientRect();
-       return Cs && Cs.width > 0 ? iP(Cs) : {
- ... (2 more removed lines; see GitHub link above)
+         icon: "face-dizzy",
+         title: Lb ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
+         help: Lb ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === bb ? "noWebAssemblyHelp" : "help"),
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
```

#### 12. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L8716-L8746` → after: `L83-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/274.js#L83-L84) · [Before (L8716-L8746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/274.js#L8716-L8746)

```diff
-         x: Math.cos(ts) * ks,
-         y: Math.sin(ts) * ks * .7
-       }
-     }
- 
-     function JP(ss) {
-       let {
-         origin: Cs,
-         target: ts,
-         count: ks
-       } = ss;
-       const os = [];
-       for (let Es = 0; Es < ks; Es++) {
-         const ss = QP(Es, ks);
-         os.push((0, Ho.jsx)("span", {
-           className: "SkyblockDailyRewardCoin",
- ... (15 more removed lines; see GitHub link above)
+         ...Hb(bb, Lb),
+         help: Lb ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${bb}StillHelp`
```

#### 13. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L8930-L8931` → after: `L90-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L90-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/274.js#L90-L96) · [Before (L8930-L8931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/274.js#L8930-L8931)

```diff
-         "--letter-delay": `${mP(ss)}ms`,
-         "--letter-land": `${mP(ss)+300}ms`
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${bb}Title`,
+         help: "wasmScreens:noContextHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
```

#### 14. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L9543-L9889` → after: `L101-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L101-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/274.js#L101-L106) · [Before (L9543-L9889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/274.js#L9543-L9889)

```diff
-       const ts = [{
-         sound: "rpgKnifeSlice1",
-         beat: yt,
-         lead: 260,
-         volume: .5,
-         rate: 1
-       }, {
-         sound: "sweep6",
-         beat: yt,
-         lead: 140,
-         volume: .35,
-         rate: .85
-       }, {
-         sound: "rpgMetalPot1",
-         beat: yt,
-         lead: 100,
- ... (331 more removed lines; see GitHub link above)
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:crashTitle",
+         help: Lb ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
+         helpValues: {
+           code: bb.code
```

#### 15. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L9891-L10382` → after: `L108-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L108-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/274.js#L108-L110) · [Before (L9891-L10382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/274.js#L9891-L10382)

```diff
-         fishing_1: {
-           raises: ss => "Draugr Warper" === ss.type,
-           rise: .4
-         }
-       },
-       gO = (ss, Cs, ts, ks) => {
-         let {
-           localPlayerId: Es
-         } = ks;
-         const Ps = new oo({
-           translate: (ss, Cs) => (0, qo.z)(SO.g.get().getCurrentLanguageCode(), ss, Cs),
-           translateWithIcons: (ss, Cs) => (0, qo.v)(SO.g.get().getCurrentLanguageCode(), ss, Cs),
-           setMenuOpen: ss => {
-             ss ? (0, Is.F)() : (0, Is.o)()
-           },
-           dismissMenu: Is.r,
- ... (476 more removed lines; see GitHub link above)
+         discordLink: Lb,
+         confirm: "general:reload",
+         cancel: "general:back"
```

#### 16. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L10417-L10418` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/274.js#L114) · [Before (L10417-L10418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/274.js#L10417-L10418)

```diff
-     function Es(ss, Cs, ts, Es) {
-       const [Ps, Os] = os(ss, Cs, Es), zs = ks.d - ts;
+     function mb() {
```

#### 17. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L10420-L10421` → after: `L116-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L116-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/274.js#L116-L122) · [Before (L10420-L10421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/274.js#L10420-L10421)

```diff
-         rotation: zs,
-         transform: `rotate(${zs}rad) translate(-${Ps}%, -${Os}%)`
+         icon: "face-dizzy",
+         title: "wasmScreens:turnstilePageTitle",
+         help: "wasmScreens:turnstilePageHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
```

#### 18. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L10456-L10459` → after: `L126-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L126-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/274.js#L126-L136) · [Before (L10456-L10459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/274.js#L10456-L10459)

```diff
-     function Es(ss) {
-       if (!ts.o(ks, ss)) {
-         var Cs = new Error("Cannot find module '" + ss + "'");
-         throw Cs.code = "MODULE_NOT_FOUND", Cs
+     function Ab(bb, Lb, Qb) {
+       return {
+         icon: "wifi",
+         title: "wasmScreens:disconnectedTitle",
+         help: Qb ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
+         helpValues: {
+           reason: bb.reason
+         },
+         discordLink: null === bb.name,
+         confirm: Lb ? "general:reconnect" : bb.requiresRefresh ? "general:reload" : "general:ok",
+         cancel: null
```

#### 19. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L10503-L10504` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/274.js#L140-L141) · [Before (L10503-L10504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/274.js#L10503-L10504)

```diff
-   41807: (ss, Cs, ts) => {
-     ss.exports = ts.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
+   39310: (bb, Lb, Qb) => {
+     bb.exports = Qb.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
```

#### 20. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L10506-L10507` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/274.js#L143-L144) · [Before (L10506-L10507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/274.js#L10506-L10507)

```diff
-   41813: (ss, Cs, ts) => {
-     ss.exports = ts.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
+   39319: (bb, Lb, Qb) => {
+     bb.exports = Qb.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/275.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/275.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a)

#### 1. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L4-L26` → after: `L4-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L4-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/275.js#L4-L112) · [Before (L4-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/275.js#L4-L26)

```diff
-   39274: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       default: () => vs
-     });
-     var ks = ts(1325),
-       os = ts.n(ks),
-       Es = ts(1853),
-       Ps = ts(1321),
-       Os = ts(108),
-       zs = ts(1428),
-       hs = ts(1766),
-       ps = ts(1839),
-       xs = ts(5497),
-       Ds = ts(1679),
-       qs = ts(5434),
-       fs = ts(4099),
- ... (7 more removed lines; see GitHub link above)
+   43536: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Yb,
+       d: () => Vb
+     });
+     const Yb = "The world isn't loaded, so no blocks can be seen.",
+       Vb = "The world isn't loaded, so nothing in it can be seen."
+   },
+   42789: (bb, Lb, Qb) => {
+     function Yb(bb) {
+       return !(!bb.lobbyLeaderboardInfo && !bb.lobbyManage)
+     }
+     Qb.d(Lb, {
+       d: () => Yb
+     })
+   },
+ ... (93 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L28-L95` → after: `L114-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L114-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/275.js#L114-L143) · [Before (L28-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/275.js#L28-L95)

```diff
-         type: "preview",
-         preview: ss.preview
-       }
-     }
- 
-     function ws(ss) {
-       let {
-         game: Cs,
-         disabled: ts,
-         showPlaceholder: ks
-       } = ss;
-       return null !== Cs ? (0, Hs.jsx)(qs.h, {
-         source: Ms(Cs),
-         gameWidth: "100%",
-         useLongRatio: !0,
-         disabled: ts,
- ... (52 more removed lines; see GitHub link above)
+         ownerDbId: Qb,
+         cachedPasskey: Yb
+       }
+     }(0, mb.l)(Sb.d, (bb => {
+       const Lb = (0, fb.g)(Sb.d, bb);
+       if (!(0, fb.e)(Lb) || Lb.VL) return;
+       if (Gb++, !Lb.Rb || null === Lb.QL) return void(Xb = null);
+       const Qb = Fb(Lb.QL);
+       Xb = {
+         key: Qb,
+         type: Lb.LL
+       }, null !== Lb.YL && wb.set(Qb, {
+         sr: [...Lb.YL],
+         lastOpened: Date.now()
+       })
+     })), (0, mb.f)((() => {
+ ... (14 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L97-L160` → after: `L145-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L145-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/275.js#L145-L215) · [Before (L97-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/275.js#L97-L160)

```diff
-         })]
-       })
-     }
-     const As = {
-       parkourPlace: ss => (0, Hs.jsxs)("div", {
-         className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
-         children: [(0, Hs.jsxs)("div", {
-           className: "CustomGamePlaceUpper",
-           children: [(0, Hs.jsxs)("div", {
-             className: "CustomGamePlaceMain",
-             children: [(0, Hs.jsxs)("div", {
-               className: "CustomGamePlaceRow",
-               children: [ss(0), ss(2)]
-             }), ss(1)]
-           }), ss(4)]
-         }), (0, Hs.jsxs)("div", {
- ... (48 more removed lines; see GitHub link above)
+         },
+         ironChestOpenRequested: {
+           watch: bb => (0, Yb.j)("OpenIronChest", (Lb => {
+             let {
+               pos: Qb
+             } = Lb;
+             bb(function(bb) {
+               return {
+                 pos: bb,
+                 ...ib(bb)
+               }
+             }(Qb))
+           }))
+         }
+       },
+       lb = {
+ ... (55 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L165-L176` → after: `L615-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L615-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/275.js#L615-L720) · [Before (L165-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/275.js#L165-L176)

```diff
-         t: Cs
-       } = (0, zs.F)(), ts = (0, Es.z)(), ks = (0, ns.k)(), Ds = (0, xs.e)({
-         refresh: !0
-       }), qs = ts.customGamePlace;
-       if (!(0, Ps.r)(qs)) return (0, Hs.jsx)(ps.NavigatePreserveSearch, {
-         to: "/"
-       });
-       const fs = Os.d[qs],
-         Ts = Ps.d[qs],
-         Ms = null !== (ss = null === Ds || void 0 === Ds ? void 0 : Ds[qs]) && void 0 !== ss ? ss : null,
-         ws = us[qs],
-         As = Ts.map(((ss, ts) => {
+         rootName: Hb
+       } = Qb.getMetaInfo(bb);
+       Hb !== bb && (Yb.rootName = Hb);
+       const Sb = Qb.getItemStat(bb, "armourReduction");
+       return void 0 !== Sb && null !== Sb && (Yb.armourReduction = Sb), Yb
+     }(0, Ab.q)((bb => {
+       kb = bb
+     }));
+     const Nb = (0, Sb.i)("DisplayName", "Description");
+ 
+     function sb() {
+       return Boolean(Hb.b.get("useInventory") && Hb.b.get("useFullInventory"))
+     }
+     let xb = null;
+     const zb = {
+         inventory: function() {
+ ... (90 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L178-L215` → after: `L722-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L722-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/275.js#L722-L888) · [Before (L178-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/275.js#L178-L215)

```diff
-           return {
-             id: ss.id,
-             category: ss.category,
-             title: Cs(ss.displayTranslationKey),
-             tintColour: ss.tintColour,
-             layout: ws[ts],
-             gameCount: ss.maxGames,
-             games: null !== (ks = null === Ms || void 0 === Ms ? void 0 : Ms[ss.id]) && void 0 !== ks ? ks : null
-           }
-         }));
-       return (0, Hs.jsxs)("div", {
-         className: os()("CustomGamePlaceContainer", "AnimFadeIn", {
-           HolidayPlace: "holidayPlace" === qs
-         }),
-         children: [(0, Hs.jsx)("div", {
-           className: "BackgroundImage",
- ... (22 more removed lines; see GitHub link above)
+           let {
+             pos: Qb,
+             sr: Yb
+           } = bb;
+           null === (Lb = (0, Ab.e)()) || void 0 === Lb || Lb.send(Xb.e.ChangeIronChestPasskey, (0, Xb.k)({
+             QL: Qb,
+             sr: Yb
+           }))
+         },
+         openIronChest(bb) {
+           var Lb;
+           let {
+             pos: Qb,
+             sr: Yb
+           } = bb;
+           null === (Lb = (0, Ab.e)()) || void 0 === Lb || Lb.send(Xb.e.OpenIronChest, (0, Xb.G)({
+ ... (151 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/276.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/276.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6)

#### 1. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L4)

```diff
-   44512: (ss, Cs, ts) => {
+   57226: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L8-L9) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L7)

```diff
-       d: () => Os
+       e: () => Sb,
+       g: () => mb
```

#### 3. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L9-L12` → after: `L11-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L11-L13) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L9-L12)

```diff
-     var ks = ts(39294),
-       os = ts(1428),
-       Es = ts(39314),
-       Ps = ts(1516);
+     var Yb = Qb(40741),
+       Vb = Qb(42390),
+       Hb = Qb(42385);
```

#### 4. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L14-L15` → after: `L15-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L15-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L15-L33) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L14-L15)

```diff
-     function Os(ss) {
-       return `AchievementDifficulty-${ss}`
+     function Sb(bb, Lb, Qb, Yb) {
+       const Vb = Hb.r;
+       Lb.fill(0), bb.gravity.toArray(Lb, Vb.gravity), bb.colorDead.toArray(Lb, Vb.colorDead), Qb[Vb.ramp] = bb.useRampGradients ? 1 : 0;
+       const Sb = bb.getColorGradients(),
+         rb = wb(bb, Sb, "colour", Yb);
+       Qb[Vb.colorCount] = rb;
+       for (let Hb = 0; Hb < rb; Hb++) {
+         var fb;
+         const bb = Sb[Xb(Sb, Hb)];
+         Lb[Vb.colorPositions + Hb] = bb.gradient, bb.color1.toArray(Lb, Vb.color1 + 4 * Hb), (null !== (fb = bb.color2) && void 0 !== fb ? fb : bb.color1).toArray(Lb, Vb.color2 + 4 * Hb)
+       }
+       const mb = bb.getVelocityGradients(),
+         Ab = wb(bb, mb, "Xk", Yb);
+       Qb[Vb.velocityCount] = Ab;
+       for (let Hb = 0; Hb < Ab; Hb++) ab(Lb, Vb.Xk + 4 * Hb, mb[Xb(mb, Hb)]);
+       const Fb = bb.useRampGradients ? bb.getColorRemapGradients() : null,
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L18-L38` → after: `L36-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L36-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L36-L40) · [Before (L18-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L18-L38)

```diff
-     function zs(ss) {
-       let {
-         difficulty: Cs,
-         labelShown: ts = !0
-       } = ss;
-       const {
-         t: zs
-       } = (0, os.F)(), hs = ks.e.indexOf(Cs) + 1;
-       return (0, Ps.jsxs)("span", {
-         className: `AchievementDifficultyPips ${Os(Cs)}`,
-         children: [(0, Ps.jsx)("span", {
-           className: "AchievementDifficultyPipRow",
-           "aria-hidden": !0,
-           children: ks.e.map(((ss, Cs) => (0, Ps.jsx)("span", {
-             className: Cs < hs ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
-           }, ss)))
- ... (5 more removed lines; see GitHub link above)
+     function rb() {
+       return {
+         key: [],
+         texels: new Uint8Array(4 * Hb.m)
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L40-L56` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L42) · [Before (L40-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L40-L56)

```diff
-   },
-   39292: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Ms
-     });
-     var ks = ts(49),
-       os = ts(1325),
-       Es = ts.n(os),
-       Ps = ts(39297),
-       Os = ts(39305),
-       zs = ts(39294);
-     const hs = new Map([
-       [zs.cb, () => ts.e(341).then((() => ts(53963))).then((ss => ss.default))]
-     ]);
-     var ps = ts(1679),
-       xs = ts(1516);
- ... (1 more removed lines; see GitHub link above)
+     const fb = [];
```

#### 7. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L58-L77` → after: `L44-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L44-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L44-L49) · [Before (L58-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L58-L77)

```diff
-     function qs(ss) {
-       var Cs;
-       const [ts, os] = (0, ks.useState)(null);
-       return (0, ks.useEffect)((() => {
-         if (null === ss || Ds.has(ss) || ! function(ss) {
-             return hs.has(ss)
-           }(ss)) return;
-         let Cs = !0;
-         return async function(ss) {
-           const Cs = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hs).get(ss);
-           return Cs ? Cs().catch((Cs => (console.error(`Failed to load achievement art for ${ss}`, Cs), null))) : null
-         }(ss).then((ts => {
-           null !== ts && (Ds.set(ss, ts), Cs && os({
-             scope: ss,
-             art: ts
-           }))
- ... (4 more removed lines; see GitHub link above)
+     function mb(bb, Lb) {
+       return Ab(bb, fb), !ib(fb, Lb.key) && (Lb.key.length = 0, Lb.key.push(...fb), Lb.key.length > 0 && function(bb, Lb) {
+         for (let Qb = 0; Qb < Hb.m; Qb++) Vb.j.GetCurrentGradient(Qb / Hb.m, bb, ((bb, Lb, Qb) => {
+           Yb.Color3.LerpToRef(bb.color, Lb.color, Qb, Fb)
+         })), Lb[4 * Qb] = 255 * Fb.r, Lb[4 * Qb + 1] = 255 * Fb.g, Lb[4 * Qb + 2] = 255 * Fb.b, Lb[4 * Qb + 3] = 255
+       }(bb.getRampGradients(), Lb.texels), !0)
```

#### 8. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L82-L138` → after: `L52-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L52-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L52-L85) · [Before (L82-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L82-L138)

```diff
-     function Ts(ss) {
-       let {
-         src: Cs,
-         silhouette: ts
-       } = ss;
-       const [os] = (0, ks.useState)((() => Hs++)), [Es, Ps] = (0, ks.useState)(!1);
-       if (Es) return null;
-       const Os = `AchievementArtOutline${os}${ts?"Silhouette":""}`;
-       return (0, xs.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
-         children: [(0, xs.jsxs)("filter", {
-           id: Os,
-           colorInterpolationFilters: "sRGB",
-           children: [(0, xs.jsx)("feComponentTransfer", {
-             in: ts ? "SourceAlpha" : "SourceGraphic",
- ... (41 more removed lines; see GitHub link above)
+     function Ab(bb, Lb) {
+       Lb.length = 0;
+       const Qb = bb.useRampGradients ? bb.getRampGradients() : null;
+       if (null !== Qb && void 0 !== Qb && Qb.length) {
+         Lb.push(Qb.length);
+         for (const bb of Qb) Lb.push(bb.gradient, bb.color.r, bb.color.g, bb.color.b)
+       }
+     }
+     const Fb = new Yb.Color3;
+ 
+     function wb(bb, Lb, Qb, Yb) {
+       return Lb ? Lb.length > Hb.c ? (Yb(`particleStops:${Qb}`, `GPU particles use the first 2 and last ${Hb.c-2} of more than ${Hb.c} ${Qb} gradient stops (${bb.name})`), Hb.c) : Lb.length : 0
+     }
+ 
+     function Xb(bb, Lb) {
+       return Lb < 2 || bb.length <= Hb.c ? Lb : bb.length - Hb.c + Lb
+ ... (18 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L178` → after: `L88-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L88-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L88-L112) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L178)

```diff
-   44529: (ss, Cs, ts) => {
+   45262: (bb, Lb, Qb) => {
+     function Yb(bb, Lb, Qb) {
+       const Yb = Lb * Lb * 4,
+         Vb = bb[0].layers,
+         Hb = Vb * (bb.length - 1) + bb[bb.length - 1].layers,
+         Sb = new Uint8Array(Hb * Yb);
+       bb.forEach(((Lb, Qb) => {
+         const Hb = Qb + 1 < bb.length ? Math.min(Lb.layers, Vb) : Lb.layers;
+         Sb.set(new Uint8Array(Lb.pixels.buffer, Lb.pixels.byteOffset, Hb * Yb), Qb * Vb * Yb)
+       }));
+       const rb = Math.max(1, Math.min(Hb, Qb || Hb));
+       if (rb === Hb) return [{
+         pixels: Sb,
+         layers: Hb
+       }];
+       const fb = [];
+ ... (9 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L182-L185` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L117) · [Before (L182-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L182-L185)

```diff
-     var ks = ts(1325),
-       os = ts.n(ks),
-       Es = ts(1428),
-       Ps = ts(1516);
+     const Vb = new WeakMap;
```

#### 11. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L187-L221` → after: `L119-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L119-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L119-L142) · [Before (L187-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L187-L221)

```diff
-     function Os(ss) {
-       let {
-         value: Cs,
-         target: ts,
-         compact: ks = !1
-       } = ss;
-       const {
-         t: Os,
-         selectedLanguage: zs
-       } = (0, Es.F)(), hs = Os("achievements:progress", {
-         value: Cs.toLocaleString(zs.code),
-         target: ts.toLocaleString(zs.code)
-       });
-       return (0, Ps.jsxs)("div", {
-         className: os()("AchievementProgress", {
-           Compact: ks
- ... (19 more removed lines; see GitHub link above)
+     function Hb(bb, Lb, Qb) {
+       var Yb, Hb;
+       const Sb = null !== (Yb = Vb.get(bb)) && void 0 !== Yb ? Yb : new Map;
+       Vb.set(bb, Sb);
+       const rb = null !== (Hb = Sb.get(Lb[0])) && void 0 !== Hb ? Hb : [];
+       Sb.set(Lb[0], rb);
+       const fb = rb.find((bb => bb.urls.length === Lb.length && bb.urls.every(((bb, Qb) => bb === Lb[Qb]))));
+       if (fb) return fb.built;
+       const mb = {
+         urls: [...Lb],
+         built: Qb()
+       };
+       return rb.push(mb), mb.built.catch((() => {
+         rb.splice(rb.indexOf(mb), 1)
+       })), mb.built
+     }
+ ... (8 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L224` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L148) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L224)

```diff
-   44485: (ss, Cs, ts) => {
+   57273: (bb, Lb, Qb) => {
```

#### 13. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L226-L228` → after: `L150-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L150-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L150-L152) · [Before (L226-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L226-L228)

```diff
-       d: () => xs,
-       g: () => hs,
-       j: () => qs
+       createLiteRendererAsync: () => UA,
+       liteBabylonBackend: () => tb,
+       setPipelineFailureHook: () => rL
```

#### 14. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L230-L231` → after: `L154-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L154-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L154-L194) · [Before (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L230-L231)

```diff
-     var ks = ts(49),
-       os = ts(44456);
+     var Yb = Qb(40741),
+       Vb = Qb(41076),
+       Hb = Qb(41502),
+       Sb = Qb(40806),
+       rb = Qb(41512);
+     class fb extends rb.d {
+       constructor() {
+         for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
+         super(...Lb), this.color = new Yb.Color3(1, 1, 1), this.alpha = 1, this.material = {
+           name: "colorShader",
+           uniqueId: Lb[0].N_().getUniqueId(),
+           shaderPath: "color",
+           fillMode: 4,
+           sideOrientation: null,
+           alphaMode: 2,
+           forceDepthWrite: !1,
+ ... (25 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L233-L246` → after: `L196-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L196-L198) · [Before (L233-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L233-L246)

```diff
-     function Es(ss) {
-       let {
-         achRarities: Cs
-       } = ss;
-       return new Map(Object.entries(Cs).map((ss => {
-         let [Cs, {
-           achPercent: ts,
-           achTier: ks
-         }] = ss;
-         return [Cs, {
-           percent: ts,
-           tier: ks
-         }]
-       })))
+     function ib(bb, Lb, Qb, Yb) {
+       let Vb = 0;
+       return bb.isVerticesDataPresent("color") && (Vb |= Fb), "none" !== Lb && (Vb |= wb), "thin" === Lb && (Vb |= Xb, bb.isVerticesDataPresent("instanceColor") && (Vb |= Gb)), Yb.fogEnabled && bb.applyFog && 0 !== Yb.fogMode && (Vb |= Tb), Qb >= 1 && (Vb |= kb), Vb
```

#### 16. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L252-L256` → after: `L201-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L201-L202) · [Before (L252-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L252-L256)

```diff
-     function hs() {
-       const [ss, Cs] = (0, ks.useState)((() => os.achievementClientState.getSnapshot()));
-       return (0, ks.useEffect)((() => (Cs(os.achievementClientState.getSnapshot()), os.achievementClientState.subscribe((() => {
-         Cs(os.achievementClientState.getSnapshot())
-       })))), []), ss
+     function ab(bb, Lb) {
+       bb.updateColor4("color", Lb.color, Lb.alpha)
```

#### 17. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L258-L261` → after: `L204-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L204-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L204-L220) · [Before (L258-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L258-L261)

```diff
-     const ps = new class {
-       constructor(ss) {
-         let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
-         this.fetchRarities = ss, this.now = Cs, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
+     var lb = Qb(41437),
+       Nb = Qb(40872);
+     var sb = Qb(40822),
+       xb = Qb(40765),
+       zb = Qb(41420),
+       Pb = Qb(41432),
+       gb = Qb(40792),
+       Jb = Qb(40800),
+       eb = Qb(40811);
+     const Kb = xb.d.GLSL;
+     class pb {
+       constructor(bb, Lb) {
+         this.name = bb, this.hT = Lb, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.x_ = {
+           addOnce: bb => {
+             this.disposers.push(bb)
+           }
+ ... (1 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L263-L264` → after: `L222-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L222-L223) · [Before (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L263-L264)

```diff
-       get() {
-         return this.rarities
+       get isFrozen() {
+         return this.checkReadyOnlyOnce
```

#### 19. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L266-L269` → after: `L225-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L225-L226) · [Before (L266-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L266-L269)

```diff
-       subscribe(ss) {
-         return this.listeners.add(ss), () => {
-           this.listeners.delete(ss)
-         }
+       N_() {
+         return this.hT
```

#### 20. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L271-L279` → after: `L228-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L228-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L228-L235) · [Before (L271-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L271-L279)

```diff
-       load() {
-         const ss = this.now();
-         this.mocked || this.fetching || null !== this.fetchedAtMs && ss - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = ss, this.fetchRarities().then((ss => {
-           this.mocked || this.set(Es(ss))
-         }), (ss => {
-           console.error("Failed to load achievement rarities", ss)
-         })).finally((() => {
-           this.fetching = !1
-         })))
+       getClassName() {
+         return "LiteMaterial"
+       }
+       freeze() {
+         this.checkReadyOnlyOnce = !0
+       }
+       unfreeze() {
+         this.checkReadyOnlyOnce = !1
```

#### 21. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L281-L282` → after: `L237-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L237-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L237-L239) · [Before (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L281-L282)

```diff
-       setMock(ss) {
-         this.mocked = !0, this.set(Es(ss))
+       markDirty() {}
+       get fillMode() {
+         return this.model.fillMode
```

#### 22. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L284-L286` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L241-L242) · [Before (L284-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L284-L286)

```diff
-       set(ss) {
-         this.rarities = ss;
-         for (const Cs of this.listeners) Cs()
+       needAlphaBlendingForMesh(bb) {
+         return (0, gb.X)(this.model, bb.visibility, bb.hasVertexAlpha)
```

#### 23. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L288` → after: `L244-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L244-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L244-L255) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L288)

```diff
-     }((async () => Ps.e.makeSocialApiRequest("/social/get-achievement-rarity", await Os.userContextManager.getCurrentUserContext())));
+       needAlphaTestingForMesh(bb) {
+         return (0, gb.Z)(this.model, bb.visibility, bb.hasVertexAlpha)
+       }
+       dispose() {
+         (0, Nb.n)(this);
+         for (const bb of this.disposers.splice(0)) bb()
+       }
+       get model() {
+         return (0, gb.cb)(this)
+       }
+     }
+     const Mb = new WeakSet;
```

#### 24. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L290-L294` → after: `L257-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L257-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L257-L356) · [Before (L290-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L290-L294)

```diff
-     function xs() {
-       const [ss, Cs] = (0, ks.useState)((() => ps.get()));
-       return (0, ks.useEffect)((() => (ps.load(), Cs(ps.get()), ps.subscribe((() => {
-         Cs(ps.get())
-       })))), []), ss
+     function ob(bb) {
+       return Mb.has(bb)
+     }
+ 
+     function jb(bb) {
+       Mb.add(bb)
+     }
+     const Ib = {
+       create: (bb, Lb) => ((0, sb.n)(bb, new pb(bb.name, Lb)), Jb.b.defines()),
+       write: () => {},
+       addFeature: (bb, Lb) => {
+         const Qb = bb.mirror;
+         Lb.feature === Pb.g && Lb.state.dirLightCount > 0 && (bb.disableLighting = !0, (0, gb.bb)(bb)), "BLOXD_LIGHTING" in Lb.defines && (0, Nb.j)(Qb), Lb.feature === zb.f && ((0, lb.g)(Lb.state, Kb), function(bb, Lb) {
+           const Qb = bb.N_().MG();
+           setTimeout((() => {
+             Qb.atlasArrays(Lb.sources).then((Qb => {
+ ... (84 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L299-L306` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L360) · [Before (L299-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L299-L306)

```diff
-       const ss = (0, ks.useContext)(Ds),
-         {
-           gameState: Cs
-         } = (0, zs.j)(["gameState"]),
-         {
-           hasRecord: ts
-         } = hs();
-       return null !== ss && void 0 !== ss ? ss : "inGame" === Cs && ts
+       throw new Error("Lite has no WebGL engine, Babylon particles or Babylon picks")
```

#### 26. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L308-L330` → after: `L362-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L362-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L362-L413) · [Before (L308-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L308-L330)

```diff
-   },
-   39314: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       A: () => Ps,
-       C: () => fs,
-       F: () => As,
-       H: () => qs,
-       I: () => Os,
-       M: () => ps,
-       N: () => xs,
-       O: () => hs,
-       R: () => us,
-       d: () => ws,
-       g: () => Xs,
-       i: () => Hs,
-       m: () => Ds,
- ... (7 more removed lines; see GitHub link above)
+     const tb = {
+       eSb: hb,
+       nAb: (bb, Lb) => {
+         const Qb = new Bb(bb.engine, Yb.c.FromArray(Lb.clearColor), Yb.Color3.FromArray(Lb.ambientColor));
+         (0, Sb.b)(Ib, Qb), bb.hT = Qb,
+           function(bb, Lb) {
+             const Qb = Object.assign((0, Eb.g)(bb, "camera"), {
+               layerMask: 268435455
+             });
+             bb.model.nodes.setWorldSource(Qb.row, bb.model.view.worldMatrix), bb.camera = Lb.activeCamera = Qb
+           }(bb, Qb), (0, Vb.j)(bb, ((bb, Lb, Qb) => (0, Hb.i)(bb, Lb, Qb, rb.d)))
+       },
+       WAb: () => {},
+       setBabylonFog: () => {},
+       RAb: hb,
+       YFb: () => {},
+ ... (36 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L332-L333` → after: `L415-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L415-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L415-L416) · [Before (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L332-L333)

```diff
-     function Ps(ss, Cs) {
-       return ss(`achievements:set_${Cs}`)
+     function Db(bb) {
+       return Math.max(4, 4 * Math.ceil(bb / 4))
```

#### 28. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L337-L342` → after: `L420-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L420-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L420-L424) · [Before (L337-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L337-L342)

```diff
-       const Os = ks.filter((ss => {
-         var Cs;
-         return (null === (Cs = (0, os.j)(ss)) || void 0 === Cs ? void 0 : Cs.scope) === ts
-       })).length;
-       if (ts === Es.cb) return 1 === Os ? ss("achievements:toastBackfillAccountOne") : ss("achievements:toastBackfillAccountMany", {
-         count: Os.toLocaleString(Cs)
+       const Vb = bb.createBuffer({
+         label: Yb,
+         size: Db(Lb.byteLength),
+         usage: Qb,
+         mappedAtCreation: !0
```

#### 29. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L344-L350` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L426) · [Before (L344-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L344-L350)

```diff
-       const zs = Ps(ss, ts);
-       return 1 === Os ? ss("achievements:toastBackfillOne", {
-         game: zs
-       }) : ss("achievements:toastBackfillMany", {
-         count: Os.toLocaleString(Cs),
-         game: zs
-       })
+       return new Uint8Array(Vb.getMappedRange(), 0, Lb.byteLength).set(new Uint8Array(Lb.buffer, Lb.byteOffset, Lb.byteLength)), Vb.unmap(), Vb
```

#### 30. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L353-L359` → after: `L429-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L429-L430) · [Before (L353-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L353-L359)

```diff
-     function zs(ss, Cs, ts) {
-       const ks = ts.amount.toLocaleString(Cs);
-       return 1 === ts.amount ? ss(`achievements:reward_${ts.currency}_one`, {
-         count: ks
-       }) : ss(`achievements:reward_${ts.currency}_many`, {
-         count: ks
-       })
+     function Zb(bb, Lb) {
+       return Math.floor(Math.log2(Math.max(bb, Lb))) + 1
```

#### 31. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L362-L366` → after: `L433-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L433-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L433-L615) · [Before (L362-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L362-L366)

```diff
-     function hs(ss, Cs, ts) {
-       let os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
-       return ts <= 0 || null === (0, ks.h)(os) ? null : ss("achievements:seasonPassXp", {
-         xp: ts.toLocaleString(Cs)
-       })
+     function nb(bb, Lb, Qb, Yb, Vb, Hb) {
+       const Sb = bb.createTexture({
+           label: Hb,
+           size: {
+             width: Qb,
+             height: Yb,
+             depthOrArrayLayers: Vb
+           },
+           format: "rgba8unorm",
+           mipLevelCount: Zb(Qb, Yb),
+           usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
+         }),
+         rb = (Lb, Qb, Yb, Hb) => {
+           bb.queue.writeTexture({
+             texture: Sb,
+             mipLevel: Qb
+ ... (167 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L370-L373` → after: `L619-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L619-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L619-L752) · [Before (L370-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L370-L373)

```diff
-       const os = hs(ss, Cs, ts),
-         Es = null === os ? [] : [os];
-       for (const Ps of ks) Es.push(zs(ss, Cs, Ps));
-       return Es
+       let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+       var Hb;
+       mL(bb) || (null === (Hb = SL) || void 0 === Hb || Hb(Lb, Qb, Yb, Vb))
+     }
+     class FL {
+       constructor(bb) {
+         this.resources = bb, this.matrixKey = {
+           capacity: 0
+         }, this.attributesKey = {
+           capacity: 0
+         }, this.inputs = Object.create(null);
+         for (let Lb = 0; Lb < 4; Lb++) this.inputs[`world${Lb}`] = new GL(this.matrixKey, 16 * Lb, 64, 4)
+       }
+       release() {
+         this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
+       }
+ ... (118 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L376-L386` → after: `L762-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L762-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L762-L788) · [Before (L376-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L376-L386)

```diff
-     function xs(ss, Cs, ts, ks, os) {
-       const Es = ps(ss, Cs, ts, ks);
-       if (0 === Es.length) return null;
-       const Os = 1 === Es.length ? Es[0] : ss("achievements:claimAnd", {
-         first: Es.slice(0, -1).join(", "),
-         last: Es.at(-1)
-       });
-       return null === os ? Os : ss("achievements:toastClaimIn", {
-         what: Os,
-         game: Ps(ss, os)
-       })
+     function aL(bb, Lb, Qb) {
+       var Yb;
+       let Vb = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
+         Hb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : iL;
+       const Sb = null !== (Yb = Lb._colorFormat) && void 0 !== Yb ? Yb : "bgra8unorm",
+         rb = Vb ? 15 : 0;
+       return Qb ? {
+         ...bb,
+         targets: [{
+           format: Sb,
+           blend: {
+             color: Qb,
+             alpha: Hb
+           },
+           writeMask: rb
+         }]
+ ... (11 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L390` → after: `L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L792) · [Before (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L390)

```diff
-       return ss(`achievements:difficulty_${Cs}`)
+       bb._renderables.push(Lb)
```

#### 35. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L393-L394` → after: `L795-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L795-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L795-L796) · [Before (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L393-L394)

```diff
-     function qs(ss, Cs) {
-       return Cs.hidden ? ss("achievements:secretTitle") : Cs.definition.title
+     function NL(bb) {
+       return bb._device
```

#### 36. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L397-L399` → after: `L799-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L799-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L799-L823) · [Before (L397-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L397-L399)

```diff
-     function fs(ss, Cs) {
-       return ss("achievements:tier", {
-         tier: `${Cs.index}/${Cs.count}`
+     function sL(bb) {
+       var Lb, Qb;
+       return null !== (Lb = null === (Qb = bb._frameGraph) || void 0 === Qb ? void 0 : Qb._tasks) && void 0 !== Lb ? Lb : []
+     }
+ 
+     function xL(bb) {
+       return bb._currentEncoder
+     }
+ 
+     function zL(bb) {
+       return bb.createBindGroupLayout({
+         label: "lite-scene-equivalent",
+         entries: [{
+           binding: 0,
+           visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
+           buffer: {
+ ... (9 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L404-L406` → after: `L832-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L832-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L832-L876) · [Before (L404-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L404-L406)

```diff
-       return Cs.hidden ? Cs.definition.hint ? ss("achievements:secretHint", {
-         hint: Cs.definition.hint
-       }) : "" : Cs.definition.description
+       let Qb = eL.get(bb);
+       if (!Qb) {
+         Qb = {
+           module: bb.createShaderModule({
+             label: "placeholder",
+             code: "@vertex fn v() -> @builtin(position) vec4f { return vec4f(0.0, 0.0, 0.0, 1.0); }\n@fragment fn f() -> @location(0) vec4f { return vec4f(0.0); }"
+           }),
+           pipelines: new Map
+         }, eL.set(bb, Qb)
+       }
+       const Yb = `${Lb._colorFormat}|${Lb._depthStencilFormat}|${Lb._sampleCount}`;
+       let Vb = Qb.pipelines.get(Yb);
+       if (!Vb) {
+         var Hb;
+         const {
+           module: Sb
+ ... (29 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L409-L410` → after: `L879-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L879-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L879-L882) · [Before (L409-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L409-L410)

```diff
-     function Ts(ss, Cs) {
-       return null !== Cs.unlockedAt || Cs.hidden || null === Cs.progressLimit ? null : ss(`achievements:progressLimit_${Cs.progressLimit}`)
+     function pL(bb, Lb, Qb) {
+       const Yb = Lb.eye,
+         Vb = Lb.viewMatrix;
+       bb[0] = Yb[0] + Vb[2] * Qb, bb[1] = Yb[1] + Vb[6] * Qb, bb[2] = Yb[2] + Vb[10] * Qb
```

#### 39. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L414-L424` → after: `L902-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L902-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L902-L917) · [Before (L414-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L414-L424)

```diff
-       const ks = ss(`achievements:rarity_${ts.tier}`);
-       if (ts.percent > 0 && ts.percent < .1) return ss("achievements:rarityUnderTenth", {
-         tier: ks
-       });
-       const os = ts.percent < 1 ? 1 : 0;
-       return ss("achievements:rarityLine", {
-         tier: ks,
-         percent: (Math.floor(ts.percent * 10 ** os) / 10 ** os).toLocaleString(Cs, {
-           maximumFractionDigits: os
-         })
-       })
+       const {
+         up: Yb,
+         mieDirectionalG: Vb
+       } = bb, Hb = 1 - cL(1 - Math.exp(Lb[1] / 45e4), 0, 1), Sb = bb.rayleigh - (1 - Hb), rb = Math.hypot(Lb[0], Lb[1], Lb[2]), fb = rb > 0 ? 1 / rb : 0, mb = Qb.sunDir;
+       for (let Xb = 0; Xb < 3; Xb++) mb[Xb] = Lb[Xb] * fb;
+       const Ab = mb[0] * Yb[0] + mb[1] * Yb[1] + mb[2] * Yb[2],
+         Fb = 1e3 * Math.max(0, 1 - Math.exp(-(BL - Math.acos(cL(Ab, -1, 1))) / 1.5));
+       Qb.sunE = Fb;
+       const wb = .2 * bb.turbidity * 1e-17 * bb.mieCoefficient;
+       for (let Xb = 0; Xb < 3; Xb++) {
+         const bb = hL[Xb] * Sb,
+           Lb = tL[Xb] * wb,
+           Yb = Fb / (bb + Lb);
+         Qb.inScatterR[Xb] = bb * Yb, Qb.inScatterM[Xb] = Lb * Yb, Qb.extinctionBeta[Xb] = 8400 * bb + 1250 * Lb
+       }
+       return Qb.sunsetMix = cL(Math.pow(1 - Ab, 5), 0, 1), Qb.sunDiscE = 19e3 * Fb, Qb.mieScale = (1 - Vb * Vb) / (4 * OL), Qb.mieBase = 1 + Vb * Vb, Qb.mieSlope = 2 * Vb, Qb
```

#### 40. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L427-L432` → after: `L939-L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L939-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L939-L940) · [Before (L427-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L427-L432)

```diff
-     function ws(ss, Cs) {
-       return new Date(1e3 * Cs).toLocaleDateString(ss, {
-         day: "numeric",
-         month: "short",
-         year: "numeric"
-       })
+     function cL(bb, Lb, Qb) {
+       return Math.min(Math.max(bb, Lb), Qb)
```

#### 41. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L436-L440` → after: `L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L947) · [Before (L436-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L436-L440)

```diff
-       return new Date(Cs).toLocaleDateString(ss, {
-         month: "short",
-         year: "numeric",
-         timeZone: "UTC"
-       })
+       return Lb ? `${Lb}${bb[0].toUpperCase()}${bb.slice(1)}` : bb
```

#### 42. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L443-L446` → after: `L950-L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L950-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L950-L951) · [Before (L443-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L443-L446)

```diff
-     function As(ss, Cs, ts) {
-       return ss(`achievements:timeLeft_${ts.unit}`, {
-         count: ts.count.toLocaleString(Cs)
-       })
+     function ZL(bb) {
+       return WL.replace(new RegExp(`\\b(${DL.join("|")})\\b`, "g"), (Lb => UL(Lb, bb)))
```

#### 43. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L450-L452` → after: `L955-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L955-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L955-L962) · [Before (L450-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L450-L452)

```diff
-       return ss("achievements:endsIn", {
-         time: As(ss, Cs, ts)
-       })
+       return {
+         position: Lb,
+         exposure: `${bb}.exposure`,
+         turbidity: `${bb}.turbidity`,
+         rayleigh: `${bb}.rayleigh`,
+         zenithOffset: `${bb}.zenithOffset`,
+         tint: Qb
+       }
```

#### 44. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L456-L460` → after: `L971-L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L971-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L971-L988) · [Before (L456-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L456-L460)

```diff
-       return ss("achievements:levelProgress", {
-         value: ts.xpIntoLevel.toLocaleString(Cs),
-         target: ts.xpForNextLevel.toLocaleString(Cs),
-         next: (ts.level + 1).toLocaleString(Cs)
-       })
+       let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
+         Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : !Yb;
+       const Hb = bb => UL(bb, Yb),
+         {
+           position: Sb,
+           exposure: rb,
+           turbidity: fb,
+           rayleigh: mb,
+           zenithOffset: Ab,
+           tint: Fb
+         } = Lb,
+         wb = `let radiance = ${Hb("earthSkyRadiance")}(${Hb("EarthSkyInput")}(normalize(toSky), normalize(toSky + ${Ab}), ${bb}.sun, ${bb}.up, ${fb}, ${mb}, ${bb}.mieStrength, ${bb}.mieFocus));`;
+       if (!Vb) return `\tlet toSky = ${Sb} - ${bb}.viewFrom;\n\t${wb}\n\t${Qb} = ${Hb("earthSkyColour")}(radiance, ${rb}) * ${Fb};\n`;
+       const [Xb, Gb] = vL, {
+         texture: Tb,
+         sampler: kb
+ ... (2 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L463-L465` → after: `L7560-L7777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7560-L7777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L7560-L7777) · [Before (L463-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L463-L465)

```diff
-   39280: (ss, Cs, ts) => {
-     const ks = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_ … [truncated]
-     (0, ts(1428).c)(ks)
+   Zm = {
+     status: "skipped"
+   };
+ async function nm(bb, Lb) {
+   const {
+     isCancelled: Qb
+   } = bb;
+   if (Qb()) return {
+     status: "Hb"
+   };
+   const {
+     target: Yb
+   } = Lb;
+   if (!Yb) return console.warn("Shader pack: skipped the compile check, as Lite hasn't bound terrain yet"), {
+     status: "skipped"
+   };
+ ... (202 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L467` → after: `L7779-L10370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7779-L10370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/276.js#L7779-L10370) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/276.js#L467)

```diff
-   44553: () => {}
+   FA = {
+     srcFactor: "src-alpha",
+     dstFactor: "one-minus-src-alpha",
+     operation: "add"
+   };
+ class wA {
+   constructor(bb) {
+     this.device = bb, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.sceneDepth = null, this.sunShadow = null, this.shadowMask = null, this.shaderPackSky = null, this.chunks = new Map, this.pending = new Map, this.remeshOwed = new Set, this.materials =  … [truncated]
+       this.frameBindGroup = this.createFrameBindGroup(), this.recordsGroups = new WeakMap
+     })), this.sceneLayout = zL(bb), this.frameLayout = bb.createBindGroupLayout({
+       label: "terrain-frame",
+       entries: [{
+         binding: 0,
+         visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
+         buffer: {
+           type: "uniform"
+ ... (2576 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/277.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/277.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410)

#### 1. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4-L8` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/277.js#L4-L11) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/277.js#L4-L8)

```diff
-   39309: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => ps,
-       d: () => Ds,
-       g: () => xs
+   39580: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       capturePreviewPicture: () => ib,
+       holdPreviewsLow: () => Xb,
+       openLiveFigure: () => kb,
+       pageRenderBackend: () => wb,
+       rasterNametag: () => Ab.rasterNametag,
+       yoursOnly: () => Fb
```

#### 2. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L10` → after: `L13-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L13-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/277.js#L13-L21) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/277.js#L10)

```diff
-     var ks = ts(39294);
+     var Yb = Qb(36893),
+       Vb = Qb(36881),
+       Hb = Qb(4768),
+       Sb = Qb(5536),
+       rb = Qb(39157),
+       fb = Qb(39177),
+       mb = Qb(39181),
+       Ab = Qb(39186);
+     const Fb = !0;
```

#### 3. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L12-L13` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/277.js#L23-L24) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/277.js#L12-L13)

```diff
-     function os(ss) {
-       return Number.isInteger(ss) && ss > 0 && ss <= ks.n
+     function wb() {
+       return "js"
```

#### 4. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L16-L23` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/277.js#L27-L28) · [Before (L16-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/277.js#L16-L23)

```diff
-     function Es(ss, Cs, ts, Es) {
-       const zs = (0, ks.nb)(Cs);
-       return void 0 === Cs.reward || Es && os(Cs.reward) || zs.push(`reward must be an integer 1-${ks.n}, in a set with a reward`), (0, ks.ib)(ss) || zs.push(`id must match ${ks.i} and not be a prototype key`), Cs.progress && (Object.hasOwn(ts, Cs.progress.counter) || zs.push(`pr … [truncated]
-     }
-     const Ps = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
- 
-     function Os(ss) {
-       return void 0 === ss || /(Z|[+-]\d\d:\d\d)$/.test(ss) && !Number.isNaN(Date.parse(ss))
+     function Xb() {
+       return () => {}
```

#### 5. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L26-L29` → after: `L31-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L31-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/277.js#L31-L111) · [Before (L26-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/277.js#L26-L29)

```diff
-     function zs(ss, Cs) {
-       return void 0 === Cs || void 0 !== ss.retiresAt && Date.parse(ss.retiresAt) <= Date.parse(Cs) ? ss : {
-         ...ss,
-         retiresAt: Cs
+     function Gb() {
+       return new Promise((bb => {
+         requestAnimationFrame((() => {
+           bb()
+         }))
+       }))
+     }
+     const Tb = {
+       resize: () => {},
+       turn: () => {},
+       readHitMask: () => {},
+       hitMask: () => null,
+       close: () => {}
+     };
+ 
+     function kb(bb, Lb, Qb, Ab) {
+ ... (65 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L32-L699` → after: `L114-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L114-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/277.js#L114-L121) · [Before (L32-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/277.js#L32-L699)

```diff
-     const hs = function(ss) {
-         var Cs, ts, hs, ps, xs;
-         const Ds = null !== (Cs = ss.counters) && void 0 !== Cs ? Cs : {},
-           qs = function(ss) {
-             const Cs = [],
-               ts = ss.scope === ks.cb;
-             (0, ks.ib)(ss.scope) || Cs.push(`scope must match ${ks.i} and not be a prototype key`), ts !== (ss.games === ks.u) ? Cs.push(`games is "${ks.u}" exactly for the ${ks.cb} set`) : 0 === ss.games.length && Cs.push("games must list at least one analytics id"), Number.isNa … [truncated]
-             const {
-               seedVersion: os = null
-             } = ss;
-             null === os || Number.isInteger(os) && os > 0 || Cs.push("seedVersion must be a positive integer");
-             for (const Es in ss.counters) {
-               (0, ks.ib)(Es) || Cs.push(`counter ${Es} must match ${ks.i} and not be a prototype key`);
-               const {
-                 kind: os = "sum",
-                 mirrorsStat: Ps,
- ... (652 more removed lines; see GitHub link above)
+     async function ib(bb, Lb) {
+       await Gb();
+       for (let Qb = mb.e; Qb > 0; Qb--) {
+         if (await Gb(), !Lb() || !bb.isConnected) return null;
+         const Qb = (0, rb.i)((0, rb.d)(bb));
+         if (null !== Qb) return Qb
+       }
+       return null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/278.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/278.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0)

#### 1. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/278.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/278.js#L4-L6)

```diff
-   44543: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => zs
+   39587: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       CreateCustomLobby: () => pb
```

#### 2. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L8` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/278.js#L8-L12) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/278.js#L8)

```diff
-     var ks = ts(1325),
+     Qb(39596);
+     var Yb = Qb(6206),
+       Vb = Qb(73),
+       Hb = Qb(2100),
+       Sb = Qb(1385),
```

#### 3. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L10-L12` → after: `L14-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L14-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/278.js#L14-L34) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/278.js#L10-L12)

```diff
-       Es = ts(1428),
-       Ps = ts(39314),
-       Os = ts(1516);
+       fb = Qb(5169),
+       mb = Qb(1403),
+       Ab = Qb(1484),
+       Fb = Qb(6168),
+       wb = Qb(1811),
+       Xb = Qb(39605),
+       Gb = Qb(1477),
+       Tb = Qb(125),
+       kb = Qb(1889),
+       ib = Qb(23),
+       ab = Qb(1816),
+       lb = Qb(745),
+       Nb = Qb(6948),
+       sb = Qb(127),
+       xb = Qb(773),
+       zb = Qb(424),
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L16-L17` → after: `L39-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/278.js#L39-L41) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/278.js#L16-L17)

```diff
-         view: Cs,
-         className: ts
+         gameNameWithVariation: Mb,
+         close: ob,
+         initialDefaultGamemode: jb
```

#### 5. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L21-L24` → after: `L45-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L45-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/278.js#L45-L512) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/278.js#L21-L24)

```diff
-       } = (0, Es.F)(), zs = (0, Ps.t)(ks, Cs);
-       return null !== zs && (0, Os.jsx)("span", {
-         className: os()("AchievementProgressNote", ts),
-         title: ks("achievements:progressLimitDetail"),
+       } = (0, Gb.F)(), Eb = (0, kb.useNavigatePreserveSearch)(), [Ob, Bb] = (0, Vb.useState)("Enter"), [hb, tb] = (0, Vb.useState)(""), Cb = Vb.useRef(null), qb = null === (Lb = sb.d[Mb]) || void 0 === Lb ? void 0 : Lb.showWorldsInsteadOfCustomLobbies, ub = qb ? 1 : null === (Qb  … [truncated]
+       jb || (jb = "classic_creative" === Mb || "classic_creativeFlat" === Mb ? "creative" : "classic" === Mb ? "peaceful" : "survival");
+       const Wb = {
+         baseOptions: {
+           gameNameWithVariation: qb ? "classic" : Mb,
+           name: "",
+           visibility: "unlisted"
+         },
+         listedOptions: {
+           description: "",
+           color: "",
+           emojis: ""
+         },
+         mapOptions: {
+           mapType: "classic_creativeFlat" === Mb ? "flat" : "default",
+           schematicIdList: []
+ ... (452 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L29` → after: `L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/278.js#L517) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/278.js#L29)

```diff
-   44538: (ss, Cs, ts) => {
+   39605: (bb, Lb, Qb) => {
```

#### 7. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L31` → after: `L519-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/278.js#L519-L520) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/278.js#L31)

```diff
-       d: () => hs
+       c: () => Ab,
+       f: () => wb
```

#### 8. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L33-L38` → after: `L522-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L522-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/278.js#L522-L528) · [Before (L33-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/278.js#L33-L38)

```diff
-     var ks = ts(1325),
-       os = ts.n(ks),
-       Es = ts(1428),
-       Ps = ts(1679),
-       Os = ts(39314),
-       zs = ts(1516);
+     var Yb = Qb(73),
+       Vb = Qb(1694),
+       Hb = Qb(1477),
+       Sb = Qb(1821),
+       rb = Qb(5576),
+       fb = Qb(6944),
+       mb = Qb(1569);
```

#### 9. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L42-L43` → after: `L532-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L532-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/278.js#L532-L536) · [Before (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/278.js#L42-L43)

```diff
-         rarity: Cs,
-         className: ts
+         loading: Lb,
+         schematics: Qb,
+         onSchematicPicked: Yb,
+         selectedSchematicIdList: Vb = [],
+         disableAutoExport: fb
```

#### 10. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L46-L47` → after: `L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/278.js#L539) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/278.js#L46-L47)

```diff
-         t: ks,
-         selectedLanguage: hs
+         t: Ab
```

#### 11. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L49-L53` → after: `L541-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L541-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/278.js#L541-L623) · [Before (L49-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/278.js#L49-L53)

```diff
-       return (0, zs.jsxs)("span", {
-         className: os()("AchievementRarityLabel", `AchievementRarity-${Cs.tier}`, ts),
-         children: [(0, zs.jsx)(Ps.c, {
-           name: "gem"
-         }), (0, Os.w)(ks, hs.code, Cs)]
+       return (0, mb.jsxs)("div", {
+         className: "SchematicList",
+         children: [Lb && (0, mb.jsx)(Sb.c, {}), !Lb && 0 === Qb.length && (0, mb.jsx)("div", {
+           className: "NoSchematicsText",
+           children: Ab("worldBuilder:noSavedSchematic")
+         }), !Lb && Qb.map((bb => (0, mb.jsx)(rb.f, {
+           source: {
+             type: "schematic",
+             schematic: bb
+           },
+           gameWidth: "25%",
+           useLongRatio: !0,
+           onClick: () => {
+             Yb(bb)
+           },
+           isSelected: Vb.includes(bb.schematicId),
+ ... (67 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L57` → after: `L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/278.js#L627) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/278.js#L57)

```diff
-   44499: (ss, Cs, ts) => {
+   39607: (bb, Lb, Qb) => {
```

#### 13. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L59-L69` → after: `L629-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L629-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/278.js#L629-L630) · [Before (L59-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/278.js#L59-L69)

```diff
-       c: () => qs,
-       d: () => xs,
-       h: () => Ts,
-       j: () => Os,
-       k: () => Ds,
-       l: () => Ms,
-       m: () => ws,
-       q: () => Hs,
-       r: () => hs,
-       u: () => fs,
-       w: () => ps
+       e: () => mb,
+       f: () => Ab
```

#### 14. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L71-L73` → after: `L632-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L632-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/278.js#L632-L638) · [Before (L71-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/278.js#L71-L73)

```diff
-     var ks = ts(39294),
-       os = ts(44463),
-       Es = ts(44505);
+     Qb(73);
+     var Yb = Qb(1385),
+       Vb = Qb.n(Yb),
+       Hb = Qb(6206),
+       Sb = Qb(430),
+       rb = Qb(1477),
+       fb = Qb(1569);
```

#### 15. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L76-L87` → after: `L641-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L641-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/278.js#L641-L674) · [Before (L76-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/278.js#L76-L87)

```diff
-       var Cs, ts;
-       const ks = ss.filter((ss => null !== ss.unlockedAt)),
-         os = null !== (Cs = ks.at(-1)) && void 0 !== Cs ? Cs : ss[0],
-         Es = null !== (ts = ss.slice(null === os.unlockedAt ? 0 : ss.indexOf(os) + 1).find((ss => null === ss.unlockedAt))) && void 0 !== ts ? ts : null,
-         Ps = ks.filter((ss => ss.toClaim));
-       return {
-         key: ss[0].key,
-         tiers: ss,
-         face: os,
-         next: Es,
-         toClaim: Ps
-       }
+       let {
+         value: Lb,
+         onChange: Qb,
+         showAll: Yb,
+         disabled: mb = !1
+       } = bb;
+       const {
+         t: Ab
+       } = (0, rb.F)();
+       return (0, fb.jsxs)("div", {
+         className: Vb()("BloxdForm GamemodeForm", {
+           BasicOptions: !Yb
+         }),
+         children: [(0, fb.jsx)("div", {
+           className: "SectionTitle",
+           children: Ab("classic:defaultGamemode")
+ ... (18 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L91-L211` → after: `L678-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L678-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/278.js#L678-L713) · [Before (L91-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/278.js#L91-L211)

```diff
-       if (0 === ss.toClaim.length) return null;
-       const Cs = ss.toClaim.filter((ss => ss.claimableHere)),
-         ts = Cs.length > 0 ? Cs : ss.toClaim;
-       let ks = 0;
-       for (const os of ts) ks += os.xp;
-       return {
-         keys: Cs.map((ss => ss.key)),
-         xp: ks,
-         rewards: (0, os.f)(ts.map((ss => ss.reward))),
-         here: Cs.length > 0
-       }
-     }
- 
-     function zs(ss) {
-       let Cs = null;
-       for (const ts of ss.toClaim) ts.claimableHere && (null === Cs || ts.unlockedAt > Cs) && (Cs = ts.unlockedAt);
- ... (105 more removed lines; see GitHub link above)
+       let {
+         mapTypes: Lb,
+         value: Qb,
+         onChange: Yb,
+         showAll: mb,
+         disabled: Ab = !1,
+         children: Fb
+       } = bb;
+       const {
+         t: wb
+       } = (0, rb.F)();
+       return (0, fb.jsxs)("div", {
+         className: Vb()("BloxdForm MapTypeForm", {
+           BasicOptions: !mb
+         }),
+         children: [(0, fb.jsx)("div", {
+ ... (20 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L214-L657` → after: `L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/278.js#L716) · [Before (L214-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/278.js#L214-L657)

```diff
-   44514: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => xs,
-       f: () => qs,
-       j: () => ws,
-       m: () => Ts,
-       n: () => Hs,
-       q: () => fs,
-       s: () => Xs
-     });
-     var ks = ts(49),
-       os = ts(39294),
-       Es = ts(44499),
-       Ps = ts(39314),
-       Os = ts(44505);
-     const zs = 6e4,
- ... (428 more removed lines; see GitHub link above)
+   39596: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/279.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/279.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae)

#### 1. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/279.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/279.js#L4)

```diff
-   39358: (ss, Cs, ts) => {
+   39605: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/279.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/279.js#L6)

```diff
-       showInterestPopup: () => zs
+       c: () => Ab,
+       f: () => wb
```

#### 3. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L8-L17` → after: `L9-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L9-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/279.js#L9-L322) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/279.js#L8-L17)

```diff
-     ts(6091);
-     var ks = ts(49),
-       os = ts(1636),
-       Es = ts(6099),
-       Ps = ts(5687),
-       Os = ts(1516);
- 
-     function zs() {
-       const ss = {
-         saved: !1
+     var Yb = Qb(73),
+       Vb = Qb(1694),
+       Hb = Qb(1477),
+       Sb = Qb(1821),
+       rb = Qb(5576),
+       fb = Qb(6944),
+       mb = Qb(1569);
+ 
+     function Ab(bb) {
+       let {
+         loading: Lb,
+         schematics: Qb,
+         onSchematicPicked: Yb,
+         selectedSchematicIdList: Vb = [],
+         disableAutoExport: fb
+       } = bb;
+ ... (298 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L19-L46` → after: `L324-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L324-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/279.js#L324-L543) · [Before (L19-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/279.js#L19-L46)

```diff
-       return os.NotificationProvider.showCustomPopup({
-         body: Cs => (0, Os.jsx)(hs, {
-           onSave: ts => {
-             ss.saved = !0, (0, Ps.r)(ts), Cs()
-           },
-           onSkip: Cs
-         }),
-         middleScreenPopupClassName: "InterestPopup",
-         disableExitButton: !0,
-         ignoreBackgroundPress: !0,
-         onClose: () => {
-           ss.saved || (0, Ps.s)("popup")
-         }
-       })
-     }
- 
- ... (12 more removed lines; see GitHub link above)
+       return (0, kb.jsxs)("div", {
+         className: "SaveSchematicWindow",
+         children: [(0, kb.jsx)("h2", {
+           className: "SchematicPopupSubtitle",
+           children: Sb("general:name")
+         }), (0, kb.jsx)(Nb.d, {
+           className: mb()("SaveSchematicName", {
+             Error: Tb
+           }),
+           forcedText: Qb,
+           onValueChange: bb => {
+             fb(bb), zb(bb)
+           },
+           placeholderText: Sb("worldBuilder:schematicNamePlaceholder"),
+           maxLength: xb.lb
+         }), (0, kb.jsx)("h2", {
+ ... (204 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/280.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/280.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db)

#### 1. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/280.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/280.js#L2)

```diff
- export const ids = [280];
+ export const ids = [66, 280];
```

#### 2. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L4` → after: `L4-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L4-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/280.js#L4-L38) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/280.js#L4)

```diff
-   39381: (ss, Cs, ts) => {
+   42220: (bb, Lb, Qb) => {
+     var Yb = {
+       "./combat_1.png": 42228,
+       "./dungeon_crumbling_crypt.png": 42232,
+       "./dungeon_frozen_hollow.png": 42239,
+       "./dungeon_wildwood_grove.png": 42248,
+       "./dungeons.png": 42252,
+       "./farming_1.png": 42259,
+       "./fishing_1.png": 42264,
+       "./hub.png": 42266,
+       "./island.png": 42271,
+       "./mining_1.png": 42274,
+       "./mining_1_bridge.png": 42276,
+       "./mining_1_gallery.png": 42282,
+       "./mining_1_hollow.png": 42289,
+       "./mining_1_village.png": 42295
+ ... (19 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L6-L14` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/280.js#L40-L41) · [Before (L6-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/280.js#L6-L14)

```diff
-       e: () => xC,
-       f: () => uC,
-       h: () => TC,
-       i: () => qC,
-       l: () => MC,
-       m: () => HC,
-       n: () => nC,
-       q: () => fC,
-       t: () => XC
+       d: () => Vb,
+       e: () => Hb
```

#### 4. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L16-L140` → after: `L43-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L43-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/280.js#L43-L406) · [Before (L16-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/280.js#L16-L140)

```diff
-     const ks = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
-       os = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
-       Es = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
-       Ps = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
-       Os = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
-       zs = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
-       hs = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
-       ps = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
-       xs = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
-       Ds = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
-       qs = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
-       fs = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
-       Hs = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
-       Ts = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
-       Ms = JSON.parse('{"sounds":{"waterBubble1":{"src":["/sounds/generatedSounds/liquid/waterBubble1.b98fef77a5.ogg","/sounds/generatedSounds/liquid/waterBubble1.27831626a4.m4a"],"ms":500},"waterBubble2":{"src":["/sounds/generatedSounds/liquid/waterBubble2.7f830f35cb.ogg","/soun … [truncated]
-       ws = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
- ... (109 more removed lines; see GitHub link above)
+     const Yb = new WeakMap;
+ 
+     function Vb(bb, Lb) {
+       return Yb.set(bb, Lb), bb
+     }
+ 
+     function Hb(bb) {
+       var Lb;
+       return null !== (Lb = Yb.get(bb)) && void 0 !== Lb ? Lb : null
+     }
+   },
+   42166: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Yb
+     });
+     class Yb {
+ ... (348 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L144-L147` → after: `L502-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L502-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/280.js#L502-L536) · [Before (L144-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/280.js#L144-L147)

```diff
-     const xC = new Map([...zC].map((ss => {
-       const Cs = Object.keys(hC).filter((Cs => Cs.startsWith(ss) && /^[A-Z]/.test(Cs.slice(ss.length))));
-       return [ss, Cs]
-     })));
+     }
+     var zb = Qb(3861),
+       Pb = Qb(73);
+     const gb = [{
+         dailyRewardCoins: 1e3,
+         dailyRewardItems: []
+       }, {
+         dailyRewardCoins: 3e3,
+         dailyRewardItems: []
+       }, {
+         dailyRewardCoins: 4e3,
+         dailyRewardItems: []
+       }, {
+         dailyRewardCoins: 5500,
+         dailyRewardItems: []
+       }, {
+ ... (19 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L150-L152` → after: `L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/280.js#L539) · [Before (L150-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/280.js#L150-L152)

```diff
-       const Cs = pC.get(ss);
-       if (void 0 === Cs) throw new Error(`Invalid sound name ${ss} (not in any sound group)`);
-       return Cs
+       return bb >= Jb ? 1 : bb + 1
```

#### 7. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L156` → after: `L556-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L556-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/280.js#L556-L635) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/280.js#L156)

```diff
-       return DC(ss).group
+       let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+       const Qb = Math.max(0, Math.floor(bb)),
+         Yb = Math.floor(Qb % 1e3 / 100),
+         Vb = Math.floor(Qb / 1e3),
+         Hb = Vb % 60,
+         Sb = Math.floor(Vb / 60),
+         rb = Sb % 60,
+         fb = Math.floor(Sb / 60),
+         mb = bb => bb < 10 ? `0${bb}` : String(bb),
+         Ab = Lb ? `.${Yb}` : "";
+       return fb > 0 ? `${fb}:${mb(rb)}:${mb(Hb)}${Ab}` : `${rb}:${mb(Hb)}${Ab}`
+     }
+     const jb = "skyblockDevQuests",
+       Ib = "none",
+       Eb = {
+         hub: {
+ ... (64 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L160` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/280.js#L647) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/280.js#L160)

```diff
-       return DC(ss).file
+       return Math.max(0, bb)
```

#### 9. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L164` → after: `L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/280.js#L651) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/280.js#L164)

```diff
-       return pC.has(ss)
+       return 1 + .01 * Rb(bb)
```

#### 10. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L167-L168` → after: `L654-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L654-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/280.js#L654-L655) · [Before (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/280.js#L167-L168)

```diff
-     function TC(ss, Cs) {
-       return MC(ss).includes(Cs)
+     function bL(bb) {
+       return 1 + .005 * Rb(bb)
```

#### 11. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L172-L173` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/280.js#L659) · [Before (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/280.js#L172-L173)

```diff
-       if (!(ss in hC)) throw new Error(`Invalid sound group ${ss}`);
-       return Object.keys(hC[ss].sounds)
+       return 1 + .005 * Rb(bb)
```

#### 12. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L178-L179` → after: `L663-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L663-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/280.js#L663-L704) · [Before (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/280.js#L178-L179)

```diff
-       let Cs = wC.get(ss);
-       return void 0 === Cs && (Cs = [...pC.keys()].filter((Cs => Cs.startsWith(ss))), wC.set(ss, Cs)), Cs
+       return .01 * Rb(bb)
+     }
+ 
+     function YL(bb) {
+       return 150 / (150 + Rb(bb))
+     }
+ 
+     function VL(bb) {
+       return 1 + .002 * Rb(bb)
+     }
+ 
+     function HL(bb) {
+       return Math.round(10 * bb) / 10
+     }
+ 
+     function SL(bb, Lb) {
+ ... (26 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L186-L193` → after: `L714-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L714-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/280.js#L714-L722) · [Before (L186-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/280.js#L186-L193)

```diff
-         ts = Cs[Math.floor(Math.random() * Cs.length)];
-       if (Cs.length > 1) {
-         const Cs = function(ss, Cs) {
-           const ts = `${Cs}\n${ss}`;
-           let ks = SC.get(ts);
-           return void 0 === ks && (ks = XC(ss).filter((ss => pC.get(ss).group === Cs)), SC.set(ts, ks)), ks
-         }(ss, pC.get(ts).group);
-         Cs.length > 1 ? AC.set(ts, Cs) : AC.delete(ts)
+         Yb = bb => function(bb, Lb) {
+           return rL(bb) * Lb * (Lb + 1) / 2
+         }(Lb, bb);
+       let Vb = Math.min(vb, Math.floor((Math.sqrt(8 * bb / Qb + 1) - 1) / 2));
+       return Vb < vb && Yb(Vb + 1) <= bb ? Vb++ : Yb(Vb) > bb && Vb--, {
+         totalXp: bb,
+         level: Vb,
+         xpIntoLevel: bb - Yb(Vb),
+         xpForNextLevel: Vb === vb ? null : Qb * (Vb + 1)
```

#### 14. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L199` → after: `L728-L1352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L728-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/280.js#L728-L1352) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/280.js#L199)

```diff
-       return AC.get(ss)
+       return mL.has(bb)
+     }
+     const FL = new Set(wb.yb);
+ 
+     function wL(bb) {
+       return FL.has(bb)
+     }
+     new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato  … [truncated]
+     const XL = {
+         "Maple Log": 10,
+         "Pine Log": 10,
+         "Plum Log": 10,
+         "Cedar Log": 10,
+         "Aspen Log": 10,
+         "Jungle Log": 10,
+         "Palm Log": 10,
+ ... (609 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L211-L216` → after: `L1356-L1471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1356-L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/280.js#L1356-L1471) · [Before (L211-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/280.js#L211-L216)

```diff
-       const ts = () => {
-         if (function(ss) {
-             return "loaded" === ss.state() && !ss.playing() && !ss._playLock
-           }(ss)) {
-           for (const Cs of os) ss.off(Cs, ts);
-           ss.unload(), null === Cs || void 0 === Cs || Cs()
+       bb.hidden !== Lb && (bb.hidden = Lb)
+     }
+     const BL = .55,
+       hL = .6;
+     var tL = Qb(42160);
+     const CL = {
+       talk: "quest_talk",
+       search: "quest_search"
+     };
+     class qL {
+       constructor(bb, Lb, Qb, Yb) {
+         this.map = bb, this.quests = Lb, this.compass = Qb, this.display = new EL, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.lG = !1, this.snapshot = null, this.texts = new Map, this.translate = Yb
+       }
+       setTranslator(bb, Lb) {
+         this.translate = bb, this.locale = Lb, this.metresFormat = new Intl.NumberFormat(Lb), this.texts.clear()
+       }
+ ... (100 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L218-L220` → after: `L1473-L1513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1473-L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/280.js#L1473-L1513) · [Before (L218-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/280.js#L218-L220)

```diff
-       };
-       for (const ks of os) ss.on(ks, ts);
-       ts()
+         const {
+           waypoint: Xb
+         } = this.quests.getSnapshot();
+         if ("search" === (null === Xb || void 0 === Xb ? void 0 : Xb.questMarkerIcon) && null !== Yb && void 0 !== Yb && Yb.background) {
+           const {
+             bounds: bb
+           } = Yb.background, [Lb, Qb] = (0, Hb.d)(Xb.position[0] - Yb.mapOrigin[0], Xb.position[2] - Yb.mapOrigin[2], bb);
+           Fb.searchArea = {
+             left: Lb,
+             top: Qb,
+             width: 6400 / (bb.mapMaxX - bb.mapMinX),
+             height: 6400 / (bb.mapMaxZ - bb.mapMinZ),
+             shapeSeed: Xb.nameKey
+           }
+         }
+         const Tb = this.quests.getNotificationSnapshot(),
+ ... (25 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/281.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/281.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696)

#### 1. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/281.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/281.js#L4-L6)

```diff
-   39520: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       settleGuestBackupConflict: () => qs
+   39623: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       default: () => Pb
```

#### 2. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L8-L37` → after: `L8-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L8-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/281.js#L8-L89) · [Before (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/281.js#L8-L37)

```diff
-     var ks = ts(1419),
-       os = ts(2272),
-       Es = ts(1544),
-       Ps = ts(2196),
-       Os = ts(12),
-       zs = ts(2663),
-       hs = ts(1438),
-       ps = ts(1164),
-       xs = ts(1350),
-       Ds = ts(2682);
-     async function qs() {
-       try {
-         await Ps.c;
-         const Cs = await xs.userContextManager.getCurrentUserContext(),
-           ts = ps.e.heldConflict();
-         if (null === ts) return;
- ... (14 more removed lines; see GitHub link above)
+     var Yb = Qb(1385),
+       Vb = Qb.n(Yb),
+       Hb = Qb(1905),
+       Sb = Qb(1378),
+       rb = Qb(127),
+       fb = Qb(1477),
+       mb = Qb(1811),
+       Ab = Qb(1889),
+       Fb = Qb(5643),
+       wb = Qb(1729),
+       Xb = Qb(5576),
+       Gb = Qb(4129),
+       Tb = Qb(1569);
+     const kb = 2;
+ 
+     function ib(bb) {
+ ... (66 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L39` → after: `L91-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L91-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/281.js#L91-L185) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/281.js#L39)

```diff
-             return "hasProgress" === Cs.reason && (null === (ts = ps.e.heldConflict()) || void 0 === ts ? void 0 : ts.pageAccountId) !== ss.pageAccountId ? void Hs("hO", ss) : (await ps.e.settle(), void Hs("hasProgress" === Cs.reason ? "Gx" : Cs.reason, ss))
+             return (0, Tb.jsx)(ab, {
+               game: null !== (Qb = Fb[Lb]) && void 0 !== Qb ? Qb : null,
+               disabled: mb,
+               showPlaceholder: !rb
+             }, Lb)
+           }))
+         })]
+       })
+     }
+     const Nb = {
+       parkourPlace: bb => (0, Tb.jsxs)("div", {
+         className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
+         children: [(0, Tb.jsxs)("div", {
+           className: "CustomGamePlaceUpper",
+           children: [(0, Tb.jsxs)("div", {
+             className: "CustomGamePlaceMain",
+ ... (79 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L41-L78` → after: `L187-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L187-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/281.js#L187-L214) · [Before (L41-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/281.js#L41-L78)

```diff
-           if (!fs(await xs.userContextManager.getCurrentUserContext(), ss)) return void Hs("hO", ss);
-           const {
-             backup: ks
-           } = ss;
-           Hs("yielded", ss);
-           const {
-             gameAccountReleased: os
-           } = Cs, Es = await (0, Ds.j)(ks, {
-             leftKeepsGameAccount: !os,
-             gameAccountReleased: os
-           });
-           if (Es !== ks.accountId) return void console.error(`The app's guest backup gave the device ${ks.accountId}, but it signed in as ${Es}`);
-           (0, zs.f)(await xs.userContextManager.getCurrentUserContext(), "welcomeBack")
-         }(ts, ks)
-       } catch (ss) {
-         console.error("Failed to settle the app's guest backup's conflict:", ss)
- ... (22 more removed lines; see GitHub link above)
+         }));
+       return (0, Tb.jsxs)("div", {
+         className: Vb()("CustomGamePlaceContainer", "AnimFadeIn", {
+           HolidayPlace: "holidayPlace" === Xb
+         }),
+         children: [(0, Tb.jsx)("div", {
+           className: "BackgroundImage",
+           style: {
+             backgroundImage: `url(/textures/games/${Xb}/${Gb.largePicture}.png)`
+           }
+         }), (0, Tb.jsx)("h1", {
+           className: "VisuallyHidden",
+           children: Lb(Gb.title)
+         }), (0, Tb.jsx)("div", {
+           className: "CustomGamePlaceHeaderContainer",
+           children: (0, Tb.jsx)(mb.c, {
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/282.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/282.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8)

#### 1. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/282.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/282.js#L4-L8)

```diff
-   42410: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       reportShaderPackCouldntRun: () => xs,
-       reportShaderPackFailedInGame: () => Ds,
-       reportShaderPackSession: () => qs
+   39645: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => ib
```

#### 2. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L10-L17` → after: `L8-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/282.js#L8-L19) · [Before (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/282.js#L10-L17)

```diff
-     var ks = ts(692),
-       os = ts(818),
-       Es = ts(1813),
-       Ps = ts(2126),
-       Os = ts(1824),
-       zs = ts(39560),
-       hs = ts(1016),
-       ps = ts(4537);
+     var Yb = Qb(73),
+       Vb = Qb(1385),
+       Hb = Qb.n(Vb),
+       Sb = Qb(39652),
+       rb = Qb(39660),
+       fb = Qb(39650);
+     const mb = new Map([
+       [fb.db, () => Qb.e(349).then((() => Qb(54661))).then((bb => bb.default))]
+     ]);
+     var Ab = Qb(1729),
+       Fb = Qb(1569);
+     const wb = new Map;
```

#### 3. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L20-L21` → after: `L22-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L22-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/282.js#L22-L341) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/282.js#L20-L21)

```diff
-       (0, Ps.reportClientError)("matchmake_failed", ss, ks.j[ks.j.SHADER_PACK])
-     }
+       var Lb;
+       const [Qb, Vb] = (0, Yb.useState)(null);
+       return (0, Yb.useEffect)((() => {
+         if (null === bb || wb.has(bb) || ! function(bb) {
+             return mb.has(bb)
+           }(bb)) return;
+         let Lb = !0;
+         return async function(bb) {
+           const Lb = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mb).get(bb);
+           return Lb ? Lb().catch((Lb => (console.error(`Failed to load achievement art for ${bb}`, Lb), null))) : null
+         }(bb).then((Qb => {
+           null !== Qb && (wb.set(bb, Qb), Lb && Vb({
+             scope: bb,
+             art: Qb
+           }))
+         })), () => {
+ ... (304 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L24-L78` → after: `L344-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/282.js#L344-L345) · [Before (L24-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/282.js#L24-L78)

```diff
-       xs("shaderPack:failedToCompile"), ps.shaderPackPage.loadActive().then((async ss => {
-         if (null !== ss && void 0 !== ss && ss.presetCopy) {
-           const {
-             turnOffFailedPreset: Cs
-           } = await ts.e(157).then((() => ts(8587)));
-           await Cs(ss.presetCopy)
-         }
-       })).catch((ss => {
-         console.error("Failed to turn off the shader pack preset", ss)
-       }))
-     }
-     async function qs(ss, Cs) {
-       var ts;
-       const ks = null === (ts = await ps.shaderPackPage.preload()) || void 0 === ts ? void 0 : ts.listing,
-         Ps = (0, zs.e)();
-       ks && null !== Ps && await Os.e.reportShaderPackSession(ss, {
- ... (39 more removed lines; see GitHub link above)
+       Xb.clear();
+       for (const bb of Gb) bb()
```

#### 5. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L82-L101` → after: `L349-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L349-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/282.js#L349-L453) · [Before (L82-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/282.js#L82-L101)

```diff
-       let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ps.m;
-       const ts = (0, Es.e)(Cs, Os),
-         ps = function(ss) {
-           const Cs = ss.getItem(zs);
-           return "string" !== typeof Cs ? null : Cs
-         }(Cs),
-         xs = function() {
-           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ps.m).getItem(hs)
-         }(Cs);
-       let Ds;
-       return Ds = null !== ts && null !== ps && (0, Es.i)(Cs, Os) && function(ss, Cs, ts) {
-           const os = (0, ks.mc)(ss),
-             Es = (0, ks.mc)(Cs),
-             Ps = (0, ks.ic)(ss),
-             Os = (0, ks.ic)(Cs);
-           return !(os !== Es || !ts) || os === Es && Ps === Os
- ... (4 more removed lines; see GitHub link above)
+       var Lb, Qb, Yb;
+       return `${null!==(Lb=bb.playerUrlId)&&void 0!==Lb?Lb:""}|${null!==(Qb=bb.playerLowerCaseName)&&void 0!==Qb?Qb:""}|${null!==(Yb=bb.achScope)&&void 0!==Yb?Yb:""}|${!0===bb.achAll}`
+     }
+     const ib = new Set([420, 435]),
+       ab = new WeakSet;
+     const lb = 1500;
+ 
+     function Nb(bb, Lb) {
+       const Qb = kb(Lb),
+         Yb = Xb.get(Qb);
+       if ((null === Yb || void 0 === Yb ? void 0 : Yb.userContext) === bb) return Yb.response;
+       const Vb = async function(bb, Lb) {
+         try {
+           return await bb()
+         } catch (Yb) {
+           var Qb;
+ ... (89 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/283.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/283.js` (67 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e)

#### 1. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L4-L6)

```diff
-   44607: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       LobbyManageView: () => SC
+   39667: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Ab,
+       e: () => wb,
+       g: () => Fb
```

#### 2. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8-L62` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L10) · [Before (L8-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L8-L62)

```diff
-     var ks = ts(49),
-       os = ts(1803),
-       Es = ts(40098),
-       Ps = ts(3859),
-       Os = ts(3863),
-       zs = ts(3846),
-       hs = ts(39644);
- 
-     function ps() {
-       const [ss, Cs] = (0, ks.useState)(new Map);
-       return {
-         get: Cs => ss.get(Cs),
-         hold: (0, ks.useCallback)(((ss, ts, ks) => {
-           Cs((Cs => new Map(Cs).set(ss, ts))), ks.then((() => {
-             Cs((Cs => {
-               const ts = new Map(Cs);
- ... (39 more removed lines; see GitHub link above)
+     var Yb = Qb(39650);
```

#### 3. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L65-L75` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L13) · [Before (L65-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L65-L75)

```diff
-       let {
-         status: Cs
-       } = ss;
-       return (0, bs.jsx)("span", {
-         className: Ds()("LobbyManageStatus", {
-           LobbyManageStatusRefused: !Cs.ok
-         }),
-         children: (0, bs.jsx)(Fs.c, {
-           text: Cs.text
-         })
-       })
+       return Number.isInteger(bb) && bb > 0 && bb <= Yb.q
```

#### 4. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L78-L115` → after: `L16-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L16-L18) · [Before (L78-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L78-L115)

```diff
-     function Ks(ss) {
-       let {
-         names: Cs,
-         cap: ts,
-         filterFrom: os,
-         moreLabel: Es,
-         reveal: Ps = null,
-         renderRow: Os
-       } = ss;
-       const {
-         t: zs
-       } = (0, qs.F)(), [hs, ps] = (0, ks.useState)(!1), [xs, Ds] = (0, ks.useState)(""), Hs = hs || null !== Ps && Cs.indexOf(Ps) >= ts, Ms = (Hs || Cs.length <= ts) && null !== os && Cs.length > os, ws = xs.trim().toLowerCase();
-       let Xs = Hs ? Cs : Cs.slice(0, ts);
-       return Ms && "" !== ws && (Xs = Xs.filter((ss => ss.toLowerCase().includes(ws)))), (0, bs.jsxs)(bs.Fragment, {
-         children: [Ms && (0, bs.jsx)(Bs.c, {
-           className: "LobbyManageFilter",
- ... (22 more removed lines; see GitHub link above)
+     function Hb(bb, Lb, Qb, Hb) {
+       const fb = (0, Yb.lb)(Lb);
+       return void 0 === Lb.reward || Hb && Vb(Lb.reward) || fb.push(`reward must be an integer 1-${Yb.q}, in a set with a reward`), (0, Yb.jb)(bb) || fb.push(`id must match ${Yb.f} and not be a prototype key`), Lb.progress && (Object.hasOwn(Qb, Lb.progress.counter) || fb.push(`pr … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L119-L165` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L23) · [Before (L119-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L119-L165)

```diff
-       let {
-         value: Cs,
-         placeholder: ts,
-         ariaLabel: os,
-         maxLength: Es,
-         wide: Ps = !1,
-         onSave: Os
-       } = ss;
-       const zs = (0, ks.useRef)(null),
-         [hs, ps] = (0, ks.useState)(0),
-         xs = (0, ks.useRef)(!0),
-         qs = (0, ks.useRef)(null),
-         fs = (0, ks.useRef)({
-           value: Cs,
-           onSave: Os
-         });
- ... (31 more removed lines; see GitHub link above)
+       return void 0 === bb || /(Z|[+-]\d\d:\d\d)$/.test(bb) && !Number.isNaN(Date.parse(bb))
```

#### 6. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L175-L524` → after: `L26-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L26-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L26-L30) · [Before (L175-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L175-L524)

```diff
-     function Us(ss) {
-       var Cs, ts, Es;
-       let {
-         name: Ps,
-         place: Os,
-         openedIn: zs,
-         isYou: hs,
-         manage: xs,
-         hiddenNames: Ds,
-         zIndex: Hs
-       } = ss;
-       const {
-         t: Ts,
-         selectedLanguage: Ms
-       } = (0, qs.F)(), [ws, Xs] = (0, ks.useState)(null), {
-         state: Vs
- ... (334 more removed lines; see GitHub link above)
+     function fb(bb, Lb) {
+       return void 0 === Lb || void 0 !== bb.retiresAt && Date.parse(bb.retiresAt) <= Date.parse(Lb) ? bb : {
+         ...bb,
+         retiresAt: Lb
+       }
```

#### 7. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L526-L558` → after: `L32-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L32-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L32-L74) · [Before (L526-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L526-L558)

```diff
- 
-     function ms(ss) {
-       var Cs, ts;
-       let {
-         state: os,
-         lobbyName: Es,
-         listed: Ps,
-         isListed: Os,
-         VV: zs,
-         YF: hs,
-         statusOf: ps
-       } = ss;
-       const {
-         t: xs,
-         selectedLanguage: Ds
-       } = (0, qs.F)(), fs = (0, is.i)(), Hs = (0, Xs.g)("players"), Ms = null === Hs.localId ? null : null !== (Cs = null === (ts = Hs.byId[Hs.localId]) || void 0 === ts ? void 0 : ts.name) && void 0 !== Cs ? Cs : null, ws = (0, ks.useMemo)((() => (0, Is.j)(fs.friends, Es, os.her … [truncated]
- ... (17 more removed lines; see GitHub link above)
+     const mb = function(bb) {
+         var Lb, Qb, mb, Ab, Fb;
+         const wb = null !== (Lb = bb.counters) && void 0 !== Lb ? Lb : {},
+           Xb = function(bb) {
+             const Lb = [],
+               Qb = bb.scope === Yb.db;
+             (0, Yb.jb)(bb.scope) || Lb.push(`scope must match ${Yb.f} and not be a prototype key`), Qb !== (bb.games === Yb.z) ? Lb.push(`games is "${Yb.z}" exactly for the ${Yb.db} set`) : 0 === bb.games.length && Lb.push("games must list at least one analytics id"), Number.isNa … [truncated]
+             const {
+               seedVersion: Vb = null
+             } = bb;
+             null === Vb || Number.isInteger(Vb) && Vb > 0 || Lb.push("seedVersion must be a positive integer");
+             for (const Hb in bb.counters) {
+               (0, Yb.jb)(Hb) || Lb.push(`counter ${Hb} must match ${Yb.f} and not be a prototype key`);
+               const {
+                 kind: Vb = "sum",
+                 mirrorsStat: Sb,
+ ... (27 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L574-L577` → after: `L77-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L77-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L77-L85) · [Before (L574-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L574-L577)

```diff
-           added: [...ts],
-           refused: Es("refused"),
-           listed: Es("listed"),
-           suggested: Es("suggested")
+           scope: bb.scope,
+           games: bb.games,
+           earnIn: null !== (mb = bb.earnIn) && void 0 !== mb ? mb : "publicLobbies",
+           seedVersion: null !== (Ab = bb.seedVersion) && void 0 !== Ab ? Ab : null,
+           killsPerVictim: null !== (Fb = bb.killsPerVictim) && void 0 !== Fb ? Fb : 3,
+           reward: Tb,
+           launchedAt: bb.launchedAt,
+           counters: wb,
+           achievements: ib
```

#### 9. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L579-L616` → after: `L87-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L87-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L87-L150) · [Before (L579-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L579-L616)

```diff
-       }(us, Ss, ls), Fs = (ss, Cs) => {
-         var ts, ks;
-         const Es = ss.toLowerCase(),
-           Ps = As.get(Es),
-           hs = os.here.find((ss => ss.name.toLowerCase() === Es)),
-           qs = os.refused.find((ss => ss.name.toLowerCase() === Es)),
-           fs = null !== (ts = null === ps || void 0 === ps ? void 0 : ps(ss)) && void 0 !== ts ? ts : null;
-         let Hs = null;
-         fs ? Hs = (0, bs.jsx)(cs, {
-           status: fs
-         }) : qs ? Hs = as(xs, Ds.code, "lobbyManage:triedToJoinAgo", qs.at, Date.now()) : Ps && hs ? Hs = xs("lobbyManage:friendHere") : Ps ? Hs = "online" === Ps.place ? xs("lobbyManage:friendOnline") : xs("lobbyManage:friend") : hs && (Hs = xs("lobbyManage:hereStatus"));
-         let Ts = null !== (ks = null === Ps || void 0 === Ps ? void 0 : Ps.friend) && void 0 !== ks ? ks : (0, vs.e)(ss, null);
-         return !Ps && null !== hs && void 0 !== hs && hs.id && (Ts = (0, ns.l)(hs.id, hs.name).playerSocialPreview), (0, bs.jsx)(ds.b, {
-           playerSocialPreview: Ts,
-           isFriend: void 0 !== Ps,
-           hideFriendBadge: !0,
- ... (22 more removed lines; see GitHub link above)
+       }({
+         scope: Yb.db,
+         games: Yb.z,
+         launchedAt: "2026-11-12",
+         seedVersion: 3,
+         counters: {
+           games_played: {
+             maxPerMinute: 5,
+             publicOnly: !0
+           },
+           wins: {
+             maxPerMinute: 5,
+             counts: "matchResults"
+           },
+           losses: {
+             maxPerMinute: 5,
+ ... (48 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L744-L852` → after: `L153-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L153-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L153-L165) · [Before (L744-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L744-L852)

```diff
-         onBlur: ss => {
-           hs(ss.currentTarget)
-         }
-       })
-     }
- 
-     function tC(ss) {
-       let {
-         manage: Cs
-       } = ss;
-       const {
-         lobbyName: ts,
-         shownLobbyName: ks
-       } = (0, Xs.g)("connectedGame");
-       return Cs.state.you.canSetVisibility && null !== ts ? (0, bs.jsx)(oC, {
-         manage: Cs,
- ... (93 more removed lines; see GitHub link above)
+         achievements: {
+           welcome: {
+             title: "Welcome to Bloxd",
+             description: "Join your first game",
+             category: "general"
+           },
+           games_10: {
+             title: "Regular",
+             description: "Play 10 games",
+             category: "general",
+             progress: {
+               counter: "games_played",
+               target: 10
```

#### 11. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L883-L903` → after: `L168-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L168-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L168-L204) · [Before (L883-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L883-L903)

```diff
-           YF: async ss => {
-             (0, os.reportAnalyticsClick)({
-               id: "lobby_manage.whitelist_add",
-               value: "field"
-             });
-             const Cs = await us({
-               whitelistAdd: [ss]
-             }, (Cs => (0, Is.q)(Cs, [ss], !0)));
-             return null === Cs ? {
-               ok: !1,
-               error: Os("worldSocial:changeFailed")
-             } : "error" in Cs ? {
-               ok: !1,
-               error: Os(Cs.error)
-             } : (0, Is.k)(Cs.notFound, ss) ? {
-               ok: !1,
- ... (5 more removed lines; see GitHub link above)
+           games_25: {
+             title: "Back for More",
+             description: "Play 25 games",
+             category: "general",
+             progress: {
+               counter: "games_played",
+               target: 25
+             },
+             addedAt: "2026-12-04"
+           },
+           games_100: {
+             title: "Seasoned Player",
+             description: "Play 100 games",
+             category: "general",
+             progress: {
+               counter: "games_played",
+ ... (21 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L906-L974` → after: `L207-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L207-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L207-L233) · [Before (L906-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L906-L974)

```diff
-           statusOf: ss => ts.statusOf(`whitelist:${ss.toLowerCase()}`)
-         }), "public" === (null === zs || void 0 === zs ? void 0 : zs.visibility) && null !== Ms.listing && (0, bs.jsx)(sC, {
-           manage: ts,
-           listing: Ms.listing
-         })]
-       })
-     }
- 
-     function EC(ss) {
-       var Cs;
-       let {
-         manage: ts,
-         lobbyName: ks
-       } = ss;
-       const {
-         t: Es
- ... (53 more removed lines; see GitHub link above)
+           play_3_hours: {
+             title: "Getting Comfy",
+             description: "Play for 3 hours in total",
+             category: "general",
+             progress: {
+               counter: "play_minutes",
+               target: 180
+             },
+             addedAt: "2026-12-04"
+           },
+           play_10_hours: {
+             title: "Time Flies",
+             description: "Play for 10 hours in total",
+             category: "general",
+             progress: {
+               counter: "play_minutes",
+ ... (11 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L977-L1050` → after: `L236-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L236-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L236-L300) · [Before (L977-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L977-L1050)

```diff
-           statusOf: ss => ts.statusOf(`whitelist:${ss.toLowerCase()}`)
-         }), "public" === Ps.visibility && null !== Ps.listing && (0, bs.jsx)(sC, {
-           manage: ts,
-           listing: Ps.listing
-         })]
-       })
-     }
-     var PC = ts(6876),
-       OC = ts(1649);
-     const zC = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
-     const hC = (0, ks.memo)((function(ss) {
-       var Cs;
-       let {
-         rule: ts,
-         value: ks,
-         status: os,
- ... (58 more removed lines; see GitHub link above)
+           wins_25: {
+             title: "On a Roll",
+             description: "Win 25 games",
+             category: "mastery",
+             progress: {
+               counter: "wins",
+               target: 25
+             },
+             difficulty: "medium"
+           },
+           wins_250: {
+             title: "Champion",
+             description: "Win 250 games",
+             category: "mastery",
+             progress: {
+               counter: "wins",
+ ... (49 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1052-L1068` → after: `L302-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L302-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L302-L309) · [Before (L1052-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1052-L1068)

```diff
-           })
-         }), ("number" === ts.kind || "text" === ts.kind) && (0, bs.jsx)(Rs, {
-           value: null === ks ? "" : String(ks),
-           placeholder: Hs,
-           ariaLabel: Ds,
-           onSave: ss => {
-             const Cs = ss.trim(),
-               ks = Number(Cs);
-             return ps("number" === ts.kind && "" !== Cs && Number.isFinite(ks) ? ks : Cs)
-           }
-         }), "action" === ts.kind && (0, bs.jsxs)("div", {
-           className: "LobbyManageRuleInput",
-           children: [Ts.length > 3 && (0, bs.jsx)(ls.b, {
-             options: Ts,
-             value: {
-               value: "",
- ... (1 more removed lines; see GitHub link above)
+           },
+           blocks_placed_10000: {
+             title: "Master Builder",
+             description: "Place 10,000 blocks",
+             category: "building",
+             progress: {
+               counter: "blocks_placed",
+               target: 1e4
```

#### 15. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1070-L1073` → after: `L311-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L311-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L311-L330) · [Before (L1070-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1070-L1073)

```diff
-             disabled: Es,
-             revealOnOpen: !0,
-             onChange: ss => {
-               xs(ss.value)
+             difficulty: "medium"
+           },
+           blocks_placed_100000: {
+             title: "Grand Architect",
+             description: "Place 100,000 blocks",
+             category: "building",
+             progress: {
+               counter: "blocks_placed",
+               target: 1e5
+             },
+             difficulty: "hard",
+             addedAt: "2026-12-04"
+           },
+           blocks_broken_100: {
+             title: "Breaking Ground",
+             description: "Break 100 blocks",
+ ... (4 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1075-L1079` → after: `L332-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L332-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L332-L339) · [Before (L1075-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1075-L1079)

```diff
-           }), Ts.length > 0 && Ts.length <= 3 && Ts.map((ss => (0, bs.jsx)(As.d, {
-             className: "SmallTextLight",
-             disabled: Es,
-             onClick: () => {
-               xs(ss.value)
+           },
+           blocks_broken_10000: {
+             title: "Demolition Expert",
+             description: "Break 10,000 blocks",
+             category: "building",
+             progress: {
+               counter: "blocks_broken",
+               target: 1e4
```

#### 17. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1081-L1086` → after: `L341-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L341-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L341-L349) · [Before (L1081-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1081-L1086)

```diff
-             children: ss.label
-           }, ss.value))), 0 === Ts.length && (0, bs.jsx)(As.d, {
-             className: "SmallTextLight",
-             disabled: Es,
-             onClick: () => {
-               xs()
+             difficulty: "medium"
+           },
+           blocks_broken_100000: {
+             title: "Wrecking Ball",
+             description: "Break 100,000 blocks",
+             category: "building",
+             progress: {
+               counter: "blocks_broken",
+               target: 1e5
```

#### 18. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1088-L1124` → after: `L351-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L351-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L351-L411) · [Before (L1088-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1088-L1124)

```diff
-             children: null !== Hs && void 0 !== Hs ? Hs : Ds
-           })]
-         }), "names" === ts.kind && (0, bs.jsx)(pC, {
-           names: Array.isArray(ks) ? ks : [],
-           pending: Es,
-           onAction: xs
-         }), ws]
-       })
-     }));
- 
-     function pC(ss) {
-       let {
-         names: Cs,
-         pending: ts,
-         onAction: os
-       } = ss;
- ... (21 more removed lines; see GitHub link above)
+             difficulty: "hard",
+             addedAt: "2026-12-04"
+           },
+           items_crafted_50: {
+             title: "Crafty",
+             description: "Craft 50 times",
+             category: "building",
+             progress: {
+               counter: "items_crafted",
+               target: 50
+             }
+           },
+           items_crafted_1000: {
+             title: "Artisan",
+             description: "Craft 1,000 times",
+             category: "building",
+ ... (45 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1126-L1138` → after: `L413-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L413-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L413-L421) · [Before (L1126-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1126-L1138)

```diff
-             children: (0, bs.jsx)(fs.c, {
-               name: "xmark"
-             })
-           })]
-         }, ss))), (0, bs.jsxs)("div", {
-           className: "LobbyManageRuleInput",
-           children: [(0, bs.jsx)(Bs.c, {
-             domRef: Ps,
-             placeholderText: Es("lobbyManage:namePlaceholder"),
-             ariaLabel: Es("lobbyManage:namePlaceholder"),
-             maxLength: 32,
-             onValueChange: ss => {
-               zs(ss)
+             difficulty: "hard"
+           },
+           mob_kills_10: {
+             title: "Mob Swatter",
+             description: "Defeat 10 mobs",
+             category: "combat",
+             progress: {
+               counter: "mob_kills",
+               target: 10
```

#### 20. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1140-L1148` → after: `L423-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L423-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L423-L700) · [Before (L1140-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1140-L1148)

```diff
-             onEnter: hs
-           }), (0, bs.jsx)(As.d, {
-             className: "SmallTextLight",
-             disabled: ts || "" === Os.trim(),
-             onClick: hs,
-             children: Es("lobbyManage:addHere")
-           })]
-         })]
-       })
+             addedAt: "2026-12-04"
+           },
+           mob_kills_100: {
+             title: "Monster Hunter",
+             description: "Defeat 100 mobs",
+             category: "combat",
+             progress: {
+               counter: "mob_kills",
+               target: 100
+             },
+             difficulty: "medium"
+           },
+           mob_kills_1000: {
+             title: "Monster Slayer",
+             description: "Defeat 1,000 mobs",
+             category: "combat",
+ ... (262 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1150-L1156` → after: `L702-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L702-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L702-L711) · [Before (L1150-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1150-L1156)

```diff
-     const xC = [{
-       group: "gameplay",
-       title: "lobbyManage:gameplay"
-     }, {
-       group: "world",
-       title: "lobbyManage:world"
-     }];
+   },
+   39660: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Sb,
+       g: () => Hb,
+       j: () => rb,
+       n: () => fb
+     });
+     var Yb = Qb(39650);
+     const Vb = /^custom_[A-Za-z0-9_-]{21}$/;
```

#### 22. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1159-L1176` → after: `L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L714) · [Before (L1159-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1159-L1176)

```diff
-       return xC.map((ts => {
-         let {
-           group: ks,
-           title: os
-         } = ts;
-         const Es = ss.filter((ss => ss.group === ks && void 0 === ss.parent)).map((ts => {
-           const ks = !0 === Cs(ts) ? ss.filter((ss => ss.parent === ts.key)) : [];
-           return {
-             rule: ts,
-             children: ks
-           }
-         }));
-         return {
-           group: ks,
-           title: os,
-           items: Es
- ... (2 more removed lines; see GitHub link above)
+       return `${bb}/${Lb}`
```

#### 23. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1180-L1191` → after: `L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L719) · [Before (L1180-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1180-L1191)

```diff
-       return ss.flatMap((ss => {
-         let {
-           items: Cs
-         } = ss;
-         return Cs.flatMap((ss => {
-           let {
-             rule: Cs,
-             children: ts
-           } = ss;
-           return [Cs, ...ts]
-         }))
-       }))
+       return Vb.test(bb)
```

#### 24. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1195-L1274` → after: `L723-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L723-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L723-L729) · [Before (L1195-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1195-L1274)

```diff
-       let {
-         manage: Cs,
-         rowsShown: ts
-       } = ss;
-       const {
-         t: Es
-       } = (0, qs.F)(), Ps = (0, Xs.g)("hiddenPlayerNames"), {
-         rules: Os
-       } = Cs.state, zs = ps(), hs = ss => {
-         const Cs = zs.get(ss.key);
-         return void 0 === Cs ? ss.value : Cs
-       }, xs = DC(Os, hs), [Ds] = (0, ks.useState)((() => qC(xs).map((ss => ss.key)))), fs = ts === 1 / 0 ? null : new Set(Ds.slice(0, ts)), Hs = ss => null === fs || fs.has(ss.key), {
-         hold: Ms
-       } = zs, ws = (0, ks.useCallback)(((ss, ts) => {
-         (0, os.reportAnalyticsClick)({
-           id: "lobby_manage.set_rule",
- ... (64 more removed lines; see GitHub link above)
+       const Lb = bb.indexOf("/"),
+         Qb = bb.slice(0, Lb),
+         Vb = bb.slice(Lb + 1);
+       return Lb > 0 && ((0, Yb.jb)(Qb) || rb(Qb)) && (0, Yb.jb)(Vb) ? {
+         scope: Qb,
+         name: Vb
+       } : null
```

#### 25. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1276-L1320` → after: `L731-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L731-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L731-L749) · [Before (L1276-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1276-L1320)

```diff
-     const HC = {
-         players: {
-           icon: "user-group",
-           title: "lobbyManage:players"
-         },
-         joining: {
-           icon: "door-open",
-           title: "lobbyManage:joining"
-         },
-         rules: {
-           icon: "list",
-           title: "lobbyManage:rules"
-         },
-         leaderboard: {
-           icon: "trophy",
-           title: "lobbyManage:leaderboard"
- ... (29 more removed lines; see GitHub link above)
+   },
+   39705: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Vb,
+       d: () => Gb,
+       g: () => Fb
+     });
+     var Yb = Qb(36931);
+     const Vb = !1,
+       Hb = 12e3,
+       Sb = 101,
+       rb = Yb.d,
+       fb = (() => {
+         const bb = (Hb / 1e3) ** (1 / (Sb - 2)),
+           Lb = 1e3 / rb,
+           Qb = [0, 0];
+ ... (3 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1323-L1336` → after: `L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L752) · [Before (L1323-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1323-L1336)

```diff
-       let {
-         page: Cs
-       } = ss;
-       const {
-         t: ts
-       } = (0, qs.F)(), ks = HC[Cs];
-       return (0, bs.jsxs)(bs.Fragment, {
-         children: [(0, bs.jsx)(fs.c, {
-           name: ks.icon
-         }), " ", (0, bs.jsx)("span", {
-           className: "LobbyManagePageTitle",
-           children: ts(ks.title)
-         })]
-       })
+       return bb < Sb ? fb[bb + 1] - fb[bb] : Hb
```

#### 27. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1340-L1492` → after: `L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L756) · [Before (L1340-L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1340-L1492)

```diff
-       var Cs;
-       const {
-         t: ts
-       } = (0, qs.F)(), {
-         pages: Es,
-         landing: Ps
-       } = ss, zs = (0, ks.useRef)(null), hs = (0, ks.useRef)(null), ps = (0, ks.useRef)(null), xs = (0, ks.useRef)(new Map), [fs, Hs] = (0, ks.useState)(null), Xs = (0, ks.useRef)(fs), As = (0, ks.useRef)(0), [Ss, us] = (0, ks.useState)(Es[0]), ns = null !== fs && void 0 !== fs ? … [truncated]
-         const Cs = qC(DC(ss.manage.state.rules, (ss => ss.value)));
-         return Math.max(1, Math.ceil(Cs.length / TC))
-       })), Gs = ls.flatMap((ss => "rules" === ss ? Array(Vs).fill(ss) : [ss])), as = function(ss, Cs) {
-         const [ts, os] = (0, ks.useState)(ss), Es = ts >= Cs;
-         return Es && ts !== 1 / 0 && os(1 / 0), (0, ks.useLayoutEffect)((() => {
-           if (Es) return;
-           let ss = !0;
-           return (0, ws.e)().then((() => {
-             ss && os((ss => ss + 1))
- ... (137 more removed lines; see GitHub link above)
+       return bb <= Sb ? fb[Math.max(bb, 1)] : fb[Sb] + (bb - Sb) * Hb
```

#### 28. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1496-L1498` → after: `L760-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L760-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L760-L767) · [Before (L1496-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1496-L1498)

```diff
-       return void 0 === (null === ss || void 0 === ss ? void 0 : ss.page) ? null : {
-         page: ss.page,
-         seq: ss.seq
+       let Lb;
+       if (bb >= fb[Sb]) Lb = Sb + Math.floor((bb - fb[Sb]) / Hb);
+       else
+         for (Lb = 1; fb[Lb + 1] <= bb;) Lb++;
+       return {
+         level: Lb,
+         xpIntoLevel: bb - Ab(Lb),
+         xpForNextLevel: mb(Lb)
```

#### 29. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1503-L1556` → after: `L792-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L792-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L792-L798) · [Before (L1503-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1503-L1556)

```diff
-       let {
-         leaderboard: Cs
-       } = ss;
-       const ts = function() {
-           const ss = (0, zs.i)("lobbyManage"),
-             [Cs, ts] = (0, ks.useReducer)((ss => ss + 1), 0),
-             [os] = (0, ks.useState)((() => new hs.c(ts)));
-           return (0, ks.useEffect)((() => {
-             const ss = os.nextDeadline();
-             if (null === ss) return;
-             const Cs = setTimeout((() => {
-               os.expire(Date.now()), ts()
-             }), Math.max(0, ss - Date.now()));
-             return () => {
-               clearTimeout(Cs)
-             }
- ... (38 more removed lines; see GitHub link above)
+       return Xb[function(bb) {
+         var Lb;
+         return (null !== (Lb = wb.findLast((Lb => {
+           let [, Qb] = Lb;
+           return bb >= Qb
+         }))) && void 0 !== Lb ? Lb : wb[0])[0]
+       }(bb)]
```

#### 30. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1559` → after: `L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L801) · [Before (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1559)

```diff
-   39644: (ss, Cs, ts) => {
+   39673: (bb, Lb, Qb) => {
```

#### 31. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1561-L1562` → after: `L803-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L803-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L803-L807) · [Before (L1561-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1561-L1562)

```diff
-       c: () => ps,
-       g: () => zs
+       e: () => fb,
+       f: () => rb,
+       i: () => wb,
+       l: () => mb,
+       o: () => Xb
```

#### 32. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1564-L1568` → after: `L809-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L809-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L809-L835) · [Before (L1564-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1564-L1568)

```diff
-     var ks = ts(1803),
-       os = ts(2380),
-       Es = ts(2347);
-     const Ps = 1e4;
-     let Os = 0;
+     var Yb = Qb(134),
+       Vb = Qb(39660),
+       Hb = Qb(39650),
+       Sb = Qb(39681);
+     const rb = 3,
+       fb = 64,
+       mb = 20,
+       Ab = 64,
+       Fb = 1;
+     new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);
+ 
+     function wb() {
+       return {
+         unlocks: (0, Yb.j)(),
+         claims: (0, Yb.j)(),
+         counters: (0, Yb.j)(),
+ ... (11 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1571-L1593` → after: `L838-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L838-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L838-L843) · [Before (L1571-L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1571-L1593)

```diff
-       const Cs = ++Os;
-       return new Promise((ts => {
-         const Os = Cs => {
-             zs(), clearTimeout(hs), !1 === (null === Cs || void 0 === Cs ? void 0 : Cs.ok) && (0, ks.reportAnalyticsClick)({
-               id: "lobby_manage.refused",
-               value: ss.type
-             }), ts(Cs)
-           },
-           zs = os.e.subscribe("lobbyManage", (ss => {
-             const ts = function(ss, Cs) {
-               var ts;
-               return null !== (ts = null === ss || void 0 === ss ? void 0 : ss.results.find((ss => ss.requestId === Cs))) && void 0 !== ts ? ts : null
-             }(ss, Cs);
-             null !== ts && Os(ts)
-           })),
-           hs = setTimeout((() => {
- ... (7 more removed lines; see GitHub link above)
+       const Lb = new Set(bb.filter((bb => {
+           var Lb;
+           return "string" === typeof bb && (null === (Lb = (0, Vb.n)(bb)) || void 0 === Lb ? void 0 : Lb.scope) === Hb.db
+         }))),
+         Qb = Sb.b.filter((bb => Lb.has(bb)));
+       return [...new Set([...Qb, ...Lb])].slice(0, Ab)
```

#### 34. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1595-L1597` → after: `L845-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L845-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L845-L853) · [Before (L1595-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1595-L1597)

```diff
-     const hs = [{
-       translationKey: "lobbyManageEntry:noAnswer"
-     }];
+   },
+   39652: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Sb,
+       e: () => rb
+     });
+     var Yb = Qb(39660),
+       Vb = Qb(39650),
+       Hb = Qb(39667);
```

#### 35. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1600-L1601` → after: `L856-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L856-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L856-L861) · [Before (L1600-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1600-L1601)

```diff
-         let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zs;
-         this.onChange = ss, this.sendAction = Cs, this.pending = new Map, this.statuses = new Map
+         this.sets = bb, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
+         const Lb = bb.filter((bb => bb.games === Vb.z));
+         if (1 !== Lb.length) throw new Error(`Expected one global achievement set, got ${Lb.length}`);
+         this.globalSet = Lb[0];
+         for (const Qb of bb) this.add(Qb);
+         for (const Qb of this.setsByGame.values()) Qb.sort(((bb, Lb) => bb.games.length - Lb.games.length))
```

#### 36. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1603` → after: `L863-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L863-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L863-L872) · [Before (L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1603)

```diff
-       send(ss, Cs, ts) {
+       add(bb) {
+         if (this.setByScope.has(bb.scope) || (0, Yb.j)(bb.scope)) throw new Error(`Achievement set scope ${bb.scope} is taken by another set or reads as a custom game's`);
+         if (this.setByScope.set(bb.scope, bb), bb.games !== Vb.z)
+           for (const Qb of bb.games) {
+             var Lb;
+             const Yb = null !== (Lb = this.setsByGame.get(Qb)) && void 0 !== Lb ? Lb : [];
+             Yb.push(bb), this.setsByGame.set(Qb, Yb)
+           }
+       }
+       getAchievementSet(bb) {
```

#### 37. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1605-L1620` → after: `L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L874) · [Before (L1605-L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1605-L1620)

```diff
-         return this.statuses.delete(Cs), this.pending.set(Cs, (null !== (ks = this.pending.get(Cs)) && void 0 !== ks ? ks : 0) + 1), this.sendAction(ss).then((ss => {
-           var ks;
-           const os = null !== ss && void 0 !== ss ? ss : {
-               requestId: -1,
-               ok: !1,
-               message: hs
-             },
-             Es = (null !== (ks = this.pending.get(Cs)) && void 0 !== ks ? ks : 1) - 1;
-           Es > 0 ? this.pending.set(Cs, Es) : this.pending.delete(Cs);
-           const Ps = !os.ok || os.message.length > 0 ? os.message : null === ts ? null : [ts];
-           return null !== Ps && this.statuses.set(Cs, {
-             ok: os.ok,
-             text: Ps,
-             until: Date.now() + 4e3
-           }), this.onChange(), os
-         }))
+         return null !== (Lb = this.setByScope.get(bb)) && void 0 !== Lb ? Lb : null
```

#### 38. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1622-L1626` → after: `L876-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L876-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L876-L878) · [Before (L1622-L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1622-L1626)

```diff
-       show(ss, Cs) {
-         this.statuses.set(ss, {
-           ...Cs,
-           until: Date.now() + 4e3
-         }), this.onChange()
+       getAchievementSetsForGame(bb) {
+         var Lb;
+         return null !== (Lb = this.setsByGame.get(bb)) && void 0 !== Lb ? Lb : []
```

#### 39. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1628-L1629` → after: `L880-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L880-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L880-L882) · [Before (L1628-L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1628-L1629)

```diff
-       expire(ss) {
-         for (const [Cs, ts] of this.statuses) ts.until <= ss && this.statuses.delete(Cs)
+       getModeKey(bb) {
+         var Lb, Qb;
+         return null !== (Lb = null === (Qb = this.getAchievementSetsForGame(bb)[0]) || void 0 === Qb ? void 0 : Qb.scope) && void 0 !== Lb ? Lb : bb
```

#### 40. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1631-L1637` → after: `L884-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L884-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L884-L887) · [Before (L1631-L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1631-L1637)

```diff
-       nextDeadline() {
-         let ss = null;
-         for (const ts of this.statuses.values()) {
-           var Cs;
-           ss = Math.min(null !== (Cs = ss) && void 0 !== Cs ? Cs : 1 / 0, ts.until)
-         }
-         return ss
+       getDefinition(bb) {
+         const Lb = (0, Yb.n)(bb),
+           Qb = Lb && this.getAchievementSet(Lb.scope);
+         return Qb && Object.hasOwn(Qb.achievements, Lb.name) ? Qb.achievements[Lb.name] : null
```

#### 41. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1639-L1644` → after: `L889-L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L889-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L889-L892) · [Before (L1639-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1639-L1644)

```diff
-       statusOf(ss, Cs) {
-         const ts = this.statuses.get(ss);
-         return !ts || ts.until <= Cs ? null : {
-           ok: ts.ok,
-           text: ts.text
-         }
+       getReward(bb) {
+         const Lb = (0, Yb.n)(bb),
+           Qb = Lb && this.getAchievementSet(Lb.scope);
+         return Qb ? (0, Vb.S)(Qb, Lb.name) : null
```

#### 42. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1646-L1647` → after: `L894-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L894-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L894-L901) · [Before (L1646-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1646-L1647)

```diff
-       isPending(ss) {
-         return this.pending.has(ss)
+       isClaimableIn(bb, Lb) {
+         var Qb;
+         if (null === this.getReward(bb)) return !0;
+         const Vb = null === (Qb = (0, Yb.n)(bb)) || void 0 === Qb ? void 0 : Qb.scope;
+         return void 0 !== Vb && Lb.includes(Vb)
+       }
+       getKnownKeys(bb) {
+         return bb.filter((bb => null !== this.getDefinition(bb)))
```

#### 43. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1651` → after: `L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L911) · [Before (L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1651)

```diff
-   39653: (ss, Cs, ts) => {
+   39650: (bb, Lb, Qb) => {
```

#### 44. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1653` → after: `L913-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L913-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L913-L927) · [Before (L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1653)

```diff
-       d: () => Os,
+       C: () => kb,
+       E: () => xb,
+       F: () => jb,
+       J: () => Ib,
+       K: () => pb,
+       N: () => Bb,
+       P: () => gb,
+       R: () => Jb,
+       S: () => ob,
+       U: () => hb,
+       W: () => tb,
+       _: () => Mb,
+       ab: () => Ob,
+       c: () => mb,
+       db: () => Fb,
```

#### 45. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1655` → after: `L929-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L929-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L929-L934) · [Before (L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1655)

```diff
-       i: () => ps,
+       f: () => ib,
+       hb: () => Eb,
+       j: () => wb,
+       jb: () => ab,
+       kb: () => Kb,
+       lb: () => eb,
```

#### 46. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1659` → after: `L939-L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L939-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L939-L940) · [Before (L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1659)

```diff
-       w: () => Es
+       w: () => Sb,
+       z: () => Ab
```

#### 47. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1661-L1693` → after: `L942-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L942-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L942-L960) · [Before (L1661-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1661-L1693)

```diff
-     const ks = 2;
- 
-     function os(ss, Cs, ts) {
-       const ks = ss.filter((ss => ss.name !== Cs)),
-         os = ks.filter((ss => "none" === ss.role)).sort(((ss, Cs) => Cs.at - ss.at)),
-         Es = ks.filter((ss => "none" !== ss.role)).sort(((ss, Cs) => ts.indexOf(ss.role) - ts.indexOf(Cs.role) || Cs.at - ss.at));
-       return [...ss.some((ss => ss.name === Cs)) && null !== Cs ? [Cs] : [], ...[...os, ...Es].map((ss => ss.name))]
-     }
- 
-     function Es(ss, Cs) {
-       const ts = ss.banned.map((ss => ss.name)),
-         ks = new Set(ts);
-       return {
-         here: os(ss.here, Cs, ss.roles.map((ss => ss.role))),
-         away: ss.away.filter((ss => !ks.has(ss.name))).map((ss => ss.name)),
-         banned: ts
- ... (17 more removed lines; see GitHub link above)
+     var Yb = Qb(134);
+     const Vb = ["easy", "medium", "hard"],
+       Hb = {
+         easy: 100,
+         medium: 250,
+         hard: 500
+       },
+       Sb = 5e3,
+       rb = ["coins", "diamonds"],
+       fb = 1e3,
+       mb = ["general", "combat", "building", "exploration", "social", "mastery"],
+       Ab = "*",
+       Fb = "account",
+       wb = "play_minutes",
+       Xb = "games_played",
+       Gb = "modes_played",
+ ... (3 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1695-L1712` → after: `L962-L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L962-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L962-L963) · [Before (L1695-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1695-L1712)

```diff
-     function Os(ss, Cs) {
-       const ts = ss.here.find((ss => ss.name === Cs));
-       if (ts) return {
-         section: "here",
-         player: ts
-       };
-       const ks = ss.banned.find((ss => ss.name === Cs));
-       if (ks) return {
-         section: "banned",
-         bannedAt: ks.at
-       };
-       const os = ss.away.find((ss => ss.name === Cs));
-       return os ? {
-         section: "away",
-         player: os
-       } : {
- ... (2 more removed lines; see GitHub link above)
+     function ab(bb) {
+       return ib.test(bb) && !(0, Yb.f)(bb)
```

#### 49. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1714-L1721` → after: `L965-L969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L965-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L965-L969) · [Before (L1714-L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1714-L1721)

```diff
-     const zs = {
-       gamemode: !1,
-       roles: [],
-       fixedRole: null,
-       kick: !1,
-       ban: !1,
-       unban: !1
-     };
+     const lb = 32,
+       Nb = 80,
+       sb = 60,
+       xb = 1,
+       zb = 1e6;
```

#### 50. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1724-L1725` → after: `L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L972) · [Before (L1724-L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1724-L1725)

```diff
-       const Cs = ss.can.roles.filter((Cs => "none" !== Cs || "none" !== ss.role));
-       return Cs.some((Cs => Cs !== ss.role)) ? Cs : []
+       return !0 === bb.publicOnly || "matchResults" === bb.counts || void 0 !== bb.mirrorsMatch
```

#### 51. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1729-L1744` → after: `L976-L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L976-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L976-L979) · [Before (L1729-L1744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1729-L1744)

```diff
-       if ("banned" === ss.section) return {
-         ...zs,
-         unban: !0
-       };
-       if ("gone" === ss.section) return zs;
-       const {
-         player: ts
-       } = ss, ks = "here" === ss.section, os = hs(ts), Es = ks && Cs && null !== ts.gamemode && ts.can.gamemode;
-       return {
-         gamemode: Es,
-         roles: os,
-         fixedRole: 0 !== os.length || "none" === ts.role && !Es ? null : ts.role,
-         kick: ks && ts.can.kick,
-         ban: ts.can.ban,
-         unban: !1
-       }
+       var Qb;
+       const Yb = null === (Qb = Lb.progress) || void 0 === Qb ? void 0 : Qb.counter,
+         Vb = void 0 !== Yb && Object.hasOwn(bb.counters, Yb) ? bb.counters[Yb] : void 0;
+       return (bb.games === Ab || "anyLobby" === bb.earnIn) && void 0 !== Vb && Pb(Vb) ? Vb.skipsCreative ? "publicGamesNotCreative" : "publicGames" : null
```

#### 52. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1748` → after: `L983-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L983-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L983-L986) · [Before (L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1748)

```diff
-       return ss.here.filter((ss => ss.name !== Cs && "none" === ss.role && ss.can.kick)).length
+       var Qb, Yb;
+       const Vb = null === (Qb = Lb.progress) || void 0 === Qb ? void 0 : Qb.counter,
+         Hb = void 0 !== Vb && Object.hasOwn(bb.counters, Vb) ? bb.counters[Vb] : void 0;
+       return null !== Hb && void 0 !== Hb && Hb.showsMaxPerMinute && null !== (Yb = Hb.maxPerMinute) && void 0 !== Yb ? Yb : null
```

#### 53. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1765-L1822` → after: `L990-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L990-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L990-L991) · [Before (L1765-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1765-L1822)

```diff
-       let {
-         label: Cs,
-         icon: ts,
-         placeholder: os,
-         onSubmit: xs
-       } = ss;
-       const Ds = (0, ks.useRef)(null),
-         [qs, fs] = (0, ks.useState)(""),
-         [Hs, Ts] = (0, ks.useState)("Enter"),
-         [Ms, ws] = (0, ks.useState)(null);
-       (0, ks.useEffect)((() => {
-         if ("Success" !== Hs && "Error" !== Hs) return;
-         const ss = setTimeout((() => {
-           "Success" === Hs && Ds.current && (Ds.current.value = "", fs("")), Ts("Enter")
-         }), "Success" === Hs ? 1e3 : 4e3);
-         return () => {
- ... (42 more removed lines; see GitHub link above)
+       const Lb = [];
+       return (0 === bb.title.trim().length || bb.title.length > lb) && Lb.push(`title must be 1-${lb} characters`), (0 === bb.description.trim().length || bb.description.length > Nb) && Lb.push(`description must be 1-${Nb} characters`), void 0 !== bb.hint && (0 === bb.hint.trim() … [truncated]
```

#### 54. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1843-L1894` → after: `L994-L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L994-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L994-L995) · [Before (L1843-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1843-L1894)

```diff
-     function xs(ss) {
-       let {
-         visibility: Cs,
-         onPick: ts
-       } = ss;
-       const {
-         t: os
-       } = (0, Ps.F)(), xs = (0, ks.useRef)([]);
-       return (0, zs.jsx)("div", {
-         className: "WorldSocialTiles",
-         role: "group",
-         "aria-label": os("worldSocial:whoCanJoin"),
-         children: ps.map(((ss, ks) => {
-           const Ps = ss === Cs;
-           return (0, zs.jsxs)("button", {
-             ref: ss => {
- ... (36 more removed lines; see GitHub link above)
+     function Kb(bb, Lb) {
+       return Number.isInteger(bb) && bb >= Lb && bb <= zb
```

#### 55. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1907-L1943` → after: `L999-L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L999-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L999-L1000) · [Before (L1907-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1907-L1943)

```diff
-       let {
-         kD: Cs,
-         children: ts,
-         ...Os
-       } = ss;
-       const {
-         t: zs
-       } = (0, ks.F)();
-       return (0, Ps.jsx)("div", {
-         className: "WhitelistTickRow",
-         onClick: () => {
-           Cs.onChange(!Cs.on)
-         },
-         children: (0, Ps.jsx)(os.d, {
-           ...Os,
-           opensProfileCard: !1,
- ... (21 more removed lines; see GitHub link above)
+       var Lb;
+       return null !== (Lb = bb.difficulty) && void 0 !== Lb ? Lb : "easy"
```

#### 56. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1964-L2028` → after: `L1004-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L1004-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L1004-L1005) · [Before (L1964-L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L1964-L2028)

```diff
-       let {
-         worldCode: Cs,
-         message: ts,
-         discordInvite: Hs
-       } = ss;
-       const {
-         t: Ts
-       } = (0, os.F)(), {
-         isTouchScreen: Ms
-       } = (0, Os.j)(["isTouchScreen"]), ws = Ps.featureFlags.canUseInviteLinks, Xs = (0, xs.i)(ws && null === ts), [As, Ss] = (0, hs.g)(), us = (0, ks.useRef)(null);
-       if (null !== ts) return (0, fs.jsxs)("div", {
-         className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
-         children: [(0, fs.jsx)(qs.c, {
-           name: "lock"
-         }), (0, fs.jsx)("span", {
-           children: ts
- ... (49 more removed lines; see GitHub link above)
+       var Lb;
+       return null !== (Lb = bb.xp) && void 0 !== Lb ? Lb : Hb[pb(bb)]
```

#### 57. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L2049-L2056` → after: `L1013-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L1013-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L1013-L1014) · [Before (L2049-L2056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L2049-L2056)

```diff
-         isError: !1,
-         name: ss,
-         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
-         cosmetics: null !== Cs && void 0 !== Cs ? Cs : {},
-         nameColour: null !== (ts = null === Cs || void 0 === Cs ? void 0 : Cs.nameColour) && void 0 !== ts ? ts : ks.b,
-         location: {
-           status: "offline"
-         }
+         currency: bb.reward.currency,
+         amount: null !== (Qb = Yb.reward) && void 0 !== Qb ? Qb : bb.reward.byDifficulty[pb(Yb)]
```

#### 58. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L2060-L2222` → after: `L1018-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L1018-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L1018-L1020) · [Before (L2060-L2222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L2060-L2222)

```diff
-     function Ds(ss) {
-       let {
-         player: Cs,
-         isFriend: ts = !1,
-         status: ks,
-         showLocation: zs = void 0 === ks,
-         kD: xs,
-         onSendFriendRequest: Ds,
-         actions: qs,
-         zIndex: fs
-       } = ss;
-       const {
-         t: Hs
-       } = (0, os.F)();
-       let Ts = ks;
-       null !== xs && void 0 !== xs && xs.on && (Ts = (0, ps.jsxs)(ps.Fragment, {
- ... (147 more removed lines; see GitHub link above)
+     function jb(bb, Lb) {
+       var Qb;
+       return null !== (Qb = bb.counters[Lb].kind) && void 0 !== Qb ? Qb : "sum"
```

#### 59. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L2235-L2236` → after: `L1025-L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L1025-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L1025-L1034) · [Before (L2235-L2236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L2235-L2236)

```diff
-       const ks = null !== (ts = os.get(ss)) && void 0 !== ts ? ts : new Map;
-       ks.set(Cs, Date.now()), os.set(ss, ks)
+       const Yb = null === (Qb = bb.achievements[Lb].progress) || void 0 === Qb ? void 0 : Qb.counter;
+       if (bb.scope !== Fb) {
+         return "publicLobbies" === bb.earnIn || void 0 !== Yb && Pb(bb.counters[Yb]) ? "publicLobbies" : "anyLobby"
+       }
+       if (void 0 === Yb) return null;
+       if (Yb === wb) return "everywhere";
+       if (Yb === Gb) return "publicGameVisits";
+       if (Yb === Xb) return "publicGamesPlayed";
+       const Vb = bb.counters[Yb];
+       return Pb(Vb) || "publicLobbies" === bb.earnIn && "derived" !== Vb.kind ? !0 === Vb.skipsCreative ? "publicNonCreativeGames" : "publicGames" : null
```

#### 60. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L2240-L2252` → after: `L1038-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L1038-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L1038-L1039) · [Before (L2240-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L2240-L2252)

```diff
-       const Cs = os.get(ss);
-       if (!Cs) return [];
-       const ts = Date.now();
-       for (const [os, Es] of Cs) ts - Es >= ks.r && Cs.delete(os);
-       return [...Cs.keys()]
-     }
-   },
-   39819: (ss, Cs, ts) => {
-     function ks(ss, Cs) {
-       const ts = Cs.toLowerCase();
-       for (const ks of ss)
-         if (ks.toLowerCase() === ts) return !0;
-       return !1
+       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       return !0 === bb.retired || void 0 !== bb.retiresAt && Lb >= Date.parse(bb.retiresAt)
```

#### 61. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L2255-L2269` → after: `L1042-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L1042-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L1042-L1044) · [Before (L2255-L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L2255-L2269)

```diff
-     function os(ss, Cs, ts) {
-       const os = [],
-         Es = [],
-         Ps = [];
-       for (const Os of ss) !Os.isError && Os.name && ("inGame" === Os.location.status && Os.location.inLobbyName === Cs || ks(ts, Os.name) ? Es.push({
-         friend: Os,
-         place: "here"
-       }) : "offline" === Os.location.status ? Ps.push({
-         friend: Os,
-         place: "offline"
-       }) : os.push({
-         friend: Os,
-         place: "online"
-       }));
-       return [...os, ...Es, ...Ps]
+     function Ob(bb) {
+       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       return Object.keys(bb.achievements).filter((Qb => !Eb(bb.achievements[Qb], Lb)))
```

#### 62. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L2272-L2276` → after: `L1047-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L1047-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L1047-L1051) · [Before (L2272-L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L2272-L2276)

```diff
-     function Es(ss, Cs, ts) {
-       const os = [],
-         Es = ss.flatMap((ss => "here" === ss.place ? [ss.friend.name] : []));
-       for (const Ps of [...Es, ...Cs]) ks(os, Ps) || ks(ts, Ps) || os.push(Ps);
-       return os
+     function Bb(bb, Lb) {
+       return Object.keys(bb.achievements).filter((Qb => {
+         var Yb;
+         return (null === (Yb = bb.achievements[Qb].progress) || void 0 === Yb ? void 0 : Yb.counter) === Lb
+       })).sort(((Lb, Qb) => bb.achievements[Lb].progress.target - bb.achievements[Qb].progress.target))
```

#### 63. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L2280` → after: `L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L1055) · [Before (L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L2280)

```diff
-       return null === ss || void 0 === ss || !ss.canManage || ks(ss.whitelist, Cs) ? "none" : "whitelist" === ss.visibility ? "required" : "quiet"
+       return Bb(bb, Lb).filter((Lb => !Eb(bb.achievements[Lb])))
```

#### 64. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L2307` → after: `L1060-L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR1060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L1060-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L1060-L1066) · [Before (L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L2307)

```diff
-       for (let ks = 0; ks < ss.length; ks += Cs) ts.push(ss.slice(ks, ks + Cs));
+       for (const Qb in bb.counters) {
+         const Yb = hb(bb, Qb);
+         Yb.length >= 2 && Lb.push({
+           counter: Qb,
+           ids: Yb
+         })
+       }
```

#### 65. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L2320` → after: `L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L1070) · [Before (L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L2320)

```diff
-   40098: (ss, Cs, ts) => {
+   39681: (bb, Lb, Qb) => {
```

#### 66. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L2322` → after: `L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L1072) · [Before (L2322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L2322)

```diff
-       d: () => Es
+       b: () => Hb
```

#### 67. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L2324-L2341` → after: `L1074-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L1074-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/283.js#L1074-L1076) · [Before (L2324-L2341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/283.js#L2324-L2341)

```diff
-     var ks = ts(49),
-       os = ts(3846);
- 
-     function Es() {
-       const ss = (0, os.i)("lobbyLeaderboardInfo");
-       return (0, ks.useMemo)((() => function(ss) {
-         if (null === ss) return null;
-         const Cs = Object.entries(ss),
-           ts = Cs.filter((ss => {
-             let [, Cs] = ss;
-             return void 0 !== Cs
-           }));
-         if (ts.length === Cs.length) return ss;
-         const ks = Object.fromEntries(ts),
-           os = Object.keys(ss).filter((ss => !Object.hasOwn(ks, ss)));
-         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${os.join(", ")}`), ks
- ... (2 more removed lines; see GitHub link above)
+     var Yb = Qb(39660),
+       Vb = Qb(39650);
+     const Hb = ["create_party", "add_friend", "publish_game", "own_world", "youtube_visit", "discord_visit"].map((bb => (0, Yb.g)(Vb.db, bb)))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/284.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/284.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887)

#### 1. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/284.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/284.js#L4)

```diff
-   40011: (ss, Cs, ts) => {
+   39736: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/284.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/284.js#L6-L7)

```diff
-       e: () => Ss,
-       g: () => As
+       showInterestPopup: () => fb
```

#### 3. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L9-L26` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/284.js#L8-L13) · [Before (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/284.js#L9-L26)

```diff
-     var ks = ts(3544),
-       os = ts(1762),
-       Es = ts(49),
-       Ps = ts(8381),
-       Os = ts(3407),
-       zs = ts(1528),
-       hs = ts(2347),
-       ps = ts(2295),
-       xs = ts(1766),
-       Ds = ts(1428),
-       qs = ts(40020),
-       fs = ts(1325),
-       Hs = ts.n(fs),
-       Ts = ts(1610),
-       Ms = ts(1679),
-       ws = ts(1489),
- ... (2 more removed lines; see GitHub link above)
+     Qb(6226);
+     var Yb = Qb(73),
+       Vb = Qb(1694),
+       Hb = Qb(6232),
+       Sb = Qb(5805),
+       rb = Qb(1569);
```

#### 4. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L29-L64` → after: `L16-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L16-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/284.js#L16-L22) · [Before (L29-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/284.js#L29-L64)

```diff
-       const {
-         t: ss
-       } = (0, Ds.F)(), [Cs, ts] = (0, Es.useState)(!1), [fs, Ss] = (0, Es.useState)(null), [ns, vs] = (0, Es.useState)(1), [ls, Vs] = (0, Es.useState)(!1), [Gs, as] = (0, Es.useState)(!1), Fs = (0, Es.useRef)(0), Bs = (0, Es.useRef)(!1), bs = (0, Es.useRef)(!1), cs = (0, Es.useRe … [truncated]
- 
-       function Rs() {
-         const ss = null !== fs && void 0 !== fs ? fs : "Rested Speed";
-         hs.gameBridge.send("wakeUp", Gs ? ss : null), Ks.current = null, ts(!1), Ss(null), vs(1), Vs(!1), as(!1)
-       }
- 
-       function Ls() {
-         return !ls && (Rs(), !0)
-       }
-       return (0, os.e)("PlayerPhysicsTypeUpdate", (ss => {
-         ss !== Ks.current && (Ks.current = ss, ss === Ps.q.SLEEPING ? (bs.current || (Fs.current = hs.gameBridge.lookup("cameraZoom", null), bs.current = !0), Bs.current = !0, hs.gameBridge.send("setCameraZoom", 3), ts(!0), vs(function() {
-           for (const ss of hs.gameBridge.lookup("blocksStandingOn", null)) {
-             if (qs.d.leafBeds.includes(ss)) return console.log(`Found leaf bed: ${ss}`), 1;
- ... (20 more removed lines; see GitHub link above)
+       const bb = {
+         saved: !1
+       };
+       return Vb.NotificationProvider.showCustomPopup({
+         body: Lb => (0, rb.jsx)(mb, {
+           onSave: Qb => {
+             bb.saved = !0, (0, Sb.n)(Qb), Lb()
```

#### 5. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L66-L138` → after: `L24-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L24-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/284.js#L24-L31) · [Before (L66-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/284.js#L66-L138)

```diff
-           children: (0, Xs.jsxs)("div", {
-             className: "SleepingOverlayBody",
-             children: [(0, Xs.jsx)("div", {
-               className: "SleepingOverlayPerkList",
-               children: Os.g.map((Cs => (0, Xs.jsxs)(us, {
-                 restedEffect: Cs,
-                 Xz: fs,
-                 setChosenRestedEffect: Ss,
-                 children: [(0, Xs.jsxs)("div", {
-                   className: "SleepingOverlayPerkTitle",
-                   children: [(0, Xs.jsx)(ps.c, {
-                     text: [{
-                       icon: Cs
-                     }]
-                   }), Os.c[Cs].shortName]
-                 }), (0, Xs.jsx)("div", {
- ... (57 more removed lines; see GitHub link above)
+           onSkip: Lb
+         }),
+         middleScreenPopupClassName: "InterestPopup",
+         disableExitButton: !0,
+         ignoreBackgroundPress: !0,
+         onClose: () => {
+           bb.saved || (0, Sb.q)("popup")
+         }
```

#### 6. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L141` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/284.js#L34-L35) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/284.js#L141)

```diff
-     const us = (0, Es.memo)((function(ss) {
+ 
+     function mb(bb) {
```

#### 7. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L143-L146` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/284.js#L37-L38) · [Before (L143-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/284.js#L143-L146)

```diff
-         children: Cs,
-         restedEffect: ts,
-         Xz: ks,
-         setChosenRestedEffect: os
+         onSave: Lb,
+         onSkip: Qb
```

#### 8. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L148-L157` → after: `L40-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L40-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/284.js#L40-L45) · [Before (L148-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/284.js#L148-L157)

```diff
-       return ts === ks ? (0, Xs.jsx)(xs.h, {
-         onClick: ss => {
-           ss.stopPropagation()
-         },
-         children: Cs
-       }) : (0, Xs.jsx)(xs.d, {
-         onClick: ss => {
-           os(ts), ss.stopPropagation()
-         },
-         children: Cs
+       return (0, Yb.useEffect)((() => {
+         (0, Sb.j)()
+       }), []), (0, rb.jsx)(Hb.d, {
+         onSave: Lb,
+         onSkip: Qb,
+         padDefaultFocus: !0
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/285.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/285.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2)

#### 1. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L4-L10` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/285.js#L4-L14) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/285.js#L4-L10)

```diff
-   43382: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       getBlockFaces: () => Ds,
-       getIngameIconUrl: () => Hs,
-       getItemIconUrl: () => fs,
-       getItemTextureUrl: () => qs,
-       getParticleTextureUrl: () => Ts
+   39763: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => mL,
+       e: () => NL,
+       i: () => GL,
+       k: () => FL,
+       m: () => TL,
+       n: () => XL,
+       r: () => sL,
+       v: () => wL,
+       z: () => iL
```

#### 2. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L12-L18` → after: `L16-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L16-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/285.js#L16-L147) · [Before (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/285.js#L12-L18)

```diff
-     var ks = ts(5893),
-       os = ts(40113),
-       Es = ts(11549),
-       Ps = ts(5098);
-     const Os = new Set,
-       zs = new Set;
-     let hs = null;
+     const Yb = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
+       Vb = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
+       Hb = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
+       Sb = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
+       rb = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
+       fb = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
+       mb = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
+       Ab = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
+       Fb = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
+       wb = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
+       Xb = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
+       Gb = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
+       Tb = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
+       kb = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
+       ib = JSON.parse('{"sounds":{"lavaEnter":{"src":["/sounds/generatedSounds/liquid/lavaEnter.4c0623ee7e.ogg","/sounds/generatedSounds/liquid/lavaEnter.0890be4f63.m4a"],"ms":1200},"lavaExit":{"src":["/sounds/generatedSounds/liquid/lavaExit.51ddfe025d.ogg","/sounds/generatedSoun … [truncated]
+       ab = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
+ ... (116 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L21-L23` → after: `L150-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L150-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/285.js#L150-L152) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/285.js#L21-L23)

```diff
-       Os.has(ss) || (Os.add(ss), zs.add(ss), hs ??= setTimeout((() => {
-         console.warn(`Docs gallery: no default texture for ${zs.size} names`, [...zs]), zs.clear(), hs = null
-       }), 1e3))
+       const Lb = fL.get(bb);
+       if (void 0 === Lb) throw new Error(`Invalid sound name ${bb} (not in any sound group)`);
+       return Lb
```

#### 4. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L26-L31` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/285.js#L155-L156) · [Before (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/285.js#L26-L31)

```diff
-     function xs(ss, Cs) {
-       try {
-         return (0, Es.getDefaultTexture)(ss, Cs).url
-       } catch {
-         return ps(ss), null
-       }
+     function FL(bb) {
+       return AL(bb).group
```

#### 5. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L35-L49` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/285.js#L160) · [Before (L35-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/285.js#L35-L49)

```diff
-       var Cs, ts;
-       const Es = os.n[ss];
-       if (!Es || Es.itemTexture || !Es.textureInfo) return null;
-       const {
-         textureInfo: Os,
-         texturePerSide: zs
-       } = Es, hs = ss => {
-         return "string" === typeof(Cs = zs && Array.isArray(Os) ? Os[zs[ss]] : Os) ? xs(Cs, Ps.i.BLOCK) : Cs && "object" === typeof Cs && "animTextures" in Cs ? xs((0, ks.j)(Cs), Ps.i.BLOCK) : null;
-         var Cs
-       }, ps = hs(2);
-       return ps ? {
-         top: ps,
-         left: null !== (Cs = hs(4)) && void 0 !== Cs ? Cs : ps,
-         right: null !== (ts = hs(0)) && void 0 !== ts ? ts : ps
-       } : null
+       return AL(bb).file
```

#### 6. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L53-L55` → after: `L164-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L164-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/285.js#L164-L168) · [Before (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/285.js#L53-L55)

```diff
-       var Cs;
-       const ts = os.n[ss];
-       return xs(null !== (Cs = null === ts || void 0 === ts ? void 0 : ts.itemTexture) && void 0 !== Cs ? Cs : "string" === typeof(null === ts || void 0 === ts ? void 0 : ts.textureInfo) ? ts.textureInfo : ss, Ps.i.ITEM)
+       return fL.has(bb)
+     }
+ 
+     function GL(bb, Lb) {
+       return TL(bb).includes(Lb)
```

#### 7. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L59-L60` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/285.js#L172-L173) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/285.js#L59-L60)

```diff
-       var Cs, ts;
-       return os.n[ss] ? null !== (Cs = null === (ts = Ds(ss)) || void 0 === ts ? void 0 : ts.top) && void 0 !== Cs ? Cs : qs(ss) : null
+       if (!(bb in rL)) throw new Error(`Invalid sound group ${bb}`);
+       return Object.keys(rL[bb].sounds)
```

#### 8. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L64` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/285.js#L178-L179) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/285.js#L64)

```diff
-       return xs(ss, Ps.i.ICON)
+       let Lb = kL.get(bb);
+       return void 0 === Lb && (Lb = [...fL.keys()].filter((Lb => Lb.startsWith(bb))), kL.set(bb, Lb)), Lb
```

#### 9. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L68-L71` → after: `L185-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L185-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/285.js#L185-L193) · [Before (L68-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/285.js#L68-L71)

```diff
-       try {
-         return ts(5242)(`./${ss}.png`)
-       } catch {
-         return ps(ss), null
+       const Lb = iL(bb),
+         Qb = Lb[Math.floor(Math.random() * Lb.length)];
+       if (Lb.length > 1) {
+         const Lb = function(bb, Lb) {
+           const Qb = `${Lb}\n${bb}`;
+           let Yb = lL.get(Qb);
+           return void 0 === Yb && (Yb = iL(bb).filter((bb => fL.get(bb).group === Lb)), lL.set(Qb, Yb)), Yb
+         }(bb, fL.get(Qb).group);
+         Lb.length > 1 ? aL.set(Qb, Lb) : aL.delete(Qb)
```

#### 10. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L75` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/285.js#L202) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/285.js#L75)

```diff
-   40139: (ss, Cs, ts) => {
+   39766: (bb, Lb, Qb) => {
```

#### 11. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L77` → after: `L204-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/285.js#L204-L205) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/285.js#L77)

```diff
-       e: () => ks
+       c: () => Yb,
+       g: () => Hb
```

#### 12. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L79-L206` → after: `L207-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L207-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/285.js#L207-L216) · [Before (L79-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/285.js#L79-L206)

```diff
-     const ks = {
-       "skyblock:forged:astral-astral-astral": {
-         name: "Heart of the Cosmos",
-         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
-         damageMultiplier: 1.8,
-         cooldownMultiplier: .8,
-         ability: "starfall"
-       },
-       "skyblock:forged:astral-moonstone-sanguine": {
-         name: "Eclipse Edge",
-         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
-         damageMultiplier: 1.7,
-         cooldownMultiplier: .81,
-         ability: "eclipseField"
-       },
-       "skyblock:forged:astral-diamond-moonstone": {
- ... (112 more removed lines; see GitHub link above)
+     const Yb = "__default",
+       Vb = ["end", "stop", "playerror"];
+ 
+     function Hb(bb, Lb) {
+       const Qb = () => {
+         if (function(bb) {
+             return "loaded" === bb.state() && !bb.playing() && !bb._playLock
+           }(bb)) {
+           for (const Lb of Vb) bb.off(Lb, Qb);
+           bb.unload(), null === Lb || void 0 === Lb || Lb()
```

#### 13. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L208-L236` → after: `L218-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L218-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/285.js#L218-L220) · [Before (L208-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/285.js#L208-L236)

```diff
-       },
-       "skyblock:forged:iron-iron-iron": {
-         name: "Old Faithful",
-         lore: "It has never let anyone down. It never will.",
-         damageMultiplier: 1.15,
-         cooldownMultiplier: .94,
-         ability: "warcry"
-       },
-       "skyblock:forged:iron-wood-wood": {
-         name: "Militia Blade",
-         lore: "Handed out at the outpost gate when the rift first opened.",
-         damageMultiplier: 1.09,
-         cooldownMultiplier: .97,
-         ability: "warcry"
-       },
-       "skyblock:forged:stone-stone-stone": {
- ... (13 more removed lines; see GitHub link above)
+       };
+       for (const Yb of Vb) bb.on(Yb, Qb);
+       Qb()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/286.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/286.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469)

#### 1. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/286.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/286.js#L4)

```diff
-   40179: (ss, Cs, ts) => {
+   39901: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/286.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/286.js#L6-L8)

```diff
-       d: () => Es,
-       g: () => ks,
-       h: () => os
+       settleGuestBackupConflict: () => Xb
```

#### 3. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L10-L17` → after: `L8-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L8-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/286.js#L8-L57) · [Before (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/286.js#L10-L17)

```diff
-     const ks = 1 / 2.2,
-       os = 2.2;
-     Math.sqrt(5);
-     let Es = .001
-   },
-   40206: (ss, Cs, ts) => {
-     function ks(ss) {
-       return parseInt(ss.toString().replace(/\W/g, ""))
+     var Yb = Qb(1464),
+       Vb = Qb(2335),
+       Hb = Qb(1594),
+       Sb = Qb(2282),
+       rb = Qb(23),
+       fb = Qb(2684),
+       mb = Qb(1484),
+       Ab = Qb(1228),
+       Fb = Qb(1403),
+       wb = Qb(2699);
+     async function Xb() {
+       try {
+         await Sb.d;
+         const Lb = await Fb.userContextManager.getCurrentUserContext(),
+           Qb = Ab.b.heldConflict();
+         if (null === Qb) return;
+ ... (34 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L21-L27` → after: `L61-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L61-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/286.js#L61-L65) · [Before (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/286.js#L21-L27)

```diff
-       let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
-       return Math.abs(ss - Cs) <= ts
-     }
- 
-     function Es(ss, Cs, ts) {
-       let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
-       return ss < Cs - ks || ss > ts + ks
+       let {
+         whamm: Qb,
+         type: Hb
+       } = bb;
+       return Qb === Lb.pageAccountId && null !== Hb && (Hb === Yb.e.ANONYMOUS || (0, Vb.d)(Hb)) && !(0, rb.e)(rb.c.get("gameState"))
```

#### 5. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L31-L227` → after: `L69-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L69-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/286.js#L69-L79) · [Before (L31-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/286.js#L31-L227)

```diff
-       return ss === Cs ? ss : Math.random() * (Cs - ss) + ss
-     }
- 
-     function Os(ss, Cs, ts) {
-       return ss + (Cs - ss) * ts
-     }
- 
-     function zs(ss, Cs, ts) {
-       let ks = Ts(Cs - ss, 360);
-       return ks > 180 && (ks -= 360), ss + ks * Ds(ts)
-     }
- 
-     function hs(ss, Cs, ts) {
-       let ks;
-       return ks = ss != Cs ? Ds((ts - ss) / (Cs - ss)) : 0, ks
-     }
- ... (181 more removed lines; see GitHub link above)
+       let {
+         unread: Qb,
+         pageAccountId: Yb,
+         backup: Vb
+       } = Lb;
+       (0, Hb.logClientLineFromEveryPage)("guest_backup_conflict", {
+         outcome: bb,
+         unread: Qb ? "1" : "0",
+         page: Yb,
+         backup: Vb.accountId
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/287.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/287.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1)

#### 1. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/287.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/287.js#L3)

```diff
- export const ids = [287, 294];
+ export const ids = [287];
```

#### 2. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L5-L25` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/287.js#L4-L8) · [Before (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/287.js#L5-L25)

```diff
-   41396: ss => {
-     ss.exports = function(ss) {
-       return null != ss && null != ss.constructor && "function" === typeof ss.constructor.isBuffer && ss.constructor.isBuffer(ss)
-     }
-   },
-   41379: (ss, Cs, ts) => {
-     var ks = ts(41386),
-       os = ts(41393),
-       Es = ts(41396);
-     ts.g.__TYPEDARRAY_POOL || (ts.g.__TYPEDARRAY_POOL = {
-       UINT8: os([32, 0]),
-       UINT16: os([32, 0]),
-       UINT32: os([32, 0]),
-       INT8: os([32, 0]),
-       INT16: os([32, 0]),
-       INT32: os([32, 0]),
- ... (5 more removed lines; see GitHub link above)
+   42901: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       reportShaderPackCouldntRun: () => Fb,
+       reportShaderPackFailedInGame: () => wb,
+       reportShaderPackSession: () => Xb
```

#### 3. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L27-L1106` → after: `L10-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/287.js#L10-L17) · [Before (L27-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/287.js#L27-L1106)

```diff
-     var Ps = "undefined" !== typeof Uint8ClampedArray,
-       Os = ts.g.__TYPEDARRAY_POOL;
-     Os.UINT8C || (Os.UINT8C = os([32, 0])), Os.BUFFER || (Os.BUFFER = os([32, 0]));
-     var zs = Os.DATA,
-       hs = Os.BUFFER;
- 
-     function ps(ss) {
-       if (ss) {
-         var Cs = ss.length || ss.byteLength,
-           ts = ks.log2(Cs);
-         zs[ts].push(ss)
-       }
-     }
- 
-     function xs(ss) {
-       ss = ks.nextPow2(ss);
- ... (1064 more removed lines; see GitHub link above)
+     var Yb = Qb(725),
+       Vb = Qb(885),
+       Hb = Qb(1858),
+       Sb = Qb(2219),
+       rb = Qb(1868),
+       fb = Qb(39928),
+       mb = Qb(1066),
+       Ab = Qb(4848);
```

#### 4. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L1109-L1113` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/287.js#L20) · [Before (L1109-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/287.js#L1109-L1113)

```diff
-       var Cs = -1,
-         ts = Array(ss.size);
-       return ss.forEach((function(ss) {
-         ts[++Cs] = ss
-       })), ts
+       (0, Sb.reportClientError)("matchmake_failed", bb, Yb.m[Yb.m.SHADER_PACK])
```

#### 5. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L1151-L1207` → after: `L23-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L23-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/287.js#L23-L33) · [Before (L1151-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/287.js#L1151-L1207)

```diff
-     function FC(ss) {
-       var Cs = -1,
-         ts = ss ? ss.length : 0;
-       for (this.clear(); ++Cs < ts;) {
-         var ks = ss[Cs];
-         this.set(ks[0], ks[1])
-       }
-     }
- 
-     function BC(ss) {
-       var Cs = -1,
-         ts = ss ? ss.length : 0;
-       for (this.clear(); ++Cs < ts;) {
-         var ks = ss[Cs];
-         this.set(ks[0], ks[1])
-       }
- ... (41 more removed lines; see GitHub link above)
+     function wb() {
+       Fb("shaderPack:failedToCompile"), Ab.shaderPackPage.loadActive().then((async bb => {
+         if (null !== bb && void 0 !== bb && bb.presetCopy) {
+           const {
+             turnOffFailedPreset: Lb
+           } = await Qb.e(162).then((() => Qb(8678)));
+           await Lb(bb.presetCopy)
+         }
+       })).catch((bb => {
+         console.error("Failed to turn off the shader pack preset", bb)
+       }))
```

#### 6. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L1209-L1210` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/287.js#L35) · [Before (L1209-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/287.js#L1209-L1210)

```diff
- 
-     function gC(ss, Cs, ts, ks, os, qs, ws) {
+     async function Xb(bb, Lb) {
```

#### 7. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L1212-L1461` → after: `L37-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L37-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/287.js#L37-L53) · [Before (L1212-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/287.js#L1212-L1461)

```diff
-       if (ks && (bs = qs ? ks(ss, os, qs, ws) : ks(ss)), void 0 !== bs) return bs;
-       if (!st(ss)) return ss;
-       var cs = eC(ss);
-       if (cs) {
-         if (bs = function(ss) {
-             var Cs = ss.length,
-               ts = ss.constructor(Cs);
-             Cs && "string" == typeof ss[0] && kC.call(ss, "index") && (ts.index = ss.index, ts.input = ss.input);
-             return ts
-           }(ss), !Cs) return function(ss, Cs) {
-           var ts = -1,
-             ks = ss.length;
-           Cs || (Cs = Array(ks));
-           for (; ++ts < ks;) Cs[ts] = ss[ts];
-           return Cs
-         }(ss, bs)
- ... (234 more removed lines; see GitHub link above)
+       const Yb = null === (Qb = await Ab.shaderPackPage.preload()) || void 0 === Qb ? void 0 : Qb.listing,
+         Sb = (0, fb.e)();
+       Yb && null !== Sb && await rb.c.reportShaderPackSession(bb, {
+         packId: Yb.packId,
+         sourceHash: Yb.sourceHash,
+         game: (0, Hb.c)(Lb, Vb.x, "other"),
+         playSessionId: Sb,
+         visitSessionId: (0, mb.getVisitSessionId)()
+       })
+     }
+   },
+   39928: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => wb,
+       h: () => Ab,
+       j: () => Xb,
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L1463-L1472` → after: `L55-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L55-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/287.js#L55-L65) · [Before (L1463-L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/287.js#L1463-L1472)

```diff
-     var eC = Array.isArray;
- 
-     function NC(ss) {
-       return null != ss && function(ss) {
-         return "number" == typeof ss && ss > -1 && ss % 1 == 0 && ss <= os
-       }(ss.length) && !jC(ss)
-     }
-     var mC = fC || function() {
-       return !1
-     };
+     var Yb = Qb(445),
+       Vb = Qb(1060),
+       Hb = Qb(1074),
+       Sb = Qb(40);
+     const rb = {
+         idStorageKey: "playSessionId",
+         lastActivityStorageKey: "playSessionLastActivityMs",
+         expiryMs: 3e5
+       },
+       fb = "playSessionGameNameWithVariation",
+       mb = "wasMatchmakePlayer";
```

#### 9. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L1474-L1476` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/287.js#L67-L69) · [Before (L1474-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/287.js#L1474-L1476)

```diff
-     function jC(ss) {
-       var Cs = st(ss) ? oC.call(ss) : "";
-       return Cs == zs || Cs == hs
+     function Ab() {
+       let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sb.m;
+       (0, Hb.l)(bb, rb)
```

#### 10. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L1479-L1481` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/287.js#L72-L73) · [Before (L1479-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/287.js#L1479-L1481)

```diff
-     function st(ss) {
-       var Cs = typeof ss;
-       return !!ss && ("object" == Cs || "function" == Cs)
+     function Fb() {
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sb.m).setItem(mb, !0)
```

#### 11. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L1779-L1782` → after: `L77-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L77-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/287.js#L77-L101) · [Before (L1779-L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/287.js#L1779-L1782)

```diff
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ss => {
-         const Cs = 16 * Math.random() | 0;
-         return ("x" === ss ? Cs : 3 & Cs | 8).toString(16)
-       }))
+       let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sb.m;
+       return (0, Hb.e)(bb, rb)
+     }
+ 
+     function Xb(bb) {
+       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sb.m;
+       const Qb = (0, Hb.e)(Lb, rb),
+         Ab = function(bb) {
+           const Lb = bb.getItem(fb);
+           return "string" !== typeof Lb ? null : Lb
+         }(Lb),
+         Fb = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sb.m).getItem(mb)
+         }(Lb);
+       let wb;
+       return wb = null !== Qb && null !== Ab && (0, Hb.h)(Lb, rb) && function(bb, Lb, Qb) {
+ ... (9 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/288.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/288.js` (59 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1)

#### 1. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L2)

```diff
- export const ids = [288, 294, 298];
+ export const ids = [288];
```

#### 2. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L4-L7)

```diff
-   43799: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Ps,
-       f: () => Os
+   45175: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       LobbyManageView: () => lL
```

#### 3. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9-L40` → after: `L8-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L8-L27) · [Before (L9-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L9-L40)

```diff
-     var ks = ts(41872),
-       os = ts(43608),
-       Es = ts(43782),
-       Ps = {};
-     class Os {
-       constructor(ss) {
-         this.attachedToElement = !1, this.attached = {}, this.camera = ss, this.checkInputs = () => {}
-       }
-       add(ss) {
-         const Cs = ss.getSimpleName();
-         this.attached[Cs] ? ks.e.Warn("camera input of type " + Cs + " already exists on camera") : (this.attached[Cs] = ss, ss.camera = this.camera, ss.checkInputs && (this.checkInputs = this._addCheckInputs(ss.checkInputs.bind(ss))), this.attachedToElement && ss.attachControl(t … [truncated]
-       }
-       remove(ss) {
-         for (const Cs in this.attached) {
-           const ts = this.attached[Cs];
-           if (ts === ss) return ts.detachControl(), ts.camera = null, delete this.attached[Cs], void this.rebuildInputCheck()
- ... (16 more removed lines; see GitHub link above)
+     var Yb = Qb(73),
+       Vb = Qb(1852),
+       Hb = Qb(40528),
+       Sb = Qb(3838),
+       rb = Qb(3846),
+       fb = Qb(3813),
+       mb = Qb(40020);
+ 
+     function Ab() {
+       const [bb, Lb] = (0, Yb.useState)(new Map);
+       return {
+         get: Lb => bb.get(Lb),
+         hold: (0, Yb.useCallback)(((bb, Qb, Yb) => {
+           Lb((Lb => new Map(Lb).set(bb, Qb))), Yb.then((() => {
+             Lb((Lb => {
+               const Qb = new Map(Lb);
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L42-L46` → after: `L29-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L29-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L29-L227) · [Before (L42-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L42-L46)

```diff
-       attachElement() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (!this.attachedToElement) {
-           ss = !Es.e.ForceAttachControlToAlwaysPreventDefault && ss, this.attachedToElement = !0, this.noPreventDefault = ss;
-           for (const Cs in this.attached) this.attached[Cs].attachControl(ss)
+     }
+     var Fb = Qb(1385),
+       wb = Qb.n(Fb),
+       Xb = Qb(1477),
+       Gb = Qb(1729),
+       Tb = Qb(1821),
+       kb = Qb(4662),
+       ib = Qb(4449),
+       ab = Qb(5503);
+     var lb = Qb(2476),
+       Nb = Qb(1811),
+       sb = Qb(40028),
+       xb = Qb(4655),
+       zb = Qb(4755),
+       Pb = Qb(40278),
+       gb = Qb(5169),
+ ... (183 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L48-L58` → after: `L229-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L229-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L229-L558) · [Before (L48-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L48-L58)

```diff
-       }
-       detachElement() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         for (const Cs in this.attached) this.attached[Cs].detachControl(), ss && (this.attached[Cs].camera = null);
-         this.attachedToElement = !1
-       }
-       rebuildInputCheck() {
-         this.checkInputs = () => {};
-         for (const ss in this.attached) {
-           const Cs = this.attached[ss];
-           Cs.checkInputs && (this.checkInputs = this._addCheckInputs(Cs.checkInputs.bind(Cs)))
+       } else "banned" === rb.section ? null !== rb.bannedAt && (nb = Kb(kb, ib.code, "lobbyManage:bannedAgo", rb.bannedAt, tb)) : "banned" === fb && (nb = kb("lobbyManageEntry:unbanned"));
+       return (0, ob.jsx)("div", {
+         className: "LobbyManagePlayerRow",
+         "data-lobby-manage-row": Sb,
+         children: (0, ob.jsxs)(xb.h, {
+           playerSocialPreview: Wb,
+           isFriend: Db,
+           status: nb,
+           opensProfileCard: !mb && (0, zb.k)(!0, Sb, wb),
+           zIndex: Tb,
+           children: [null !== ab && (0, ob.jsxs)("div", {
+             className: "LobbyManageButtons",
+             children: ["ban" === ab.kind && (0, ob.jsxs)(Nb.S, {
+               className: "LobbyManageIconButton SmallTextLight",
+               analyticsClick: {
+                 id: "lobby_manage.ban",
+ ... (314 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L60-L69` → after: `L560-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L560-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L560-L577) · [Before (L60-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L60-L69)

```diff
-       }
-       clear() {
-         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
-       }
-       serialize(ss) {
-         const Cs = {};
-         for (const ts in this.attached) {
-           const ss = this.attached[ts],
-             ks = os.c.Serialize(ss);
-           Cs[ss.getClassName()] = ks
+       }({
+         refused: Vb.refused.map((bb => bb.name)),
+         listed: Sb,
+         here: Vb.here.map((bb => bb.name)),
+         friends: ab.flatMap((bb => "here" === bb.place ? [] : [bb.friend.name])),
+         excluded: [...null === ib ? [] : [ib], ...[...Vb.here, ...Vb.away].flatMap((bb => "none" === bb.role || (0, Wb.i)(Sb, bb.name) ? [] : [bb.name]))]
+       }), [xb] = (0, Yb.useState)(sb), [gb, Jb] = (0, Yb.useState)([]), eb = function(bb, Lb, Qb) {
+         const Yb = nb(Qb),
+           Vb = nb([...Qb, ...bb.refused, ...bb.listed, ...bb.suggested]),
+           Hb = Qb => [...bb[Qb].filter((bb => !Yb.has(bb.toLowerCase()))), ...Lb[Qb].filter((bb => {
+             const Lb = bb.toLowerCase();
+             return !Vb.has(Lb) && (Vb.add(Lb), !0)
+           }))];
+         return {
+           added: [...Qb],
+           refused: Hb("refused"),
+ ... (2 more added lines; see GitHub link above)
```
