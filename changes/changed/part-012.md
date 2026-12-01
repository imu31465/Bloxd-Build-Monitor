# Changed — Bundle Modifications Report (Part 012 / 073)

- **Updated at**: `2026-12-02T00:57 JST`
- **Part**: `12 / 73` (**308** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 011](part-011.md) · [Part 013 →](part-013.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/231.js` (2goem.1258214c → 1zrnn8.1a81ae0c · continued)

- **File**: `bundles/bloxd.io/chunks/js/231.js` (76 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26)

#### 23. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L816-L851` → after: `L226-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L226-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L226-L228) · [Before (L816-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L816-L851)

```diff
-       burst(xx, Hx, Ox, rx) {
-         const Kx = Cx[this.options.wrap];
-         for (let hx = 0; hx < this.count(Ox); hx++) {
-           const Ox = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
-             hx = kx(Kx.speed);
-           this.add({
-             sprite: yx(this.sprites.burst),
-             x: xx + 30 * (Math.random() - .5),
-             y: Hx,
-             vx: Math.cos(Ox) * hx,
-             sA: Math.sin(Ox) * hx,
-             gravity: Kx.gravity,
-             drag: Kx.drag,
-             spin: 14 * (Math.random() - .5),
-             flutterSpeed: Kx.flutter ? kx([8, 16]) : 0,
-             size: kx([.7, 1.15]),
- ... (20 more removed lines; see GitHub link above)
+       free() {
+         const ee = this.__destroy_into_raw();
+         ZM.arGW(ee, 0)
```

#### 24. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L853-L931` → after: `L230-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L230-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L230-L253) · [Before (L853-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L853-L931)

```diff
-       linger(xx, Hx, Ox) {
-         const rx = performance.now();
-         this.embersX = xx, this.embersUntil = rx + Hx, this.rainUntil = Ox ? rx + Math.min(Hx, 1800) : 0, this.wake()
-       }
-       spawnLingering(xx) {
-         const {
-           clientWidth: Hx,
-           clientHeight: Ox
-         } = this.canvas, rx = performance.now(), Kx = (rx < this.embersUntil ? this.count(14) : 0) + (rx < this.rainUntil ? this.count(50) : 0);
-         for (this.spawnCarry += Kx * xx / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, rx < this.rainUntil && Math.random() < .75 ? this.add({
-           sprite: yx(this.sprites.rain),
-           x: Math.random() * Hx,
-           y: -20,
-           vx: 60 * (Math.random() - .5),
-           sA: kx([160, 320]),
-           gravity: 500,
- ... (63 more removed lines; see GitHub link above)
+       YK() {
+         const ee = ZM.oClG(this.__wbg_ptr);
+         if (ee[2]) throw kM(ee[1]);
+         return ee[0] >>> 0
+       }
+       TK() {
+         return ZM.rjA5(this.__wbg_ptr) >>> 0
+       }
+       constructor() {
+         const ee = ZM.XGTt();
+         return this.__wbg_ptr = ee, le.register(this, this.__wbg_ptr, this), this
+       }
+       xK() {
+         return ZM.QGL7(this.__wbg_ptr) >>> 0
+       }
+       HK(ee) {
+ ... (8 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L934-L1203` → after: `L256-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L256-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L256-L277) · [Before (L934-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L934-L1203)

```diff
-     var xH = Ox(3347),
-       HH = Ox(1892),
-       OH = Ox(1898),
-       rH = Ox(3312);
-     const KH = 5e3;
- 
-     function hH(xx) {
-       let {
-         request: Hx
-       } = xx;
-       const {
-         t: Ox
-       } = (0, cx.D)(), {
-         userContext: Kx
-       } = (0, Nx.b)(), {
-         gift: Tx,
- ... (254 more removed lines; see GitHub link above)
+     Symbol.dispose && (Be.prototype[Symbol.dispose] = Be.prototype.free);
+     const fe = Object.freeze({
+       Js: 0,
+       0: "Js",
+       Error: 1,
+       1: "Error",
+       LeaveRoom: 2,
+       2: "LeaveRoom",
+       RoomState: 3,
+       3: "RoomState",
+       RoomStatePatch: 4,
+       4: "RoomStatePatch",
+       RoomDataNone: 5,
+       5: "RoomDataNone",
+       RoomDataBin: 6,
+       6: "RoomDataBin",
+ ... (6 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1205-L1211` → after: `L279-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L279-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L279-L282) · [Before (L1205-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1205-L1211)

```diff
-     var rx = Ox(1898);
- 
-     function Kx(xx) {
-       var Hx;
-       return {
-         ...Jx.store,
-         yaw: Jx.store.yaw + (null !== (Hx = rx.d[xx].previewYaw) && void 0 !== Hx ? Hx : 0)
+     class Ee {
+       __destroy_into_raw() {
+         const ee = this.__wbg_ptr;
+         return this.__wbg_ptr = 0, Ge.unregister(this), ee
```

#### 27. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1213-L1230` → after: `L284-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L284-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L284-L351) · [Before (L1213-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1213-L1230)

```diff
-     }
-     const hx = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
-       },
-       cx = {
-         ...hx,
-         radius: 33,
-         target: [0, 3.9, 0]
-       },
-       Jx = {
-         player: hx,
-         store: cx,
-         showcase: {
- ... (2 more removed lines; see GitHub link above)
+       free() {
+         const ee = this.__destroy_into_raw();
+         ZM.RLUA(ee, 0)
+       }
+       cK(ee, Me) {
+         const Pe = ZM.lQ6M(this.__wbg_ptr, ee, Me);
+         if (Pe[2]) throw kM(Pe[1]);
+         return Pe[0] >>> 0
+       }
+       jK(ee) {
+         const Me = ZM.FL1V(this.__wbg_ptr, ee);
+         if (Me[2]) throw kM(Me[1]);
+         return Me[0] >>> 0
+       }
+       sK() {
+         ZM.rVY9(this.__wbg_ptr)
+ ... (52 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1232-L1237` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L353) · [Before (L1232-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1232-L1237)

```diff
-       };
- 
-     function tx(xx, Hx) {
-       xx instanceof Promise ? xx.then(Hx).catch((xx => {
-         console.error("Couldn't open the preview", xx)
-       })) : Hx(xx)
+       }
```

#### 29. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1240-L1243` → after: `L357-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L357-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L357-L359) · [Before (L1240-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1240-L1243)

```diff
-       constructor(xx) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, tx(xx, (xx => {
-           this.closed ? xx.close() : (this.opened = xx, null !== this.size && xx.resize(this.size.width, this.size.height), null !== this.view && xx.show(this.view))
-         }))
+       __destroy_into_raw() {
+         const ee = this.__wbg_ptr;
+         return this.__wbg_ptr = 0, Ve.unregister(this), ee
```

#### 30. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1245-L1247` → after: `L361-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L361-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L361-L363) · [Before (L1245-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1245-L1247)

```diff
-       show(xx) {
-         var Hx;
-         this.view = xx, null === (Hx = this.opened) || void 0 === Hx || Hx.show(xx)
+       free() {
+         const ee = this.__destroy_into_raw();
+         ZM.FWZD(ee, 0)
```

#### 31. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1249-L1254` → after: `L365-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L365-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L365-L421) · [Before (L1249-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1249-L1254)

```diff
-       resize(xx, Hx) {
-         var Ox;
-         this.size = {
-           width: xx,
-           height: Hx
-         }, null === (Ox = this.opened) || void 0 === Ox || Ox.resize(xx, Hx)
+       Kk(ee, Me) {
+         xe(Me, Be);
+         const Pe = ZM.YqEj(this.__wbg_ptr, ee, Me.__wbg_ptr);
+         if (Pe[2]) throw kM(Pe[1]);
+         return Pe[0] >>> 0
+       }
+       kk() {
+         const ee = ZM.FNX1(this.__wbg_ptr);
+         if (ee[1]) throw kM(ee[0])
+       }
+       Rk(ee, Me, Pe, Be, fe, Ee, Ne, Fe, ge, Ue, Ke) {
+         xe(ee, Qe);
+         const ke = ZM.cCPC(this.__wbg_ptr, ee.__wbg_ptr, Me, Pe, Be, fe, Ee, Ne, Fe, ge, Ue, Ke);
+         if (ke[2]) throw kM(ke[1]);
+         return ke[0]
+       }
+ ... (41 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1256-L1258` → after: `L423-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L423-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L423-L461) · [Before (L1256-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1256-L1258)

```diff
-       close() {
-         var xx;
-         this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
+       Vk(ee, Me) {
+         xe(Me, Be);
+         const Pe = ZM.iC5H(this.__wbg_ptr, ee, Me.__wbg_ptr);
+         if (Pe[1]) throw kM(Pe[0])
+       }
+       Ck(ee) {
+         const Me = UM(ee, ZM.cPq9),
+           Pe = SM,
+           Be = ZM.L6AJ(this.__wbg_ptr, Me, Pe);
+         if (Be[1]) throw kM(Be[0])
+       }
+       mk(ee, Me, Pe, Be, fe, Ee) {
+         const Ne = ZM.GADO(this.__wbg_ptr, ee, Me, Pe, Be, fe, Ee);
+         if (Ne[1]) throw kM(Ne[0])
+       }
+       Ok(ee, Me, Pe, Be) {
+ ... (23 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1262-L1265` → after: `L466-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L466-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L466-L468) · [Before (L1262-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1262-L1265)

```diff
-       constructor(xx) {
-         this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(xx).then((xx => xx.ready)), tx(xx, (xx => {
-           this.closed ? xx.close() : (this.opened = xx, null !== this.size && xx.resize(...this.size))
-         }))
+       static __wrap(ee) {
+         const Me = Object.create(Qe.prototype);
+         return Me.__wbg_ptr = ee, ye.register(Me, Me.__wbg_ptr, Me), Me
```

#### 34. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1267-L1268` → after: `L470-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L470-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L470-L472) · [Before (L1267-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1267-L1268)

```diff
-       get dev() {
-         return this.opened.dev
+       __destroy_into_raw() {
+         const ee = this.__wbg_ptr;
+         return this.__wbg_ptr = 0, ye.unregister(this), ee
```

#### 35. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1270-L1272` → after: `L474-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L474-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L474-L476) · [Before (L1270-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1270-L1272)

```diff
-       isReady() {
-         var xx, Hx;
-         return null !== (xx = null === (Hx = this.opened) || void 0 === Hx ? void 0 : Hx.isReady()) && void 0 !== xx && xx
+       free() {
+         const ee = this.__destroy_into_raw();
+         ZM.bats(ee, 0)
```

#### 36. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1274-L1276` → after: `L478-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L478-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L478-L481) · [Before (L1274-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1274-L1276)

```diff
-       setCosmetic(xx, Hx) {
-         var Ox;
-         null === (Ox = this.opened) || void 0 === Ox || Ox.setCosmetic(xx, Hx)
+       qk(ee) {
+         const Me = ZM.EyzJ(this.__wbg_ptr, ee);
+         if (Me[2]) throw kM(Me[1]);
+         return Me[0] >>> 0
```

#### 37. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1278-L1280` → after: `L483-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L483-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L483-L484) · [Before (L1278-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1278-L1280)

```diff
-       setNametag(xx) {
-         var Hx;
-         null === (Hx = this.opened) || void 0 === Hx || Hx.setNametag(xx)
+       zk(ee, Me, Pe) {
+         return ZM.zVnS(this.__wbg_ptr, ee, Me, Pe)
```

#### 38. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1282-L1284` → after: `L486-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L486-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L486-L487) · [Before (L1282-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1282-L1284)

```diff
-       playEmote(xx) {
-         var Hx;
-         null === (Hx = this.opened) || void 0 === Hx || Hx.playEmote(xx)
+       jk(ee, Me, Pe) {
+         return ZM.bMFJ(this.__wbg_ptr, ee, Me, Pe) >>> 0
```

#### 39. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1286-L1288` → after: `L489-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L489-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L489-L490) · [Before (L1286-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1286-L1288)

```diff
-       setOrbit(xx) {
-         var Hx;
-         null === (Hx = this.opened) || void 0 === Hx || Hx.setOrbit(xx)
+       sk(ee, Me, Pe, Be) {
+         return 0 !== ZM.oIfq(this.__wbg_ptr, ee, Me, Pe, Be)
```

#### 40. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1290-L1292` → after: `L492-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L492-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L492-L493) · [Before (L1290-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1290-L1292)

```diff
-       resetCamera() {
-         var xx;
-         null === (xx = this.opened) || void 0 === xx || xx.resetCamera()
+       hk() {
+         ZM.NjgR(this.__wbg_ptr)
```

#### 41. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1294-L1296` → after: `L495-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L495-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L495-L499) · [Before (L1294-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1294-L1296)

```diff
-       async untilDrawn(xx) {
-         var Hx;
-         await this.ready, await (null === (Hx = this.opened) || void 0 === Hx ? void 0 : Hx.untilDrawn(xx))
+       tk(ee) {
+         const Me = ZM.ePZ6(this.__wbg_ptr, ee);
+         if (Me[3]) throw kM(Me[2]);
+         var Pe = ze(Me[0], Me[1]).slice();
+         return ZM.wUqu(Me[0], 1 * Me[1], 1), Pe
```

#### 42. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1298-L1300` → after: `L501-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L501-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L501-L502) · [Before (L1298-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1298-L1300)

```diff
-       resize() {
-         for (var xx, Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
-         this.size = Ox, null === (xx = this.opened) || void 0 === xx || xx.resize(...Ox)
+       evict(ee, Me) {
+         return ZM.gND9(this.__wbg_ptr, ee, Me) >>> 0
```

#### 43. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1302-L1304` → after: `L504-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L504-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L504-L505) · [Before (L1302-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1302-L1304)

```diff
-       close() {
-         var xx;
-         this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
+       Mi() {
+         ZM.hdXp(this.__wbg_ptr)
```

#### 44. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1306-L1309` → after: `L507-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L507-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L507-L508) · [Before (L1306-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1306-L1309)

```diff
-     }
-     const ox = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
+       Pi(ee, Me, Pe) {
+         ZM.teYD(this.__wbg_ptr, ee, Me, Pe)
```

#### 45. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1311-L1312` → after: `L510-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L510-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L510-L512) · [Before (L1311-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1311-L1312)

```diff
-       setHost(xx) {
-         this.host = xx
+       Bi(ee) {
+         const Me = ZM.gfeF(this.__wbg_ptr, ee);
+         if (Me[1]) throw kM(Me[0])
```

#### 46. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1314-L1315` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L514-L515) · [Before (L1314-L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1314-L1315)

```diff
-       setDefaultHost(xx) {
-         this.makeDefault = xx
+       Ei() {
+         return ZM.AdNk(this.__wbg_ptr) >>> 0
```

#### 47. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1317-L1322` → after: `L517-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L517-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L517-L518) · [Before (L1317-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1317-L1322)

```diff
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
-         }
-         return this.host
+       Ni() {
+         return ZM.IDNN(this.__wbg_ptr) >>> 0
```

#### 48. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1324-L1325` → after: `L520-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L520-L521) · [Before (L1324-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1324-L1325)

```diff
-       openMob(xx) {
-         return new Sx(this.current().openMob(xx))
+       Qi(ee, Me, Pe) {
+         ZM.wosS(this.__wbg_ptr, ee, Me, Pe)
```

#### 49. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1327-L1328` → after: `L523-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L523-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L523-L524) · [Before (L1327-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1327-L1328)

```diff
-       openPet(xx) {
-         return new Sx(this.current().openPet(xx))
+       Fi(ee, Me, Pe) {
+         ZM.HpgT(this.__wbg_ptr, ee, Me, Pe)
```

#### 50. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1330-L1331` → after: `L526-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L526-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L526-L527) · [Before (L1330-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1330-L1331)

```diff
-       openMobLineup(xx) {
-         return new Sx(this.current().openMobLineup(xx))
+       gi() {
+         return ZM.hrUw(this.__wbg_ptr) >>> 0
```

#### 51. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1333-L1334` → after: `L529-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L529-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L529-L530) · [Before (L1333-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1333-L1334)

```diff
-       sharesCharacter() {
-         return !0 === this.current().sharesCharacter
+       Ui() {
+         return ZM.tTzZ(this.__wbg_ptr) >>> 0
```

#### 52. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1336-L1337` → after: `L532-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L532-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L532-L617) · [Before (L1336-L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1336-L1337)

```diff
-       openCharacter(xx, Hx) {
-         return new Dx(this.current().openCharacter(xx, Hx))
+       constructor() {
+         const ee = ZM.EBen();
+         return this.__wbg_ptr = ee, ye.register(this, this.__wbg_ptr, this), this
+       }
+       static Ki() {
+         const ee = ZM.an4A();
+         return Qe.__wrap(ee)
+       }
+       ki() {
+         return ZM.JB0W(this.__wbg_ptr) >>> 0
+       }
+       ii() {
+         return ZM.uH2A(this.__wbg_ptr) >>> 0
+       }
+       mi(ee, Me, Pe, Be) {
+         const fe = ZM.ONiw(this.__wbg_ptr, ee, Me, Pe, Be);
+ ... (70 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1340-L1347` → after: `L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L620) · [Before (L1340-L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1340-L1347)

```diff
-   },
-   36041: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => rx.e,
-       d: () => rx.g,
-       h: () => rx.i
-     });
-     var rx = Ox(36047);
+     Symbol.dispose && (Qe.prototype[Symbol.dispose] = Qe.prototype.free);
```

#### 54. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1349-L1350` → after: `L622-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L622-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L622-L637) · [Before (L1349-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1349-L1350)

```diff
-       constructor(xx) {
-         this.load = xx, this.loaded = null, this.loading = null
+       __destroy_into_raw() {
+         const ee = this.__wbg_ptr;
+         return this.__wbg_ptr = 0, Le.unregister(this), ee
+       }
+       free() {
+         const ee = this.__destroy_into_raw();
+         ZM.AANt(ee, 0)
+       }
+       kK(ee) {
+         const Me = FM(ee, ZM.cPq9),
+           Pe = SM,
+           Be = ZM.cpbQ(this.__wbg_ptr, Me, Pe);
+         if (Be[1]) throw kM(Be[0])
+       }
+       Gi() {
+         return ZM.Fzca(this.__wbg_ptr) >>> 0
```

#### 55. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1352-L1355` → after: `L639-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L639-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L639-L660) · [Before (L1352-L1355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1352-L1355)

```diff
-       run(xx) {
-         return null !== this.loaded ? xx(this.loaded) : (this.loading ??= this.load().then((xx => (this.loaded = xx, xx)), (xx => {
-           throw this.loading = null, xx
-         })), this.loading.then(xx))
+       Vi() {
+         return ZM.X9yV(this.__wbg_ptr) >>> 0
+       }
+       constructor() {
+         const ee = ZM.Lrkl();
+         return this.__wbg_ptr = ee, Le.register(this, this.__wbg_ptr, this), this
+       }
+       run(ee, Me) {
+         xe(ee, Qe);
+         const Pe = ZM.Jomp(this.__wbg_ptr, ee.__wbg_ptr, Me);
+         if (Pe[2]) throw kM(Pe[1]);
+         return Pe[0] >>> 0
+       }
+       yi(ee) {
+         const Me = FM(ee, ZM.cPq9),
+           Pe = SM;
+ ... (6 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1360` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L690-L691) · [Before (L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1360)

```diff
-         this.sharesCharacter = !0, this.mobScene = new Kx((() => Promise.all([Ox.e(86), Ox.e(272), Ox.e(271), Ox.e(296), Ox.e(114), Ox.e(297), Ox.e(90), Ox.e(87), Ox.e(294), Ox.e(88), Ox.e(89), Ox.e(304), Ox.e(298), Ox.e(303), Ox.e(301), Ox.e(293), Ox.e(316), Ox.e(268), Ox.e(285) … [truncated]
+         const ee = ZM.VwBZ();
+         return this.__wbg_ptr = ee, Ce.register(this, this.__wbg_ptr, this), this
```

#### 57. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1362-L1363` → after: `L693-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L693-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L693-L697) · [Before (L1362-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1362-L1363)

```diff
-       openMob(xx) {
-         return this.mobScene.run((Hx => Hx.openMobPreview(xx)))
+       scan(ee, Me) {
+         xe(ee, Qe);
+         const Pe = ZM.BkUq(this.__wbg_ptr, ee.__wbg_ptr, Me);
+         if (Pe[2]) throw kM(Pe[1]);
+         return Pe[0] >>> 0
```

#### 58. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1365-L1366` → after: `L699-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L699-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L699-L702) · [Before (L1365-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1365-L1366)

```diff
-       openPet(xx) {
-         return this.mobScene.run((Hx => Hx.openPetPreview(xx)))
+       Hi(ee) {
+         const Me = gM(ee, ZM.cPq9),
+           Pe = SM;
+         ZM.GvGV(this.__wbg_ptr, Me, Pe)
```

#### 59. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1368-L1369` → after: `L704-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L704-L705) · [Before (L1368-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1368-L1369)

```diff
-       openMobLineup(xx) {
-         return this.mobScene.run((Hx => Hx.openMobLineupPreview(xx)))
+       xi() {
+         return ZM.rING(this.__wbg_ptr) >>> 0
```

#### 60. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1371-L1372` → after: `L707-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L707-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L707-L708) · [Before (L1371-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1371-L1372)

```diff
-       openCharacter(xx, Hx) {
-         return this.characterScene.run((Ox => Ox.openCharacterPreview(xx, Hx)))
+       Ti() {
+         return ZM.Kaf4(this.__wbg_ptr) >>> 0
```

#### 61. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1375-L1385` → after: `L711-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L711-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L711-L928) · [Before (L1375-L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1375-L1385)

```diff
-     rx.i.setDefaultHost((() => new hx))
-   },
-   38790: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => hx,
-       e: () => Sx,
-       f: () => cx,
-       g: () => Jx
-     });
-     var rx = Ox(730),
-       Kx = Ox(2650);
+     Symbol.dispose && (ge.prototype[Symbol.dispose] = ge.prototype.free);
+     class Ue {
+       __destroy_into_raw() {
+         const ee = this.__wbg_ptr;
+         return this.__wbg_ptr = 0, We.unregister(this), ee
+       }
+       free() {
+         const ee = this.__destroy_into_raw();
+         ZM.jpjq(ee, 0)
+       }
+       zi(ee) {
+         const Me = ZM.EGc1(this.__wbg_ptr, ee);
+         if (Me[2]) throw kM(Me[1]);
+         return Me[0] >>> 0
+       }
+       compute(ee, Me, Pe, Be) {
+ ... (202 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1388` → after: `L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L931) · [Before (L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1388)

```diff
-       return xx === (0, Kx.f)().dL ? (0, Kx.f)().sL : xx
+       return 0 !== ZM.Y78p(ee)
```

#### 63. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1392-L1393` → after: `L935-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L935-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L935-L946) · [Before (L1392-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1392-L1393)

```diff
-       const Ox = hx(Hx);
-       return String(Ox) === String(xx.sL) ? xx.sL : Ox
+       const Pe = KM(ee, ZM.cPq9, ZM.lPH2),
+         Be = SM,
+         fe = ZM.FlCP(Pe, Be, Me);
+       if (fe[1]) throw kM(fe[0])
+     }
+ 
+     function Re() {
+       ZM.OWJ7()
+     }
+ 
+     function ue() {
+       return ZM.Pc8t() >>> 0
```

#### 64. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1397` → after: `L950-L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L950-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L950-L958) · [Before (L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1397)

```diff
-       return !(0, rx.O)(xx) && hx(xx) === (0, Kx.f)().sL
+       return 0 !== ZM.cwTX(ee)
+     }
+ 
+     function Se(ee) {
+       return 0 !== ZM.NwPu(ee)
+     }
+ 
+     function re(ee) {
+       ZM.mx5Q(ee)
```

#### 65. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1402` → after: `L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L962) · [Before (L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1402)

```diff
-       return (0, Kx.f)().physics[tx][1]
+       return ZM.EGTk() >>> 0
```

#### 66. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1404-L1464` → after: `L964-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L964-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L964-L1019) · [Before (L1404-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1404-L1464)

```diff
-   },
-   38770: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => Fx
-     });
-     var rx = Ox(38772),
-       Kx = Ox(212),
-       hx = Ox(6030),
-       cx = Ox(38781),
-       Jx = Ox(38787),
-       tx = Ox(38840),
-       Sx = Ox(38790),
-       Dx = Ox(422),
-       ox = Ox.n(Dx),
-       ix = Ox(2650),
-       Xx = Ox(38831),
- ... (45 more removed lines; see GitHub link above)
+ 
+     function De() {
+       return ZM.D8fM() >>> 0
+     }
+ 
+     function be() {
+       return 0 !== ZM.k8fX()
+     }
+ 
+     function ve() {
+       const ee = ZM.vEuT();
+       var Me = qe(ee[0], ee[1]).slice();
+       return ZM.wUqu(ee[0], 4 * ee[1], 4), Me
+     }
+ 
+     function ne() {
+ ... (40 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1466-L1468` → after: `L1021-L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L1021-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L1021-L1022) · [Before (L1466-L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1466-L1468)

```diff
-           rate: xx => {
-             var Ox;
-             return null === (Ox = this.liveHowl()) || void 0 === Ox || Ox.rate(xx, Hx), rx
+           WBjH: function(ee, Me) {
+             throw new Error(se(ee, Me))
```

#### 68. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1470-L1473` → after: `L1024-L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L1024-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L1024-L1025) · [Before (L1470-L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1470-L1473)

```diff
-           stopsAtOnce: () => this._howl.playing(Hx) && !this._howl._playLock,
-           isAlive: () => {
-             const xx = this._howl._soundById(Hx);
-             return !this._loadFailed && !!xx && !xx._ended
+           s3Za: function(ee) {
+             BM(ee).call()
```

#### 69. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1475-L1481` → after: `L1027-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L1027-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L1027-L1028) · [Before (L1475-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1475-L1481)

```diff
-           getDurationMs: () => this._howl._soundById(Hx) ? 1e3 * this._howl.duration(Hx) / this._howl.rate(Hx) : 0,
-           getVolume: () => Ox * this._volumeMultiplier.getTotalMultipliedVal(),
-           getRelativeVolume: () => Ox,
-           setRelativeVolume: xx => {
-             var Kx;
-             if (xx > 1) throw new Error("Volume should be <= 1");
-             return Ox = jx.b.get("soundOnFromAd") ? xx : 0, null === (Kx = this.liveHowl()) || void 0 === Kx || Kx.volume(Math.min(1, Ox * this._volumeMultiplier.getTotalMultipliedVal()), Hx), rx
+           Wfqz: function(ee, Me) {
+             console.error(se(ee, Me))
```

#### 70. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1483-L1504` → after: `L1030-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L1030-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L1030-L1031) · [Before (L1483-L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1483-L1504)

```diff
-           setPannerAttr: xx => {
-             let {
-               coneInnerAngle: Ox,
-               coneOuterAngle: Kx = 360,
-               coneOuterGain: hx,
-               distanceModel: cx,
-               maxDistance: Jx,
-               panningModel: tx,
-               refDistance: Sx,
-               rolloffFactor: Dx
-             } = xx;
-             return this._setPannerAttr({
-               id: Hx,
-               coneInnerAngle: Ox,
-               coneOuterAngle: Kx,
-               coneOuterGain: hx,
- ... (6 more removed lines; see GitHub link above)
+           oQEO: function() {
+             return performance.now()
```

#### 71. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1506-L1508` → after: `L1033-L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L1033-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L1033-L1034) · [Before (L1506-L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1506-L1508)

```diff
-           setPosition: xx => {
-             var Ox;
-             return null === (Ox = this.liveHowl()) || void 0 === Ox || Ox.pos(xx[2], xx[1], xx[0], Hx), rx
+           sHnQ: function(ee) {
+             kM(ee)
```

#### 72. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1510-L1511` → after: `L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L1036) · [Before (L1510-L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1510-L1511)

```diff
-         };
-         return rx
+         }
```

#### 73. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1513-L1562` → after: `L1038-L1194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L1038-L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L1038-L1194) · [Before (L1513-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1513-L1562)

```diff
-       liveHowl() {
-         return this._unloaded ? null : this._howl
-       }
-       loaded() {
-         return "loaded" === this._howl.state()
-       }
-       unloadOnceIdle() {
-         (0, cx.d)(this._howl, (() => {
-           this._unloaded = !0
-         }))
-       }
-       setGlobalVolume(xx) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", xx), this._howl.volume(xx)
-       }
-       _setPannerAttr(xx) {
-         let {
- ... (34 more removed lines; see GitHub link above)
+     }
+     Symbol.dispose && (Ke.prototype[Symbol.dispose] = Ke.prototype.free);
+     const le = "undefined" === typeof FinalizationRegistry ? {
+         register: () => {},
+         unregister: () => {}
+       } : new FinalizationRegistry((ee => ZM.arGW(ee, 1))),
+       Ge = "undefined" === typeof FinalizationRegistry ? {
+         register: () => {},
+         unregister: () => {}
+       } : new FinalizationRegistry((ee => ZM.RLUA(ee, 1))),
+       Ve = "undefined" === typeof FinalizationRegistry ? {
+         register: () => {},
+         unregister: () => {}
+       } : new FinalizationRegistry((ee => ZM.FWZD(ee, 1))),
+       ye = "undefined" === typeof FinalizationRegistry ? {
+         register: () => {},
+ ... (141 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1564-L1629` → after: `L1196-L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L1196-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L1196-L1237) · [Before (L1564-L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1564-L1629)

```diff
-       play(xx, Hx) {
-         var Ox;
-         let hx, cx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (Ox = (0, ix.f)()) || void 0 === Ox ? void 0 : Ox.sL,
-           Jx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Xx.c,
-           tx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Xx.d,
-           Dx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         var Ix;
-         (0, ix.f)() ? hx = !!Array.isArray(cx) || (0, Sx.c)(cx) !== (null === (Ix = (0, ix.f)()) || void 0 === Ix ? void 0 : Ix.sL): hx = !1;
-         const jx = (0, rx.m)(xx),
-           Ax = this.loadSound(hx ? this.spatialSounds : this.stereoSounds, xx);
-         if (!hx) {
-           const xx = Ax.play(Dx);
-           return xx.setRelativeVolume(Hx), xx
-         }
-         const fx = (0, ix.f)(),
-           Tx = Array.isArray(cx) ? cx : fx.kF.fW(cx),
- ... (50 more removed lines; see GitHub link above)
+     });
+     let RM, uM, ZM, SM = 0;
+ 
+     function rM(ee, Me) {
+       return uM = ee, ZM = ee.exports, RM = Me, pe = null, je = null, he = null, te = null, MM = null, ZM.mj7q(), ZM
+     }
+ 
+     function IM(ee) {
+       if (void 0 !== ZM) return ZM;
+       void 0 !== ee && (Object.getPrototypeOf(ee) === Object.prototype ? ({
+         module: ee
+       } = ee) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
+       const Me = Xe();
+       ee instanceof WebAssembly.Module || (ee = new WebAssembly.Module(ee));
+       return rM(new WebAssembly.Instance(ee, Me), ee)
+     }
+ ... (26 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1631-L1639` → after: `L1239-L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R1239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L1239-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L1239-L1246) · [Before (L1631-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1631-L1639)

```diff
-         })
-       }
-       loadSound(xx, Hx) {
-         const Ox = xx[Hx];
-         if (Ox) return Ox;
-         const Kx = this.makeSound(xx, Hx);
-         for (const cx of null !== (hx = (0, rx.t)(Hx)) && void 0 !== hx ? hx : []) {
-           var hx;
-           xx[cx] || this.makeSound(xx, cx)
+           const Be = await ee.arrayBuffer();
+           return await WebAssembly.instantiate(Be, Me)
+         } {
+           const Pe = await WebAssembly.instantiate(ee, Me);
+           return Pe instanceof WebAssembly.Instance ? {
+             instance: Pe,
+             module: ee
+           } : Pe
```

#### 76. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1641-L1653` → after: `L1248-L1341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L1248-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/231.js#L1248-L1341) · [Before (L1641-L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/231.js#L1641-L1653)

```diff
-         return Kx
-       }
-       makeSound(xx, Hx) {
-         (0, Tx.e)(Hx);
-         const Ox = new Yx(Hx);
-         return Ox.setGlobalVolume(jx.b.get("soundVolume")), xx[Hx] = Ox, Ox
-       }
-       freeSoundsAfterGame() {
-         (0, ax.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
-       }
-       freeSounds() {
-         for (const xx of [this.stereoSounds, this.spatialSounds])
-           for (const [Hx, Ox] of Object.entries(xx)) !Ax.e.has((0, rx.m)(Hx)) && Ox.loaded() && (Ox.unloadOnceIdle(), delete xx[Hx])
+       }(await ee, Me);
+       return rM(Pe, Be)
+     }
+   },
+   38378: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Ne,
+       i: () => Qe,
+       l: () => Fe
+     });
+     var Be = Pe(38384),
+       fe = Pe(2610),
+       Ee = Pe(38390);
+     const Ne = {
+       name: fe.b,
+       url: () => new Pe.U(Pe(38398)),
+ ... (78 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/232.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/232.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608)

#### 1. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/232.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/232.js#L4-L6)

```diff
-   54679: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => hx
+   35973: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       ALL_DEV_TOOLS: () => Ne,
+       coreDevTools: () => ge,
+       devTools: () => Fe
```

#### 2. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L8-L20` → after: `L10-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L10-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/232.js#L10-L22) · [Before (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/232.js#L8-L20)

```diff
-     var rx = Ox(64),
-       Kx = Ox(4104);
- 
-     function hx(xx, Hx, Ox) {
-       const hx = (0, rx.useRef)(null),
-         {
-           width: cx,
-           height: Jx
-         } = (0, Kx.c)(xx);
-       (0, rx.useEffect)((() => {
-         const Ox = Hx(xx.current);
-         return hx.current = Ox, () => {
-           Ox.close(), hx.current = null
+     var Be = Pe(696),
+       fe = Pe(1471),
+       Ee = Pe(35977);
+     const Ne = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
+     async function Qe() {
+       const {
+         noaDevTools: ee
+       } = await Pe.e(283).then((() => Pe(43867)));
+       return ee
+     }
+     const Fe = new class {
+         constructor() {
+           this.loadHost = Qe, this.tools = Ne
```

#### 3. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L22-L44` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/232.js#L24-L25) · [Before (L22-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/232.js#L22-L44)

```diff
-       }), [xx, Hx]), (0, rx.useEffect)((() => {
-         cx <= 0 || Jx <= 0 || hx.current.resize(cx, Jx)
-       }), [cx, Jx]), (0, rx.useEffect)((() => {
-         hx.current.show(Ox)
-       }), [Ox])
-     }
-   },
-   54674: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => ix,
-       g: () => ox,
-       i: () => tx
-     });
-     var rx = Ox(39501),
-       Kx = Ox(41021);
- 
- ... (7 more removed lines; see GitHub link above)
+         setHost(ee) {
+           this.tools = null === ee ? Ne : ee.tools, this.loadHost = null === ee ? Qe : async () => ee
```

#### 4. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L46-L77` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/232.js#L27-L28) · [Before (L46-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/232.js#L46-L77)

```diff
-       })))
-     }
- 
-     function cx(xx, Hx, Ox) {
-       return {
-         Th: 3200,
-         loop: !0,
-         Ph: {
-           Root: {
-             timeline: [0, .5, 1].map((xx => ({
-               timeFraction: xx,
-               position: {
-                 Yh: "catmull-rom-spline",
-                 point: [0, .5 === xx ? .18 : 0, 0]
-               }
-             })))
- ... (16 more removed lines; see GitHub link above)
+         supports(ee) {
+           return this.tools.has(ee)
```

#### 5. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L79-L123` → after: `L30-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L30-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/232.js#L30-L43) · [Before (L79-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/232.js#L79-L123)

```diff
-       }
-     }
-     const Jx = cx([0, 0, 0], [0, 0, 0], .07),
-       tx = (0, Kx.b)((0, rx.e)(Jx), "mobIdle"),
-       Sx = cx([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       Dx = cx([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       ox = (0, Kx.b)((0, rx.e)(Sx), "gunReady"),
-       ix = (0, Kx.b)((0, rx.e)(Dx), "gunAimed")
-   },
-   41021: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => Kx,
-       c: () => hx
-     });
-     const rx = new WeakMap;
- 
- ... (29 more removed lines; see GitHub link above)
+         async downloadScene(ee, Me) {
+           const Pe = await this.loadHost();
+           await Pe.downloadScene(ee, Me)
+         }
+         async setAmbientLightIntensity(ee) {
+           const Me = await this.loadHost();
+           await Me.setAmbientLightIntensity(ee)
+         }
+         async capturePhoto(ee, Me, Pe) {
+           return (await this.loadHost()).capturePhoto(ee, Me, Pe)
+         }
+         async snapshotNextFrame() {
+           return (await this.loadHost()).snapshotNextFrame()
+         }
```

#### 6. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L126-L135` → after: `L46-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L46-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/232.js#L46-L57) · [Before (L126-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/232.js#L126-L135)

```diff
-         ...hx,
-         radius: 33,
-         target: [0, 3.9, 0]
-       },
-       Jx = {
-         player: hx,
-         store: cx,
-         showcase: {
-           ...cx,
-           target: [0, 1.9, 0]
+         tools: Ee.e,
+         downloadScene: async () => {
+           throw new Error("This client can't download the scene")
+         },
+         setAmbientLightIntensity: async () => {
+           throw new Error("This client can't set the ambient light")
+         },
+         capturePhoto: async () => {
+           throw new Error("No game is drawing yet")
+         },
+         snapshotNextFrame: async () => {
+           throw new Error("No game is drawing yet")
```

#### 7. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L138-L340` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/232.js#L60-L61) · [Before (L138-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/232.js#L138-L340)

```diff
- 
-     function tx(xx, Hx) {
-       xx instanceof Promise ? xx.then(Hx).catch((xx => {
-         console.error("Couldn't open the preview", xx)
-       })) : Hx(xx)
-     }
-     class Sx {
-       constructor(xx) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, tx(xx, (xx => {
-           this.closed ? xx.close() : (this.opened = xx, null !== this.size && xx.resize(this.size.width, this.size.height), null !== this.view && xx.show(this.view))
-         }))
-       }
-       show(xx) {
-         var Hx;
-         this.view = xx, null === (Hx = this.opened) || void 0 === Hx || Hx.show(xx)
-       }
- ... (187 more removed lines; see GitHub link above)
+     Be.E && Fe.setHost(ge), (0, fe.S)((() => {
+       Fe.setHost(ge)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/233.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/233.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c)

#### 1. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/233.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/233.js#L2)

```diff
- export const ids = [233];
+ export const ids = [232, 233];
```

#### 2. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L4` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/233.js#L4-L10) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/233.js#L4)

```diff
-   54898: (xx, Hx, Ox) => {
+   35977: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Be
+     });
+     const Be = new Set(["chunkBorders"])
+   },
+   35973: (ee, Me, Pe) => {
```

#### 3. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L6` → after: `L12-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/233.js#L12-L14) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/233.js#L6)

```diff
-       MobPreview: () => ox
+       ALL_DEV_TOOLS: () => Ne,
+       coreDevTools: () => ge,
+       devTools: () => Fe
```

#### 4. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L8-L17` → after: `L16-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L16-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/233.js#L16-L24) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/233.js#L8-L17)

```diff
-     var rx = Ox(64),
-       Kx = Ox(1271),
-       hx = Ox.n(Kx),
-       cx = Ox(54679),
-       Jx = Ox(36041),
-       tx = Ox(54674),
-       Sx = Ox(1484);
- 
-     function Dx(xx) {
-       return Jx.h.openMob(xx)
+     var Be = Pe(696),
+       fe = Pe(1471),
+       Ee = Pe(35977);
+     const Ne = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
+     async function Qe() {
+       const {
+         noaDevTools: ee
+       } = await Pe.e(283).then((() => Pe(43867)));
+       return ee
```

#### 5. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L19-L54` → after: `L26-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/233.js#L26-L28) · [Before (L19-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/233.js#L19-L54)

```diff
-     const ox = (0, rx.memo)((function(xx) {
-       let {
-         mobType: Hx,
-         variation: Ox = null,
-         animation: Kx = tx.i,
-         className: Jx
-       } = xx;
-       const ox = (0, rx.useRef)(null),
-         ix = (0, rx.useMemo)((() => ({
-           mobType: Hx,
-           variation: Ox,
-           animation: Kx
-         })), [Hx, Ox, Kx]);
-       return (0, cx.d)(ox, Dx, ix), (0, Sx.jsx)("div", {
-         className: hx()("MobPreview", Jx),
-         ref: ox
- ... (20 more removed lines; see GitHub link above)
+     const Fe = new class {
+         constructor() {
+           this.loadHost = Qe, this.tools = Ne
```

#### 6. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L56-L78` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/233.js#L30-L31) · [Before (L56-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/233.js#L56-L78)

```diff
-       }), [xx, Hx]), (0, rx.useEffect)((() => {
-         cx <= 0 || Jx <= 0 || hx.current.resize(cx, Jx)
-       }), [cx, Jx]), (0, rx.useEffect)((() => {
-         hx.current.show(Ox)
-       }), [Ox])
-     }
-   },
-   54674: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => ix,
-       g: () => ox,
-       i: () => tx
-     });
-     var rx = Ox(39501),
-       Kx = Ox(41021);
- 
- ... (7 more removed lines; see GitHub link above)
+         setHost(ee) {
+           this.tools = null === ee ? Ne : ee.tools, this.loadHost = null === ee ? Qe : async () => ee
```

#### 7. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L80-L111` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/233.js#L33-L34) · [Before (L80-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/233.js#L80-L111)

```diff
-       })))
-     }
- 
-     function cx(xx, Hx, Ox) {
-       return {
-         Th: 3200,
-         loop: !0,
-         Ph: {
-           Root: {
-             timeline: [0, .5, 1].map((xx => ({
-               timeFraction: xx,
-               position: {
-                 Yh: "catmull-rom-spline",
-                 point: [0, .5 === xx ? .18 : 0, 0]
-               }
-             })))
- ... (16 more removed lines; see GitHub link above)
+         supports(ee) {
+           return this.tools.has(ee)
```

#### 8. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L113-L141` → after: `L36-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L36-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/233.js#L36-L49) · [Before (L113-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/233.js#L113-L141)

```diff
-       }
-     }
-     const Jx = cx([0, 0, 0], [0, 0, 0], .07),
-       tx = (0, Kx.b)((0, rx.e)(Jx), "mobIdle"),
-       Sx = cx([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       Dx = cx([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       ox = (0, Kx.b)((0, rx.e)(Sx), "gunReady"),
-       ix = (0, Kx.b)((0, rx.e)(Dx), "gunAimed")
-   },
-   36047: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => Jx,
-       g: () => Kx,
-       i: () => ox
-     });
-     var rx = Ox(1898);
- ... (13 more removed lines; see GitHub link above)
+         async downloadScene(ee, Me) {
+           const Pe = await this.loadHost();
+           await Pe.downloadScene(ee, Me)
+         }
+         async setAmbientLightIntensity(ee) {
+           const Me = await this.loadHost();
+           await Me.setAmbientLightIntensity(ee)
+         }
+         async capturePhoto(ee, Me, Pe) {
+           return (await this.loadHost()).capturePhoto(ee, Me, Pe)
+         }
+         async snapshotNextFrame() {
+           return (await this.loadHost()).snapshotNextFrame()
+         }
```

#### 9. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L144-L153` → after: `L52-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L52-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/233.js#L52-L63) · [Before (L144-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/233.js#L144-L153)

```diff
-         ...hx,
-         radius: 33,
-         target: [0, 3.9, 0]
-       },
-       Jx = {
-         player: hx,
-         store: cx,
-         showcase: {
-           ...cx,
-           target: [0, 1.9, 0]
+         tools: Ee.e,
+         downloadScene: async () => {
+           throw new Error("This client can't download the scene")
+         },
+         setAmbientLightIntensity: async () => {
+           throw new Error("This client can't set the ambient light")
+         },
+         capturePhoto: async () => {
+           throw new Error("No game is drawing yet")
+         },
+         snapshotNextFrame: async () => {
+           throw new Error("No game is drawing yet")
```

#### 10. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L156-L298` → after: `L66-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L66-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/233.js#L66-L68) · [Before (L156-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/233.js#L156-L298)

```diff
- 
-     function tx(xx, Hx) {
-       xx instanceof Promise ? xx.then(Hx).catch((xx => {
-         console.error("Couldn't open the preview", xx)
-       })) : Hx(xx)
-     }
-     class Sx {
-       constructor(xx) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, tx(xx, (xx => {
-           this.closed ? xx.close() : (this.opened = xx, null !== this.size && xx.resize(this.size.width, this.size.height), null !== this.view && xx.show(this.view))
-         }))
-       }
-       show(xx) {
-         var Hx;
-         this.view = xx, null === (Hx = this.opened) || void 0 === Hx || Hx.show(xx)
-       }
- ... (127 more removed lines; see GitHub link above)
+     Be.E && Fe.setHost(ge), (0, fe.S)((() => {
+       Fe.setHost(ge)
+     }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/234.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/234.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7)

#### 1. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/234.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/234.js#L4)

```diff
-   38758: (xx, Hx, Ox) => {
+   38833: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/234.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/234.js#L6)

```diff
-       default: () => OH
+       isMoreOptionsInFooter: () => qe,
+       showOnboardingPopup: () => ze
```

#### 3. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L8-L59` → after: `L9-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L9-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/234.js#L9-L29) · [Before (L8-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/234.js#L8-L59)

```diff
-     var rx = Ox(64);
-     const Kx = "newPlayerDeal",
-       hx = 36e5,
-       cx = [4, 12, 20, 20, 30];
-     const Jx = 12 * hx;
- 
-     function tx(xx) {
-       return xx - Jx
-     }
- 
-     function Sx(xx, Hx, Ox) {
-       const rx = tx(Ox);
-       return Hx >= rx && Hx < Ox && (null === xx.lastShownAt || xx.lastShownAt < rx)
-     }
- 
-     function Dx(xx, Hx) {
- ... (36 more removed lines; see GitHub link above)
+     var Be = Pe(59),
+       fe = Pe(1355),
+       Ee = Pe(1605),
+       Ne = Pe(2499),
+       Qe = Pe(1702),
+       Fe = Pe(861),
+       ge = Pe(5230),
+       Ue = Pe(1820),
+       Ke = Pe(349),
+       ke = Pe(1814),
+       ie = Pe(3248),
+       de = Pe(1251),
+       me = Pe.n(de),
+       Oe = Pe(1276),
+       Re = Pe(36237),
+       ue = Pe(3448),
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L63-L64` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/234.js#L33-L34) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/234.js#L63-L64)

```diff
-         shownView: Hx,
-         close: Ox
+         open: Me,
+         onToggle: Pe
```

#### 5. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L68-L109` → after: `L38-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L38-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/234.js#L38-L48) · [Before (L68-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/234.js#L68-L109)

```diff
-       } = (0, Qx.D)(), hx = (0, Gx.J)(), {
-         purchaseUnderWay: cx,
-         notice: Jx,
-         needsLogin: tx,
-         buyPack: Sx
-       } = (0, ex.d)("popup", ((xx, Hx) => {
-         Ox(!1), (0, Mx.b)(xx, Hx)
-       })), Dx = null === hx;
-       (0, rx.useEffect)((() => {
-         Dx && Ox(!1)
-       }), [Dx, Ox]);
-       const ox = null !== hx && void 0 !== hx ? hx : Hx;
-       return (0, px.jsxs)("div", {
-         className: "NewPlayerDealPopup",
-         children: [(0, px.jsx)("div", {
-           className: "NewPlayerDealPopupTitle",
- ... (26 more removed lines; see GitHub link above)
+       } = (0, fe.A)();
+       return (0, Ie.jsxs)("button", {
+         type: "button",
+         className: "OnboardingMoreOptions",
+         "aria-expanded": Me,
+         "aria-controls": Me ? De : void 0,
+         onClick: () => {
+           Me || (0, ge.h)("more"), Pe()
+         },
+         children: [Be("homePage:onboardingMoreOptions"), (0, Ie.jsx)(re.c, {
+           name: Me ? "caret-up" : "caret-down"
```

#### 6. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L113-L159` → after: `L52-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L52-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/234.js#L52-L71) · [Before (L113-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/234.js#L113-L159)

```diff
- 
-     function Rx(xx) {
-       let {
-         arm: Hx,
-         children: Ox
-       } = xx;
-       return (0, rx.useEffect)((() => {
-         (0, Gx.E)(!0)
-       }), []), (0, Gx.N)(Hx, "popup"), Ox
-     }
- 
-     function Ux(xx) {
-       let Hx = null;
-       ax.NotificationProvider.showCustomPopup({
-         body: Ox => (0, px.jsx)(Rx, {
-           arm: xx.arm,
- ... (31 more removed lines; see GitHub link above)
+     const ve = Object.entries(Ue.e).filter((ee => {
+       let [, Me] = ee;
+       return "default" === Me.cosmeticPack
+     }));
+ 
+     function ne(ee) {
+       return ke.e.default.colourGroups[ee].colours.map(((ee, Me) => {
+         let {
+           rbg: Pe,
+           order: Be
+         } = ee;
+         return {
+           rbg: Pe,
+           order: Be,
+           index: Me
+         }
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L163` → after: `L75-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L75-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/234.js#L75-L77) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/234.js#L163)

```diff
-       return (null === (Ox = Cx) || void 0 === Ox ? void 0 : Ox.accountId) === Hx && Cx.shownCount === xx.shownCount
+       if (void 0 === Me || "default" !== (null === (Pe = (0, ie.p)(ee, Me)) || void 0 === Pe ? void 0 : Pe.cosmeticPack)) return null;
+       const Be = (0, ie.l)(Me);
+       return Be && [Be[0], Number(Be[1])]
```

#### 8. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L167-L201` → after: `L81-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L81-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/234.js#L81-L90) · [Before (L167-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/234.js#L167-L201)

```diff
-       return !!kx(Hx, Ox) && (Cx = null, (0, Gx.t)(Ox), Ux(xx), !0)
-     }
-     async function vx(xx, Hx, Ox, rx) {
-       if (gx) return !1;
-       let Kx;
-       gx = !0;
-       try {
-         Kx = await async function(xx) {
-           const {
-             newPlayerDeal: Hx,
-             counted: Ox
-           } = await (0, Tx.postJsonWithMetricsCookiesAndJsonResponse)(`${fx.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
-             shownCount: xx
-           }, {
-             retries: 1
-           });
- ... (19 more removed lines; see GitHub link above)
+       return `${ee}_${Me}_${Pe}`
+     }
+ 
+     function Je(ee) {
+       let {
+         label: Me,
+         colours: Pe,
+         picked: Be,
+         onPick: Ee
+       } = ee;
```

#### 9. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L203-L222` → after: `L92-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L92-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/234.js#L92-L354) · [Before (L203-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/234.js#L203-L222)

```diff
-         gameState: Jx
-       } = (0, Xx.k)(["gameState"]), ix = "landingPage" === Jx, {
-         pointing: Ix
-       } = (0, Wx.f)(), jx = (0, rx.useRef)(Ix);
-       jx.current = Ix;
-       const Nx = (0, rx.useRef)(xx);
-       Nx.current = xx;
-       const fx = (0, rx.useRef)(Hx);
-       fx.current = Hx;
-       const Tx = (0, rx.useRef)(Ox);
-       Tx.current = Ox;
-       const [ax, Yx] = (0, rx.useState)(null), Fx = (0, rx.useRef)(0), ux = (0, rx.useRef)(0), dx = (0, rx.useRef)(!1), Gx = (0, rx.useCallback)((xx => {
-         "open" === function(xx) {
-           const Hx = xx ? (0, zx.getVisitSessionId)() : (0, zx.peekVisitSessionId)(),
-             Ox = null !== Hx && Hx === xH ? "return" : "open";
-           return xH = Hx, Ox
- ... (4 more removed lines; see GitHub link above)
+         t: Ne
+       } = (0, fe.A)();
+       return (0, Ie.jsxs)("div", {
+         className: "OnboardingColours",
+         children: [(0, Ie.jsx)("div", {
+           className: "OnboardingColoursLabel",
+           children: Me
+         }), (0, Ie.jsx)("div", {
+           className: "OnboardingSwatches",
+           role: "radiogroup",
+           "aria-label": Me,
+           children: Pe.map(((ee, Me) => {
+             let {
+               rbg: Pe,
+               index: fe
+             } = ee;
+ ... (247 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L225-L238` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/234.js#L391) · [Before (L225-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/234.js#L225-L238)

```diff
-         if (!ix) return void Yx(null);
-         Gx(!0);
-         const xx = () => {
-           "visible" === document.visibilityState && Gx(!0)
-         };
-         return document.addEventListener("visibilitychange", xx), () => {
-           document.removeEventListener("visibilitychange", xx)
-         }
-       }), [ix, Gx]);
-       const bx = null !== (cx = null === xx || void 0 === xx ? void 0 : xx.endsAt) && void 0 !== cx ? cx : null;
-       (0, rx.useEffect)((() => {
-         if (!ix || null === bx) return;
-         const xx = tx(bx) - Date.now();
-         if (xx <= 0 || xx > Ax.d) return;
+         if (!de || null !== Ne || !De.current) return;
```

#### 11. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L240-L241` → after: `L393-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L393-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/234.js#L393-L396) · [Before (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/234.js#L240-L241)

```diff
-           Gx(!1)
-         }), xx);
+           De.current = !1, me(!1), Xe(ve, {
+             kind: "noAccount"
+           })
+         }), 2e4);
```

#### 12. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L245-L274` → after: `L400-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L400-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/234.js#L400-L509) · [Before (L245-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/234.js#L245-L274)

```diff
-       }), [ix, bx, Gx]);
-       const Mx = null !== xx && null !== Kx && null === hx;
-       (0, rx.useEffect)((() => {
-         if (null === ax || !Mx || ux.current >= ax.seq) return;
-         const xx = () => Fx.current === ax.seq && "landingPage" === Xx.b.get("gameState"),
-           Hx = setTimeout((() => {
-             const Hx = Nx.current,
-               Ox = fx.current;
-             if (null === Hx || null === Ox || !xx()) return;
-             ux.current = ax.seq;
-             const rx = Date.now(),
-               hx = kx(Ox, Kx);
-             if (!(hx || Dx(Ox, {
-                 arrival: ax.kind,
-                 now: rx,
-                 endsAt: Hx.endsAt,
- ... (14 more removed lines; see GitHub link above)
+       }), [de, Ne]), (0, Be.useEffect)((() => {
+         if (null === Ne) return;
+         const ee = ue.current && "hU" === Oe.current && Pe.isLoggedIn();
+         ue.current = !1, be.current = null, "noAccount" === (null === ke || void 0 === ke ? void 0 : ke.kind) && ie(null), ee && Ae(Ne), De.current && (De.current = !1, me(!1), Ve(ee ? Ne : ve))
+       }), [Ne]);
+       const ye = "error" === (null === ke || void 0 === ke ? void 0 : ke.kind) ? ke.message : "noAccount" === (null === ke || void 0 === ke ? void 0 : ke.kind) ? Me("homePage:onboardingNameNoAccount") : null;
+       return {
+         field: (0, Ie.jsxs)("div", {
+           className: "OnboardingNameField",
+           ref: oe,
+           children: [(0, Ie.jsx)("div", {
+             className: "OnboardingSubtitle",
+             children: Me("general:name")
+           }), null === ve && (0, Ie.jsx)(Te.d, {}), null !== ve && (0, Ie.jsxs)("div", {
+             className: "OnboardingNameRow",
+             children: [(0, Ie.jsx)(xe.d, {
+ ... (94 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L276-L384` → after: `L511-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L511-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/234.js#L511-L512) · [Before (L276-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/234.js#L276-L384)

```diff
-       }), [ax, Mx, Kx])
-     }
- 
-     function OH() {
-       const {
-         userContext: xx
-       } = (0, dx.b)(), Hx = (0, Ix.usePurchasesAllowed)(), [Ox, hx] = (0, rx.useState)(bx.i);
-       (0, rx.useEffect)((() => (hx((0, bx.i)()), (0, bx.k)(hx))), []);
-       const cx = (0, Gx.c)(xx);
-       ! function(xx, Hx, Ox) {
-         const [hx, cx] = (0, rx.useState)(0);
-         (0, rx.useEffect)((() => {
-           if (!Hx || null === xx) return;
-           if (null !== Ox) return void(0, Gx.A)(xx, (0, bx.d)());
-           if (null !== (0, Gx.h)(xx)) return;
-           let rx, hx = !1;
- ... (93 more removed lines; see GitHub link above)
+       })
+     }
```

#### 14. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L388-L407` → after: `L516-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/234.js#L516-L517) · [Before (L388-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/234.js#L388-L407)

```diff
-         endsAt: Hx,
-         className: Ox
-       } = xx;
-       return (0, Xx.jsxs)("span", {
-         className: hx()("NewPlayerDealClock", Ox),
-         children: [(0, Xx.jsx)(Sx.e, {
-           name: "hourglass"
-         }), (0, Xx.jsx)(tx.g, {
-           toTime: Hx
-         })]
-       })
-     }
- 
-     function jx(xx) {
-       let {
-         offered: Hx,
- ... (4 more removed lines; see GitHub link above)
+         onFinish: Me,
+         doneRef: Pe
```

#### 15. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L411-L416` → after: `L521-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L521-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/234.js#L521-L532) · [Before (L411-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/234.js#L411-L416)

```diff
-       } = (0, cx.D)(), {
-         pack: Ix
-       } = Hx, jx = (0, ox.d)(Hx.package);
-       return (0, Xx.jsxs)("div", {
-         className: hx()("NewPlayerDealPack", {
-           NewPlayerDealPackHighlight: Kx
+       } = (0, fe.A)(), [Ne, Ue] = (0, Be.useState)(!1), Ke = (0, Be.useRef)(!1), ke = He((() => {
+         Me(Ke.current)
+       })), ie = ee => {
+         Ke.current = ee, Ue(ee), ke.submit()
+       };
+       (0, Be.useEffect)((() => {
+         !ke.busy && Ne && Ue(!1)
+       }), [ke.busy, Ne]);
+       const de = ke.busy ? Ne ? "signIn" : "done" : null,
+         me = ee => ({
+           loading: de === ee,
+           disabled: !ke.ready || null !== de && de !== ee
```

#### 16. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L418-L426` → after: `L534-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L534-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/234.js#L534-L580) · [Before (L418-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/234.js#L418-L426)

```diff
-         children: [(0, Xx.jsxs)("div", {
-           className: "NewPlayerDealPackArt",
-           children: [(0, Xx.jsx)("img", {
-             src: ix.e[Hx.tier],
-             alt: "",
-             draggable: !1
-           }), (0, Xx.jsx)("span", {
-             className: "NewPlayerDealTag",
-             children: Sx("newPlayerDeal:tag")
+         Oe = ke.ready && !ke.busy ? () => {
+           ie(!1)
+         } : null,
+         Re = function() {
+           const ee = "one_screen_signin" === le.c.onboarding_popup_v1 && (0, Ge.isMobileApp)(),
+             [Me, Pe] = (0, Be.useState)(!1),
+             fe = (0, Ze.b)();
+           (0, Be.useEffect)((() => {
+             ee && (0, Ve.g)().then((ee => {
+               fe.current && Pe(ee)
+             }))
+           }), [ee, fe]);
+           const {
+             userContext: Ee,
+             isUserContextUpdating: Ne
+           } = (0, Se.c)(), [Qe, Fe] = (0, Be.useState)(!Ne);
+ ... (31 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L429-L438` → after: `L586-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L586-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/234.js#L586-L601) · [Before (L429-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/234.js#L429-L438)

```diff
-           className: "NewPlayerDealPackText",
-           children: [(0, Xx.jsx)(Dx.b, {
-             className: "NewPlayerDealPackAmount",
-             amount: Ix.gems
-           }), (0, Xx.jsx)("span", {
-             className: "NewPlayerDealSplit",
-             children: Sx("newPlayerDeal:split", {
-               usual: Ix.usualGems.toLocaleString(),
-               bonus: (Ix.gems - Ix.usualGems).toLocaleString()
-             })
+           className: "OnboardingFooter",
+           children: [ve && (0, Ie.jsx)(be, {
+             open: re,
+             onToggle: ne
+           }), Re && ve && (0, Ie.jsx)(ye, {
+             ...me("signIn"),
+             onPress: ue,
+             withIcon: !0
+           }), (0, Ie.jsx)(Qe.o, {
+             className: "OnboardingPrimaryButton",
+             padDefaultFocus: !0,
+             ...me("done"),
+             onClick: () => {
+               ie(!1)
+             },
+             children: Ee("homePage:onboardingDone")
```

#### 18. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L492` → after: `L607-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L607-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/234.js#L607-L655) · [Before (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/234.js#L492)

```diff
-   36064: (xx, Hx, Ox) => {
+   36237: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => Ne
+     });
+     var Be = Pe(2269),
+       fe = Pe(1754);
+     const Ee = new class {
+       constructor() {
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
+       }
+       save(ee, Me) {
+         ee !== this.userContext && this.sendHeld(), this.userContext = ee;
+         for (const [Be, fe] of Me) this.pending.set(Be, fe);
+         if (null !== this.timer) return;
+         const Pe = this.lastSentAt + 1100 - Date.now();
+         Pe <= 0 ? this.send(ee) : (this.timer = setTimeout((() => {
+ ... (33 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L495` → after: `L658-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L658-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/234.js#L658-L660) · [Before (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/234.js#L495)

```diff
-       d: () => dx
+       d: () => ge,
+       g: () => me,
+       h: () => de
```

#### 20. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L497-L517` → after: `L662-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L662-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/234.js#L662-L718) · [Before (L497-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/234.js#L497-L517)

```diff
-     Ox(36060);
-     var rx = Ox(4456),
-       Kx = Ox(1803),
-       hx = Ox(3260),
-       cx = Ox(4447),
-       Jx = Ox(4422),
-       tx = Ox(4454),
-       Sx = Ox(4401),
-       Dx = Ox(1360),
-       ox = Ox(1662),
-       ix = Ox(1289),
-       Xx = Ox(1778),
-       Ix = Ox(1641),
-       jx = Ox(3579),
-       Nx = Ox(3872),
-       Ax = Ox(3825),
- ... (5 more removed lines; see GitHub link above)
+     var Be = Pe(177),
+       fe = Pe(1433),
+       Ee = Pe(1363),
+       Ne = Pe(1276),
+       Qe = Pe(2025);
+     const Fe = {
+       offline: "homePage:onboardingNameNoAccount",
+       outdated: "general:updatedReloading",
+       busy: "homePage:changeNameTooFast",
+       server: "homePage:changeNameFailed"
+     };
+ 
+     function ge(ee) {
+       return Fe[ee]
+     }
+ 
+ ... (41 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L520-L541` → after: `L721-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L721-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/234.js#L721-L733) · [Before (L520-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/234.js#L520-L541)

```diff
-       null !== xx && (0, Ax.m)(xx) || ((0, Kx.reportAnalyticsClick)({
-         id: "store.purchase_done",
-         value: `self:${Hx.pack.packageId}`
-       }), null !== xx && (0, Ax.r)(xx), Fx(Hx.pack.gems))
-     }
- 
-     function Yx(xx, Hx, Ox) {
-       const Kx = (0, Ax.c)(Hx);
-       switch (xx.kind) {
-         case "completed":
-           Wx(Kx, Ox);
-           break;
-         case "pending":
-           hx = xx.intentId, cx = () => {
-             Nx.h.refresh(), Wx(Kx, Ox)
-           }, zx || (zx = !0, Px.listen()), Px.follow(hx, cx);
- ... (6 more removed lines; see GitHub link above)
+       let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const Be = 1 === Me ? 1 : 10 ** (Me - 1),
+         Ee = String(Be + Math.floor(Pe() * (10 ** Me - Be)));
+       return `${ee.slice(0,fe.f-Me)}${Ee}`
+     }
+     const Re = [1, 2, 3, 4];
+     async function ue(ee, Me) {
+       const Pe = await me(ee, Me);
+       if ("taken" !== Pe.outcome) return Pe;
+       for (const Be of Re) {
+         const Pe = Oe(Me, Be),
+           fe = await me(ee, Pe);
+         if ("taken" !== fe.outcome) return fe
```

#### 22. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L594-L611` → after: `L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/234.js#L736) · [Before (L594-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/234.js#L594-L611)

```diff
-         purchaseUnderWay: rx,
-         notice: Kx,
-         needsLogin: ox,
-         buyPack: function(rx, Kx) {
-           (0, Ax.y)("new_player_deal.buy", (0, Tx.d)(rx.arm, xx, Kx.pack.packageId)), null === Sx ? tx(function(xx) {
-             return {
-               sku: xx.pack.packageId,
-               tier: xx.tier,
-               amount: xx.pack.gems,
-               bonusPercent: 0,
-               package: xx.package
-             }
-           }(Kx), null, {
-             followPending: !1
-           }).then((xx => {
-             Yx(xx, Ox, Kx)
- ... (2 more removed lines; see GitHub link above)
+         outcome: "taken"
```

#### 23. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L614-L615` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/234.js#L739) · [Before (L614-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/234.js#L614-L615)

```diff
-   },
-   36060: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/235.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/235.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f)

#### 1. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L4-L44` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/235.js#L4) · [Before (L4-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/235.js#L4-L44)

```diff
-   36111: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => Jx,
-       d: () => hx,
-       g: () => Kx
-     });
-     let rx = "/";
- 
-     function Kx(xx) {
-       rx = xx
-     }
- 
-     function hx() {
-       return rx
-     }
-     let cx = !1;
- ... (25 more removed lines; see GitHub link above)
+   36029: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L50-L51` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/235.js#L10-L16) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/235.js#L50-L51)

```diff
-       l: () => Jx,
-       p: () => Sx
+       k: () => lM,
+       o: () => mM,
+       r: () => RM,
+       v: () => uM,
+       z: () => rM,
+       D: () => XM,
+       F: () => SM
```

#### 3. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L53-L65` → after: `L18-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L18-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/235.js#L18-L364) · [Before (L53-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/235.js#L53-L65)

```diff
-     let rx = null,
-       Kx = null;
- 
-     function hx(xx, Hx) {
-       return rx = xx, Kx = null, Jx(Hx), () => {
-         rx === xx && (rx = null, Kx = null)
-       }
-     }
- 
-     function cx() {
-       return null === Kx ? null : {
-         ...Kx
-       }
+     var Be = Pe(270),
+       fe = Pe(24),
+       Ee = Pe(105),
+       Ne = Pe(1901),
+       Qe = Pe(5406),
+       Fe = Pe(4166),
+       ge = Pe(4169),
+       Ue = Pe(36);
+     const {
+       windows: Ke,
+       target: ke,
+       stepDown: ie,
+       stepUp: de,
+       noGain: me,
+       probe: Oe
+     } = ge.c, Re = 1e3 / 60 * 1.08, ue = 1e3 / 55, Ze = 1e3 / 45, Se = 1e3 / 30 * .92, re = 1e3 / 30 * 1.08;
+ ... (331 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L69-L102` → after: `L368-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L368-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/235.js#L368-L381) · [Before (L69-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/235.js#L69-L102)

```diff
-       var Hx;
-       null !== (Hx = rx) && void 0 !== Hx && Hx(xx) && (Kx = {
-         ...xx
-       })
-     }
- 
-     function tx() {
-       return "undefined" === typeof location ? null : function(xx) {
-         const Hx = new URLSearchParams(xx).get("renderDistanceMax");
-         if (null === Hx || !/^\d{1,2}$/.test(Hx)) return null;
-         const Ox = Number(Hx);
-         return Ox >= 1 && Ox <= 64 ? Ox : null
-       }(location.search)
-     }
- 
-     function Sx(xx, Hx) {
- ... (18 more removed lines; see GitHub link above)
+       return {
+         untilEpochMs: Date.now() + (ee.untilMs - performance.now()),
+         backoffMs: ee.backoffMs,
+         fps: ee.fps
+       }
+     }
+ 
+     function je(ee) {
+       return void 0 === ee || "number" !== typeof ee.fps ? null : {
+         untilMs: performance.now() + (ee.untilEpochMs - Date.now()),
+         backoffMs: ee.backoffMs,
+         fps: ee.fps
+       }
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L105-L109` → after: `L384-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L384-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/235.js#L384-L389) · [Before (L105-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/235.js#L105-L109)

```diff
-     function Kx(xx, Hx) {
-       rx = {
-         conn: xx,
-         reason: Hx
-       }
+     function he() {
+       if (null === se) {
+         const ee = new URLSearchParams(window.location.search).get("msaa");
+         se = fe.d.get("clientEscMenuOptions").antiAliasing && ("0" === ee || "1" !== ee && !(0, Qe.d)("antiAliasing") && (0, Ge.c)())
+       }
+       return se
```

#### 6. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L113-L125` → after: `L393-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L393-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/235.js#L393-L405) · [Before (L113-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/235.js#L113-L125)

```diff
-       var Hx;
-       const Ox = (null === (Hx = rx) || void 0 === Hx ? void 0 : Hx.conn) === xx ? rx.reason : null;
-       return rx = null, Ox
-     }
-   },
-   38403: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => Dx,
-       d: () => tx,
-       h: () => Jx,
-       l: () => Sx
-     });
-     var rx = Ox(2322);
+       const Me = "number" === typeof ee ? Date.now() - ee : -1;
+       return Me >= 0 && Me < We
+     }
+     let eM = null;
+ 
+     function MM() {
+       return eM ??= (0, Ee.getDeviceDefaultPixelScale)(), PM(eM)
+     }
+ 
+     function PM(ee) {
+       const Me = fe.d.get("clientEscMenuOptions");
+       return Me.pixelSmoothing && !(0, Qe.d)("pixelScale") && Me.pixelScale === ee
+     }
```

#### 7. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L131-L135` → after: `L449-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L449-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/235.js#L449-L479) · [Before (L131-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/235.js#L131-L135)

```diff
-       return Kx
-     }
- 
-     function tx() {
-       return hx
+       for (const ee of kM) ee()
+     }
+ 
+     function dM() {
+       return UM ? null : (bM(), null === gM ? (null !== eM || null !== (0, Ee.peekGpuVendor)() ? MM() : PM(1)) ? EM() : null : MM() ? gM.currentStep() : null)
+     }
+ 
+     function mM() {
+       const ee = dM();
+       if (null === ee) return null;
+       const Me = xe(),
+         Pe = Me[Math.min(ee, Me.length - 1)];
+       return Pe === OM() ? null : Pe
+     }
+ 
+     function OM() {
+ ... (15 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L139-L140` → after: `L483-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L483-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/235.js#L483-L578) · [Before (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/235.js#L139-L140)

```diff
-       Kx = xx, hx++, (0, rx.e)();
-       for (const Hx of cx) Hx()
+       return kM.add(ee), () => {
+         kM.delete(ee)
+       }
+     }
+ 
+     function rM(ee, Me, Pe) {
+       var fe;
+       if (null !== gM || UM || (0, Ge.g)()) return;
+       const Ee = (0, le.c)(ee, Me, Pe);
+       null !== Ee && ((0, Ge.h)(Ee.vendor), "" !== Ee.renderer && (0, Be.l)(Ee.vendor, Ee.renderer)), KM = `${ee}:${(null===Ee||void 0===Ee?void 0:Ee.renderer)||(null===Ee||void 0===Ee?void 0:Ee.vendor)||""}`, (null === (fe = pe()) || void 0 === fe ? void 0 : fe.gpu) !== KM && (U … [truncated]
+         gpu: KM
+       }), BM = null), DM(), document.addEventListener("visibilitychange", (() => {
+         if (document.hidden) try {
+           var ee;
+           null === (ee = gM) || void 0 === ee || ee.hidden()
+         } catch (Me) {
+ ... (80 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L144` → after: `L582-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L582-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/235.js#L582-L617) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/235.js#L144)

```diff
-       cx.add(xx)
+       Ue.k.setItem(ze(), {
+         ...pe(),
+         ...ee,
+         gpu: KM
+       })
+     }
+     let nM = 0,
+       AM = 0,
+       aM = 0,
+       oM = !1;
+ 
+     function wM() {
+       nM++
+     }
+ 
+     function JM(ee, Me, Pe) {
+ ... (20 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L147` → after: `L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/235.js#L620) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/235.js#L147)

```diff
-   43586: (xx, Hx, Ox) => {
+   36032: (ee, Me, Pe) => {
```

#### 11. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L149-L150` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/235.js#L622) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/235.js#L149-L150)

```diff
-       d: () => hx,
-       f: () => Kx
+       c: () => Ee
```

#### 12. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L152-L162` → after: `L624-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L624-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/235.js#L624-L649) · [Before (L152-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/235.js#L152-L162)

```diff
-     let rx = {
-       fire: () => {},
-       close: () => {}
-     };
- 
-     function Kx(xx) {
-       rx = xx
-     }
- 
-     function hx() {
-       return rx
+     var Be = Pe(105),
+       fe = Pe(143);
+ 
+     function Ee(ee, Me, Pe) {
+       if ("webgpu" === ee) return Pe ? ((0, Be.seedGpuVendor)(Pe), {
+         vendor: Pe,
+         renderer: ""
+       }) : null;
+       try {
+         const Pe = function(ee, Me) {
+           if ("transferControlToOffscreen" in Me) return "webgl" === ee ? Me.getContext("webgl2") : Me.getContext("webgl");
+           return Me.getContext("webgl2")
+         }(ee, Me);
+         "webgl" === ee && Pe && (0, fe.J)(Pe);
+         const Ee = null === Pe || void 0 === Pe ? void 0 : Pe.getExtension("WEBGL_debug_renderer_info");
+         if (Pe && Ee) {
+ ... (10 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/236.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/236.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0)

#### 1. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L4-L7` → after: `L4-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L4-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/236.js#L4-L29) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/236.js#L4-L7)

```diff
-   36148: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => Kx,
-       e: () => hx
+   36133: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       MAX_BLOCK_ID: () => Be,
+       armourReductionOf: () => Ye,
+       clipSizeOf: () => We,
+       creativeAltNames: () => NM,
+       creativeCategoryOf: () => he,
+       creativeItemCategories: () => Qe,
+       creativeItemCategoryIcons: () => Fe,
+       creativeItemIds: () => se,
+       descriptionOf: () => ye,
+       displayNameOf: () => Ve,
+       dropsNothing: () => He,
+       enchantmentPerksOf: () => ce,
+       gunTypeOf: () => xe,
+       harvestsNullLevelOf: () => qe,
+ ... (10 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L9` → after: `L31-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L31-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/236.js#L31-L51) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/236.js#L9)

```diff
-     var rx = Ox(4764);
+     const Be = 8578,
+       fe = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
+       Ee = "S-$SW$$R&$[H2$)$'$)$4$)$X*$I6$-$%$%$JE1$`E1$%%%$]5$b7$ZI4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$Wa0$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$]W3$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S$$]I($%$M/$+$N-$%$Z$$%$I6$3 … [truncated]
+       Ne = "Crafting Table|Cauldron|Sign|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|Cooked Lamb|Gold Watermelon Stag Antlers|Bear Fur|Cave Golem Eye|Frost Golem Eye|Draugr Knight Heart|Fur B … [truncated]
+       Qe = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
+       Fe = {
+         building: "Stone Bricks",
+         colours: "Magenta Wool",
+         nature: "Grass Block",
+         decoration: "Lantern",
+         utility: "Workbench",
+         tools: "Iron Pickaxe",
+         combat: "Iron Sword",
+         food: "Apple",
+         mobs: "Pig Spawn Orb",
+         materials: "Iron Bar",
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L11-L20` → after: `L53-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L53-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/236.js#L53-L67) · [Before (L11-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/236.js#L11-L20)

```diff
-     function Kx() {
-       if ("undefined" === typeof BroadcastChannel) return null;
-       const xx = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
-       try {
-         const Hx = new BroadcastChannel(rx.o);
-         Hx.postMessage({
-           stored: xx
-         }), Hx.close()
-       } catch {
-         return null
+     function ke(ee) {
+       let Me = null;
+       return Pe => {
+         var Be;
+         return Me ??= (0, Ue.z)(ee, 10118), null !== (Be = Me[Pe]) && void 0 !== Be ? Be : 0
+       }
+     }
+ 
+     function ie(ee, Me, Pe) {
+       const Be = ke(ee);
+       let fe = null,
+         Ee = [];
+       return ee => {
+         const Ne = Be(ee);
+         if (0 !== Ne) return null === fe && (fe = Me.split(Ue.r), Ee = new Array(fe.length)), Ee[Ne - 1] ??= Pe(fe[Ne - 1])
```

#### 4. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L26-L27` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/236.js#L76) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/236.js#L26-L27)

```diff
-       const Hx = "object" === typeof xx && null !== xx ? xx.stored : null;
-       return "string" === typeof Hx ? Hx : null
+       return ee === Ue.g ? null : (0, Ue.B)(ee)
```

#### 5. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L29-L47` → after: `L78-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L78-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/236.js#L78-L108) · [Before (L29-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/236.js#L29-L47)

```diff
-   },
-   36141: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => cx,
-       e: () => Kx,
-       i: () => hx
-     });
-     var rx = Ox(4764);
-     async function Kx(xx, Hx, Ox) {
-       let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
-       const hx = cx(await xx.getItem(rx.i, Hx));
-       if (null === hx || Kx()) return null;
-       const Jx = await xx.getItem(rx.m, Hx);
-       return Kx() ? null : (await async function(xx) {
-         await Promise.all([xx.removeItem(rx.i), xx.removeItem(rx.m)])
-       }(xx).catch(Ox), {
- ... (3 more removed lines; see GitHub link above)
+     const Oe = ie("T$$#&#$T'#$F$#$$%$B#$>#$##=$$1$.)$*#$(&$)#)$N$#$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$+##$&#$$%$*/$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$T$&$($$$*$(#$$1$$1$$1$$1$$1$$1$$)$$)$$)$$)$$)$*)$N2#$.($$1$$)$T$$$,#$4#$)##$V'#$)#[$$+#$#$($$'#%$&$$N)*$4#$ … [truncated]
+       Re = ie("$J$#$&$$F&$23$$J$$$A$$c$$,^'$&H2$$'$$'$$0$*9$$R$#49$$($$&$$%$$$#,C(##$$#$&U)#$#$$($B+#2R$$1#7$%#+$6#$$)$J$O$#*-$1#M1$$a$$&'#%$&)$$4$.&$(;$*%$$$$$#$$#$,Z/$$T&$&V$$$Z-$###$%/V$O$$&2$*5#X$#$V%.$&2$&#$*&$$5$$E$#c2R1$&$$cc$c]$$$R%$*G=$]/=$2:$J5-$b*#G$$,@#%$+##$#4+#+##$+ … [truncated]
+       ue = new Map,
+       Ze = new Map;
+     let Se = -1;
+ 
+     function re(ee, Me, Pe) {
+       Se !== (0, ge.j)() && (Se = (0, ge.j)(), ue.clear(), Ze.clear());
+       let Be = ee.get(Me);
+       return void 0 === Be && (Be = Pe(), void 0 !== Be && ee.set(Me, Be)), Be
+     }
+     const Ie = ie("_$EO+###Y$#b'#%$=%/#I'%##7%))+%[%(#%9##%)(#%9(#%?(I$%'('%%('%%('%%('%#(%%%('%%('%%('%#(%%%('%#('%%('%%('%%('%%('%#(%%#(%%#(%%%('%#(%%%(#%I%##%%)M&%A)A%A)b&%b&(Q.%)(#%)(W%%#(1%#(-%#(#%#(Q$%#(G(%/(#%1('%I%$O&%+$+&3(-$%%+$+&3(-$%%+$+&3(-$%%+$+&3(-$?&#%#$3(-$+&#%#$ … [truncated]
+       De = ie("J,##O$##$#%/$#%/$#%/$-%9$1%#$)%A$#%b&$1%-$[+%S%$%%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%9$M2#+%-$#%/$#%/$#%/$#%%$-&/$-%+$9%3$-%E$$b%%I%$A%#$%%=$b(&-$-&#%/$#%/$#%/$#%%$-&)%'$-%#$7%M'$E+%#$%%#$?%K)$5%#$-&#%%$#%+$#%/$#%/$#%/$#%%$-&Q$%#$-& … [truncated]
+       be = ie(".K^+#%#%#%#%#%#%#%#%%%#%#%#%%%#%#%#", "30|20|16|1|2|5|7|12|8|100|21|24|22|75", Number),
+       ve = ie("&DP+#####%####################$#%#,#%#####,%&#)#,#.#%#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1$HD$'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$1'#*# … [truncated]
+       ne = ie(">K^+#%#)$)%9$", "none|sniper", de),
+ ... (15 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L51-L53` → after: `L112-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L112-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/236.js#L112-L116) · [Before (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/236.js#L51-L53)

```diff
-       return (0, rx.v)() ? Promise.resolve(null) : Kx(xx, !1, (xx => {
-         console.error("Error removing temporary texture pack: ", xx)
-       }), rx.v)
+       const Me = Re(ee);
+       return null !== Me ? Me : re(Ze, ee, (() => {
+         var Me;
+         return null !== (Me = (0, Ue.D)(Ve(ee))) && void 0 !== Me ? Me : void 0
+       }))
```

#### 7. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L57-L59` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/236.js#L120) · [Before (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/236.js#L57-L59)

```diff
-       if ("object" !== typeof xx || null === xx) return null;
-       const Hx = xx.metaData;
-       return "object" !== typeof Hx || null === Hx || "string" !== typeof Hx.id ? null : xx
+       return Ie(ee)
```

#### 8. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L61-L62` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/236.js#L122) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/236.js#L61-L62)

```diff
-   },
-   56010: (xx, Hx, Ox) => {
+ 
```

#### 9. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L64` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/236.js#L124) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/236.js#L64)

```diff
-       return null === xx.gameSource ? "player" : "customGame"
+       return De(ee)
```

#### 10. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L75` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/236.js#L128) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/236.js#L75)

```diff
-       return "" === xx || "string" === typeof xx && Kx.test(xx)
+       return be(ee)
```

#### 11. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L79-L82` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/236.js#L132) · [Before (L79-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/236.js#L79-L82)

```diff
-       return "object" === typeof xx && null !== xx && ("earth" === xx.type || Object.entries(xx).every((xx => {
-         let [Hx, Ox] = xx;
-         return "type" === Hx || hx(Ox)
-       })))
+       return ve(ee)
```

#### 12. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L92-L110` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/236.js#L136) · [Before (L92-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/236.js#L92-L110)

```diff
-       var Hx, Ox;
-       if (xx.includes("\\") || Jx.test(xx)) return !0;
-       const rx = [...xx.matchAll(tx)];
-       return rx.length !== (null !== (Hx = null === (Ox = xx.match(Sx)) || void 0 === Ox ? void 0 : Ox.length) && void 0 !== Hx ? Hx : 0) || !rx.every((xx => {
-         var Hx, Ox, rx;
-         let {
-           groups: Kx
-         } = xx;
-         return function(xx) {
-           try {
-             return Dx.every((Hx => {
-               const Ox = new URL(xx, Hx);
-               return "data:" === Ox.protocol || ox.has(Ox.origin) || ix.has(Ox.href)
-             }))
-           } catch {
-             return !1
- ... (3 more removed lines; see GitHub link above)
+       return ne(ee)
```

#### 13. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L114-L117` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/236.js#L140) · [Before (L114-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/236.js#L114-L117)

```diff
-       var Hx, Ox, rx, Kx, Jx, tx, Sx;
-       const Dx = [...Object.values(null !== (Hx = xx.textureOverrides) && void 0 !== Hx ? Hx : {}), ...Object.values(null !== (Ox = xx.modelOverrides) && void 0 !== Ox ? Ox : {})],
-         ox = [...Object.values(null !== (rx = null === (Kx = xx.customCss) || void 0 === Kx ? void 0 : Kx.fontFaces) && void 0 !== rx ? rx : {}), ...Object.values(null !== (Jx = null === (tx = xx.customCss) || void 0 === tx ? void 0 : tx.classStyles) && void 0 !== Jx ? Jx : {})]. … [truncated]
-       return !Dx.every(hx) || !Object.values(null !== (Sx = xx.skyBoxes) && void 0 !== Sx ? Sx : {}).every(cx) || ox.some((xx => "string" === typeof xx && Xx(xx)))
+       return Ae(ee)
```

#### 14. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L120-L137` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/236.js#L143-L144) · [Before (L120-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/236.js#L120-L137)

```diff
-     function jx(xx, Hx) {
-       if (null === xx || "player" === Hx || !Ix(xx)) return xx;
-       const Ox = {
-         ...xx
-       };
-       return xx.textureOverrides && (Ox.textureOverrides = Ax(xx.textureOverrides, hx, "texture")), xx.modelOverrides && (Ox.modelOverrides = Ax(xx.modelOverrides, hx, "model")), xx.skyBoxes && (Ox.skyBoxes = Ax(xx.skyBoxes, cx, "sky")), xx.customCss && (Ox.customCss = function(x … [truncated]
-         const Hx = xx => Ax(xx, (xx => "string" === typeof xx && !Xx(xx)), "CSS"),
-           {
-             fontFaces: Ox,
-             classStyles: rx
-           } = Nx(xx) ? xx : {},
-           Kx = {};
-         for (const [hx, cx] of Object.entries(Nx(rx) ? rx : {})) Kx[hx] = Hx(cx);
-         return {
-           fontFaces: (Array.isArray(Ox) ? Ox : []).map(Hx),
-           classStyles: Kx
- ... (2 more removed lines; see GitHub link above)
+     function He(ee) {
+       return 0 !== oe(ee)
```

#### 15. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L141` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/236.js#L148) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/236.js#L141)

```diff
-       return "object" === typeof xx && null !== xx && !Array.isArray(xx)
+       return we(ee)
```

#### 16. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L144-L160` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/236.js#L151-L152) · [Before (L144-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/236.js#L144-L160)

```diff
-     function Ax(xx, Hx, Ox) {
-       const rx = Object.entries(Nx(xx) ? xx : {}),
-         Kx = rx.filter((xx => {
-           let [, Ox] = xx;
-           return !Hx(Ox)
-         }));
-       if (Kx.length > 0) {
-         const xx = Kx.map((xx => {
-           let [Hx] = xx;
-           return Hx
-         }));
-         console.warn(`Ignoring a custom game texture pack's ${Ox} files that name another site: ${xx.join(", ")}`)
-       }
-       return Object.fromEntries(rx.filter((xx => {
-         let [, Ox] = xx;
-         return Hx(Ox)
- ... (1 more removed lines; see GitHub link above)
+     function ze(ee) {
+       return 0 !== ae(ee)
```

#### 17. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L162-L401` → after: `L154-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L154-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/236.js#L154-L159) · [Before (L162-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/236.js#L162-L401)

```diff
-   },
-   56018: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => Ix,
-       c: () => Tx,
-       d: () => fx
-     });
-     var rx = Ox(1235),
-       Kx = Ox(2578),
-       hx = Ox(4754),
-       cx = Ox(4764),
-       Jx = Ox(36148),
-       tx = Ox(36141),
-       Sx = Ox(56010),
-       Dx = Ox(43594),
-       ox = Ox(43573),
- ... (224 more removed lines; see GitHub link above)
+ 
+     function pe(ee) {
+       const Me = Je(ee);
+       if (void 0 === Me || Me.startsWith(Ue.n)) return null === Me || void 0 === Me ? void 0 : Me.slice(Ue.n.length);
+       const Pe = (0, ge.h)(ee);
+       return void 0 === Pe ? void 0 : `${Pe}${Ue.r}${Me}`
```

#### 18. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L403-L415` → after: `L161-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L161-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/236.js#L161-L174) · [Before (L403-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/236.js#L403-L415)

```diff
-     async function jx(xx, Hx, Ox) {
-       const rx = (0, tx.d)(await Ox.fetchPack(Hx));
-       if (null !== rx) return {
-         pack: rx,
-         key: Hx
-       };
-       const Kx = await Ox.packKey(xx);
-       if (null === Kx) return null;
-       const hx = (0, tx.d)(await Ox.fetchPack(Kx));
-       if (null === hx) throw new Error(`no texture pack at ${Kx}`);
-       return {
-         pack: hx,
-         key: Kx
+ 
+     function ce(ee) {
+       var Me;
+       return null !== (Me = Xe(ee)) && void 0 !== Me ? Me : Ke
+     }
+     let je = null;
+ 
+     function se() {
+       if (null === je) {
+         const ee = [],
+           Me = new Ue.s(fe);
+         let Pe = 0;
+         for (; !Me.done;) Pe += (0, Ue.G)(Me.next()), ee.push(Pe);
+         je = Object.freeze(ee)
```

#### 19. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L420` → after: `L180-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L180-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/236.js#L180-L185) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/236.js#L420)

```diff
-       return null === xx || xx.metaData.id === Kx.c
+       return le(ee)
+     }
+ 
+     function te(ee, Me) {
+       var Pe;
+       return 0 !== ((null !== (Pe = Ge(ee)) && void 0 !== Pe ? Pe : 0) & Me)
```

#### 20. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L424-L425` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/236.js#L189) · [Before (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/236.js#L424-L425)

```diff
-       const Hx = (0, tx.d)(xx);
-       return Nx(Hx) ? null : Hx
+       return te(ee, Ue.c.OnlyInSearch)
```

#### 21. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L427-L433` → after: `L191-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L191-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/236.js#L191-L193) · [Before (L427-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/236.js#L427-L433)

```diff
-     async function fx(xx) {
-       let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hx.d;
-       if (null === xx.pack) return null;
-       const {
-         packAssets: rx
-       } = await Promise.all([Ox.e(238), Ox.e(54)]).then((() => Ox(65689)));
-       return rx(xx, Hx)
+ 
+     function MM(ee) {
+       return te(ee, Ue.c.OnlyInCategory)
```

#### 22. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L437-L442` → after: `L197-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L197-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/236.js#L197-L225) · [Before (L437-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/236.js#L437-L442)

```diff
-       const Hx = (0, cx.z)();
-       return null === Hx ? () => {} : (Hx.onmessage = Hx => {
-         xx.readPlayerPack((0, Jx.e)(Hx.data))
-       }, () => {
-         Hx.close()
-       })
+       return te(ee, Ue.c.DevOnly)
+     }
+ 
+     function BM(ee) {
+       return !te(ee, Ue.c.HiddenByDefault) && void 0
+     }
+ 
+     function fM(ee, Me, Pe, Be) {
+       var fe;
+       const Ee = null !== (fe = Ge(ee)) && void 0 !== fe ? fe : 0;
+       return 0 !== (Ee & Ue.c.DisabledInPublicLobbies) && Me || 0 !== (Ee & Ue.c.DisabledInProduction) && !0 || !Pe || !Be && 0 !== (Ee & Ue.c.DevOnly)
+     }
+     let EM = null;
+ 
+     function NM() {
+       if (null === EM) {
+ ... (13 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/237.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/237.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3)

#### 1. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4` → after: `L4-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/237.js#L4-L71) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/237.js#L4)

```diff
-   36153: (xx, Hx, Ox) => {
+   41979: (ee, Me, Pe) => {
+     var Be = {
+       "./breach-zero-uncaught.webp": 41987,
+       "./breach-zero.webp": 41993,
+       "./brood-father-uncaught.webp": 41998,
+       "./brood-father.webp": 42003,
+       "./carousel-uncaught.webp": 42009,
+       "./carousel.webp": 42012,
+       "./deadlock-uncaught.webp": 42016,
+       "./deadlock.webp": 42018,
+       "./doom-warlord-uncaught.webp": 42025,
+       "./doom-warlord.webp": 42034,
+       "./frost-revenant-uncaught.webp": 42042,
+       "./frost-revenant.webp": 42046,
+       "./hollow-choir-uncaught.webp": 42049,
+       "./hollow-choir.webp": 42052,
+ ... (52 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6-L9` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/237.js#L73) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/237.js#L6-L9)

```diff
-       packDisplayName: () => jx,
-       packModelMessage: () => Nx,
-       packModelSummary: () => fx,
-       refusedPackModels: () => Ax
+       default: () => UP
```

#### 3. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L11-L38` → after: `L75-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L75-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/237.js#L75-L230) · [Before (L11-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/237.js#L11-L38)

```diff
-     var rx = Ox(36157),
-       Kx = Ox(36164);
-     const hx = "DRACO",
-       cx = 0,
-       Jx = 1,
-       tx = 0,
-       Sx = 1,
-       Dx = 32768;
- 
-     function ox(xx) {
-       const Hx = new DataView(xx.buffer, xx.byteOffset, xx.byteLength);
-       let Ox = 0;
-       const rx = () => {
-           if (Ox >= xx.byteLength) throw new RangeError("past the stream");
-           return xx[Ox++]
-         },
- ... (12 more removed lines; see GitHub link above)
+     var Be = Pe(59);
+     var fe = Pe(24),
+       Ee = Pe(2256),
+       Ne = Pe(26),
+       Qe = Pe(3547),
+       Fe = Pe(1251),
+       ge = Pe.n(Fe),
+       Ue = Pe(1697),
+       Ke = Pe(1355),
+       ke = Pe(5522),
+       ie = Pe(1602),
+       de = Pe(1702),
+       me = Pe(2261),
+       Oe = Pe(1617),
+       Re = Pe(2242),
+       ue = Pe(2306),
+ ... (140 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L40-L60` → after: `L232-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L232-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/237.js#L232-L283) · [Before (L40-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/237.js#L40-L60)

```diff
-       try {
-         for (let xx = 0; xx < hx.length; xx++)
-           if (rx() !== hx.charCodeAt(xx)) return null;
-         const Hx = rx(),
-           ix = rx(),
-           Xx = rx(),
-           Ix = rx(),
-           jx = rx() | rx() << 8;
-         if (2 !== Hx) return null;
-         0 !== (jx & Dx) && function(xx, Hx, Ox) {
-           const rx = () => {
-               Hx(Ox())
-             },
-             Kx = () => {
-               let Ox = 1,
-                 Kx = !0;
- ... (5 more removed lines; see GitHub link above)
+         const Me = Je.exec(ee);
+         return null === Me ? {
+           lore: ee,
+           droppedBy: null
+         } : {
+           lore: "" === Me[1] ? void 0 : Me[1],
+           droppedBy: Me[2]
+         }
+       }(null === Ne || void 0 === Ne ? void 0 : Ne.description);
+       return (0, be.jsxs)("div", {
+         className: "BoardChipTooltip",
+         children: [(0, be.jsxs)("div", {
+           className: "BoardChipTooltipHeader",
+           children: [(0, be.jsx)("span", {
+             className: "BoardChipTooltipIcon",
+             children: (0, be.jsx)(ae, {
+ ... (36 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L62-L77` → after: `L285-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L285-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/237.js#L285-L676) · [Before (L62-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/237.js#L62-L77)

```diff
-             },
-             hx = xx();
-           for (let cx = 0; cx < hx; cx++) xx(), Kx();
-           Kx()
-         }(ox, (Hx => {
-           if (Ox + Hx > xx.byteLength) throw new RangeError("past the stream");
-           Ox += Hx
-         }), rx);
-         const Nx = ix < 2 ? Kx : ox;
-         if (Xx === cx) return {
-           faces: 0,
-           vertices: Kx(),
-           minor: ix
-         };
-         if (Xx !== Jx) return null;
-         if (Ix === tx) {
+             })
+           })]
+         })]
+       })
+     }
+ 
+     function le(ee) {
+       let {
+         icon: Me,
+         name: Pe,
+         selected: Be,
+         locked: fe,
+         className: Ee,
+         buttonRef: Ne,
+         onSelect: Qe,
+         children: Fe
+ ... (376 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L79-L81` → after: `L678-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L678-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/237.js#L678-L679) · [Before (L79-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/237.js#L79-L81)

```diff
-             faces: Nx(),
-             vertices: Nx(),
-             minor: ix
+             board: UM(KM(ee, Me.loadoutPerkCost), Pe),
+             notice: kM(Ne ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", Ee)
```

#### 7. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L84-L86` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/237.js#L682) · [Before (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/237.js#L84-L86)

```diff
-         if (Ix !== Sx) return null;
-         rx(), ix < 2 && ox();
-         const Ax = ox();
+         if ("loadoutUpgrade" === Pe || !Be || "loadoutEquip" === Pe === fe || !fe && Ne) return null;
```

#### 8. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L88-L90` → after: `L684-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L684-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/237.js#L684-L688) · [Before (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/237.js#L88-L90)

```diff
-           faces: ox(),
-           vertices: Ax,
-           minor: ix
+           board: UM(ee, {
+             ...Me,
+             loadoutPerkEquipped: !fe
+           }),
+           notice: kM(fe ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", Ee)
```

#### 9. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L92-L93` → after: `L690-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L690-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/237.js#L690-L711) · [Before (L92-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/237.js#L92-L93)

```diff
-       } catch {
-         return null
+       }(ee, Be, Me) : null
+     }
+ 
+     function QM(ee, Me, Pe, Be) {
+       const fe = Pe.loadoutOptionOwnedTier,
+         Ee = Pe.loadoutOptionName;
+       if ("loadoutEquip" === Be) return 0 === fe ? null : {
+         board: gM(ee, Me, Pe.loadoutOptionId, null),
+         notice: kM("loadoutNoticeEquipped", Ee)
+       };
+       const Ne = "loadoutUnlock" === Be;
+       if (Ne && 0 !== fe || "loadoutUpgrade" === Be && (0 === fe || fe >= Pe.loadoutOptionTiers.length) || "loadoutUnequip" === Be) return null;
+       const Qe = Pe.loadoutOptionTiers[fe].loadoutTierCost;
+       if (!PM(ee, Qe)) return null;
+       const Fe = {
+           ...Pe,
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L97-L100` → after: `L715-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L715-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/237.js#L715-L802) · [Before (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/237.js#L97-L100)

```diff
-     function ix(xx, Hx, Ox) {
-       var rx, Kx;
-       if (null === (rx = null === (Kx = xx.extensionsUsed) || void 0 === Kx ? void 0 : Kx.includes("KHR_draco_mesh_compression")) || void 0 === rx || !rx) return null;
-       for (const jx of null !== (hx = xx.meshes) && void 0 !== hx ? hx : []) {
+     function FM(ee, Me, Pe, Be) {
+       const fe = Pe.loadoutOptionOwnedTier > 0,
+         Ee = Pe.loadoutOptionName;
+       if ("loadoutEquip" === Be && fe) return {
+         board: gM(ee, Me, Pe.loadoutOptionId, null),
+         notice: kM("loadoutNoticeEquipped", Ee)
+       };
+       const Ne = Pe.loadoutOptionTiers[0].loadoutTierCost;
+       return "loadoutUnlock" !== Be || fe || !PM(ee, Ne) ? null : {
+         board: gM(KM(ee, Ne), Me, Pe.loadoutOptionId, {
+           ...Pe,
+           loadoutOptionOwnedTier: 1
+         }),
+         notice: kM("loadoutNoticeUnlocked", Ee)
+       }
+     }
+ ... (72 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L102-L115` → after: `L804-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L804-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/237.js#L804-L845) · [Before (L102-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/237.js#L102-L115)

```diff
-         for (const rx of jx.primitives) {
-           var cx, Jx, tx, Sx, Dx, ix;
-           const Kx = null === (cx = rx.extensions) || void 0 === cx ? void 0 : cx.KHR_draco_mesh_compression;
-           if ("object" !== typeof Kx || null === Kx) continue;
-           const hx = null === (Jx = xx.bufferViews) || void 0 === Jx ? void 0 : Jx[Kx.bufferView];
-           if (null === Hx || void 0 === hx) return Xx;
-           const jx = null !== (tx = hx.byteOffset) && void 0 !== tx ? tx : 0,
-             Nx = ox(Hx.subarray(jx, jx + hx.byteLength));
-           if (null === Nx && !Ox) continue;
-           const Ax = null !== (Sx = xx.accessors) && void 0 !== Sx ? Sx : [],
-             fx = null === (Dx = Ax[rx.attributes.POSITION]) || void 0 === Dx ? void 0 : Dx.count,
-             Tx = void 0 === rx.indices ? 0 : null === (ix = Ax[rx.indices]) || void 0 === ix ? void 0 : ix.count;
-           if (null === Nx || void 0 === fx || void 0 === Tx || 3 * Nx.faces !== Tx || Nx.vertices > fx) return Xx;
-           if (Ox && Nx.minor < 2) return Ix
+         const Me = ee.loadoutPerks;
+         return (null !== (Pe = Me.find((ee => ee.loadoutPerkEquipped))) && void 0 !== Pe ? Pe : Me[0]).loadoutPerkId
+       }
+       return fM(ee, Me).loadoutSlotEquippedId
+     }
+     const OM = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
+     var RM = Pe(39368),
+       uM = Pe(1442);
+     const ZM = {
+         loadoutPrimary: `${ve}:loadoutSlotPrimary`,
+         loadoutSecondary: `${ve}:loadoutSlotSecondary`,
+         loadoutOffensive: `${ve}:loadoutSlotOffensive`,
+         loadoutSelfHelp: `${ve}:loadoutSlotSelfHelp`,
+         loadoutArmour: `${ve}:loadoutSlotArmour`,
+         loadoutPerks: `${ve}:loadoutSlotPerks`
+       },
+ ... (26 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L118` → after: `L848-L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L848-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/237.js#L848-L1001) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/237.js#L118)

```diff
-       return null
+       const Be = fM(ee, Me.loadoutTargetSection),
+         fe = Be.loadoutSlotOptions.find((ee => ee.loadoutOptionId === Pe));
+       return {
+         name: fe.loadoutOptionName,
+         owned: fe.loadoutOptionOwnedTier > 0,
+         equipped: Be.loadoutSlotEquippedId === Pe
+       }
+     }
+ 
+     function bM(ee, Me, Pe, Be) {
+       const [fe, Ee] = ee(`${ve}:${Me}`, {
+         [Pe]: "\x01"
+       }).split("\x01");
+       return (0, be.jsxs)(be.Fragment, {
+         children: [fe, (0, be.jsx)("span", {
+           className: "LoadoutWalkthroughName",
+ ... (138 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L125` → after: `L1006-L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L1006-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/237.js#L1006-L1065) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/237.js#L125)

```diff
-       return null !== (Hx = xx.name) && void 0 !== Hx ? Hx : xx.fromFolderName || xx.id
+       let {
+         option: Pe
+       } = ee;
+       const {
+         t: Be
+       } = (0, Ke.A)(), fe = Pe.loadoutOptionTiers, Ee = null === (Me = fe[0]) || void 0 === Me ? void 0 : Me.loadoutTierStats.map((ee => ee.loadoutStatKind));
+       if (!Ee || 0 === Ee.length) return null;
+       const Ne = Pe.loadoutOptionOwnedTier,
+         Qe = (ee, Me) => {
+           var Pe;
+           return null === (Pe = fe[ee]) || void 0 === Pe ? void 0 : Pe.loadoutTierStats.find((ee => ee.loadoutStatKind === Me))
+         };
+       return (0, be.jsxs)("table", {
+         className: "LoadoutTierTable",
+         children: [(0, be.jsx)("thead", {
+           children: (0, be.jsxs)("tr", {
+ ... (44 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L128-L129` → after: `L1068-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L1068-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/237.js#L1068-L1120) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/237.js#L128-L129)

```diff
-     function Nx(xx, Hx, Ox) {
-       return `Texture pack "${xx}": model "${Hx}" was not loaded because it ${Ox}. The default model is used instead.`
+     function XM(ee) {
+       let {
+         view: Me,
+         controller: Pe,
+         slot: Be,
+         option: fe
+       } = ee;
+       const {
+         t: Ee
+       } = (0, Ke.A)(), Ne = Me.loadout, Qe = fe.loadoutOptionOwnedTier, Fe = fe.loadoutOptionTiers.length, ge = Be.loadoutSlotEquippedId === fe.loadoutOptionId, Ue = Qe < Fe ? fe.loadoutOptionTiers[Qe].loadoutTierCost : null, ke = null !== Ue && PM(Ne, Ue), ie = fe.loadoutOptionI … [truncated]
+       return (0, be.jsxs)(be.Fragment, {
+         children: [(0, be.jsx)(GM, {
+           icon: fe.loadoutOptionIcon,
+           name: fe.loadoutOptionName,
+           status: 0 === Qe ? Ee(`${ve}:loadoutLocked`) : Fe > 1 ? Ee(`${ve}:loadoutTier`, {
+             tier: (0, te.N)(Qe)
+ ... (37 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L132` → after: `L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/237.js#L1123) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/237.js#L132)

```diff
-     function Ax(xx, Hx, Ox) {
+     function lM(ee) {
```

#### 16. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L134-L146` → after: `L1125-L1397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L1125-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/237.js#L1125-L1397) · [Before (L134-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/237.js#L134-L146)

```diff
-         strictDraco: hx = !1
-       } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-       const cx = {};
-       for (const [Jx, tx] of Object.entries(Hx)) {
-         let Hx;
-         if (tx.startsWith("data:")) try {
-           const xx = new Uint8Array((0, Kx.r)(tx));
-           if (Hx = (0, rx.b)(xx), null === Hx) {
-             const {
-               json: Ox,
-               bin: rx
-             } = (0, Kx.B)(xx);
-             Hx = ix(Ox, rx, hx)
+         view: Me,
+         controller: Pe,
+         perk: Be
+       } = ee;
+       const {
+         t: fe
+       } = (0, Ke.A)(), Ee = Me.loadout, Ne = EM(Ee), Qe = Be.loadoutPerkId, Fe = IM();
+       return (0, be.jsxs)(be.Fragment, {
+         children: [(0, be.jsx)(GM, {
+           icon: Be.loadoutPerkIcon,
+           name: Be.loadoutPerkName,
+           status: Be.loadoutPerkOwned ? null : fe(`${ve}:loadoutLocked`),
+           locked: !Be.loadoutPerkOwned,
+           equipped: Be.loadoutPerkEquipped
+         }), (0, be.jsx)("p", {
+           className: "BoardDescription",
+ ... (257 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L148-L151` → after: `L1399-L1517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R1399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L1399-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/237.js#L1399-L1517) · [Before (L148-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/237.js#L148-L151)

```diff
-         } catch {
-           Hx = "is not a binary glTF 2.0 file"
-         } else Hx = "loads data from outside the file";
-         Hx && (cx[Jx] = Hx, Ox && console.warn(Nx(xx, Jx, Hx)))
+         }, ee.loadoutPerkId)))
+       });
+       const Ee = fM(Be, Me.slot);
+       return (0, be.jsx)("div", {
+         className: "BoardTiles",
+         children: Ee.loadoutSlotOptions.map((ee => (0, be.jsx)(CM, {
+           icon: ee.loadoutOptionIcon,
+           name: ee.loadoutOptionName,
+           selected: Me.selectedId === ee.loadoutOptionId,
+           equipped: Ee.loadoutSlotEquippedId === ee.loadoutOptionId,
+           locked: 0 === ee.loadoutOptionOwnedTier,
+           ownedTier: ee.loadoutOptionOwnedTier,
+           tiers: ee.loadoutOptionTiers.length,
+           buttonRef: fe("ki", ee.loadoutOptionId),
+           onSelect: () => {
+             Pe.select(ee.loadoutOptionId)
+ ... (103 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L157-L161` → after: `L1522-L1885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L1522-L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/237.js#L1522-L1885) · [Before (L157-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/237.js#L157-L161)

```diff
-       const Ox = Object.keys(Hx);
-       if (0 === Ox.length) return null;
-       if (1 === Ox.length) return Nx(xx, Ox[0], Hx[Ox[0]]);
-       const rx = Ox.map((xx => `"${xx}" ${Hx[xx]}`)).join("; ");
-       return `Texture pack "${xx}": ${Ox.length} models were not loaded (${rx}). The default models are used instead.`
+       return {
+         locatorNoticeKey: ee,
+         locatorNoticeRefused: !1,
+         locatorNoticeName: Me
+       }
+     }
+     const zM = "containmentLocatorView";
+     class pM extends MM {
+       constructor(ee, Me, Pe, Be) {
+         super(ee, Me, Pe, Be, "locator", xM), this.snapshot = this.buildSnapshot()
+       }
+       messageOpens(ee) {
+         return ee.locatorMessageOpens
+       }
+       messageNotice(ee) {
+         return ee.locatorNotice
+ ... (348 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/238.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/238.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf)

#### 1. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L4)

```diff
-   36157: (xx, Hx, Ox) => {
+   36164: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6-L8` → after: `L6-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L6-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L6-L184) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L6-L8)

```diff
-       b: () => Qx,
-       d: () => Mx,
-       f: () => bx
+       e: () => fe,
+       h: () => Ne,
+       i: () => Ee
+     });
+     var Be = Pe(59);
+     const fe = new class {
+       constructor() {
+         this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
+       }
+       getInFlight(ee) {
+         var Me;
+         return null !== (Me = this.inFlight.get(ee)) && void 0 !== Me ? Me : 0
+       }
+       setInFlight(ee, Me) {
+         this.getInFlight(ee) !== Me && (this.inFlight.set(ee, Me), this.notify())
+       }
+ ... (163 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L10` → after: `L186-L4778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L186-L4778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L186-L4778) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L10)

```diff
-     var rx = Ox(36164);
+     const Be = "ore sell",
+       fe = "lumber ",
+       Ee = "farm ",
+       Ne = ["market", "demolition", "mining", "woodcutting", "farming"],
+       Qe = "tutorial ";
+     var Fe = Pe(59),
+       ge = Pe(26),
+       Ue = Pe(41147),
+       Ke = Pe(41259),
+       ke = Pe(3551),
+       ie = Pe(3547),
+       de = Pe(42127),
+       me = Pe(4545);
+     const Oe = "greenvilleBackpackView";
+     class Re {
+       constructor(ee, Me) {
+ ... (4577 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L12-L21` → after: `L4780-L4783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR4780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L4780-L4783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L4780-L4783) · [Before (L12-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L12-L21)

```diff
-         fileBytes: 4194304,
-         vertices: 65535,
-         indices: 196608,
-         accessorElements: 196608,
-         primitives: 64,
-         nodes: 128,
-         meshes: 64,
-         materials: 8,
-         images: 8,
-         imageSide: 1024
+         origin: 1562 * Sf,
+         size: 13 * Sf,
+         SM: 0,
+         rM: 5 * Sf
```

#### 5. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L24-L34` → after: `L4959-L5030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR4959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L4959-L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L4959-L5030) · [Before (L24-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L24-L34)

```diff
-         items: 1024,
-         perFile: 1024,
-         surfaces: 256,
-         few: 64,
-         bounds: 16,
-         attributeMembers: 32
-       },
-       cx = 1048576,
-       Jx = "is not a binary glTF 2.0 file",
-       tx = "loads data from outside the file",
-       Sx = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
+         u: NaN,
+         v: NaN,
+         left: NaN,
+         top: NaN,
+         scale: NaN,
+         heading: NaN
+       };
+     class Gf {
+       constructor(ee) {
+         this.onTerrainHost = ee, this.terrainHost = null, this.nK = null, this.worldResize = null, this.worldPx = {
+           width: 0,
+           height: 0
+         }, this.arrowTrack = null, this.arrow = null, this.written = {
+           ...lf
+         }, this.goalTrack = null, this.goal = null, this.mountTerrain = ee => {
+           this.terrainHost = ee, this.onTerrainHost()
+ ... (56 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L36-L40` → after: `L5032-L5205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR5032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L5032-L5205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L5032-L5205) · [Before (L36-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L36-L40)

```diff
-         POSITION: "VEC3",
-         NORMAL: "VEC3",
-         TEXCOORD_0: "VEC2",
-         COLOR_0: "VEC4"
-       },
+         kind: "outside"
+       };
+     class Wf {
+       constructor(ee, Me, Pe, Be) {
+         this.map = ee, this.publishAddress = Me, this.publishPlots = Pe, this.publishMarkers = Be, this.address = Cf, this.addressKey = Zf(Cf), this.block = {
+           x: NaN,
+           y: NaN,
+           z: NaN
+         }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = nf.h, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.l … [truncated]
+           this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
+         }, this.minimap = new Gf(this.placeTerrain), this.fullMap = new Gf(this.placeTerrain);
+         const {
+           origin: fe,
+           size: Ee
+         } = ee.area;
+         this.logLocalScale = Math.log(Ee / 80), this.plots = {
+ ... (158 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L42-L43` → after: `L5207-L5212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR5207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L5207-L5212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L5207-L5212) · [Before (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L42-L43)

```diff
-         type: "VEC2",
-         componentTypes: [5126, 5121, 5123]
+         quarry: DB.mining,
+         industry: DB.demolition,
+         market: DB.market,
+         lumberMill: DB.woodcutting,
+         farm: DB.farming,
+         dealership: "Light Blue Car"
```

#### 8. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L46-L54` → after: `L5215-L5220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR5215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L5215-L5220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L5215-L5220) · [Before (L46-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L46-L54)

```diff
-         TANGENT: {
-           type: "VEC4",
-           componentTypes: [5126]
-         },
-         TEXCOORD_1: ox,
-         TEXCOORD_2: ox,
-         TEXCOORD_3: ox,
-         TEXCOORD_4: ox,
-         TEXCOORD_5: ox
+         drillBay: DB.mining,
+         vanBay: "Yellow Kart",
+         carPickup: "Light Blue Car",
+         demolitionPit: DB.demolition,
+         farmField: DB.farming,
+         woods: DB.woodcutting
```

#### 9. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L56-L59` → after: `L5222-L5251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR5222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L5222-L5251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L5222-L5251) · [Before (L56-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L56-L59)

```diff
-       Xx = new Set(rx.g.map((xx => {
-         let [Hx] = xx;
-         return Hx
-       }))),
+       jf = ZB.flatMap(((ee, Me) => ee.map(((ee, Pe) => ({
+         tile: ee,
+         x: 1 + 3 * Pe,
+         z: 1 + 3 * Me
+       }))))),
+       sf = jf.flatMap((ee => {
+         let {
+           tile: Me,
+           x: Pe,
+           z: Be
+         } = ee;
+         return "residential" === Me.kind ? [] : [{
+           tile: Me,
+           x: Pe,
+           z: Be
+         }]
+ ... (14 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L61-L65` → after: `L5253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR5253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L5253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L5253) · [Before (L61-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L61-L65)

```diff
-         1: "line",
-         2: "line loop",
-         3: "line strip",
-         5: "triangle strip",
-         6: "triangle fan"
+         "--greenville-sewers-fog": 32 / (2 * RB) * 100 + "%"
```

#### 11. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L67` → after: `L5255-L5264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR5255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L5255-L5264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L5255-L5264) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L67)

```diff
-       jx = 5126;
+       ME = {
+         "--greenville-map-tile": 2 / Yf * 100 + "cqw"
+       };
+ 
+     function PE(ee, Me) {
+       return {
+         left: (Yf - ee) / Yf * 100 + "%",
+         top: Me / Yf * 100 + "%"
+       }
+     }
```

#### 12. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L70` → after: `L5267-L5284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR5267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L5267-L5284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L5267-L5284) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L70)

```diff
-       return xx.toLocaleString("en-US")
+       let {
+         axis: Me,
+         line: Pe
+       } = ee;
+       const Be = .3,
+         fe = 3 * Pe + Be,
+         Ee = Yf - .6;
+       return "eastWest" === Me ? {
+         x: Be,
+         y: fe,
+         width: Ee,
+         height: .4
+       } : {
+         x: fe,
+         y: Be,
+         width: .4,
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L73-L74` → after: `L5287-L5424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR5287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L5287-L5424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L5287-L5424) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L73-L74)

```diff
-     function Ax(xx, Hx, Ox) {
-       return xx > Hx ? `has ${Nx(xx)} ${Ox} (the limit is ${Nx(Hx)})` : null
+     function fE(ee) {
+       let {
+         controller: Me,
+         full: Pe = !1
+       } = ee;
+       const Be = Pe ? Me.fullMap : Me.minimap;
+       (0, De.i)(yf, null), (0, De.i)(Vf, null);
+       const fe = Me.isInSewers(),
+         {
+           plots: Ee,
+           animate: Ne
+         } = Me.getPlots(),
+         {
+           city: Qe
+         } = Me.map;
+       return (0, ve.jsxs)("div", {
+ ... (122 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L77-L78` → after: `L5427-L5454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR5427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L5427-L5454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L5427-L5454) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L77-L78)

```diff
-     function fx(xx, Hx) {
-       return Number.isInteger(xx) && xx >= 0 && xx < (null !== Hx && void 0 !== Hx ? Hx : 0)
+     function EE() {
+       return (0, ve.jsxs)(ve.Fragment, {
+         children: [sf.map((ee => {
+           let {
+             tile: Me,
+             x: Pe,
+             z: Be
+           } = ee;
+           return (0, ve.jsx)("span", {
+             className: Ze()("GreenvilleNavPlaceName SmallTextBold", {
+               UnderLandmark: Me.district in zf
+             }),
+             style: PE(Pe + 1, Be + 1),
+             children: SB[Me.district]
+           }, Me.district)
+         })), hf.map((ee => {
+ ... (12 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L82` → after: `L5458-L5472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR5458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L5458-L5472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L5458-L5472) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L82)

```diff
-       return Number.isInteger(xx) && xx >= 0
+       let {
+         controller: Me
+       } = ee;
+       return (0, De.i)(Lf, null), (0, ve.jsx)(ve.Fragment, {
+         children: Me.getMarkers().map(((ee, Me) => (0, ve.jsxs)("span", {
+           className: "GreenvilleNavPin GreenvilleNavMarker",
+           style: PE(ee.x, ee.z),
+           children: ["npc" === ee.kind && (0, ve.jsx)(vf.e, {
+             icon: ee.face
+           }), "place" === ee.kind && (0, ve.jsx)(re.d, {
+             itemName: pf[ee.place],
+             amount: 0
+           })]
+         }, Me)))
+       })
```

#### 16. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L85-L86` → after: `L5517-L5543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR5517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L5517-L5543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L5517-L5543) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L85-L86)

```diff
-     function ax(xx, Hx) {
-       return void 0 !== xx && (!Array.isArray(xx) || xx.length > Hx)
+     function FE(ee) {
+       let {
+         controller: Me,
+         nav: Pe
+       } = ee;
+       const Be = (0, De.i)(Ef, Me.getView()),
+         {
+           t: fe
+         } = (0, Xe.A)(),
+         Ee = (0, Fe.useRef)(null);
+       return (0, ve.jsx)(vM, {
+         open: Be.open,
+         onDismiss: Me.dismiss,
+         title: fe("greenvilleGame:map"),
+         className: "GreenvilleMapBoard",
+         children: (0, ve.jsxs)("div", {
+ ... (11 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L89-L90` → after: `L5546-L5560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR5546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L5546-L5560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L5546-L5560) · [Before (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L89-L90)

```diff
-     function Px(xx, Hx) {
-       return "object" === typeof xx && null !== xx && Object.keys(xx).length > Hx
+     function gE(ee) {
+       let {
+         frame: Me,
+         nav: Pe
+       } = ee;
+       const {
+         t: Be
+       } = (0, Xe.A)(), fe = (0, gf.c)(Me, !0, "", 1);
+       return (0, Fe.useEffect)((() => {
+         Pe.setFullMapZoom(fe.view)
+       }), [Pe, fe.view]), (0, ve.jsx)(Ff.c, {
+         zoom: fe,
+         zoomInLabel: Be("greenvilleGame:mapZoomIn"),
+         zoomOutLabel: Be("greenvilleGame:mapZoomOut")
+       })
```

#### 18. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L94-L95` → after: `L5565-L5618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR5565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L5565-L5618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L5565-L5618) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L94-L95)

```diff
-       var Hx;
-       return `${xx.normalized?"normalized ":""}${null!==(Hx=rx.f[xx.componentType])&&void 0!==Hx?Hx:xx.componentType} ${xx.type}`
+       let {
+         controller: Me,
+         onOpen: Pe
+       } = ee;
+       const [Be, fe] = (0, Fe.useState)((() => Me.isMapShown()));
+       (0, De.h)(Vf, (() => {
+         fe(Me.isMapShown())
+       }));
+       const Ee = (0, Ie.e)(),
+         {
+           isTouchScreen: Ne
+         } = (0, we.o)(["isTouchScreen"]),
+         {
+           t: Qe
+         } = (0, Xe.A)(),
+         [ge, Ue] = (0, Fe.useState)(null);
+ ... (38 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L99-L103` → after: `L5634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR5634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L5634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L5634) · [Before (L99-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L99-L103)

```diff
-       const Hx = Hx => {
-         var Ox;
-         return null !== (Ox = xx[Hx]) && void 0 !== Ox ? Ox : -1
-       };
-       return 255 === Hx(0) && 216 === Hx(1) ? "JPEG" : 82 === Hx(0) && 73 === Hx(1) && 87 === Hx(8) && 69 === Hx(9) ? "WebP" : 171 === Hx(0) && 75 === Hx(1) && 84 === Hx(2) && 88 === Hx(3) ? "KTX2" : "non-PNG"
+       return ee >= 75 ? "face-smile" : ee >= 50 ? "face-diagonal-mouth" : ee >= 25 ? "face-worried" : "face-dizzy"
```

#### 20. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L107` → after: `L5638-L5639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR5638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L5638-L5639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L5638-L5639) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L107)

```diff
-       return xx.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((Hx, Ox) => xx[Ox] === Hx)) && 73 === xx[12] && 72 === xx[13] && 68 === xx[14] && 82 === xx[15]
+       const Me = Math.round(ee);
+       return `${Me>0?"+":""}${Me}%`
```

#### 21. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L111` → after: `L5643-L5653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR5643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L5643-L5653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L5643-L5653) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L111)

```diff
-       return /^[aeiou]/i.test(xx) ? `an ${xx}` : `a ${xx}`
+       let {
+         controller: Me
+       } = ee;
+       (0, De.i)(NB, null);
+       const Pe = Me.getMood();
+       return Pe ? (0, ve.jsx)(Se.i, {
+         placement: "statBars",
+         children: (0, ve.jsx)(ZE, {
+           mood: Pe
+         })
+       }) : null
```

#### 22. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L115-L116` → after: `L5657-L5734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR5657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L5657-L5734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L5657-L5734) · [Before (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L115-L116)

```diff
-       const Hx = xx.byteStride;
-       return void 0 === Hx || Number.isInteger(Hx) && Hx >= 4 && Hx <= 252 && Hx % 4 === 0
+       let {
+         mood: Me
+       } = ee;
+       const {
+         t: Pe
+       } = (0, Xe.A)(), Be = function(ee) {
+         const [, Me] = (0, Fe.useState)(0);
+         return (0, Fe.useEffect)((() => {
+           const Pe = ee - performance.now();
+           if (Pe <= 0) return;
+           const Be = window.setTimeout((() => {
+             Me((ee => ee + 1))
+           }), Pe);
+           return () => {
+             window.clearTimeout(Be)
+           }
+ ... (62 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L119-L124` → after: `L5737-L5745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR5737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L5737-L5745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L5737-L5745) · [Before (L119-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L119-L124)

```diff
-     function dx(xx, Hx, Ox) {
-       var rx, Kx;
-       const hx = null === (rx = xx.bufferViews) || void 0 === rx ? void 0 : rx[Ox];
-       if (!hx || !Hx || 0 !== hx.buffer) return null;
-       const cx = null !== (Kx = hx.byteOffset) && void 0 !== Kx ? Kx : 0;
-       return !Tx(cx) || !Tx(hx.byteLength) || cx + hx.byteLength > Hx.byteLength ? null : Hx.subarray(cx, cx + hx.byteLength)
+     function SE(ee) {
+       let {
+         controller: Me
+       } = ee;
+       (0, De.i)(EB, null);
+       const Pe = Me.getPlace();
+       return "hudHome" !== (null === Pe || void 0 === Pe ? void 0 : Pe.kind) || null === Pe.runStartedAt ? null : (0, ve.jsx)(rE, {
+         startedAt: Pe.runStartedAt
+       })
```

#### 24. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L127-L139` → after: `L5748-L5760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR5748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L5748-L5760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L5748-L5760) · [Before (L127-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L127-L139)

```diff
-     function Gx(xx, Hx) {
-       var Ox, Kx, hx;
-       const cx = rx.n[Hx.type],
-         Jx = rx.b[Hx.componentType];
-       if (!cx || !Jx || !Number.isInteger(Hx.count) || Hx.count < 0) return !1;
-       if (void 0 === Hx.bufferView) return !0;
-       const tx = null === (Ox = xx.bufferViews) || void 0 === Ox ? void 0 : Ox[Hx.bufferView],
-         Sx = null !== (Kx = Hx.byteOffset) && void 0 !== Kx ? Kx : 0;
-       if (!tx || !Tx(Sx) || Sx % Jx !== 0) return !1;
-       const Dx = cx * Jx,
-         ox = null !== (hx = tx.byteStride) && void 0 !== hx ? hx : Dx;
-       if (ox < Dx) return !1;
-       return (0 === Hx.count ? 0 : Sx + ox * (Hx.count - 1) + Dx) <= tx.byteLength
+     function rE(ee) {
+       let {
+         startedAt: Me
+       } = ee;
+       const Pe = Math.max(0, Math.floor(-(0, xB.e)(Me)));
+       return (0, ve.jsx)("div", {
+         className: "GreenvilleMarketCountdown",
+         role: "timer",
+         children: (0, ve.jsxs)("div", {
+           className: "GreenvilleMarketCountdownTime FullyFancyText",
+           children: [Math.floor(Pe / 60), ":", String(Pe % 60).padStart(2, "0")]
+         })
+       })
```

#### 25. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L143` → after: `L5817-L5827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR5817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L5817-L5827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L5817-L5827) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L143)

```diff
-       return xx > Kx.fileBytes ? `is ${(xx/cx).toFixed(1)} MiB (the limit is ${Kx.fileBytes/cx} MiB)` : null
+       let {
+         deal: Me
+       } = ee;
+       const {
+         t: Pe
+       } = (0, Xe.A)(), [Be, fe] = Me;
+       return (0, ve.jsxs)(ve.Fragment, {
+         children: [(0, ve.jsx)(DM, {
+           item: Be
+         }), fe > 1 && ` ${Pe("greenvilleGame:smugglerAmount",{amount:fe})}`]
+       })
```

#### 26. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L147-L219` → after: `L5831-L6010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR5831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L5831-L6010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L5831-L6010) · [Before (L147-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L147-L219)

```diff
-       try {
-         return function(xx, Hx) {
-           var Ox, cx, ox, Nx, Tx, bx, Mx, Qx, mx, sx, nx, lx, ex, px, Ex, Rx, Ux;
-           const qx = Array.isArray(xx.extensionsUsed) && xx.extensionsUsed.includes("KHR_draco_mesh_compression");
-           if (function(xx, Hx) {
-               var Ox, rx;
-               const {
-                 items: Kx,
-                 perFile: cx,
-                 surfaces: Jx,
-                 few: tx,
-                 bounds: Sx,
-                 attributeMembers: Dx
-               } = hx;
-               if (ax(xx.extensionsRequired, tx) || ax(xx.animations, 1 / 0) || ax(xx.skins, 1 / 0)) return !0;
-               if (null !== (Ox = xx.animations) && void 0 !== Ox && Ox.length || null !== (rx = xx.skins) && void 0 !== rx && rx.length) return !1;
- ... (57 more removed lines; see GitHub link above)
+       return ee.boughtSlot === Me ? "bought" : ee.soldOutSlots.includes(Me) ? "soldOut" : "forSale"
+     }
+ 
+     function oE(ee) {
+       let {
+         state: Me
+       } = ee;
+       const {
+         t: Pe
+       } = (0, Xe.A)();
+       return (0, ve.jsxs)(ve.Fragment, {
+         children: ["bought" === Me && (0, ve.jsx)("span", {
+           className: "GreenvilleBoardBadge",
+           children: Pe("greenvilleGame:smugglerJustBought")
+         }), "soldOut" === Me && (0, ve.jsx)("span", {
+           className: "GreenvilleBoardBadge Muted",
+ ... (164 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L221-L248` → after: `L6012-L6060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR6012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L6012-L6060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L6012-L6060) · [Before (L221-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L221-L248)

```diff
-           for (const [rx, Kx] of(null !== (Zx = xx.bufferViews) && void 0 !== Zx ? Zx : []).entries()) {
-             var Zx;
-             if (!dx(xx, Hx, rx) || !ux(Kx)) return Jx
-           }
-           const gx = null !== (bx = xx.accessors) && void 0 !== bx ? bx : [];
-           for (const rx of gx) {
-             if (void 0 !== rx.sparse) return "uses sparse accessors";
-             const Hx = Number.isInteger(rx.count) ? Ax(rx.count, Kx.accessorElements, "elements in an accessor") : null;
-             if (Hx) return Hx;
-             if (!Gx(xx, rx)) return Jx
-           }
-           const Cx = null !== (Mx = xx.scenes) && void 0 !== Mx ? Mx : [];
-           if (1 !== Cx.length) return `has ${Cx.length} scenes`;
-           const kx = (0, rx.y)(xx);
-           if (void 0 !== kx && 0 !== kx) return Jx;
-           const yx = null !== (Qx = xx.nodes) && void 0 !== Qx ? Qx : [],
- ... (12 more removed lines; see GitHub link above)
+         }(Me),
+         Ee = Pe && "plot" === Me.kind ? Me.neighbourhood : null,
+         Ne = (0, Fe.useRef)(null),
+         Qe = (0, Fe.useRef)(null),
+         ge = (0, Fe.useRef)(fe),
+         Ue = (0, Fe.useRef)({
+           large: Pe,
+           top: 0,
+           height: 0
+         }),
+         Ke = (0, Fe.useRef)([]),
+         ke = (0, Fe.useRef)(null);
+       (0, Fe.useLayoutEffect)((() => {
+         const ee = ge.current;
+         if (ge.current = fe, (0, me.d)()) return;
+         const Me = [];
+ ... (33 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L250-L334` → after: `L6062-L6174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR6062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L6062-L6174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L6062-L6174) · [Before (L250-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L250-L334)

```diff
-           const cH = new Set,
-             JH = xx => {
-               var Hx;
-               return !cH.has(xx) && (cH.add(xx), (null !== (Hx = yx[xx].children) && void 0 !== Hx ? Hx : []).every(JH))
-             };
-           for (const rx of null !== (tH = Cx[0].nodes) && void 0 !== tH ? tH : []) {
-             var tH;
-             if (!fx(rx, yx.length) || KH.has(rx) || !JH(rx)) return Jx
-           }
-           for (const rx of yx) {
-             if (void 0 !== rx.matrix) return "uses node matrices";
-             if (void 0 !== rx.skin) return "uses skins";
-             if (void 0 !== rx.weights) return "uses morph targets";
-             if (void 0 !== rx.mesh && !fx(rx.mesh, vx.length)) return Jx;
-             const xx = [
-               [rx.translation, 3],
- ... (69 more removed lines; see GitHub link above)
+           }));
+         return Me.observe(ee.parentElement), () => {
+           var ee;
+           Me.disconnect();
+           for (const Me of Ke.current) Me.cancel();
+           null === (ee = ke.current) || void 0 === ee || ee.cancel()
+         }
+       }), [Be]);
+       const [ie, de] = fe;
+       return (0, ve.jsxs)("div", {
+         ref: Be,
+         className: Ze()("GreenvilleNavSign", {
+           Large: Pe
+         }),
+         children: [(0, ve.jsxs)("div", {
+           className: "GreenvilleNavBlade",
+ ... (97 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L337-L358` → after: `L6177-L6189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR6177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L6177-L6189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L6177-L6189) · [Before (L337-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L337-L358)

```diff
-           let AH = 0,
-             fH = 0,
-             TH = 0;
-           for (let rx = 0; rx < yx.length; rx++) {
-             const xx = yx[rx].mesh;
-             if (void 0 !== xx && cH.has(rx))
-               for (const Hx of vx[xx].primitives) TH++, AH += gx[Hx.attributes.POSITION].count, void 0 !== Hx.indices && (fH += gx[Hx.indices].count)
-           }
-           const aH = null !== (Rx = null !== (Ux = Ax(AH, Kx.vertices, "vertices")) && void 0 !== Ux ? Ux : Ax(fH, Kx.indices, "indices")) && void 0 !== Rx ? Rx : Ax(TH, Kx.primitives, "primitives");
-           if (aH) return aH;
-           for (const rx of xH) {
-             var PH, zH;
-             if (void 0 !== rx.emissiveTexture) return "uses an emissive texture";
-             const Hx = null !== (PH = rx.alphaMode) && void 0 !== PH ? PH : "OPAQUE";
-             if ("OPAQUE" !== Hx && "MASK" !== Hx && "BLEND" !== Hx) return Jx;
-             const Ox = null === (zH = rx.pbrMetallicRoughness) || void 0 === zH ? void 0 : zH.baseColorTexture;
- ... (6 more removed lines; see GitHub link above)
+           case "hudHome": {
+             const Pe = Me.isOwner ? ee("greenvilleGame:placeYourHouse") : ee("greenvilleGame:homePlayersHouse", {
+                 player: (0, UB.g)(Me.ownerName, fe)
+               }),
+               Be = `home|${Me.ownerName}|${Me.houseName}`;
+             return null === Me.houseName ? {
+               key: Be,
+               name: Pe,
+               eyebrow: null
+             } : {
+               key: Be,
+               name: Me.houseName,
+               eyebrow: Pe
```

#### 30. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L361-L368` → after: `L6192-L6194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR6192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L6192-L6194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L6192-L6194) · [Before (L361-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L361-L368)

```diff
-           for (const rx of OH) {
-             if (void 0 !== rx.uri) return tx;
-             if (void 0 === rx.bufferView) return Jx;
-             const Ox = dx(xx, Hx, rx.bufferView);
-             if (!Ox) return Jx;
-             if ("image/png" !== rx.mimeType) {
-               var GH, bH, MH;
-               return `has ${Fx(null!==(GH=null!==(bH={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(MH=rx.mimeType)&&void 0!==MH?MH:""])&&void 0!==bH?bH:rx.mimeType)&&void 0!==GH?GH:"untyped")} image`
+           case "hudSpleef":
+             return {
+               key: "spleef", name: ee("greenvilleGame:placeSpleef"), eyebrow: null
```

#### 31. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L370-L380` → after: `L6196-L6245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR6196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L6196-L6245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L6196-L6245) · [Before (L370-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L370-L380)

```diff
-             if (!Yx(Ox)) return `has ${Fx(Wx(Ox))} image`;
-             const hx = new DataView(Ox.buffer, Ox.byteOffset, Ox.byteLength),
-               cx = hx.getUint32(16),
-               Sx = hx.getUint32(20);
-             if (cx > Kx.imageSide || Sx > Kx.imageSide) return `has a ${cx} \xd7 ${Sx} image (the limit is ${Kx.imageSide})`
-           }
-           return null
-         }(xx, Hx)
-       } catch {
-         return Jx
-       }
+         }
+       }(fe, de, Oe, Re, ie), Ze = ue ? ue.key : null;
+       if ((0, Fe.useLayoutEffect)((() => {
+           var ee, Me, Pe, Be;
+           if (null === Ze) return null === (Pe = Ue.current) || void 0 === Pe || Pe.cancel(), void(null === (Be = Ke.current) || void 0 === Be || Be.cancel());
+           if (Ne.current === Ze) return;
+           if (Ne.current = Ze, Ee) return;
+           const fe = (0, me.d)();
+           null === (ee = Ue.current) || void 0 === ee || ee.cancel(), Ue.current = Qe.current.animate(fe ? TE : YE, {
+             duration: fe ? 400 : 2200
+           }), null === (Me = Ke.current) || void 0 === Me || Me.cancel(), !fe && ge.current && (Ke.current = ge.current.animate(function(ee) {
+             const Me = `0 calc(${CE} + ${(1.4-1)*ee}px)`;
+             return [{
+               translate: "0 0",
+               easing: "ease-out"
+             }, {
+ ... (34 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L384-L395` → after: `L6249-L6273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR6249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L6249-L6273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L6249-L6273) · [Before (L384-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L384-L395)

```diff
-       const Hx = bx(xx.byteLength);
-       if (Hx) return Hx;
-       try {
-         const {
-           json: Hx,
-           bin: Ox
-         } = (0, rx.B)(xx);
-         return Mx(Hx, Ox)
-       } catch (Ox) {
-         if (Ox instanceof rx.m) return Ox.reason;
-         throw Ox
-       }
+       let {
+         title: Me,
+         tagRef: Pe,
+         job: Be,
+         home: fe,
+         sewers: Ee
+       } = ee;
+       return (0, ve.jsxs)("div", {
+         ref: Pe,
+         className: Ze()("GreenvillePlaceTag", {
+           Sewers: Ee
+         }),
+         role: "status",
+         children: [null !== Me.eyebrow && (0, ve.jsx)("span", {
+           className: "GreenvillePlaceTagEyebrow",
+           children: Me.eyebrow
+ ... (9 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L397-L416` → after: `L6275-L6322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR6275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L6275-L6322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L6275-L6322) · [Before (L397-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L397-L416)

```diff
-   },
-   36164: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => Ix,
-       f: () => Xx,
-       g: () => Nx,
-       i: () => cx,
-       m: () => hx,
-       n: () => jx,
-       r: () => ox,
-       v: () => ix,
-       y: () => Jx,
-       B: () => Dx
-     });
-     const rx = 1179937895,
-       Kx = 1313821514;
- ... (4 more removed lines; see GitHub link above)
+ 
+     function qE(ee) {
+       let {
+         job: Me
+       } = ee;
+       const {
+         t: Pe
+       } = (0, Xe.A)(), {
+         level: Be,
+         expInto: fe,
+         expNeeded: Ee
+       } = Me, Ne = 0 === Ee;
+       return (0, ve.jsxs)("div", {
+         className: "GreenvillePlaceTagRow",
+         children: [(0, ve.jsx)("span", {
+           className: "GreenvillePlaceTagJob",
+ ... (32 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L418-L420` → after: `L6324-L6369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR6324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L6324-L6369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L6324-L6369) · [Before (L418-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L418-L420)

```diff
-     class cx extends Error {
-       constructor(xx) {
-         super(xx), this.name = "GlbError"
+ 
+     function zE(ee) {
+       let {
+         status: Me
+       } = ee;
+       const {
+         t: Pe
+       } = (0, Xe.A)();
+       switch (Me.kind) {
+         case "hudTier":
+           return (0, ve.jsxs)("span", {
+             className: Ze()("GreenvillePlaceChip", {
+               Locked: Me.locked
+             }),
+             children: [Me.locked && (0, ve.jsx)(RM.c, {
+               name: "lock"
+ ... (30 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L425` → after: `L6374-L6394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR6374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L6374-L6394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L6374-L6394) · [Before (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L425)

```diff
-       return Reflect.get(xx, "scene")
+       let {
+         home: Me
+       } = ee;
+       const {
+         t: Pe
+       } = (0, Xe.A)();
+       return Me.pvp || Me.parkour || !Me.visitorsAllowed ? (0, ve.jsxs)("div", {
+         className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
+         children: [Me.pvp && (0, ve.jsx)("span", {
+           className: "GreenvillePlaceChip Danger",
+           children: Pe("greenvilleGame:houseChipPvp")
+         }), Me.parkour && (0, ve.jsx)("span", {
+           className: "GreenvillePlaceChip",
+           children: Pe("greenvilleGame:houseChipParkour")
+         }), !Me.visitorsAllowed && (0, ve.jsxs)("span", {
+           className: "GreenvillePlaceChip Locked",
+ ... (5 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L427-L428` → after: `L6396-L6404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR6396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L6396-L6404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L6396-L6404) · [Before (L427-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L427-L428)

```diff
-     const tx = 5130562,
-       Sx = "is not a binary glTF 2.0 file";
+     const cE = "greenvilleTutorialView",
+       jE = "target",
+       sE = "home",
+       hE = `${Qe}go`,
+       tE = {
+         card: null,
+         picker: null,
+         homeMarker: !1
+       };
```

#### 37. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L431-L471` → after: `L6407-L6470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR6407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L6407-L6470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L6407-L6470) · [Before (L431-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L431-L471)

```diff
-       var Hx;
-       const Ox = xx instanceof Uint8Array ? xx : new Uint8Array(xx),
-         cx = function(xx) {
-           const Hx = new DataView(xx.buffer, xx.byteOffset, xx.byteLength);
-           if (xx.byteLength < 20 || Hx.getUint32(0, !0) !== rx || 2 !== Hx.getUint32(4, !0)) return null;
-           const Ox = Math.min(Hx.getUint32(8, !0), xx.byteLength),
-             hx = Hx.getUint32(12, !0);
-           if (Hx.getUint32(16, !0) !== Kx || 20 + hx > Ox) return null;
-           let cx;
-           try {
-             cx = JSON.parse((new TextDecoder).decode(xx.subarray(20, 20 + hx)))
-           } catch {
-             return null
-           }
-           return "object" === typeof cx && null !== cx ? {
-             json: cx,
- ... (25 more removed lines; see GitHub link above)
+       return null === ee ? "" : "jobs" === ee.kind ? ee.kind : `${ee.owner}|${ee.lineKey}|${ee.action}`
+     }
+     class MN {
+       constructor(ee, Me, Pe, Be, fe, Ee) {
+         this.markers = ee, this.cU = Me, this.send = Pe, this.pacer = Be, this.celebrate = fe, this.nav = Ee, this.view = tE, this.picks = void 0, this.waiting = [], this.pressed = new Map, this.moveInTimer = null, this.flushing = !1, this.unsubscribePacer = void 0, this.go = ()  … [truncated]
+           this.press(hE)
+         }, this.goTo = ee => {
+           this.waiting = this.waiting.filter((ee => {
+             let {
+               command: Me
+             } = ee;
+             return !Me.startsWith(`${hE} `)
+           })), this.press(`${hE} ${ee}`)
+         }, this.skip = ee => {
+           this.press(`${Qe}skip ${ee}`)
+         }, this.ki = ee => {
+ ... (48 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L473-L476` → after: `L6472-L6603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR6472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L6472-L6603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L6472-L6603) · [Before (L473-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L473-L476)

```diff
-       return {
-         json: Jx,
-         bin: jx,
-         fileBytes: Ox.byteLength
+       getView() {
+         return this.view
+       }
+       ZK(ee) {
+         switch (ee[0]) {
+           case "tutCard": {
+             const [, Me, Pe, Be, fe, Ee, Ne, Qe, Fe] = ee;
+             this.setCard({
+               kind: "step",
+               owner: Me,
+               lineKey: Pe,
+               byDevice: Be,
+               count: fe,
+               goal: Ee,
+               action: Ne,
+               target: Qe && {
+ ... (116 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L481-L487` → after: `L6611-L6632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR6611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L6611-L6632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L6611-L6632) · [Before (L481-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L481-L487)

```diff
-       const Hx = xx.slice(xx.indexOf(",") + 1),
-         Ox = Uint8Array.fromBase64;
-       if (Ox) return Ox(Hx).buffer;
-       const rx = atob(Hx),
-         Kx = new Uint8Array(rx.length);
-       for (let hx = 0; hx < rx.length; hx++) Kx[hx] = rx.charCodeAt(hx);
-       return Kx.buffer
+       let {
+         controller: Me
+       } = ee;
+       (0, De.i)(cE, null);
+       const Pe = Me.getView().picker;
+       return (0, ve.jsx)(IM.c, {
+         show: null !== Pe,
+         forcePointerUnlock: null !== Pe,
+         close: BN,
+         globallyUniqueKey: "greenvilleHousePicker",
+         escDoesExit: !1,
+         closeOnPressBackground: !1,
+         padBackCloses: !1,
+         doGameplayStartStopOnShow: !0,
+         cameraKeeper: !0,
+         ignorePressesAsShown: !0,
+ ... (6 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L489-L493` → after: `L6634-L6688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR6634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L6634-L6688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L6634-L6688) · [Before (L489-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L489-L493)

```diff
-     async function ix(xx) {
-       if (xx.startsWith("data:")) return ox(xx);
-       const Hx = await fetch(xx);
-       if (!Hx.ok) throw new cx(`fetching ${xx} failed: ${Hx.status} ${Hx.statusText}`);
-       return await Hx.arrayBuffer()
+ 
+     function EN(ee) {
+       let {
+         picker: Me,
+         controller: Pe
+       } = ee;
+       const {
+         t: Be
+       } = (0, Xe.A)();
+       return (0, ve.jsxs)("section", {
+         className: "GreenvilleHousePicker",
+         role: "dialog",
+         "aria-modal": "true",
+         "aria-labelledby": PN,
+         children: [(0, ve.jsx)("h2", {
+           id: PN,
+ ... (39 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L496-L518` → after: `L6692-L7098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR6692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L6692-L7098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L6692-L7098) · [Before (L496-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L496-L518)

```diff
-         5120: "i8",
-         5121: "u8",
-         5122: "i16",
-         5123: "u16",
-         5125: "u32",
-         5126: "f32"
-       },
-       Ix = {
-         5120: 1,
-         5121: 1,
-         5122: 2,
-         5123: 2,
-         5125: 4,
-         5126: 4
-       },
-       jx = {
- ... (7 more removed lines; see GitHub link above)
+       farm: "farming",
+       lumberMill: "woodcutting",
+       quarry: "mining",
+       marketStreet: "market",
+       demolitionYard: "demolition"
+     };
+ 
+     function FN(ee) {
+       let {
+         controller: Me,
+         hud: Pe
+       } = ee;
+       (0, De.i)(cE, null);
+       const Be = Me.getView().card;
+       return (0, ve.jsxs)(ve.Fragment, {
+         children: ["step" === (null === Be || void 0 === Be ? void 0 : Be.kind) && (0, ve.jsx)(gN, {
+ ... (391 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L520-L531` → after: `L7100-L7129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR7100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L7100-L7129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/238.js#L7100-L7129) · [Before (L520-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/238.js#L520-L531)

```diff
-       Nx = [
-         ["POSITION", "position"],
-         ["NORMAL", "normal"],
-         ["TANGENT", "tangent"],
-         ["TEXCOORD_0", "uv"],
-         ["TEXCOORD_1", "uv2"],
-         ["TEXCOORD_2", "uv3"],
-         ["TEXCOORD_3", "uv4"],
-         ["TEXCOORD_4", "uv5"],
-         ["TEXCOORD_5", "uv6"],
-         ["COLOR_0", "color"]
-       ]
+       Ee = [150, 150, 150],
+       Ne = -2147483648;
+     class Qe {
+       constructor(ee) {
+         this.averages = ee, this.byId = new Map
+       }
+       get(ee) {
+         var Me, Pe, Ne, Qe, Fe;
+         const ge = this.byId.get(ee);
+         if (void 0 !== ge) return ge;
+         const Ue = null !== (Me = null === (Pe = Be.h[ee]) || void 0 === Pe ? void 0 : Pe.name) && void 0 !== Me ? Me : "",
+           Ke = Ue.split("|")[0],
+           ke = null !== (Ne = this.averages[Ue]) && void 0 !== Ne ? Ne : this.averages[Ke],
+           ie = null !== (Qe = null !== (Fe = null === ke || void 0 === ke ? void 0 : ke[0]) && void 0 !== Fe ? Fe : fe[Ke]) && void 0 !== Qe ? Qe : 0 === (null === ke || void 0 === ke ? void 0 : ke.length) ? null : Ee;
+         return this.byId.set(ee, ie), ie
+       }
+ ... (14 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/239.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/239.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f)

#### 1. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/239.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/239.js#L2)

```diff
- export const ids = [239];
+ export const ids = [239, 261];
```

#### 2. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/239.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/239.js#L4)

```diff
-   36166: (xx, Hx, Ox) => {
+   38414: (ee, Me, Pe) => {
```

#### 3. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L6-L15` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/239.js#L6-L10) · [Before (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/239.js#L6-L15)

```diff
-       animatedBlockTextures: () => tx,
-       armourAtlasUrl: () => cx,
-       averageColors: () => Sx,
-       blockAtlasUrls: () => hx,
-       blockAtlasWidth: () => rx,
-       buildHash: () => ox,
-       builtTextureIndexFingerprint: () => Dx,
-       imagesPerAtlas: () => Kx,
-       outputHash: () => ix,
-       rotatedBlockTextures: () => Jx
+       capturePreviewPicture: () => Te,
+       holdPreviewsLow: () => Ne.c,
+       openLiveFigure: () => Ye,
+       pageRenderBackend: () => le.C,
+       rasterNametag: () => ze
```

#### 4. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L17-L20` → after: `L12-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L12-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/239.js#L12-L229) · [Before (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/239.js#L17-L20)

```diff
-     const rx = 8,
-       Kx = [256, 256, 256, 256, 256, 256, 130],
-       hx = [Ox(36169), Ox(36175), Ox(36181), Ox(36184), Ox(36191), Ox(36197), Ox(36200)],
-       cx = Ox(36207),
+     var Be = Pe(1408),
+       fe = Pe(3738),
+       Ee = Pe(36198),
+       Ne = Pe(38421),
+       Qe = Pe(38424),
+       Fe = Pe(36176),
+       ge = Pe(38428),
+       Ue = Pe(38531),
+       Ke = Pe(4906);
+     var ke = Pe(4921);
+     var ie = Pe(4911);
+     const de = new(Pe(38566).c)(new URL(Pe.p + Pe.u(42), Pe.b), {
+       name: "figurePictureWorker",
+       type: "module"
+     });
+     var me = Pe(1924),
+ ... (202 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L22-L305` → after: `L231-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L231-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/239.js#L231-L473) · [Before (L22-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/239.js#L22-L305)

```diff
-         "alloy_kiln_top[rot[1": Ox(36213),
-         "alloy_kiln_top[rot[2": Ox(36217),
-         "alloy_kiln_top[rot[3": Ox(36224),
-         "alloy_kiln_top[rot[4": Ox(36227),
-         "auto_bench_top[rot[1": Ox(36233),
-         "auto_bench_top[rot[2": Ox(36239),
-         "auto_bench_top[rot[3": Ox(36242),
-         "auto_bench_top[rot[4": Ox(36248),
-         "belt_tunnel_exit_top[rot[1": Ox(36251),
-         "belt_tunnel_exit_top[rot[2": Ox(36254),
-         "belt_tunnel_exit_top[rot[3": Ox(36258),
-         "belt_tunnel_exit_top[rot[4": Ox(36261),
-         "belt_tunnel_top[rot[1": Ox(36268),
-         "belt_tunnel_top[rot[2": Ox(36276),
-         "belt_tunnel_top[rot[3": Ox(36283),
-         "belt_tunnel_top[rot[4": Ox(36289),
- ... (268 more removed lines; see GitHub link above)
+         minGapMs: 250,
+         now: () => performance.now(),
+         skip: Ne.q
+       },
+       ye = 30,
+       Le = 1e4,
+       Ce = Qe.c * Ke.d / Ke.b,
+       We = 40;
+ 
+     function Ye(ee, Me, Pe, ge) {
+       let Ue = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => ({
+         dx: 0,
+         dy: 0
+       });
+       const Ke = Ee.i.openCharacter(ee, "player");
+       let ie = !1,
+ ... (227 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L308-L537` → after: `L476-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L476-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/239.js#L476-L478) · [Before (L308-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/239.js#L308-L537)

```diff
-         "Active Radar2": Ox(37785),
-         "Active Radar3": Ox(37792),
-         "Active Radar4": Ox(37798),
-         "Active Radar5": Ox(37804),
-         "Active Radar|meta|rot22": Ox(37785),
-         "Active Radar|meta|rot23": Ox(37792),
-         "Active Radar|meta|rot24": Ox(37798),
-         "Active Radar|meta|rot25": Ox(37804),
-         "Active Radar|meta|rot32": Ox(37785),
-         "Active Radar|meta|rot33": Ox(37792),
-         "Active Radar|meta|rot34": Ox(37798),
-         "Active Radar|meta|rot35": Ox(37804),
-         "Active Radar|meta|rot42": Ox(37785),
-         "Active Radar|meta|rot43": Ox(37792),
-         "Active Radar|meta|rot44": Ox(37798),
-         "Active Radar|meta|rot45": Ox(37804),
- ... (214 more removed lines; see GitHub link above)
+         ...Ee,
+         radius: 33,
+         target: [0, 3.9, 0]
```

#### 7. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L540-L9847` → after: `L481-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L481-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/239.js#L481-L893) · [Before (L540-L9847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/239.js#L540-L9847)

```diff
-         Unloaded: [
-           [244, 0, 255],
-           [0, 0, 0]
-         ],
-         Dirt: [
-           [133, 98, 77],
-           [139, 102, 80],
-           [127, 92, 74]
-         ],
-         "Messy Dirt": [
-           [123, 87, 59],
-           [129, 90, 62],
-           [118, 81, 57]
-         ],
-         "Grass Block": [
-           [93, 141, 53],
- ... (9292 more removed lines; see GitHub link above)
+         player: Ee,
+         store: Ne,
+         showcase: {
+           ...Ne,
+           target: [0, 1.9, 0]
+         }
+       };
+ 
+     function Fe(ee, Me) {
+       ee instanceof Promise ? ee.then(Me).catch((ee => {
+         console.error("Couldn't open the preview", ee)
+       })) : Me(ee)
+     }
+     class ge {
+       constructor(ee) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, Fe(ee, (ee => {
+ ... (397 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L9849-L10922` → after: `L895-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L895-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/239.js#L895-L965) · [Before (L9849-L10922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/239.js#L9849-L10922)

```diff
-       Dx = "fe6dab3",
-       ox = "6a5bc7a3b99345d49caa772fa80f4b91fd67dc0108b88991f5e840a90ee48009",
-       ix = "60815737ab74e3442430ffd0ba31c5c7a35f65ddb4a5dcb4a6e1f7b6bc050174"
-   },
-   37785: xx => {
-     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAABACAYAAAAnBDaKAAAACXBIWXMAAAsTAAALEwEAmpwYAAABFElEQVR42tWVsQrCQAyG+ziCqBR9J8FNF0FxFJ0ddHEsjoKbm+DsO1W+QsIlUlu5Q3RISf/+10v+JHfZbLEuscl0aUzwjMfpMSo3l3453ncqwwerCLABVkXPGBjfKgKrPAEsEYFAwsDCgDWLxjQbCfxyXnRVB3ww1QHA … [truncated]
-   },
-   37792: xx => {
-     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAABACAYAAAAnBDaKAAAACXBIWXMAAAsTAAALEwEAmpwYAAABDElEQVR42q1VvQrCMBDu4wiiUvSdBDddBMVRdHbQxbE4Cm5ugrPvFPkqF+7Say7EDNeQy0e/n6NptdrsHWqx3IqifoXH/DwQdXiM3e0z+wGARmPXjEShh7MWAHQIwJvSAVEKU2SSTROwbobta4mC9j4HNI73iTs9ay8S … [truncated]
-   },
-   37798: xx => {
-     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAABACAYAAAAnBDaKAAAACXBIWXMAAAsTAAALEwEAmpwYAAABFElEQVR42tVVMQrCQBDMcwRRCfonwU4bQbEUrS20sQyWgp2dYO2fInMwy+4aL4YcosUcd5shmZ1MNtlssS6ByXRpwHqGZbzvlJtLvzw9RgHYoxYIYOOwKnoGqOFaIgKe6QmoBQKEaGFasHRR22YtYV50A3BrgGfxAcXt … [truncated]
-   },
-   37804: xx => {
-     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAABACAYAAAAnBDaKAAAACXBIWXMAAAsTAAALEwEAmpwYAAABDUlEQVR42q1VuwrCQBDM5wiiEvSfBDttBMVStLbQxjJYCnZ2grX/dDIHc9x7w+WKTcjusDszS+6aze6oEKv13gnmGzwev4U6vaZqeR05oQFAo3joJk4gh5oGAO0D0LU/IDtCJNlLpghA+203Nq35bXzAB8ld3q06P2c6 … [truncated]
-   },
- ... (1058 more removed lines; see GitHub link above)
+       stallMs: 2e4
+     };
+     class fe {
+       constructor(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+           Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Be;
+         this.url = ee, this.options = Me, this.timing = Pe, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ee
+       }
+       ready() {
+         if (null === this.fetched) {
+           const ee = new AbortController;
+           this.fetchAbort = ee, this.fetched = this.fetchWithRetries(ee.signal).then((Me => (this.fetchAbort === ee && (this.fetchAbort = null), Me)))
+         }
+         return this.fetched
+       }
+       cancel() {
+ ... (55 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/240.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/240.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1)

#### 1. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/240.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/240.js#L4)

```diff
-   38210: (xx, Hx, Ox) => {
+   38848: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/240.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/240.js#L6)

```diff
-       WasmTextureWorker: () => fx
+       GiftOpening: () => NM
```

#### 3. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L8-L11` → after: `L8-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/240.js#L8-L27) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/240.js#L8-L11)

```diff
-     var rx = Ox(722),
-       Kx = Ox(4704),
-       hx = Ox(38213),
-       cx = Ox.n(hx);
+     var Be = Pe(59),
+       fe = Pe(1251),
+       Ee = Pe.n(fe),
+       Ne = Pe(1355),
+       Qe = Pe(24),
+       Fe = Pe(1729),
+       ge = Pe(36198),
+       Ue = Pe(5522),
+       Ke = Pe(1702),
+       ke = Pe(1585),
+       ie = Pe(3491),
+       de = Pe(3832),
+       me = Pe(3448),
+       Oe = Pe(1272),
+       Re = Pe(4578),
+       ue = Pe(1456);
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L13-L14` → after: `L29-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L29-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/240.js#L29-L152) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/240.js#L13-L14)

```diff
-     function Jx() {
-       return cx()('(()=>{var xx={d:(Hx,Ox)=>{for(var rx in Ox)xx.o(Ox,rx)&&!xx.o(Hx,rx)&&Object.defineProperty(Hx,rx,{enumerable:!0,get:Ox[rx]})},o:(xx,Hx)=>Object.prototype.hasOwnProperty.call(xx,Hx),r:xx=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(x … [truncated]
+     function Se(ee) {
+       let {
+         wrap: Me,
+         className: Pe,
+         rootRef: Be,
+         bodyRef: fe,
+         lidRef: Ne,
+         seamRef: Qe
+       } = ee;
+       const Fe = Ze[Me];
+       return (0, ue.jsxs)("div", {
+         className: Ee()("GiftBox", `GiftBoxWrap_${Me}`, Pe),
+         ref: Be,
+         children: [(0, ue.jsx)("div", {
+           className: "GiftBoxPlinth"
+         }), (0, ue.jsxs)("div", {
+ ... (108 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L23` → after: `L156-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L156-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/240.js#L156-L171) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/240.js#L23)

```diff
-       return "" === xx ? [] : xx.split("\0")
+       let {
+         gift: Me
+       } = ee;
+       const {
+         message: Pe,
+         level: Be
+       } = ve(Me);
+       return (0, ue.jsxs)(ue.Fragment, {
+         children: [null !== Pe && (0, ue.jsx)("div", {
+           className: "GiftOpeningIntroMessage SmallTextLight",
+           children: `"${Pe}"`
+         }), null !== Be && (0, ue.jsx)("div", {
+           className: "GiftOpeningIntroLevel SmallTextBold",
+           children: Be
+         })]
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L27-L28` → after: `L175-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L175-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/240.js#L175-L214) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/240.js#L27-L28)

```diff
-       if ("" !== xx)
-         for (const Hx of xx.split("\n")) console.error(Hx)
+       let {
+         gift: Me,
+         preview: Pe,
+         analyticsValue: Be,
+         onReplay: fe,
+         onClose: Ee
+       } = ee;
+       const {
+         t: ge
+       } = (0, Ne.A)(), {
+         gameState: Ue
+       } = (0, Qe.o)(["gameState"]), ie = !Pe && Me.items.cosmeticPacks.length > 0 && !(0, Qe.f)(Ue);
+       return (0, ue.jsxs)("div", {
+         className: "GiftOpeningButtons",
+         children: [Pe && (0, ue.jsxs)(Ke.h, {
+           className: "GiftOpeningButton",
+ ... (24 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L32-L41` → after: `L235-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L235-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/240.js#L235-L303) · [Before (L32-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/240.js#L32-L41)

```diff
-       return async function(xx, Hx) {
-         const Ox = Object.keys(xx),
-           rx = [],
-           Kx = new Map,
-           hx = new Uint32Array(Ox.length);
-         for (const [cx, Jx] of Ox.entries()) {
-           const {
-             url: Hx
-           } = xx[Jx];
-           Kx.has(Hx) || (Kx.set(Hx, rx.length), rx.push(Hx)), hx[cx] = Kx.get(Hx)
+       return "sting" === ee ? we[Me] : Je[ee]
+     }
+ 
+     function Ge(ee, Me) {
+       let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       try {
+         oe.b.play(le(ee, Me), Xe[ee]).rate(Math.pow(2, 2 * Pe / 12))
+       } catch (Be) {
+         console.warn("[gift-opening] a sound failed to play", Be)
+       }
+     }
+     const Ve = "cubic-bezier(0.22, 1, 0.36, 1)";
+     class ye {
+       constructor(ee, Me) {
+         this.parts = ee, this.options = Me, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
+       }
+ ... (53 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L44-L46` → after: `L403-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L403-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/240.js#L403-L405) · [Before (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/240.js#L44-L46)

```diff
-           sources: await Hx(rx),
-           names: Ox.join("\0"),
-           sourceOfName: hx
+           x: ee.left + ee.width / 2,
+           y: ee.top + .45 * ee.height,
+           floorY: ee.bottom
```

#### 9. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L48-L75` → after: `L407-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L407-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/240.js#L407-L645) · [Before (L48-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/240.js#L48-L75)

```diff
-       }(xx, (async xx => {
-         const Ox = await async function(xx, Hx) {
-           const Ox = new AbortController,
-             rx = () => {
-               Ox.abort()
-             };
-           Hx.addEventListener("abort", rx);
-           try {
-             const Hx = await Promise.all(xx.map((async xx => {
-               try {
-                 const Hx = await fetch(xx, {
-                   signal: Ox.signal
-                 });
-                 if (!Hx.ok) throw new Error(`HTTP ${Hx.status}`);
-                 return [xx, await Hx.blob()]
-               } catch (Hx) {
- ... (12 more removed lines; see GitHub link above)
+       }
+       burst(ee) {
+         const {
+           timeline: Me,
+           tier: Pe,
+           fx: Be
+         } = this.options;
+         if (this.popped) return;
+         this.popped = !0, this.markOpened();
+         const fe = Me => Math.max(0, Me - ee),
+           Ee = {
+             duration: 620,
+             easing: Ve
+           };
+         this.animate(this.parts.lid, [{
+           transform: "translateY(-0.36em)"
+ ... (223 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L80-L81` → after: `L650-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L650-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/240.js#L650-L748) · [Before (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/240.js#L80-L81)

```diff
-       const Ox = Dx.m.from(xx, Hx ? Dx.l.Optional : Dx.l.Error);
-       return Ox.code !== Dx.l.Fetch && Ox.code !== Dx.l.Error && (0, Sx.g)(Ox.message), Ox
+       return Te(18, Me, ((Me, Pe) => {
+         Me.fillStyle = ee, Me.beginPath(), Me.moveTo(Pe / 2, 0), Me.lineTo(.85 * Pe, .55 * Pe), Me.lineTo(Pe / 2, Pe), Me.lineTo(.2 * Pe, .45 * Pe), Me.closePath(), Me.fill(), Me.fillStyle = "rgba(255,255,255,0.55)", Me.beginPath(), Me.moveTo(Pe / 2, 0), Me.lineTo(.6 * Pe, .5 * P … [truncated]
+       }))
+     }
+ 
+     function ze(ee, Me) {
+       return Te(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, Me, ((Me, Pe) => {
+         const Be = Pe / 2;
+         Me.fillStyle = ee, Me.beginPath();
+         for (let ee = 0; ee < 10; ee++) {
+           const Pe = ee % 2 === 0 ? Be : .45 * Be,
+             fe = -Math.PI / 2 + ee * Math.PI / 5;
+           Me.lineTo(Be + Math.cos(fe) * Pe, Be + Math.sin(fe) * Pe)
+         }
+         Me.closePath(), Me.fill()
+       }))
+ ... (83 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L85` → after: `L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/240.js#L752) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/240.js#L85)

```diff
-       return xx.message ? new Error(`the texture worker failed: ${xx.message}`) : new Dx.m(Dx.l.Load, "the texture worker failed to start")
+       return ee[Math.floor(Math.random() * ee.length)]
```

#### 12. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L88-L91` → after: `L755-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L755-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/240.js#L755-L766) · [Before (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/240.js#L88-L91)

```diff
-       constructor(xx) {
-         this.worker = xx, this.failure = void 0, this.abandonStep = null, xx.addEventListener("error", (xx => {
-           xx.preventDefault(), this.failure ??= Ax(xx)
-         }))
+       constructor(ee, Me) {
+         var Pe, Be, fe;
+         this.canvas = ee, this.options = Me, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
+           const Me = Math.min(ee - this.lastAt, 50);
+           this.lastAt = ee, this.spawnLingering(Me), this.step(Me), this.draw();
+           const Pe = ee < this.embersUntil || ee < this.rainUntil;
+           this.frame = this.particles.length > 0 || Pe ? requestAnimationFrame(this.IK) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
+         }, this.context = ee.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, Me.phone ? 1.5 : 2), this.sprites = (Pe = Me.wrap, Be = Ye[Me.tier], fe = this.scale, {
+           burst: ce[Pe](fe),
+           spark: pe(Be, fe),
+           rain: [ze("#ffc83d", fe, 16), xe("#ffc83d", fe), xe("#fff1b8", fe)]
+         }), this.resize()
```

#### 13. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L93-L202` → after: `L768-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L768-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/240.js#L768-L813) · [Before (L93-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/240.js#L93-L202)

```diff
-       static async generateRequired(xx, Hx, Ox, hx) {
-         let cx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Dx.d,
-           Sx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-         const ix = (0, tx.k)();
-         if (null !== ix) throw Nx(new Dx.m(Dx.l.Load, ix), !1);
-         let Xx;
-         const Ax = new AbortController;
-         try {
-           Xx = new fx(function() {
-             try {
-               return new Jx
-             } catch (xx) {
-               throw new Dx.m(Dx.l.Load, `the texture worker failed to start: ${(0,ox.g)(xx)}`)
-             }
-           }());
-           const ix = (0, tx.b)().catch((xx => {
- ... (94 more removed lines; see GitHub link above)
+       resize() {
+         const {
+           clientWidth: ee,
+           clientHeight: Me
+         } = this.canvas;
+         this.canvas.width = Math.round(ee * this.scale), this.canvas.height = Math.round(Me * this.scale)
+       }
+       count(ee) {
+         return Math.round(this.options.phone ? ee / 2 : ee)
+       }
+       add(ee) {
+         this.particles.push({
+           motion: "fall",
+           oR: 0,
+           uR: 0,
+           gravity: 0,
+ ... (30 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L205-L214` → after: `L816-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L816-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/240.js#L816-L834) · [Before (L205-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/240.js#L205-L214)

```diff
-       async generateOptional() {
-         let xx;
-         try {
-           xx = await this.request({
-             type: "optional"
-           }, [])
-         } catch (Hx) {
-           throw Nx(Hx, !0)
-         } finally {
-           this.terminate()
+       burst(ee, Me, Pe, Be) {
+         const fe = je[this.options.wrap];
+         for (let Ee = 0; Ee < this.count(Pe); Ee++) {
+           const Pe = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
+             Ee = se(fe.speed);
+           this.add({
+             sprite: he(this.sprites.burst),
+             x: ee + 30 * (Math.random() - .5),
+             y: Me,
+             oR: Math.cos(Pe) * Ee,
+             uR: Math.sin(Pe) * Ee,
+             gravity: fe.gravity,
+             drag: fe.drag,
+             spin: 14 * (Math.random() - .5),
+             flutterSpeed: fe.flutter ? se([8, 16]) : 0,
+             size: se([.7, 1.15]),
+ ... (3 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L216-L228` → after: `L836-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L836-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/240.js#L836-L908) · [Before (L216-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/240.js#L216-L228)

```diff
-         return Ix(xx.warnings),
-           function(xx) {
-             let {
-               blocks: Hx,
-               counts: Ox,
-               values: rx
-             } = xx;
-             const Kx = {};
-             let hx = 0;
-             for (const [cx, Jx] of Xx(Hx).entries()) {
-               const xx = [];
-               for (let Hx = 0; Hx < Ox[cx]; Hx++, hx += 3) xx.push([rx[hx], rx[hx + 1], rx[hx + 2]]);
-               Kx[Jx] = xx
+         for (let Ee = 0; Ee < this.count(16 + 8 * this.options.tier); Ee++) {
+           const Pe = Math.random() * Math.PI * 2,
+             Be = se([300, 900]);
+           this.add({
+             sprite: this.sprites.spark,
+             x: ee,
+             y: Me,
+             oR: Math.cos(Pe) * Be,
+             uR: Math.sin(Pe) * Be,
+             gravity: 200,
+             drag: .05,
+             size: se([.4, .9]),
+             lifeMs: se([350, 700]),
+             additive: !0
+           })
+         }
+ ... (57 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L230-L231` → after: `L910-L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L910-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/240.js#L910-L931) · [Before (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/240.js#L230-L231)

```diff
-             return Kx
-           }(xx)
+             Be.rotation += Be.spin * Me, Be.flutter += Be.flutterSpeed * Me, this.particles[Pe++] = Be
+           } this.particles.length = Pe
+       }
+       draw() {
+         const ee = this.context;
+         if (ee) {
+           ee.setTransform(1, 0, 0, 1, 0, 0), ee.clearRect(0, 0, this.canvas.width, this.canvas.height);
+           for (const Me of this.particles) {
+             const Pe = Me.ageMs / Me.lifeMs,
+               Be = "converge" === Me.motion ? .35 + .65 * Pe : Math.min(1, 4 * (1 - Pe)),
+               fe = Me.size,
+               Ee = Math.cos(Me.rotation) * fe,
+               Ne = Math.sin(Me.rotation) * fe,
+               Qe = 0 === Me.flutterSpeed ? 1 : Math.cos(Me.flutter);
+             ee.globalAlpha = Be, ee.globalCompositeOperation = Me.additive ? "lighter" : "source-over", ee.setTransform(Ee * Qe, Ne * Qe, -Ne, Ee, Me.x * this.scale, Me.y * this.scale);
+             const {
+ ... (6 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L233` → after: `L933-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L933-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/240.js#L933-L954) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/240.js#L233)

```diff
-       terminate() {
+     }
+     var eM = Pe(3423),
+       MM = Pe(1814),
+       PM = Pe(1820),
+       BM = Pe(3239);
+     var fM = Pe(4545);
+     const EM = 5e3;
+ 
+     function NM(ee) {
+       let {
+         request: Me
+       } = ee;
+       const {
+         t: Pe
+       } = (0, Ne.A)(), {
+         userContext: fe
+ ... (6 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L235-L245` → after: `L956-L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L956-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/240.js#L956-L966) · [Before (L235-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/240.js#L235-L245)

```diff
-         this.worker.terminate(), null === (xx = this.abandonStep) || void 0 === xx || xx.call(this)
-       }
-       request(xx, Hx, Ox) {
-         return new Promise(((rx, Kx) => {
-           if (void 0 !== this.failure) return void Kx(this.failure);
-           let hx = Dx.q.None,
-             cx = 0,
-             Jx = null;
-           const tx = () => {
-             var xx;
-             null === (xx = Jx) || void 0 === xx || xx.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
+         const Pe = Ie.p.find((Me => Me.id === ee));
+         return null !== (Me = null === Pe || void 0 === Pe ? void 0 : Pe.id) && void 0 !== Me ? Me : "classic"
+       }(Ze.wrap), we = (Je = Ze.gems) >= Le[3] ? 3 : Je >= Le[2] ? 2 : 1;
+       var Je;
+       const Xe = `${ve}:t${we}`,
+         [Ge] = (0, Be.useState)((() => function(ee, Me) {
+           const [Pe] = ee.cosmeticPacks;
+           let Be = null;
+           if ((0, eM.c)(ee) ? Be = "rank" : void 0 === Pe && ee.premiumCurrency > 0 && (Be = "gems"), void 0 === Pe) return {
+             cosmetics: Me,
+             badge: Be
```

#### 19. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L247-L267` → after: `L968-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L968-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/240.js#L968-L972) · [Before (L247-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/240.js#L247-L267)

```diff
-           this.abandonStep = () => {
-             tx(), Kx(new Error("the texture worker was terminated"))
-           }, this.worker.onmessage = Hx => {
-             let {
-               data: Sx
-             } = Hx;
-             var ox;
-             if ("progress" === Sx.type) return hx = Sx.stage, cx = Sx.wasmBytes, void(null === (ox = Jx) || void 0 === ox || ox.restart(hx === Dx.q.Generating ? Dx.g : Dx.i));
-             "sheet" === Sx.type && Ox ? Ox(Sx.sheet, Sx.pixels) : (tx(), "failed" === Sx.type ? Kx(Sx.moduleLoad ? new Dx.m(Dx.l.Load, Sx.reason) : function(xx, Hx) {
-               let {
-                 reason: Ox,
-                 stack: rx
-               } = xx;
-               const Kx = new Error(Tx(Ox, Hx));
-               void 0 !== rx && (Kx.stack = rx);
-               return Kx
- ... (5 more removed lines; see GitHub link above)
+           const fe = (0, MM.h)(Pe),
+             Ee = void 0 === fe ? void 0 : PM.e[fe];
+           if (void 0 !== Ee) return {
+             cosmetics: Ee.cosmetics,
+             badge: Be
```

#### 20. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L269-L276` → after: `L974-L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L974-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/240.js#L974-L980) · [Before (L269-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/240.js#L269-L276)

```diff
-           try {
-             this.worker.postMessage(xx, Hx), Jx = (0, Dx.t)((() => {
-               tx();
-               const Hx = new Dx.m("required" === xx.type ? `${Dx.l.Stalled}${hx}` : Dx.l.Optional, Tx("the texture worker stopped responding", cx));
-               Kx(Hx)
-             }))
-           } catch (Sx) {
-             tx(), Kx(Sx)
+           const Ne = {
+               ...Me
+             },
+             Qe = new Set;
+           for (const Fe of (0, BM.e)(Pe)) {
+             const [ee, Me] = Fe.split("|");
+             Qe.has(ee) || (Qe.add(ee), Ne[ee] = Me)
```

#### 21. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L278` → after: `L982-L1212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L982-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/240.js#L982-L1212) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/240.js#L278)

```diff
-         }))
+           return {
+             cosmetics: Ne,
+             badge: Be
+           }
+         }(Ze.items, {
+           ...fe.getPlayerCosmetics()
+         }))),
+         [Ve, Ce] = (0, Be.useState)("arrive"),
+         [Te, xe] = (0, Be.useState)(0),
+         [He, qe] = (0, Be.useState)(!1),
+         [ze, pe] = (0, Be.useState)(!1),
+         [ce, je] = (0, Be.useState)(!1),
+         se = (0, Be.useRef)(null),
+         he = (0, Be.useRef)(null),
+         NM = {
+           box: (0, Be.useRef)(null),
+ ... (215 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L283` → after: `L1236-L1357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R1236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L1236-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/240.js#L1236-L1357) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/240.js#L283)

```diff
-       return Hx > 0 ? `${xx}, its module's memory ${Math.round(Hx/2**20)} MiB` : xx
+       ee instanceof Promise ? ee.then(Me).catch((ee => {
+         console.error("Couldn't open the preview", ee)
+       })) : Me(ee)
+     }
+     class ge {
+       constructor(ee) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, Fe(ee, (ee => {
+           this.closed ? ee.close() : (this.opened = ee, null !== this.size && ee.resize(this.size.width, this.size.height), null !== this.view && ee.show(this.view))
+         }))
+       }
+       show(ee) {
+         var Me;
+         this.view = ee, null === (Me = this.opened) || void 0 === Me || Me.show(ee)
+       }
+       resize(ee, Me) {
+         var Pe;
+ ... (106 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L286` → after: `L1378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R1378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/240.js#L1378) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/240.js#L286)

```diff
-   38234: (xx, Hx, Ox) => {
+   38867: (ee, Me, Pe) => {
```

#### 24. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L288-L289` → after: `L1380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R1380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/240.js#L1380) · [Before (L288-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/240.js#L288-L289)

```diff
-       c: () => rx,
-       g: () => Kx,
+       e: () => Ee,
```

#### 25. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L291` → after: `L1382-L1383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R1382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L1382-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/240.js#L1382-L1383) · [Before (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/240.js#L291)

```diff
-       l: () => cx
+       i: () => Ne,
+       m: () => Qe
```

#### 26. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L293-L294` → after: `L1385-L1386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R1385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L1385-L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/240.js#L1385-L1386) · [Before (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/240.js#L293-L294)

```diff
-     const rx = 1024,
-       Kx = 1024 * rx;
+     var Be = Pe(666),
+       fe = Pe(2595);
```

#### 27. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L297` → after: `L1389-L1394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R1389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L1389-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/240.js#L1389-L1394) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/240.js#L297)

```diff
-       return 2 ** Math.floor(Math.log2(Math.max(1, xx / Kx)))
+       return ee === (0, fe.h)().OW ? (0, fe.h)().rW : ee
+     }
+ 
+     function Ne(ee, Me) {
+       const Pe = Ee(Me);
+       return String(Pe) === String(ee.rW) ? ee.rW : Pe
```

#### 28. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L301` → after: `L1398-L1403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R1398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L1398-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/240.js#L1398-L1403) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/240.js#L301)

```diff
-       return (xx / Kx).toFixed(1)
+       return !(0, Be.M)(ee) && Ee(ee) === (0, fe.h)().rW
+     }
+     const Fe = "gravity";
+ 
+     function ge() {
+       return (0, fe.h)().physics[Fe][1]
```

#### 29. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L304-L313` → after: `L1406-L1509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R1406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L1406-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/240.js#L1406-L1509) · [Before (L304-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/240.js#L304-L313)

```diff
-   38213: xx => {
-     xx.exports = function(xx, Hx, Ox, rx) {
-       var Kx = self || window;
-       try {
-         try {
-           var hx;
-           try {
-             hx = new Kx.Blob([xx])
-           } catch (Sx) {
-             (hx = new(Kx.BlobBuilder || Kx.WebKitBlobBuilder || Kx.MozBlobBuilder || Kx.MSBlobBuilder)).append(xx), hx = hx.getBlob()
+   38853: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => ve
+     });
+     var Be = Pe(38855),
+       fe = Pe(219),
+       Ee = Pe(6016),
+       Ne = Pe(38859),
+       Qe = Pe(38862),
+       Fe = Pe(38921),
+       ge = Pe(38867),
+       Ue = Pe(359),
+       Ke = Pe.n(Ue),
+       ke = Pe(2595),
+       ie = Pe(38919),
+       de = Pe(26),
+ ... (88 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L315-L320` → after: `L1511-L1577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R1511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L1511-L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/240.js#L1511-L1577) · [Before (L315-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/240.js#L315-L320)

```diff
-           var cx = Kx.URL || Kx.webkitURL,
-             Jx = cx.createObjectURL(hx),
-             tx = new Kx[Hx](Jx, Ox);
-           return cx.revokeObjectURL(Jx), tx
-         } catch (Sx) {
-           return new Kx[Hx]("data:application/javascript,".concat(encodeURIComponent(xx)), Ox)
+         };
+         return Be
+       }
+       liveHowl() {
+         return this._unloaded ? null : this._howl
+       }
+       loaded() {
+         return "loaded" === this._howl.state()
+       }
+       unloadOnceIdle() {
+         (0, Ne.c)(this._howl, (() => {
+           this._unloaded = !0
+         }))
+       }
+       setGlobalVolume(ee) {
+         this._volumeMultiplier.setMultiplierType("globalVolume", ee), this._howl.volume(ee)
+ ... (51 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L322-L324` → after: `L1579-L1654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R1579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L1579-L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/240.js#L1579-L1654) · [Before (L322-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/240.js#L322-L324)

```diff
-       } catch (Sx) {
-         if (!rx) throw Error("Inline worker is not supported");
-         return new Kx[Hx](rx, Ox)
+         const ue = (0, ke.h)(),
+           Ze = Array.isArray(Ne) ? Ne : ue.KJ.pI(Ne),
+           Se = ue.KJ.pI(ue.rW);
+         if (!Ze || Ke().sqrDist(Ze, Se) > Qe * Qe) return De;
+         let be;
+         if (!Ue) {
+           if (!this.spatialVoices.admit({
+               group: Ie.has(me) ? null : (0, Oe.j)(ee),
+               loudness: (0, Oe.f)(Me, Ke().KQ(Ze, Se), Fe),
+               startMs: performance.now(),
+               getDurationMs: () => {
+                 var ee, Me;
+                 return null !== (ee = null === (Me = be) || void 0 === Me ? void 0 : Me.getDurationMs()) && void 0 !== ee ? ee : 0
+               },
+               isAlive: () => {
+                 var ee, Me;
+ ... (60 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/241.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/241.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5)

#### 1. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L5-L6614` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L4) · [Before (L5-L6614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L5-L6614)

```diff
-   42166: (xx, Hx, Ox) => {
-     function rx() {
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
-     }
- 
-     function Kx(xx) {
-       return xx instanceof Uint8Array && (!rx() || !Buffer.isBuffer(xx))
-     }
- 
-     function hx(xx) {
-       return xx instanceof ArrayBuffer
-     }
- 
-     function cx(xx) {
-       return !!rx() && Buffer.isBuffer(xx)
-     }
- ... (6594 more removed lines; see GitHub link above)
+   54957: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L6616-L6617` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L6) · [Before (L6616-L6617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L6616-L6617)

```diff
-       c: () => hx,
-       f: () => Kx
+       d: () => Ee
```

#### 3. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L6619-L6693` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L8-L26) · [Before (L6619-L6693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L6619-L6693)

```diff
-     var rx = Ox(42266);
-     const Kx = new Uint8Array(0);
-     class hx {
-       constructor(xx, Hx, Ox, rx) {
-         let hx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
-           cx = arguments.length > 5 ? arguments[5] : void 0,
-           Jx = arguments.length > 6 ? arguments[6] : void 0;
-         if (this.data = xx, this.type = Hx, this.timestamp = Ox, this.duration = rx, this.sequenceNumber = hx, xx === Kx && void 0 === cx) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
-         if (void 0 === cx && (cx = xx.byteLength), !(xx instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
-         if ("key" !== Hx && "delta" !== Hx) throw new TypeError('type must be either "key" or "delta".');
-         if (!Number.isFinite(Ox)) throw new TypeError("timestamp must be a number.");
-         if (!Number.isFinite(rx) || rx < 0) throw new TypeError("duration must be a non-negative number.");
-         if (!Number.isFinite(hx)) throw new TypeError("sequenceNumber must be a number.");
-         if (!Number.isInteger(cx) || cx < 0) throw new TypeError("byteLength must be a non-negative integer.");
-         if (void 0 !== Jx && ("object" !== typeof Jx || !Jx)) throw new TypeError("sideData, when provided, must be an object.");
-         if (void 0 !== Jx?.alpha && !(Jx.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
- ... (59 more removed lines; see GitHub link above)
+     var Be = Pe(59),
+       fe = Pe(4009);
+ 
+     function Ee(ee, Me, Pe) {
+       const Ee = (0, Be.useRef)(null),
+         {
+           width: Ne,
+           height: Qe
+         } = (0, fe.b)(ee);
+       (0, Be.useEffect)((() => {
+         const Pe = Me(ee.current);
+         return Ee.current = Pe, () => {
+           Pe.close(), Ee.current = null
+         }
+       }), [ee, Me]), (0, Be.useEffect)((() => {
+         Ne <= 0 || Qe <= 0 || Ee.current.resize(Ne, Qe)
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L6696` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L29) · [Before (L6696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L6696)

```diff
-   42343: (xx, Hx, Ox) => {
+   54953: (ee, Me, Pe) => {
```

#### 5. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L6698-L6700` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L31) · [Before (L6698-L6700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L6698-L6700)

```diff
-       b: () => Qx,
-       c: () => Xx,
-       e: () => Rx,
+       d: () => ke,
```

#### 6. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L6702` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L33) · [Before (L6702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L6702)

```diff
-       k: () => Px
+       l: () => Fe
```

#### 7. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L6704-L6755` → after: `L35-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L35-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L35-L44) · [Before (L6704-L6755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L6704-L6755)

```diff
-     var rx = Ox(42266),
-       Kx = Ox(42296),
-       hx = function(xx, Hx, Ox) {
-         if (null !== Hx && void 0 !== Hx) {
-           if ("object" !== typeof Hx && "function" !== typeof Hx) throw new TypeError("Object expected.");
-           var rx, Kx;
-           if (Ox) {
-             if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
-             rx = Hx[Symbol.asyncDispose]
-           }
-           if (void 0 === rx) {
-             if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
-             rx = Hx[Symbol.dispose], Ox && (Kx = rx)
-           }
-           if ("function" !== typeof rx) throw new TypeError("Object not disposable.");
-           Kx && (rx = function() {
- ... (36 more removed lines; see GitHub link above)
+     var Be = Pe(39621),
+       fe = Pe(41247);
+ 
+     function Ee(ee, Me) {
+       let [Pe, Be, fe] = ee;
+       return [0, .5, 1].map((ee => ({
+         timeFraction: ee,
+         rotation: {
+           eN: "catmull-rom-spline",
+           point: [Pe, Be, fe + (.5 === ee ? Me : 0)]
```

#### 8. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L6757-L6772` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L46) · [Before (L6757-L6772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L6757-L6772)

```diff
-       }("function" === typeof SuppressedError ? SuppressedError : function(xx, Hx, Ox) {
-         var rx = new Error(Ox);
-         return rx.name = "SuppressedError", rx.error = xx, rx.suppressed = Hx, rx
-       });
-     (0, rx.ic)();
-     let Jx = -1 / 0,
-       tx = -1 / 0,
-       Sx = null;
-     "undefined" !== typeof FinalizationRegistry && (Sx = new FinalizationRegistry((xx => {
-       const Hx = performance.now();
-       "video" === xx.type ? (Hx - Jx >= 1e3 && (Kx.d._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), Jx = Hx), "undefined" !== typeof V … [truncated]
-     })));
-     class Dx {
-       constructor() {
-         this._referenceCount = 0, this._lastAllocationBuffer = null
-       }
+       })))
```

#### 9. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L6774-L7063` → after: `L48-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L48-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L48-L59) · [Before (L6774-L7063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L6774-L7063)

```diff
-     const ox = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
-       ix = new Set(ox);
-     class Xx {
-       get codedWidth() {
-         return this.visibleRect.width
-       }
-       get codedHeight() {
-         return this.visibleRect.height
-       }
-       get displayWidth() {
-         return this.rotation % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight
-       }
-       get displayHeight() {
-         return this.rotation % 180 === 0 ? this.squarePixelHeight : this.squarePixelWidth
-       }
-       get microsecondTimestamp() {
- ... (274 more removed lines; see GitHub link above)
+ 
+     function Ne(ee, Me, Pe) {
+       return {
+         cE: 3200,
+         loop: !0,
+         sE: {
+           Root: {
+             timeline: [0, .5, 1].map((ee => ({
+               timeFraction: ee,
+               position: {
+                 eN: "catmull-rom-spline",
+                 point: [0, .5 === ee ? .18 : 0, 0]
```

#### 10. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L7065-L7260` → after: `L61-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L61-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L61-L70) · [Before (L7065-L7260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L7065-L7260)

```diff
-               rx && (Kx[Hx + 3] = 255)
-             }
-         }
-         return Sx
-       }
-       toVideoFrame() {
-         if (this._closed) throw new Error("VideoSample is closed.");
-         if ((0, rx.I)(null !== this._data), this._data instanceof Dx) {
-           if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
-           const xx = this._data.getDataPlanes();
-           if ((0, rx.Nb)(xx)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
-           const Hx = xx.reduce(((xx, Hx) => xx + Hx.data.byteLength), 0),
-             Ox = new Uint8Array(Hx);
-           let Kx = 0;
-           const hx = [];
-           for (const rx of xx) Ox.set(rx.data, Kx), hx.push(Kx), Kx += rx.data.byteLength;
- ... (180 more removed lines; see GitHub link above)
+             })))
+           },
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((ee => ({
+               timeFraction: ee,
+               rotation: {
+                 eN: "catmull-rom-spline",
+                 point: [0, .25 === ee ? .12 : .75 === ee ? -.12 : 0, 0]
+               }
+             })))
```

#### 11. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L7262-L7266` → after: `L72-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L72-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L72-L77) · [Before (L7262-L7266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L7262-L7266)

```diff
-           alpha: xx.alpha ?? "keep"
-         };
-         for (const Xx of Ix) {
-           let xx = Xx(this, ix);
-           if ((0, rx.Nb)(xx) && (xx = await xx), null !== xx) return xx
+           ArmLeftMesh: {
+             timeline: Ee(ee, Pe)
+           },
+           ArmRightMesh: {
+             timeline: Ee(Me, -Pe)
+           }
```

#### 12. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L7310-L7361` → after: `L81-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L81-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L81-L116) · [Before (L7310-L7361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L7310-L7361)

```diff
-     const Ix = [],
-       jx = [];
-     let Nx = 0;
-     const Ax = (xx, Hx) => {
-       for (const rx of jx)
-         if (rx.canvas.width === xx && rx.canvas.height === Hx) return rx.age = Nx++, {
-           canvas: rx.canvas,
-           context: rx.context,
-           isNew: !1
-         };
-       let Ox;
-       if ("undefined" !== typeof OffscreenCanvas) Ox = new OffscreenCanvas(xx, Hx);
-       else {
-         if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideo … [truncated]
-         Ox = document.createElement("canvas"), Ox.width = xx, Ox.height = Hx
-       }
- ... (36 more removed lines; see GitHub link above)
+     const Qe = Ne([0, 0, 0], [0, 0, 0], .07),
+       Fe = (0, fe.c)((0, Be.h)(Qe), "mobIdle"),
+       ge = Ne([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       Ue = Ne([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       Ke = (0, fe.c)((0, Be.h)(ge), "gunReady"),
+       ke = (0, fe.c)((0, Be.h)(Ue), "gunAimed")
+   },
+   41247: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => fe,
+       d: () => Ee
+     });
+     const Be = new WeakMap;
+ 
+     function fe(ee, Me) {
+       return Be.set(ee, Me), ee
+ ... (20 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L7364-L7523` → after: `L119-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L119-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L119-L123) · [Before (L7364-L7523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L7364-L7523)

```diff
-     const Tx = xx => "undefined" !== typeof VideoFrame && xx instanceof VideoFrame,
-       ax = (xx, Hx, Ox) => {
-         const Kx = Math.min(xx.left, Hx),
-           hx = Math.min(xx.top, Ox),
-           cx = Math.min(xx.width, Hx - Kx),
-           Jx = Math.min(xx.height, Ox - hx);
-         return (0, rx.I)(cx >= 0), (0, rx.I)(Jx >= 0), {
-           left: Kx,
-           top: hx,
-           width: cx,
-           height: Jx
-         }
-       },
-       Px = (xx, Hx) => {
-         if (!xx || "object" !== typeof xx) throw new TypeError(Hx + "crop, when provided, must be an object.");
-         if (!Number.isInteger(xx.left) || xx.left < 0) throw new TypeError(Hx + "crop.left must be a non-negative integer.");
- ... (144 more removed lines; see GitHub link above)
+     const Ee = {
+         yaw: .61 * Math.PI,
+         pitch: Math.PI / 2.05,
+         radius: 30,
+         target: [0, 0, 0]
```

#### 14. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L7525-L7535` → after: `L125-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L125-L128) · [Before (L7525-L7535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L7525-L7535)

```diff
-       dx = (xx, Hx) => {
-         if (null === xx) return !0;
-         const Ox = Yx(xx);
-         for (let rx = 0; rx < Ox.length; rx++) {
-           const xx = Ox[rx],
-             Kx = xx.widthDivisor,
-             hx = xx.heightDivisor;
-           if ((Hx.x || 0) % Kx !== 0) return !1;
-           if ((Hx.y || 0) % hx !== 0) return !1
-         }
-         return !0
+       Ne = {
+         ...Ee,
+         radius: 33,
+         target: [0, 3.9, 0]
```

#### 15. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L7537-L7573` → after: `L130-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L130-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L130-L135) · [Before (L7537-L7573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L7537-L7573)

```diff
-       Gx = (xx, Hx, Ox) => {
-         const rx = Yx(Hx),
-           Kx = rx.length;
-         if (void 0 !== Ox && Ox.length !== Kx) throw new TypeError(`Layout must have ${Kx} planes.`);
-         let hx = 0;
-         const cx = [],
-           Jx = [];
-         for (let tx = 0; tx < Kx; tx++) {
-           const Hx = rx[tx],
-             Kx = Hx.sampleBytes,
-             Sx = Hx.widthDivisor,
-             Dx = Hx.heightDivisor,
-             ox = {
-               destinationOffset: 0,
-               destinationStride: 0,
-               sourceTop: 0,
- ... (21 more removed lines; see GitHub link above)
+       Qe = {
+         player: Ee,
+         store: Ne,
+         showcase: {
+           ...Ne,
+           target: [0, 1.9, 0]
```

#### 16. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L7575-L7580` → after: `L137-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L137-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L137-L142) · [Before (L7575-L7580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L7575-L7580)

```diff
-       },
-       bx = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
-     class Mx {
-       constructor() {
-         this._referenceCount = 0
-       }
+       };
+ 
+     function Fe(ee, Me) {
+       ee instanceof Promise ? ee.then(Me).catch((ee => {
+         console.error("Couldn't open the preview", ee)
+       })) : Me(ee)
```

#### 17. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L7590-L7738` → after: `L146-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L146-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L146-L148) · [Before (L7590-L7738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L7590-L7738)

```diff
-         if (this._closed = !1, ex(xx)) {
-           if (null === xx.format) throw new TypeError("AudioData with null format is not supported.");
-           this._data = xx, this.format = xx.format, this.sampleRate = xx.sampleRate, this.numberOfFrames = xx.numberOfFrames, this.numberOfChannels = xx.numberOfChannels, this.timestamp = xx.timestamp / 1e6, this.duration = xx.numberOfFrames / xx.sampleRate
-         } else if (xx instanceof Mx) {
-           if (this._data = xx, xx._referenceCount++, this.format = xx.getFormat(), !bx.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
-           if (this.sampleRate = xx.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
-           if (this.numberOfFrames = xx.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
-           if (this.numberOfChannels = xx.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
-           if (this.timestamp = xx.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
-           this.duration = this.numberOfFrames / this.sampleRate
-         } else {
-           if (!xx || "object" !== typeof xx) throw new TypeError("Invalid AudioDataInit: must be an object.");
-           if (!bx.has(xx.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
-           if (!Number.isFinite(xx.sampleRate) || xx.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
-           if (!Number.isInteger(xx.numberOfChannels) || 0 === xx.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
-           if (!Number.isFinite(xx?.timestamp)) throw new TypeError("init.timestamp must be a number.");
- ... (133 more removed lines; see GitHub link above)
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, Fe(ee, (ee => {
+           this.closed ? ee.close() : (this.opened = ee, null !== this.size && ee.resize(this.size.width, this.size.height), null !== this.view && ee.show(this.view))
+         }))
```

#### 18. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L7740-L7757` → after: `L150-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L150-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L150-L152) · [Before (L7740-L7757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L7740-L7757)

```diff
-       clone() {
-         if (this._closed) throw new Error("AudioSample is closed.");
-         if (this._data instanceof Mx) {
-           const xx = new Qx(this._data);
-           return xx.setTimestamp(this.timestamp), xx
-         }
-         if (ex(this._data)) {
-           const xx = new Qx(this._data.clone());
-           return xx.setTimestamp(this.timestamp), xx
-         }
-         return new Qx({
-           format: this.format,
-           sampleRate: this.sampleRate,
-           numberOfFrames: this.numberOfFrames,
-           numberOfChannels: this.numberOfChannels,
-           timestamp: this.timestamp,
- ... (2 more removed lines; see GitHub link above)
+       show(ee) {
+         var Me;
+         this.view = ee, null === (Me = this.opened) || void 0 === Me || Me.show(ee)
```

#### 19. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L7759-L7791` → after: `L154-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L154-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L154-L159) · [Before (L7759-L7791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L7759-L7791)

```diff
-       trim(xx) {
-         let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
-         if (!Number.isInteger(xx) || xx < 0) throw new TypeError("startFrame must be a non-negative integer.");
-         if (!Number.isInteger(Hx) || Hx < 0) throw new TypeError("endFrame must be a non-negative integer.");
-         if (xx > this.numberOfFrames) throw new RangeError("startFrame out of range.");
-         if (Hx > this.numberOfFrames) throw new RangeError("endFrame out of range.");
-         if (Hx < xx) throw new RangeError("endFrame must not be less than startFrame.");
-         if (this._closed) throw new Error("AudioSample is closed.");
-         const Ox = Hx - xx,
-           rx = mx(this.format);
-         let Kx;
-         if (sx(this.format)) {
-           const Hx = Ox * rx;
-           if (Kx = new Uint8Array(Hx * this.numberOfChannels), Ox > 0)
-             for (let rx = 0; rx < this.numberOfChannels; rx++) this.copyTo(Kx.subarray(rx * Hx, (rx + 1) * Hx), {
-               planeIndex: rx,
- ... (17 more removed lines; see GitHub link above)
+       resize(ee, Me) {
+         var Pe;
+         this.size = {
+           width: ee,
+           height: Me
+         }, null === (Pe = this.opened) || void 0 === Pe || Pe.resize(ee, Me)
```

#### 20. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L7794-L7912` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L162-L163) · [Before (L7794-L7912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L7794-L7912)

```diff
-         this._closed || (Sx?.unregister(this), this._data instanceof Mx ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : ex(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
-       }
-       toAudioData() {
-         if (this._closed) throw new Error("AudioSample is closed.");
-         return this._data instanceof Mx ? this._createAudioDataFromData() : ex(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
-           format: this.format,
-           sampleRate: this.sampleRate,
-           numberOfFrames: this.numberOfFrames,
-           numberOfChannels: this.numberOfChannels,
-           timestamp: this.microsecondTimestamp,
-           data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
-         })
-       }
-       _createAudioDataFromData() {
-         if (sx(this.format)) {
-           const xx = this.allocationSize({
- ... (103 more removed lines; see GitHub link above)
+         var ee;
+         this.closed = !0, null === (ee = this.opened) || void 0 === ee || ee.close(), this.opened = null
```

#### 21. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L8083-L8117` → after: `L168-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L168-L170) · [Before (L8083-L8117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L8083-L8117)

```diff
-         this.preambleText = null, this.preambleEmitted = !1, this.options = xx
-       }
-       parse(xx) {
-         let Hx;
-         if (xx = xx.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), rx.lastIndex = 0, !this.preambleText) {
-           if (!Kx.test(xx)) throw new Error("WebVTT preamble incorrect.");
-           Hx = rx.exec(xx);
-           const Ox = xx.slice(0, Hx?.index ?? xx.length).trimEnd();
-           if (!Ox) throw new Error("No WebVTT preamble provided.");
-           this.preambleText = Ox, Hx && (xx = xx.slice(Hx.index), rx.lastIndex = 0)
-         }
-         for (; Hx = rx.exec(xx);) {
-           const Ox = xx.slice(0, Hx.index),
-             Kx = Hx[1],
-             hx = Hx.index + Hx[0].length,
-             cx = xx.indexOf("\n", hx) + 1,
- ... (19 more removed lines; see GitHub link above)
+         this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(ee).then((ee => ee.ready)), Fe(ee, (ee => {
+           this.closed ? ee.close() : (this.opened = ee, null !== this.size && ee.resize(...this.size))
+         }))
```

#### 22. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L8119-L8131` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L172-L173) · [Before (L8119-L8131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L8119-L8131)

```diff
-     }
-     const Jx = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
-       tx = xx => {
-         const Hx = Jx.exec(xx);
-         if (!Hx) throw new Error("Expected match.");
-         return 36e5 * Number(Hx[1] || "0") + 6e4 * Number(Hx[2]) + 1e3 * Number(Hx[3]) + Number(Hx[4])
-       },
-       Sx = xx => {
-         const Hx = Math.floor(xx / 36e5),
-           Ox = Math.floor(xx % 36e5 / 6e4),
-           rx = Math.floor(xx % 6e4 / 1e3),
-           Kx = xx % 1e3;
-         return Hx.toString().padStart(2, "0") + ":" + Ox.toString().padStart(2, "0") + ":" + rx.toString().padStart(2, "0") + "." + Kx.toString().padStart(3, "0")
+       get dev() {
+         return this.opened.dev
```

#### 23. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L8133-L8147` → after: `L175-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L175-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L175-L177) · [Before (L8133-L8147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L8133-L8147)

```diff
-   },
-   42321: (xx, Hx, Ox) => {
-     var rx;
-     Ox.d(Hx, {
-       c: () => Sx,
-       e: () => Dx,
-       h: () => ix,
-       i: () => cx
-     });
-     var Kx = Ox(42327),
-       hx = Ox(42266);
-     "undefined" !== typeof(rx || (rx = Ox.t(Kx, 2))) && (rx || (rx = Ox.t(Kx, 2)));
-     class cx extends hx.j {
-       constructor() {
-         super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
+       isReady() {
+         var ee, Me;
+         return null !== (ee = null === (Me = this.opened) || void 0 === Me ? void 0 : Me.isReady()) && void 0 !== ee && ee
```

#### 24. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L8149-L8150` → after: `L179-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L179-L181) · [Before (L8149-L8150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L8149-L8150)

```diff
-       _setMonotonicity(xx) {
-         !1 !== this._monotonicity && (this._monotonicity = xx)
+       setCosmetic(ee, Me) {
+         var Pe;
+         null === (Pe = this.opened) || void 0 === Pe || Pe.setCosmetic(ee, Me)
```

#### 25. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L8152-L8156` → after: `L183-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L183-L185) · [Before (L8152-L8156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L8152-L8156)

```diff
-       _dispatchWrite(xx, Hx) {
-         this.onwrite?.(xx, Hx), this._emit("write", {
-           start: xx,
-           end: Hx
-         })
+       setNametag(ee) {
+         var Me;
+         null === (Me = this.opened) || void 0 === Me || Me.setNametag(ee)
```

#### 26. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L8158-L8160` → after: `L187-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L187-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L187-L189) · [Before (L8158-L8160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L8158-L8160)

```diff
-       slice(xx) {
-         if (!Number.isInteger(xx) || xx < 0) throw new TypeError("offset must be a non-negative integer.");
-         return new ox(this, xx)
+       playEmote(ee) {
+         var Me;
+         null === (Me = this.opened) || void 0 === Me || Me.playEmote(ee)
```

#### 27. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L8162-L8177` → after: `L191-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L191-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L191-L193) · [Before (L8162-L8177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L8162-L8177)

```diff
-     }
-     const Jx = 65536,
-       tx = 2 ** 32;
-     class Sx extends cx {
-       constructor() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         if (super(), this.buffer = null, this._maxPos = 0, !xx || "object" !== typeof xx) throw new TypeError("BufferTarget options, when provided, must be an object.");
-         if (void 0 !== xx.onFinalize && "function" !== typeof xx.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
-         if (this._options = xx, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
-           this._buffer = new ArrayBuffer(Jx, {
-             maxByteLength: tx
-           })
-         } catch {
-           this._buffer = new ArrayBuffer(Jx), this._supportsResize = !1
-         } else this._buffer = new ArrayBuffer(Jx);
-         this._bytes = new Uint8Array(this._buffer)
+       setOrbit(ee) {
+         var Me;
+         null === (Me = this.opened) || void 0 === Me || Me.setOrbit(ee)
```

#### 28. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L8179-L8190` → after: `L195-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L195-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L195-L197) · [Before (L8179-L8190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L8179-L8190)

```diff
-       _ensureSize(xx) {
-         let Hx = this._buffer.byteLength;
-         for (; Hx < xx;) Hx *= 2;
-         if (Hx !== this._buffer.byteLength) {
-           if (Hx > tx) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
-           if (this._supportsResize) this._buffer.resize(Hx);
-           else {
-             const xx = new ArrayBuffer(Hx),
-               Ox = new Uint8Array(xx);
-             Ox.set(this._bytes, 0), this._buffer = xx, this._bytes = Ox
-           }
-         }
+       resetCamera() {
+         var ee;
+         null === (ee = this.opened) || void 0 === ee || ee.resetCamera()
```

#### 29. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L8192-L8194` → after: `L199-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L199-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L199-L201) · [Before (L8192-L8194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L8192-L8194)

```diff
-       _start() {}
-       _write(xx, Hx) {
-         this._ensureSize(Hx + xx.byteLength), this._bytes.set(xx, Hx), this._maxPos = Math.max(this._maxPos, Hx + xx.byteLength), this._dispatchWrite(Hx, Hx + xx.byteLength)
+       async untilDrawn(ee) {
+         var Me;
+         await this.ready, await (null === (Me = this.opened) || void 0 === Me ? void 0 : Me.untilDrawn(ee))
```

#### 30. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L8196-L8198` → after: `L203-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L203-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L203-L205) · [Before (L8196-L8198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L8196-L8198)

```diff
-       async _flush() {}
-       async _finalize() {
-         this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
+       resize() {
+         for (var ee, Me = arguments.length, Pe = new Array(Me), Be = 0; Be < Me; Be++) Pe[Be] = arguments[Be];
+         this.size = Pe, null === (ee = this.opened) || void 0 === ee || ee.resize(...Pe)
```

#### 31. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L8200-L8202` → after: `L207-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L207-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L207-L209) · [Before (L8200-L8202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L8200-L8202)

```diff
-       async _close() {}
-       _getSlice(xx, Hx) {
-         return this._bytes.slice(xx, Hx)
+       close() {
+         var ee;
+         this.closed = !0, null === (ee = this.opened) || void 0 === ee || ee.close(), this.opened = null
```

#### 32. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L8205-L8208` → after: `L212-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L212-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L212-L214) · [Before (L8205-L8208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L8205-L8208)

```diff
-     class Dx extends cx {
-       _start() {}
-       _write(xx, Hx) {
-         this._dispatchWrite(Hx, Hx + xx.byteLength)
+     const Ke = new class {
+       constructor() {
+         this.host = null, this.makeDefault = null
```

#### 33. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L8210-L8212` → after: `L216-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L216-L217) · [Before (L8210-L8212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L8210-L8212)

```diff
-       async _flush() {}
-       async _finalize() {
-         this._emit("finalized")
+       setHost(ee) {
+         this.host = ee
```

#### 34. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L8214-L8218` → after: `L219-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L219-L220) · [Before (L8214-L8218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L8214-L8218)

```diff
-       async _close() {}
-     }
-     class ox extends cx {
-       constructor(xx, Hx) {
-         super(), this._baseTarget = xx, this._offset = Hx
+       setDefaultHost(ee) {
+         this.makeDefault = ee
```

#### 35. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L8220-L8222` → after: `L222-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L222-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L222-L227) · [Before (L8220-L8222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L8220-L8222)

```diff
-       _start() {}
-       _write(xx, Hx) {
-         this._baseTarget._write(xx, this._offset + Hx), this._dispatchWrite(Hx, Hx + xx.byteLength)
+       current() {
+         if (null === this.host) {
+           if (null === this.makeDefault) throw new Error("no preview host");
+           this.host = this.makeDefault()
+         }
+         return this.host
```

#### 36. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L8224-L8225` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L229-L230) · [Before (L8224-L8225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L8224-L8225)

```diff
-       _flush() {
-         return this._baseTarget._flush()
+       openMob(ee) {
+         return new ge(this.current().openMob(ee))
```

#### 37. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L8227-L8228` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L232-L233) · [Before (L8227-L8228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L8227-L8228)

```diff
-       async _finalize() {
-         this._emit("finalized")
+       openPet(ee) {
+         return new ge(this.current().openPet(ee))
```

#### 38. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L8230-L8232` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L235-L236) · [Before (L8230-L8232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L8230-L8232)

```diff
-       async _close() {}
-       _setMonotonicity(xx) {
-         super._setMonotonicity(xx), this._baseTarget._setMonotonicity(xx)
+       openMobLineup(ee) {
+         return new ge(this.current().openMobLineup(ee))
```

#### 39. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L8234-L8238` → after: `L238-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L238-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L238-L242) · [Before (L8234-L8238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L8234-L8238)

```diff
-     }
-     class ix {
-       constructor(xx, Hx) {
-         if (this.rootPath = xx, this.getTarget = Hx, "string" !== typeof xx) throw new TypeError("rootPath must be a string.");
-         if ("function" !== typeof Hx) throw new TypeError("getTarget must be a function.")
+       sharesCharacter() {
+         return !0 === this.current().sharesCharacter
+       }
+       openCharacter(ee, Me) {
+         return new Ue(this.current().openCharacter(ee, Me))
```

#### 40. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L8242-L8248` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L246) · [Before (L8242-L8248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L8242-L8248)

```diff
-   42299: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => rx
-     });
-     const rx = "Mediabunny v1.61.3"
-   },
-   42314: (xx, Hx, Ox) => {
+   36198: (ee, Me, Pe) => {
```

#### 41. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L8250` → after: `L248-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L248-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L248-L250) · [Before (L8250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L8250)

```diff
-       c: () => Kx
+       d: () => Be.e,
+       g: () => Be.f,
+       i: () => Be.j
```

#### 42. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L8252` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L252) · [Before (L8252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L8252)

```diff
-     var rx = Ox(42266);
+     var Be = Pe(36202);
```

#### 43. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L8254-L8265` → after: `L254-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L254-L255) · [Before (L8254-L8265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L8254-L8265)

```diff
-       constructor(xx, Hx) {
-         if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, xx._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
-         this.target = xx, xx._setMonotonicity(Hx), xx._writerAcquired = !0
-       }
-       start() {
-         (0, rx.I)(!this.started), this.target._start(), this.started = !0
-       }
-       write(xx) {
-         (0, rx.I)(this.started && !this.finalized), this.maybeTrackWrites(xx), this.target._write(xx, this.pos), this.pos += xx.byteLength
-       }
-       seek(xx) {
-         this.pos = xx
+       constructor(ee) {
+         this.load = ee, this.loaded = null, this.loading = null
```

#### 44. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L8267-L8268` → after: `L257-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L257-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L257-L260) · [Before (L8267-L8268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L8267-L8268)

```diff
-       getPos() {
-         return this.pos
+       run(ee) {
+         return null !== this.loaded ? ee(this.loaded) : (this.loading ??= this.load().then((ee => (this.loaded = ee, ee)), (ee => {
+           throw this.loading = null, ee
+         })), this.loading.then(ee))
```

#### 45. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L8270-L8271` → after: `L262-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L262-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L262-L265) · [Before (L8270-L8271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L8270-L8271)

```diff
-       async flush() {
-         return (0, rx.I)(this.started && !this.finalized), this.target._flush()
+     }
+     class Ee {
+       constructor() {
+         this.sharesCharacter = !0, this.mobScene = new fe((() => Promise.all([Pe.e(89), Pe.e(278), Pe.e(277), Pe.e(302), Pe.e(119), Pe.e(303), Pe.e(93), Pe.e(90), Pe.e(300), Pe.e(91), Pe.e(92), Pe.e(310), Pe.e(304), Pe.e(309), Pe.e(307), Pe.e(299), Pe.e(322), Pe.e(274), Pe.e(290) … [truncated]
```

#### 46. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L8273-L8274` → after: `L267-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L267-L268) · [Before (L8273-L8274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L8273-L8274)

```diff
-       async finalize() {
-         (0, rx.I)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
+       openMob(ee) {
+         return this.mobScene.run((Me => Me.openMobPreview(ee)))
```

#### 47. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L8276-L8290` → after: `L270-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L270-L271) · [Before (L8276-L8290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L8276-L8290)

```diff
-       maybeTrackWrites(xx) {
-         if (!this.trackedWrites) return;
-         let Hx = this.getPos();
-         if (Hx < this.trackedStart) {
-           if (Hx + xx.byteLength <= this.trackedStart) return;
-           xx = xx.subarray(this.trackedStart - Hx), Hx = 0
-         }
-         const Ox = Hx + xx.byteLength - this.trackedStart;
-         let rx = this.trackedWrites.byteLength;
-         for (; rx < Ox;) rx *= 2;
-         if (rx !== this.trackedWrites.byteLength) {
-           const xx = new Uint8Array(rx);
-           xx.set(this.trackedWrites, 0), this.trackedWrites = xx
-         }
-         this.trackedWrites.set(xx, Hx - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, Hx + xx.byteLength)
+       openPet(ee) {
+         return this.mobScene.run((Me => Me.openPetPreview(ee)))
```

#### 48. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L8292-L8293` → after: `L273-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L273-L274) · [Before (L8292-L8293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L8292-L8293)

```diff
-       startTrackingWrites() {
-         this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
+       openMobLineup(ee) {
+         return this.mobScene.run((Me => Me.openMobLineupPreview(ee)))
```

#### 49. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L8295-L8302` → after: `L276-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/241.js#L276-L277) · [Before (L8295-L8302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/241.js#L8295-L8302)

```diff
-       stopTrackingWrites() {
-         if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
-         const xx = {
-           data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
-           start: this.trackedStart,
-           end: this.trackedEnd
-         };
-         return this.trackedWrites = null, xx
+       openCharacter(ee, Me) {
+         return this.characterScene.run((Pe => Pe.openCharacterPreview(ee, Me)))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/242.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/242.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee)

#### 1. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/242.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/242.js#L4)

```diff
-   43787: (xx, Hx, Ox) => {
+   55202: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/242.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/242.js#L6)

```diff
-       default: () => hx
+       MobPreview: () => Ke
```

#### 3. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L8-L9` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/242.js#L8-L14) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/242.js#L8-L9)

```diff
-     var rx = Ox(38213),
-       Kx = Ox.n(rx);
+     var Be = Pe(59),
+       fe = Pe(1251),
+       Ee = Pe.n(fe),
+       Ne = Pe(54957),
+       Qe = Pe(36198),
+       Fe = Pe(54953),
+       ge = Pe(1456);
```

#### 4. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L11-L12` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/242.js#L16-L17) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/242.js#L11-L12)

```diff
-     function hx() {
-       return Kx()('/*! For license information please see replayMoments.worker.0842da8c.worker.js.LICENSE.txt */\n(()=>{var xx={3:(xx,Hx,Ox)=>{var rx=Ox(9),Kx=Ox(25);xx.exports={Protocol:rx.Service,assemble:rx.assembleProtocol},Kx.copyOwnProperties(rx,xx.exports)},9:(xx,Hx,Ox)=>{ … [truncated]
+     function Ue(ee) {
+       return Qe.i.openMob(ee)
```

#### 5. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L15-L24` → after: `L38-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L38-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/242.js#L38-L110) · [Before (L15-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/242.js#L15-L24)

```diff
-   38213: xx => {
-     xx.exports = function(xx, Hx, Ox, rx) {
-       var Kx = self || window;
-       try {
-         try {
-           var hx;
-           try {
-             hx = new Kx.Blob([xx])
-           } catch (Sx) {
-             (hx = new(Kx.BlobBuilder || Kx.WebKitBlobBuilder || Kx.MozBlobBuilder || Kx.MSBlobBuilder)).append(xx), hx = hx.getBlob()
+   54957: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => Ee
+     });
+     var Be = Pe(59),
+       fe = Pe(4009);
+ 
+     function Ee(ee, Me, Pe) {
+       const Ee = (0, Be.useRef)(null),
+         {
+           width: Ne,
+           height: Qe
+         } = (0, fe.b)(ee);
+       (0, Be.useEffect)((() => {
+         const Pe = Me(ee.current);
+         return Ee.current = Pe, () => {
+ ... (57 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/243.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/243.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9)

#### 1. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L4)

```diff
-   54874: (xx, Hx, Ox) => {
+   38844: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L6-L7)

```diff
-       loadGlbAsset: () => uH,
-       loadGlbTree: () => FH
+       default: () => PM
```

#### 3. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L9-L11` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L8-L12) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L9-L11)

```diff
-     var rx = Ox(40270),
-       Kx = Ox(142),
-       hx = Ox(1376);
+     var Be = Pe(59);
+     const fe = "newPlayerDeal",
+       Ee = 36e5,
+       Ne = [4, 12, 20, 20, 30];
+     const Qe = 12 * Ee;
```

#### 4. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L14` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L15) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L14)

```diff
-       return (0, Kx.isDiscordClient)() ? `https://${hx.e.discordDomain}/${xx.href}` : xx.href
+       return ee - Qe
```

#### 5. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L24-L25` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L18-L20) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L24-L25)

```diff
-     function ox() {
-       return Dx()('(()=>{class xx extends Error{}function Hx(Hx,Ox){const rx=Hx._malloc(Ox);if(0===rx)throw new xx(`Draco: the decoder\'s heap refused ${Ox} bytes`);return rx}function Ox(Ox,rx,Kx,hx){let cx=null,Jx=null,tx=null;try{cx=new Ox.Decoder,Jx=new Ox.DecoderBuffer,Jx.Ini … [truncated]
+     function ge(ee, Me, Pe) {
+       const Be = Fe(Pe);
+       return Me >= Be && Me < Pe && (null === ee.lastShownAt || ee.lastShownAt < Be)
```

#### 6. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L44-L45` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L23) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L44-L45)

```diff
-     function Yx() {
-       if (!Ax) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
+     function Ue(ee, Me) {
```

#### 7. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L47-L48` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L25-L28) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L47-L48)

```diff
-         scriptUrl: xx,
-         wasmBinaryUrl: Hx
+         arrival: Pe,
+         now: Be,
+         endsAt: fe,
+         playedOnDevice: Qe
```

#### 8. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L50-L73` → after: `L30-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L30-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L30-L59) · [Before (L50-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L50-L73)

```diff
-       return fx ??= (0, tx.B)(Hx), fx.catch((() => {
-         fx = null
-       })), zx.workersStarted++, Promise.all([fx, (0, Ix.o)()]).then((Hx => {
-         let [Ox] = Hx;
-         return new Promise(((Hx, rx) => {
-           const Kx = new ox;
-           Kx.onerror = xx => {
-             Kx.onmessage = null, Kx.onerror = null, Kx.terminate(), rx(new Error("Draco: the decode worker failed to start" + (xx.message ? `: ${xx.message}` : " (its script did not load)")))
-           }, Kx.onmessage = xx => {
-             let {
-               data: Ox
-             } = xx;
-             Kx.onmessage = null, Kx.onerror = null, "initDone" === Ox.id ? Hx(Kx) : (Kx.terminate(), rx(new Error(`Draco: ${"initError"===Ox.id?Ox.message:"the worker did not start"}`)))
-           };
-           const hx = Ox.slice().buffer,
-             cx = {
- ... (8 more removed lines; see GitHub link above)
+       return !(Be >= fe || !Qe) && (!(!ge(ee, Be, fe) && 0 !== ee.shownCount && null !== ee.lastShownAt) || "open" === Pe && Be - ee.lastShownAt >= (Fe = ee.shownCount, Ne[Math.min(Math.max(Fe, 1), Ne.length) - 1] * Ee));
+       var Fe
+     }
+     var Ke = Pe(340),
+       ke = Pe(1729),
+       ie = Pe(24),
+       de = Pe(3168),
+       me = Pe(4315),
+       Oe = Pe(4321),
+       Re = Pe(2288),
+       ue = Pe(1363),
+       Ze = Pe(1276);
+     var Se = Pe(1605),
+       re = Pe(36),
+       Ie = Pe(712),
+       De = Pe(3710),
+ ... (14 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L76-L102` → after: `L62-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L62-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L62-L106) · [Before (L76-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L76-L102)

```diff
-       const Hx = Tx.indexOf(xx); - 1 !== Hx && Tx.splice(Hx, 1);
-       const Ox = ax.shift();
-       Ox && dx(Ox)
-     }
- 
-     function ux(xx, Hx) {
-       xx.busy = !0, xx.releaseTimer && (clearTimeout(xx.releaseTimer), xx.releaseTimer = null);
-       xx.worker.then((Ox => {
-         const rx = Px++;
-         Ox.onmessage = Kx => {
-           let {
-             data: hx
-           } = Kx;
-           if (("decoded" === hx.id || "decodeError" === hx.id) && hx.seq === rx) {
-             if (Ox.onmessage = null, Ox.onerror = null, "decoded" === hx.id) return zx.decodes++, Hx.resolve({
-               indices: hx.indices,
- ... (11 more removed lines; see GitHub link above)
+       let {
+         shownView: Me,
+         close: Pe,
+         shownAt: fe
+       } = ee;
+       const {
+         t: Ee
+       } = (0, Je.A)(), Ne = (0, oe.W)(), {
+         purchaseUnderWay: Qe,
+         notice: Fe,
+         needsLogin: ge,
+         buyPack: Ue
+       } = (0, ye.f)("popup", (() => {
+         Pe(!1)
+       })), Ke = null === Ne;
+       (0, Be.useEffect)((() => {
+ ... (29 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L104-L117` → after: `L108-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L108-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L108-L120) · [Before (L104-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L104-L117)

```diff
-         }, Ox.onerror = rx => {
-           Ox.onmessage = null, Ox.onerror = null, Ox.terminate(), Hx.reject(new Error(`Draco: the decode worker failed: ${rx.message}`)), Fx(xx)
-         };
-         const Kx = {
-           id: "decode",
-           seq: rx,
-           data: Hx.data,
-           attributeIds: Hx.attributeIds,
-           expected: Hx.expected
-         };
-         Ox.postMessage(Kx, [Hx.data.buffer])
-       }), (Ox => {
-         Hx.reject(Ox instanceof Error ? Ox : new Error(String(Ox))), Fx(xx)
-       }))
+         }), (0, Le.jsx)(le.e, {
+           notice: Fe,
+           className: "SmallTextBold NewPlayerDealNotice"
+         }), (0, Le.jsx)(Xe.K, {
+           className: "NewPlayerDealNoThanks",
+           onClick: () => {
+             ie((() => {
+               Pe(!0)
+             }))
+           },
+           children: Ee("newPlayerDeal:noThanks")
+         })]
+       })
```

#### 11. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L121-L136` → after: `L124-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L124-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L124-L130) · [Before (L121-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L121-L136)

```diff
-       const Hx = Tx.find((xx => !xx.busy));
-       if (Hx) ux(Hx, xx);
-       else {
-         if (Wx ??= (0, Xx.i)() ? 1 : function(xx, Hx) {
-             const Ox = xx ? Math.max(1, Math.min(Math.floor(.5 * xx), 4)) : 1;
-             return Hx ? Math.min(Ox, jx) : Ox
-           }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, ix.isMobile)()), Tx.length < Wx) {
-           const Hx = {
-             worker: Yx(),
-             busy: !0,
-             releaseTimer: null
-           };
-           return Tx.push(Hx), zx.mostWorkers = Math.max(zx.mostWorkers, Tx.length), void ux(Hx, xx)
-         }
-         ax.push(xx)
-       }
+       let {
+         arm: Me,
+         children: Pe
+       } = ee;
+       return (0, Be.useEffect)((() => {
+         (0, oe.Q)(!0)
+       }), []), (0, oe.Z)(Me, "popup"), Pe
```

#### 12. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L139-L147` → after: `L133-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L133-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L133-L157) · [Before (L139-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L139-L147)

```diff
-     function Gx(xx, Hx, Ox) {
-       return new Promise(((rx, Kx) => {
-         dx({
-           data: new Int8Array(xx.buffer, xx.byteOffset, xx.byteLength).slice(),
-           attributeIds: Hx,
-           expected: Ox,
-           resolve: rx,
-           reject: Kx
-         })
+     function Ye(ee) {
+       let Me = null;
+       const Pe = {
+         current: 1 / 0
+       };
+       let Be = () => {};
+       Se.NotificationProvider.showCustomPopup({
+         body: fe => (Be = fe, (0, Le.jsx)(We, {
+           arm: ee.arm,
+           children: (0, Le.jsx)(Ce, {
+             shownView: ee,
+             close: ee => {
+               Me ??= ee, fe()
+             },
+             shownAt: Pe
+           })
+ ... (9 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L150-L160` → after: `L160-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L160-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L160-L163) · [Before (L150-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L150-L160)

```diff
-     var bx = Ox(39734),
-       Mx = Ox(39739),
-       Qx = Ox(36164),
-       mx = Ox(36157);
-     const sx = {
-       index: -1,
-       magFilter: void 0,
-       minFilter: void 0,
-       wrapS: void 0,
-       wrapT: void 0
-     };
+     const Te = 2500,
+       xe = 6e4;
+     const He = 500,
+       qe = 6e4;
```

#### 14. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L163-L361` → after: `L166-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L166-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L166-L172) · [Before (L163-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L163-L361)

```diff
-       const Hx = (0, mx.f)(xx.byteLength);
-       if (Hx) throw new Qx.m(Hx);
-       const {
-         json: Ox,
-         bin: rx
-       } = (0, Qx.B)(xx), Kx = (0, mx.d)(Ox, rx);
-       if (Kx) throw new Qx.m(Kx);
-       try {
-         return function(xx, Hx) {
-           var Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx, ox, ix, Xx, Ix, jx, Nx;
-           const Ax = new Map,
-             fx = Ox => {
-               let rx = Ax.get(Ox);
-               if (!rx) {
-                 var Kx;
-                 const hx = xx.bufferViews[Ox],
- ... (183 more removed lines; see GitHub link above)
+       const Me = Date.now() + qe;
+       return new Promise((Pe => {
+         const Be = () => {
+           ee() ? (0, ve.h)() || Se.NotificationProvider.hasPopup() || (0, be.k)() || (0, oe.x)() || null !== ie.d.get("openEverythingMenuName") ? Date.now() > Me ? Pe(!1) : setTimeout(Be, He) : Pe(!0) : Pe(!1)
+         };
+         Be()
+       }))
```

#### 15. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L363` → after: `L174-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L174-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L174-L176) · [Before (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L363)

```diff
-     const ex = new WeakMap;
+     const pe = "newPlayerDealPointerDeferred_";
+     let ce = !1,
+       je = null;
```

#### 16. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L367-L376` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L180) · [Before (L367-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L367-L376)

```diff
-       const rx = null !== (Ox = ex.get(xx)) && void 0 !== Ox ? Ox : Hx(xx);
-       return ex.set(xx, rx), rx
-     }
- 
-     function Ex(xx) {
-       const Hx = xx.bufferView,
-         Ox = 5125 === xx.componentType ? Uint32Array : Uint16Array,
-         rx = Hx.bytes.buffer,
-         Kx = Hx.bytes.byteOffset + (xx.byteOffset || 0);
-       return Kx % Ox.BYTES_PER_ELEMENT !== 0 ? new Ox(rx.slice(Kx, Kx + xx.count * Ox.BYTES_PER_ELEMENT), 0) : new Ox(rx, Kx, xx.count)
+       return (null === (Pe = je) || void 0 === Pe ? void 0 : Pe.accountId) === Me && je.shownCount === ee.shownCount
```

#### 17. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L379-L388` → after: `L183-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L183-L184) · [Before (L379-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L379-L388)

```diff
-     function Rx(xx, Hx) {
-       if (xx.min && xx.max) return [new Float64Array(xx.min), new Float64Array(xx.max)];
-       const Ox = Hx.find((xx => {
-           let {
-             kind: Hx
-           } = xx;
-           return "position" === Hx
-         })),
-         rx = Ox ? (0, Mx.g)(Ox, xx.count) : new Float32Array(0);
-       return (0, Mx.t)(rx.length / 3, ((xx, Hx) => rx[3 * xx + Hx]))
+     function he(ee, Me, Pe) {
+       return !!se(Me, Pe) && (je = null, (0, oe.D)(Pe), Ye(ee), !0)
```

#### 18. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L390-L397` → after: `L186-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L186-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L186-L191) · [Before (L390-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L390-L397)

```diff
- 
-     function Ux(xx) {
-       const Hx = xx.attributes.map((xx => {
-           var Hx, Ox;
-           let {
-             kind: rx,
-             accessor: Kx
-           } = xx;
+     async function te(ee, Me, Pe, Be) {
+       if (ce) return !1;
+       let fe;
+       ce = !0;
+       try {
+         fe = await async function(ee) {
```

#### 19. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L399-L413` → after: `L193-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L193-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L193-L199) · [Before (L399-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L399-L413)

```diff
-             bufferView: hx,
-             numComponents: cx
-           } = Kx;
-           if (!hx) {
-             return {
-               kind: rx,
-               data: px(Kx, (() => new Float32Array(cx * Kx.count))),
-               offset: 0,
-               stride: 4 * cx,
-               components: cx,
-               glType: 5126,
-               isNormalized: !1
-             }
-           }
-           const Jx = null !== (Hx = hx.byteStride) && void 0 !== Hx ? Hx : cx * Qx.b[Kx.componentType];
+             newPlayerDeal: Me,
+             counted: Pe
+           } = await (0, Ze.postJsonWithMetricsCookiesAndJsonResponse)(`${ue.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
+             shownCount: ee
+           }, {
+             retries: 1
+           });
```

#### 20. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L415-L421` → after: `L201-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L201-L202) · [Before (L415-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L415-L421)

```diff
-             kind: rx,
-             data: hx.bytes,
-             offset: null !== (Ox = Kx.byteOffset) && void 0 !== Ox ? Ox : 0,
-             stride: Jx,
-             components: cx,
-             glType: Kx.componentType,
-             isNormalized: Kx.normalized
+             newPlayerDeal: Me,
+             counted: !0 === Pe
```

#### 21. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L423-L427` → after: `L204-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L204-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L204-L213) · [Before (L423-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L423-L427)

```diff
-         })),
-         Ox = xx.indices,
-         rx = Ox && px(Ox, Ex),
-         Kx = xx.position;
-       return new Mx.c(Hx, rx, Kx.count, ...Rx(Kx, Hx))
+         }(Me.shownCount)
+       } catch (Ee) {
+         return console.error("New player deal: counting a showing of its popup failed", Ee), !1
+       } finally {
+         ce = !1
+       }
+       return (0, oe.S)(Pe, fe.newPlayerDeal), fe.counted && null !== fe.newPlayerDeal && (je = {
+         accountId: Be,
+         shownCount: fe.newPlayerDeal.shownCount
+       }, "landingPage" === ie.d.get("gameState") && he(ee, fe.newPlayerDeal, Be)), !0
```

#### 22. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L429` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L215) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L429)

```diff
-     const qx = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];
+     let eM = null;
```

#### 23. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L431-L448` → after: `L217-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L217-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L217-L248) · [Before (L431-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L431-L448)

```diff
-     function Lx(xx, Hx) {
-       const Ox = Hx.attributes.map((xx => {
-         let {
-           kind: Hx,
-           data: Ox,
-           size: rx,
-           byteOffset: Kx,
-           byteStride: hx,
-           normalized: cx
-         } = xx;
-         return {
-           kind: Hx,
-           data: Ox,
-           offset: Kx,
-           stride: hx,
-           components: rx,
- ... (2 more removed lines; see GitHub link above)
+     function MM(ee, Me, Pe, fe, Ee) {
+       var Ne;
+       const {
+         gameState: Qe
+       } = (0, ie.o)(["gameState"]), ke = "landingPage" === Qe, {
+         pointing: de
+       } = (0, De.j)(), me = (0, Be.useRef)(de);
+       me.current = de;
+       const Oe = (0, Be.useRef)(ee);
+       Oe.current = ee;
+       const ue = (0, Be.useRef)(Me);
+       ue.current = Me;
+       const Ze = (0, Be.useRef)(Pe);
+       Ze.current = Pe;
+       const [Se, be] = (0, Be.useState)(null), ve = (0, Be.useRef)(0), ne = (0, Be.useRef)(0), Ae = (0, Be.useRef)(!1), ae = (0, Be.useCallback)((ee => {
+         "open" === function(ee) {
+ ... (16 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L450-L451` → after: `L250-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L250-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L250-L293) · [Before (L450-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L450-L451)

```diff
-       }));
-       return new Mx.c(Ox, Hx.indices, Hx.totalVertices, ...Rx(xx.position, Ox))
+       }), [ke, ae]);
+       const oe = null !== (Ne = null === ee || void 0 === ee ? void 0 : ee.endsAt) && void 0 !== Ne ? Ne : null;
+       (0, Be.useEffect)((() => {
+         if (!ke || null === oe) return;
+         const ee = Fe(oe) - Date.now();
+         if (ee <= 0 || ee > Re.e) return;
+         const Me = setTimeout((() => {
+           ae(!1)
+         }), ee);
+         return () => {
+           clearTimeout(Me)
+         }
+       }), [ke, oe, ae]);
+       const we = null !== ee && null !== fe && null === Ee;
+       (0, Be.useEffect)((() => {
+         if (null === Se || !we || ne.current >= Se.seq) return;
+ ... (28 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L454-L456` → after: `L296-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L296-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L296-L385) · [Before (L454-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L454-L456)

```diff
-     function Vx(xx) {
-       const Hx = xx.lastIndexOf("/");
-       return Hx < 0 ? xx : xx.substring(Hx + 1)
+     function PM() {
+       const {
+         userContext: ee
+       } = (0, Ae.c)(), Me = (0, de.usePurchasesAllowed)(), [Pe, Ee] = (0, Be.useState)(we.k);
+       (0, Be.useEffect)((() => (Ee((0, we.k)()), (0, we.o)(Ee))), []);
+       const Ne = (0, oe.e)(ee);
+       ! function(ee, Me, Pe) {
+         const [Ee, Ne] = (0, Be.useState)(0);
+         (0, Be.useEffect)((() => {
+           if (!Me || null === ee) return;
+           if (null !== Pe) return void(0, oe.N)(ee, (0, we.f)());
+           if (null !== (0, oe.m)(ee)) return;
+           let Be, Ee = !1;
+           return (0, Oe.getBillingClient)().getOfferings(fe).then((Me => {
+             let {
+               offering: Pe
+ ... (74 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L460-L461` → after: `L407-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L407-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L407-L418) · [Before (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L460-L461)

```diff
-       const Hx = xx.lastIndexOf("/");
-       return Hx < 0 ? "" : xx.substring(0, Hx + 1)
+       let {
+         endsAt: Me,
+         className: Pe
+       } = ee;
+       return (0, ie.jsxs)("span", {
+         className: Ee()("NewPlayerDealClock", Pe),
+         children: [(0, ie.jsx)(ge.c, {
+           name: "hourglass"
+         }), (0, ie.jsx)(Fe.h, {
+           toTime: Me
+         })]
+       })
```

#### 27. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L465` → after: `L422-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L422-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L422-L472) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L465)

```diff
-       return xx.name || `node${xx.index}`
+       let {
+         offered: Me,
+         needsLogin: Pe,
+         busy: Be,
+         highlight: fe,
+         onBuy: Fe
+       } = ee;
+       const {
+         t: ge
+       } = (0, Ne.A)(), {
+         pack: de
+       } = Me, me = (0, Ke.d)(Me.package);
+       return (0, ie.jsxs)("div", {
+         className: Ee()("NewPlayerDealPack", {
+           NewPlayerDealPackHighlight: fe
+         }),
+ ... (35 more added lines; see GitHub link above)
```
