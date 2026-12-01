# Changed — Bundle Modifications Report (Part 015 / 073)

- **Updated at**: `2026-12-02T00:57 JST`
- **Part**: `15 / 73` (**320** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 014](part-014.md) · [Part 016 →](part-016.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/269.js` (2goem.1258214c → 1zrnn8.1a81ae0c · continued)

- **File**: `bundles/bloxd.io/chunks/js/269.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b)

#### 42. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L458-L486` → after: `L2137-L2144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR2137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L2137-L2144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L2137-L2144) · [Before (L458-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L458-L486)

```diff
-       const Hx = [],
-         Ox = [],
-         rx = xx.lines,
-         Kx = xx.colors,
-         cx = [];
-       let Jx = 0;
-       for (let hx = 0; hx < rx.length; hx++) {
-         const xx = rx[hx];
-         for (let rx = 0; rx < xx.length; rx++) {
-           const {
-             x: tx,
-             y: Sx,
-             z: Dx
-           } = xx[rx];
-           if (Ox.push(tx, Sx, Dx), Kx) {
-             const xx = Kx[hx],
- ... (13 more removed lines; see GitHub link above)
+       const Me = {
+         lobbyName: ee,
+         answer: null,
+         response: fe.c.getSocialSettings(ee)
+       };
+       return Me.response.then((ee => {
+         Me.answer = ee
+       })), Me
```

#### 43. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L490-L507` → after: `L2149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR2149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L2149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L2149) · [Before (L490-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L490-L507)

```diff
-       const Hx = xx.dashSize || 3,
-         Ox = xx.gapSize || 1,
-         Kx = xx.dashNb || 200,
-         cx = xx.points,
-         Jx = [],
-         tx = [],
-         Sx = rx.n.Zero();
-       let Dx, ox, ix, Xx = 0,
-         Ix = 0;
-       for (ix = 0; ix < cx.length - 1; ix++) cx[ix + 1].subtractToRef(cx[ix], Sx), Xx += Sx.length();
-       const jx = Xx / Kx,
-         Nx = Hx * jx / (Hx + Ox);
-       for (ix = 0; ix < cx.length - 1; ix++) {
-         cx[ix + 1].subtractToRef(cx[ix], Sx), Dx = Math.floor(Sx.length() / jx), Sx.normalize();
-         for (let xx = 0; xx < Dx; xx++) ox = jx * xx, Jx.push(cx[ix].x + ox * Sx.x, cx[ix].y + ox * Sx.y, cx[ix].z + ox * Sx.z), Jx.push(cx[ix].x + (ox + Nx) * Sx.x, cx[ix].y + (ox + Nx) * Sx.y, cx[ix].z + (ox + Nx) * Sx.z), tx.push(Ix, Ix + 1), Ix += 2
-       }
- ... (2 more removed lines; see GitHub link above)
+       Qe.set(ee.lobbyName, ee)
```

#### 44. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L510-L523` → after: `L2152-L2211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR2152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L2152-L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L2152-L2211) · [Before (L510-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L510-L523)

```diff
-     function ox(xx, Hx) {
-       let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const rx = Hx.instance,
-         Kx = Hx.lines,
-         hx = Hx.colors;
-       if (rx) {
-         const xx = rx.getVerticesData(Jx.k.PositionKind);
-         let Hx, Ox;
-         hx && (Hx = rx.getVerticesData(Jx.k.ColorKind));
-         let cx = 0,
-           tx = 0;
-         for (let rx = 0; rx < Kx.length; rx++) {
-           const Jx = Kx[rx];
-           for (let Kx = 0; Kx < Jx.length; Kx++) xx[cx] = Jx[Kx].x, xx[cx + 1] = Jx[Kx].y, xx[cx + 2] = Jx[Kx].z, hx && Hx && (Ox = hx[rx], Hx[tx] = Ox[Kx].r, Hx[tx + 1] = Ox[Kx].g, Hx[tx + 2] = Ox[Kx].b, Hx[tx + 3] = Ox[Kx].a, tx += 4), cx += 3
+     function ge(ee) {
+       const [Me] = (0, Be.useState)((() => function(ee) {
+         var Me;
+         const Pe = null !== (Me = Qe.get(ee)) && void 0 !== Me ? Me : null;
+         return null !== Pe && void 0 !== Pe && Pe.answer && "error" in Pe.answer ? null : Pe
+       }(ee))), [Pe, Ne] = (0, Be.useState)((() => null !== Me && void 0 !== Me && Me.answer && "settings" in Me.answer ? Me.answer.settings : null)), [Fe, ge] = (0, Be.useState)(!0), [Ue, Ke] = (0, Be.useState)(null !== Pe), ke = (0, Be.useRef)(Pe);
+       ke.current = Pe;
+       const ie = (0, Be.useRef)(0),
+         de = (0, Be.useRef)(0),
+         me = (0, Be.useRef)(!1),
+         Oe = (0, Be.useRef)(!0),
+         Re = (0, Be.useCallback)((async Me => {
+           const Pe = ++ie.current,
+             Be = await (null !== Me && void 0 !== Me ? Me : fe.c.getSocialSettings(ee));
+           Oe.current && Pe === ie.current && (Ke(!0), ge(!1), "error" in Be || Ne(Be.settings))
+         }), [ee]),
+ ... (44 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L533-L542` → after: `L2225-L2227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR2225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L2225-L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L2225-L2227) · [Before (L533-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L533-L542)

```diff
-       let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const rx = Hx.colors ? [Hx.colors] : null;
-       return ox(xx, {
-         lines: [Hx.points],
-         updatable: Hx.updatable,
-         instance: Hx.instance,
-         colors: rx,
-         useVertexAlpha: Hx.useVertexAlpha,
-         material: Hx.material
-       }, Ox)
+       var Pe;
+       const Be = null !== (Pe = fe.get(ee)) && void 0 !== Pe ? Pe : new Map;
+       Be.set(Me, Date.now()), fe.set(ee, Be)
```

#### 46. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L545-L586` → after: `L2230-L2236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR2230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L2230-L2236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L2230-L2236) · [Before (L545-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L545-L586)

```diff
-     function Xx(xx, Hx) {
-       let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const hx = Hx.points,
-         Jx = Hx.instance,
-         Sx = Hx.gapSize || 1,
-         ox = Hx.dashSize || 3;
-       if (Jx) {
-         const xx = xx => {
-           const Hx = rx.n.Zero(),
-             Ox = xx.length / 6;
-           let Kx, cx, tx, Sx, Dx = 0,
-             ox = 0;
-           for (tx = 0; tx < hx.length - 1; tx++) hx[tx + 1].subtractToRef(hx[tx], Hx), Dx += Hx.length();
-           const ix = Dx / Ox,
-             Xx = Jx._creationDataStorage.dashSize,
-             Ix = Xx * ix / (Xx + Jx._creationDataStorage.gapSize);
- ... (26 more removed lines; see GitHub link above)
+     function Ne(ee) {
+       const Me = fe.get(ee);
+       if (!Me) return [];
+       const Pe = Date.now();
+       for (const [fe, Ee] of Me) Pe - Ee >= Be.u && Me.delete(fe);
+       return [...Me.keys()]
+     }
```

#### 47. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L588-L691` → after: `L2238-L2243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR2238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L2238-L2243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L2238-L2243) · [Before (L588-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L588-L691)

```diff
-   43206: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => ix,
-       d: () => jx
-     });
-     var rx, Kx, hx = Ox(39555),
-       cx = Ox(42912),
-       Jx = Ox(43156),
-       tx = Ox(43212),
-       Sx = Ox(43039),
-       Dx = Ox(43221),
-       ox = Ox(42595);
-     class ix extends Jx.c {
-       _isShaderMaterial(xx) {
-         return !!xx && "ShaderMaterial" === xx.getClassName()
-       }
- ... (88 more removed lines; see GitHub link above)
+   39221: (ee, Me, Pe) => {
+     function Be(ee, Me) {
+       const Pe = Me.toLowerCase();
+       for (const Be of ee)
+         if (Be.toLowerCase() === Pe) return !0;
+       return !1
```

#### 48. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L693-L700` → after: `L2245-L2260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR2245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L2245-L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L2245-L2260) · [Before (L693-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L693-L700)

```diff
-     ix.ForceGLSL = !1;
-     class Xx extends tx.c {
-       constructor(xx, Hx) {
-         super(xx, Hx), this.intersectionThreshold = Hx.intersectionThreshold
-       }
-       getClassName() {
-         return "InstancedLinesMesh"
-       }
+ 
+     function fe(ee, Me, Pe) {
+       const fe = [],
+         Ee = [],
+         Ne = [];
+       for (const Qe of ee) !Qe.isError && Qe.name && ("inGame" === Qe.location.status && Qe.location.inLobbyName === Me || Be(Pe, Qe.name) ? Ee.push({
+         friend: Qe,
+         place: "here"
+       }) : "offline" === Qe.location.status ? Ne.push({
+         friend: Qe,
+         place: "offline"
+       }) : fe.push({
+         friend: Qe,
+         place: "online"
+       }));
+       return [...fe, ...Ee, ...Ne]
```

#### 49. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L704-L746` → after: `L2263-L2287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR2263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L2263-L2287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L2263-L2287) · [Before (L704-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L704-L746)

```diff
-     function jx() {
-       Ix || (Ix = !0, Jx.c._LinesMeshParser = (xx, Hx) => ix.Parse(xx, Hx))
-     }(rx = ix.prototype).enableEdgesRendering ?? (rx.enableEdgesRendering = (0, ox.j)("LinesMesh", "enableEdgesRendering")), (Kx = Xx.prototype).enableEdgesRendering ?? (Kx.enableEdgesRendering = (0, ox.j)("InstancedLinesMesh", "enableEdgesRendering"))
-   },
-   41062: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => hx
-     });
-     var rx = Ox(41066);
-     const Kx = (xx, Hx, Ox) => xx ? xx.getClassName && "Mesh" === xx.getClassName() ? null : !xx.getClassName || "SubMesh" !== xx.getClassName() && "PhysicsBody" !== xx.getClassName() ? xx.clone ? xx.clone() : Array.isArray(xx) ? xx.slice() : Ox && "object" === typeof xx ? {
-       ...xx
-     } : null : xx.clone(Hx) : null;
-     class hx {
-       static DeepCopy(xx, Hx, Ox, hx) {
-         let cx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const Jx = function(xx) {
- ... (27 more removed lines; see GitHub link above)
+     function Ee(ee, Me, Pe) {
+       const fe = [],
+         Ee = ee.flatMap((ee => "here" === ee.place ? [ee.friend.name] : []));
+       for (const Ne of [...Ee, ...Me]) Be(fe, Ne) || Be(Pe, Ne) || fe.push(Ne);
+       return fe
+     }
+ 
+     function Ne(ee, Me) {
+       return null === ee || void 0 === ee || !ee.canManage || Be(ee.whitelist, Me) ? "none" : "whitelist" === ee.visibility ? "required" : "quiet"
+     }
+ 
+     function Qe(ee) {
+       if (null === ee) return !0;
+       const {
+         visibility: Me
+       } = ee;
+ ... (9 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L750-L756` → after: `L2295-L2299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR2295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L2295-L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L2295-L2299) · [Before (L750-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L750-L756)

```diff
-   },
-   40270: (xx, Hx, Ox) => {
-     function rx() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (xx => {
-         const Hx = 16 * Math.random() | 0;
-         return ("x" === xx ? Hx : 3 & Hx | 8).toString(16)
-       }))
+ 
+     function ge(ee, Me) {
+       const Pe = [];
+       for (let Be = 0; Be < ee.length; Be += Me) Pe.push(ee.slice(Be, Be + Me));
+       return Pe
```

#### 51. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L759` → after: `L2302-L2308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR2302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L2302-L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L2302-L2308) · [Before (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L759)

```diff
-       d: () => rx
+       c: () => Qe,
+       f: () => Ee,
+       g: () => fe,
+       i: () => Be,
+       l: () => ge,
+       n: () => Ne,
+       p: () => Fe
```

#### 52. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L762` → after: `L2311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR2311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L2311) · [Before (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L762)

```diff
-   41066: (xx, Hx, Ox) => {
+   39483: (ee, Me, Pe) => {
```

#### 53. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L764` → after: `L2313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR2313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L2313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L2313) · [Before (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L764)

```diff
-       d: () => rx
+       e: () => Ee
```

#### 54. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L766-L817` → after: `L2315-L2331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR2315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L2315-L2331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L2315-L2331) · [Before (L766-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L766-L817)

```diff
-     class rx {
-       static _CheckLimit(xx, Hx) {
-         let Ox = rx._LogLimitOutputs[xx];
-         return Ox ? Ox.current++ : (Ox = {
-           limit: Hx,
-           current: 1
-         }, rx._LogLimitOutputs[xx] = Ox), Ox.current <= Ox.limit
-       }
-       static _GenerateLimitMessage(xx) {
-         let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         const Ox = rx._LogLimitOutputs[xx];
-         if (!Ox || !rx.MessageLimitReached) return;
-         const Kx = this._Levels[Hx];
-         Ox.current === Ox.limit && rx[Kx.name](rx.MessageLimitReached.replace(/%LIMIT%/g, "" + Ox.limit).replace(/%TYPE%/g, Kx.name ?? ""))
-       }
-       static _AddLogEntry(xx) {
- ... (36 more removed lines; see GitHub link above)
+     var Be = Pe(59),
+       fe = Pe(3529);
+ 
+     function Ee() {
+       const ee = (0, fe.k)("lobbyLeaderboardInfo");
+       return (0, Be.useMemo)((() => function(ee) {
+         if (null === ee) return null;
+         const Me = Object.entries(ee),
+           Pe = Me.filter((ee => {
+             let [, Me] = ee;
+             return void 0 !== Me
+           }));
+         if (Pe.length === Me.length) return ee;
+         const Be = Object.fromEntries(Pe),
+           fe = Object.keys(ee).filter((ee => !Object.hasOwn(Be, ee)));
+         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${fe.join(", ")}`), Be
+ ... (1 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/270.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/270.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3)

#### 1. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L2)

```diff
- export const ids = [270, 275];
+ export const ids = [270];
```

#### 2. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L4)

```diff
-   55223: (xx, Hx, Ox) => {
+   39398: (ee, Me, Pe) => {
```

#### 3. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L6)

```diff
-       e: () => cx
+       e: () => re,
+       i: () => Se
```

#### 4. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8-L10` → after: `L9-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L9-L26) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L8-L10)

```diff
-     var rx = Ox(55148),
-       Kx = Ox(42727);
-     let hx = !1;
+     var Be = Pe(3285),
+       fe = Pe(1697),
+       Ee = Pe(59),
+       Ne = Pe(7631),
+       Qe = Pe(3138),
+       Fe = Pe(1465),
+       ge = Pe(2269),
+       Ue = Pe(2242),
+       Ke = Pe(1702),
+       ke = Pe(1355),
+       ie = Pe(39400),
+       de = Pe(1251),
+       me = Pe.n(de),
+       Oe = Pe(1540),
+       Re = Pe(1585),
+       ue = Pe(1442),
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L13-L23` → after: `L29-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L29-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L29-L150) · [Before (L13-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L13-L23)

```diff
-       hx || (hx = !0, Kx.d.prototype._sphericalPolynomialTargetSize = 0, Kx.d.prototype.forceSphericalPolynomialsRecompute = function() {
-         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
-       }, Object.defineProperty(Kx.d.prototype, "sphericalPolynomial", {
-         get: function() {
-           if (this._texture) {
-             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
-             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = rx.b.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
-               this._texture._sphericalPolynomial = xx, this._texture._sphericalPolynomialComputed = !0
-             }))), null
-           }
-           return null
+       const {
+         t: ee
+       } = (0, ke.A)(), [Me, Pe] = (0, Ee.useState)(!1), [de, re] = (0, Ee.useState)(null), [De, be] = (0, Ee.useState)(1), [ve, ne] = (0, Ee.useState)(!1), [Ae, ae] = (0, Ee.useState)(!1), oe = (0, Ee.useRef)(0), we = (0, Ee.useRef)(!1), Je = (0, Ee.useRef)(!1), Xe = (0, Ee.useRe … [truncated]
+ 
+       function Ge() {
+         const ee = null !== de && void 0 !== de ? de : "Rested Speed";
+         ge.gameBridge.send("wakeUp", Ae ? ee : null), le.current = null, Pe(!1), re(null), be(1), ne(!1), ae(!1)
+       }
+ 
+       function Ve() {
+         return !ve && (Ge(), !0)
+       }
+       return (0, fe.h)("PlayerPhysicsTypeUpdate", (ee => {
+         ee !== le.current && (le.current = ee, ee === Ne.o.SLEEPING ? (Je.current || (oe.current = ge.gameBridge.lookup("cameraZoom", null), Je.current = !0), we.current = !0, ge.gameBridge.send("setCameraZoom", 3), Pe(!0), be(function() {
+           for (const ee of ge.gameBridge.lookup("blocksStandingOn", null)) {
+             if (ie.b.leafBeds.includes(ee)) return console.log(`Found leaf bed: ${ee}`), 1;
+ ... (106 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L25-L26` → after: `L152-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L152-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L152-L155) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L25-L26)

```diff
-         set: function(xx) {
-           this._texture && (this._texture._sphericalPolynomial = xx)
+         children: Me
+       }) : (0, Ze.jsx)(Ke.k, {
+         onClick: ee => {
+           fe(Pe), ee.stopPropagation()
```

#### 7. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L28-L39` → after: `L157-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L157-L159) · [Before (L28-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L28-L39)

```diff
-         enumerable: !0,
-         configurable: !0
-       }))
-     }
-   },
-   39549: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       Color3: () => rx.e,
-       e: () => rx.g
-     });
-     var rx = Ox(39555);
-     (0, rx.h)()
+         children: Me
+       })
+     }))
```

#### 8. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L41` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L161) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L41)

```diff
-   40111: (xx, Hx, Ox) => {
+   43573: (ee, Me, Pe) => {
```

#### 9. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L43` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L163) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L43)

```diff
-       d: () => Kx
+       c: () => he
```

#### 10. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L45` → after: `L165-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L165-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L165-L187) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L45)

```diff
-     var rx = Ox(40114);
+     var Be = Pe(24),
+       fe = Pe(26),
+       Ee = Pe(5148),
+       Ne = Pe(340),
+       Qe = Pe(1901),
+       Fe = Pe(9623),
+       ge = Pe(5178),
+       Ue = Pe(10139),
+       Ke = Pe(9652),
+       ke = Pe(9635),
+       ie = Pe(9656),
+       de = Pe(1646),
+       me = Pe(1955),
+       Oe = Pe(9665),
+       Re = Pe(10098),
+       ue = Pe(10256),
+ ... (7 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L47-L74` → after: `L189-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L189-L190) · [Before (L47-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L47-L74)

```diff
-       static GetPlanes(xx) {
-         const Hx = [];
-         for (let Ox = 0; Ox < 6; Ox++) Hx.push(new rx.b(0, 0, 0, 0));
-         return Kx.GetPlanesToRef(xx, Hx), Hx
-       }
-       static GetNearPlaneToRef(xx, Hx) {
-         const Ox = xx.m;
-         Hx.normal.x = Ox[3] + Ox[2], Hx.normal.y = Ox[7] + Ox[6], Hx.normal.z = Ox[11] + Ox[10], Hx.d = Ox[15] + Ox[14], Hx.normalize()
-       }
-       static GetFarPlaneToRef(xx, Hx) {
-         const Ox = xx.m;
-         Hx.normal.x = Ox[3] - Ox[2], Hx.normal.y = Ox[7] - Ox[6], Hx.normal.z = Ox[11] - Ox[10], Hx.d = Ox[15] - Ox[14], Hx.normalize()
-       }
-       static GetLeftPlaneToRef(xx, Hx) {
-         const Ox = xx.m;
-         Hx.normal.x = Ox[3] + Ox[0], Hx.normal.y = Ox[7] + Ox[4], Hx.normal.z = Ox[11] + Ox[8], Hx.d = Ox[15] + Ox[12], Hx.normalize()
- ... (12 more removed lines; see GitHub link above)
+       constructor() {
+         this.lostAtMs = null
```

#### 12. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L76-L77` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L192-L193) · [Before (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L76-L77)

```diff
-       static GetPlanesToRef(xx, Hx) {
-         Kx.GetNearPlaneToRef(xx, Hx[0]), Kx.GetFarPlaneToRef(xx, Hx[1]), Kx.GetLeftPlaneToRef(xx, Hx[2]), Kx.GetRightPlaneToRef(xx, Hx[3]), Kx.GetTopPlaneToRef(xx, Hx[4]), Kx.GetBottomPlaneToRef(xx, Hx[5])
+       update(ee, Me) {
+         return ee ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= Me, Me - this.lostAtMs >= 250)
```

#### 13. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L79-L82` → after: `L195-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L195-L196) · [Before (L79-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L79-L82)

```diff
-       static IsPointInFrustum(xx, Hx) {
-         for (let Ox = 0; Ox < 6; Ox++)
-           if (Hx[Ox].dotCoordinate(xx) < 0) return !1;
-         return !0
+       reset() {
+         this.lostAtMs = null
```

#### 14. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L92-L166` → after: `L200-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L200-L201) · [Before (L92-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L92-L166)

```diff
-       constructor(xx, Hx, Ox, Kx) {
-         this.normal = new rx.n(xx, Hx, Ox), this.d = Kx
-       }
-       Jhx() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
-       }
-       clone() {
-         return new Kx(this.normal.x, this.normal.y, this.normal.z, this.d)
-       }
-       getClassName() {
-         return "Plane"
-       }
-       getHashCode() {
-         let xx = this.normal.getHashCode();
-         return xx = 397 * xx ^ this.d, xx
-       }
- ... (59 more removed lines; see GitHub link above)
+       constructor(ee, Me) {
+         this.press = ee, this.release = Me, this.downAtMs = null, this.token = null, this.latched = !1
```

#### 15. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L168-L190` → after: `L203-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L203-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L203-L205) · [Before (L168-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L168-L190)

```diff
-     }
-     Kx._TmpMatrix = rx.b.Identity()
-   },
-   39424: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       Matrix: () => rx.b,
-       Quaternion: () => rx.f,
-       RegisterMathVector: () => rx.i,
-       TmpVectors: () => rx.j,
-       Vector2: () => rx.m,
-       hj: () => rx.n,
-       Vector4: () => rx.o
-     });
-     var rx = Ox(39428);
-     (0, rx.i)()
-   },
- ... (7 more removed lines; see GitHub link above)
+       update(ee, Me, Pe, Be) {
+         if (ee && null === this.downAtMs) return this.downAtMs = Pe, this.latched = Be, void(this.token = this.press(Be));
+         null !== this.downAtMs && (this.latched ? ee && this.end() : !Me && Pe - this.downAtMs >= 40 && this.end())
```

#### 16. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L192-L193` → after: `L207-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L207-L208) · [Before (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L192-L193)

```diff
-       toGlobal(xx, Hx) {
-         return new rx(this.x * xx, this.y * Hx, this.width * xx, this.height * Hx)
+       isLatched() {
+         return null !== this.downAtMs && this.latched
```

#### 17. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L195-L196` → after: `L210-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L210-L211) · [Before (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L195-L196)

```diff
-       toGlobalToRef(xx, Hx, Ox) {
-         return Ox.x = this.x * xx, Ox.y = this.y * Hx, Ox.width = this.width * xx, Ox.height = this.height * Hx, this
+       unlatch() {
+         this.latched = !1
```

#### 18. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L198-L199` → after: `L213-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L213-L214) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L198-L199)

```diff
-       clone() {
-         return new rx(this.x, this.y, this.width, this.height)
+       cancel() {
+         null !== this.downAtMs && this.end()
```

#### 19. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L201-L214` → after: `L216-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L216-L218) · [Before (L201-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L201-L214)

```diff
-     }
-   },
-   55148: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => Sx
-     });
-     var rx = Ox(39428),
-       Kx = Ox(39472),
-       hx = Ox(42718),
-       cx = Ox(39437),
-       Jx = Ox(39555);
-     class tx {
-       constructor(xx, Hx, Ox, rx) {
-         this.name = xx, this.worldAxisForNormal = Hx, this.worldAxisForFileX = Ox, this.worldAxisForFileY = rx
+       end() {
+         const ee = this.token;
+         this.downAtMs = null, this.token = null, this.latched = !1, this.release(ee)
```

#### 20. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L217-L241` → after: `L221-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L221-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L221-L275) · [Before (L217-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L217-L241)

```diff
-     class Sx {
-       static _NearestPow2Floor(xx) {
-         return xx <= 1 ? 1 : 1 << Math.floor(Math.log2(xx))
-       }
-       static ConvertCubeMapTextureToSphericalPolynomial(xx) {
-         if (!xx.isCube) return null;
-         xx.qL()?.rj().flushFramebuffer();
-         const Hx = xx.getSize().width,
-           Ox = xx._sphericalPolynomialTargetSize,
-           rx = Ox > 0 ? this._NearestPow2Floor(Ox) : 0,
-           Kx = !xx.noMipmap && !0 === xx._texture?.generateMipMaps,
-           hx = rx > 0 && rx < Hx && Kx,
-           cx = hx ? Math.max(0, Math.round(Math.log2(Hx / rx))) : 0,
-           Jx = hx ? Math.max(1, Math.floor(Hx / Math.pow(2, cx))) : Hx,
-           tx = xx.readPixels(0, cx, void 0, !1),
-           Sx = xx.readPixels(1, cx, void 0, !1);
- ... (9 more removed lines; see GitHub link above)
+     const ae = {
+         kind: "specialAction",
+         action: "SpecialAction2"
+       },
+       oe = ee => {
+         let Me = null;
+         const Pe = new ve.c,
+           Be = () => {
+             Me && (((ee, Me, Pe) => {
+               switch (Pe.kind) {
+                 case "reload":
+                   return void Me.specialActionUp("SpecialAction1");
+                 case "specialAction":
+                   return void Me.specialActionUp(Pe.action);
+                 case "customButton":
+                   return void re.gameBridge.send("pressCustomButton", {
+ ... (39 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L243-L283` → after: `L277-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L277-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L277-L286) · [Before (L243-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L243-L283)

```diff
-               const xx = 4;
-               Kx = this._DownsampleFace(Kx, Hx, rx, xx), hx = this._DownsampleFace(hx, Hx, rx, xx), cx = this._DownsampleFace(cx, Hx, rx, xx), tx = this._DownsampleFace(tx, Hx, rx, xx), Sx = this._DownsampleFace(Sx, Hx, rx, xx), Dx = this._DownsampleFace(Dx, Hx, rx, xx), ox = rx
-             }
-             const ix = {
-               size: ox,
-               right: hx,
-               left: Kx,
-               up: cx,
-               down: tx,
-               front: Sx,
-               back: Dx,
-               format: 5,
-               type: Kx instanceof Float32Array ? 1 : 0,
-               gammaSpace: Ix
-             };
-             xx(this.ConvertCubeMapToSphericalPolynomial(ix))
- ... (25 more removed lines; see GitHub link above)
+               const ee = Pe.update(Qe.wasPressed(Oe), Qe.isHeld(Oe), ge, Ue);
+               "tap" === ee ? Ee(Ne, de, [Oe], ge) : "hold" === ee && (Ke.c.consumeButton(Oe), fe.i.cU(Se.l, ie))
+             } else Pe.release(), Qe.wasPressed(Oe) && Ee(Ne, de, [Oe], ge);
+             Me && ge - Me.atMs >= 40 && !Me.heldBy.some((ee => (0, Ie.C)(Qe.frame.values, ee))) && Be()
+           },
+           pressPicked: (ee, Me) => {
+             Ee(ee, Me, [(0, Fe.k)("menuConfirm"), (0, Fe.k)("actionButton")], performance.now())
+           },
+           release: () => {
+             Pe.release(), Be(), (0, be.c)(null), (0, be.e)(!1)
```

#### 22. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L286-L289` → after: `L289-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L289-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L289-L318) · [Before (L286-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L286-L289)

```diff
-         if (xx instanceof Float32Array) return cx;
-         const Sx = new(0, xx.constructor)(hx);
-         for (let Dx = 0; Dx < hx; Dx++) Sx[Dx] = cx[Dx] + .5 | 0;
-         return Sx
+       };
+     var we = Pe(9607);
+     var Je = Pe(43571),
+       Xe = Pe(10187),
+       le = Pe(3547),
+       Ge = Pe(9645),
+       Ve = Pe(10294);
+     var ye = Pe(43569),
+       Le = Pe(10302),
+       Ce = Pe(43582),
+       We = Pe(10273),
+       Ye = Pe(10194),
+       Te = Pe(10201),
+       xe = Pe(10203);
+     class He {
+       constructor(ee) {
+ ... (14 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L291-L335` → after: `L320-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L320-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L320-L493) · [Before (L291-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L291-L335)

```diff
-       static ConvertCubeMapToSphericalPolynomial(xx) {
-         let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const Ox = Hx > 0 ? this._NearestPow2Floor(Hx) : 0;
-         if (Ox > 0 && xx.size > Ox) {
-           const Hx = 5 === xx.format ? 4 : 3,
-             rx = ["right", "left", "up", "down", "front", "back"],
-             Kx = {};
-           for (const hx of rx) Kx[hx] = this._DownsampleFace(xx[hx], xx.size, Ox, Hx);
-           xx = {
-             ...xx,
-             ...Kx,
-             size: Ox
-           }
-         }
-         const rx = new hx.d;
-         let tx = 0;
- ... (29 more removed lines; see GitHub link above)
+     }
+     var qe = Pe(10103),
+       ze = Pe(10157);
+     const pe = () => qe.d[(0, ke.i)().tapHoldTime].wheelMs,
+       ce = () => ((0, Ue.b)(), (0, ze.b)("controllerMenuKey")),
+       je = (ee, Me, Pe) => new Ae((Pe => {
+         const Be = ee.bodies();
+         return {
+           bodies: Be,
+           press: Me(Be, Pe)
+         }
+       }), (ee => {
+         let {
+           bodies: Me,
+           press: Be
+         } = ee;
+ ... (158 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L337-L338` → after: `L495-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L495-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L495-L512) · [Before (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L337-L338)

```diff
-             Xx += Dx
-           }
+           }),
+           IM = (0, Je.c)(ee),
+           DM = (() => {
+             const ee = fe.i.subscribe(we.d, (ee => {
+               !ee && (0, ie.l)() && "inGame" === Be.d.get("gameState") && fe.i.cU("showBottomMessage", {
+                 message: [{
+                   translationKey: "controller:disconnected"
+                 }],
+                 timeoutLength: 3e3,
+                 type: "Warning"
+               })
+             }));
+             return () => {
+               fe.i.unsubscribe(ee)
+             }
+           })();
+ ... (2 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L354-L360` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L516) · [Before (L354-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L354-L360)

```diff
-   40270: (xx, Hx, Ox) => {
-     function rx() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (xx => {
-         const Hx = 16 * Math.random() | 0;
-         return ("x" === xx ? Hx : 3 & Hx | 8).toString(16)
-       }))
-     }
+   43571: (ee, Me, Pe) => {
```

#### 26. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L369-L406` → after: `L522-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L522-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L522-L546) · [Before (L369-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L369-L406)

```diff
-     var rx = Ox(55181),
-       Kx = Ox(55201);
-     class hx {
-       static ExpandRGBDTexture(xx) {
-         const Hx = xx._texture;
-         if (!Hx || !xx.isRGBD) return;
-         const Kx = Hx.rj(),
-           hx = Kx.getCaps(),
-           cx = Hx.isReady;
-         let Jx = !1;
-         hx.textureHalfFloatRender && hx.textureHalfFloatLinearFiltering ? (Jx = !0, Hx.type = 2) : hx.textureFloatRender && hx.textureFloatLinearFiltering && (Jx = !0, Hx.type = 1), Jx && (Hx.isReady = !1, Hx._isRGBD = !1, Hx.invertY = !1);
-         const tx = async () => {
-           const hx = Kx.isWebGPU,
-             cx = hx ? 1 : 0;
-           Hx.isReady = !1, hx ? await Ox.e(666).then((() => Ox(65608))) : await Ox.e(648).then((() => Ox(65611)));
-           const Jx = new rx.c("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, Kx, !1, void 0, Hx.type, void 0, null, !1, void 0, cx);
- ... (22 more removed lines; see GitHub link above)
+     var Be = Pe(1465),
+       fe = Pe(5148),
+       Ee = Pe(10234),
+       Ne = Pe(39398),
+       Qe = Pe(2003),
+       Fe = Pe(1349),
+       ge = Pe(9665),
+       Ue = Pe(10150),
+       Ke = Pe(10260);
+     const ke = {
+         emoteWheel: Ee.h,
+         quickChatWheel: Ue.d,
+         actionWheel: Ke.p
+       },
+       ie = Object.keys(ke),
+       de = "dead",
+ ... (9 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L420` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L549) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L420)

```diff
-   55238: (xx, Hx, Ox) => {
+   43569: (ee, Me, Pe) => {
```

#### 28. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L422` → after: `L551-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L551-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L551-L558) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L422)

```diff
-       b: () => Kx
+       d: () => fe,
+       g: () => Fe,
+       i: () => Qe,
+       j: () => Ue,
+       m: () => Ne,
+       o: () => Ee,
+       q: () => ge,
+       t: () => Ke
```

#### 29. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L425-L457` → after: `L562-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L562-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L562-L563) · [Before (L425-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L425-L457)

```diff
-       constructor(xx) {
-         this._pendingActions = new Array, this._workerInfos = xx.map((xx => ({
-           workerPromise: Promise.resolve(xx),
-           idle: !0
-         })))
-       }
-       dispose() {
-         for (const xx of this._workerInfos) xx.workerPromise.then((xx => {
-           xx.terminate()
-         }));
-         this._workerInfos.length = 0, this._pendingActions.length = 0
-       }
-       push(xx) {
-         this._executeOnIdleWorker(xx) || this._pendingActions.push(xx)
-       }
-       _executeOnIdleWorker(xx) {
- ... (17 more removed lines; see GitHub link above)
+       constructor() {
+         this.fullTiltSinceMs = null
```

#### 30. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L459-L467` → after: `L565-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L565-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L565-L571) · [Before (L459-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L459-L467)

```diff
-       push(xx) {
-         if (!this._executeOnIdleWorker(xx))
-           if (this._workerInfos.length < this._maxWorkers) {
-             const Hx = {
-               workerPromise: this._createWorkerAsync(),
-               idle: !1
-             };
-             this._workerInfos.push(Hx), this._execute(Hx, xx)
-           } else this._pendingActions.push(xx)
+       update(ee, Me, Pe) {
+         const fe = (0, Be.h)(ee, Me.lookDeadzone);
+         if (Math.hypot(fe.x, fe.y) < .9 || Math.abs(fe.x) < Math.abs(fe.y)) return this.fullTiltSinceMs = null, 1;
+         null === this.fullTiltSinceMs && (this.fullTiltSinceMs = Pe);
+         const Ee = (Ne = Me.lookSensitivityX, Math.min(1, 100 / Ne));
+         var Ne;
+         return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (Pe - this.fullTiltSinceMs - 250 * Ee) / (200 * Ee)))
```

#### 31. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L469-L479` → after: `L573-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L573-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L573-L574) · [Before (L469-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L469-L479)

```diff
-       _execute(xx, Hx) {
-         xx.timeoutId && (clearTimeout(xx.timeoutId), delete xx.timeoutId), super._execute(xx, ((Ox, rx) => {
-           Hx(Ox, (() => {
-             rx(), xx.idle && (xx.timeoutId = setTimeout((() => {
-               xx.workerPromise.then((xx => {
-                 xx.terminate()
-               }));
-               const Hx = this._workerInfos.indexOf(xx); - 1 !== Hx && this._workerInfos.splice(Hx, 1)
-             }), this._options.idleTimeElapsedBeforeRelease))
-           }))
-         }))
+       reset() {
+         this.fullTiltSinceMs = null
```

#### 32. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L482-L484` → after: `L577-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L577-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L577-L658) · [Before (L482-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L482-L484)

```diff
-     Kx.DefaultOptions = {
-       idleTimeElapsedBeforeRelease: 1e3
-     }
+     const Ee = (ee, Me, Pe, fe, Ee) => {
+         let Ne = 1;
+         return "boost" === Pe.lookCurve ? Ne = ee.update(Me, Pe, Ee) : ee.reset(),
+           function(ee, Me) {
+             let {
+               yawBoost: Pe = 1,
+               aiming: fe = !1
+             } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+             const Ee = (0, Be.g)((0, Be.h)(ee, Me.lookDeadzone), Me.lookCurve),
+               Ne = 220 * Math.PI / 180,
+               Qe = fe ? Me.aimLookSensitivity / 100 : 1,
+               Fe = Me.lookSensitivityX / 100 * Qe,
+               ge = Me.lookSensitivityY / 100 * Qe;
+             return {
+               yawRadPerSec: Ee.x * Ne * Fe * Pe * (Me.invertLookX ? -1 : 1),
+               pitchRadPerSec: Ee.y * Ne * .7 * ge * (Me.invertLookY ? -1 : 1)
+ ... (66 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L486-L613` → after: `L660-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L660-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L660-L663) · [Before (L486-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L486-L613)

```diff
-   65486: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       AbstractThreeMfSerializer: () => wJ,
-       BVHExporter: () => Fc,
-       ContentTypeFileName: () => XJ,
-       DefaultXmlSerializerFormatOptions: () => Uc,
-       DefaultXmlSerializerNumberOptions: () => Rc,
-       EXT_lights_area: () => NK,
-       EXT_mesh_gpu_instancing: () => pr,
-       EXT_texture_avif: () => Kc,
-       EXT_texture_webp: () => xc,
-       GLTF2Export: () => nr,
-       GLTFData: () => Sx,
-       GetXmlFieldMeta: () => nc,
-       GetXmlName: () => lc,
-       IsQualifiedName: () => uc,
- ... (112 more removed lines; see GitHub link above)
+   43582: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => fe,
+       e: () => Be
```

#### 34. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L615-L679` → after: `L665-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L665-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L665-L686) · [Before (L615-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L615-L679)

```diff
-     var rx = Ox(39424),
-       Kx = Ox(65459),
-       hx = Ox(43039);
-     class cx {
-       static OBJ(xx, Hx, Ox, cx) {
-         const Jx = [];
-         let tx = 1,
-           Sx = 1;
-         Hx && (Ox || (Ox = "mat"), Jx.push("mtllib " + Ox + ".mtl"));
-         for (let Dx = 0; Dx < xx.length; Dx++) {
-           const Ox = xx[Dx],
-             ox = Ox.name || `mesh${Dx}}`;
-           Jx.push(`o ${ox}`);
-           let ix = null;
-           if (cx) {
-             const xx = Ox.computeWorldMatrix(!0);
- ... (49 more removed lines; see GitHub link above)
+     const Be = ee => {
+       let {
+         mode: Me,
+         sneakHeld: Pe,
+         sneakPressed: Be,
+         sneakTogglePressed: fe,
+         descending: Ee,
+         canCrouch: Ne,
+         toggled: Qe
+       } = ee;
+       return Ne ? Ee ? {
+         crouchHeld: Pe,
+         toggled: !1
+       } : "hold" === Me ? {
+         crouchHeld: Pe,
+         toggled: fe ? !Qe : Qe
+ ... (6 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L681-L683` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L688) · [Before (L681-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L681-L683)

```diff
-     }
-     var Jx = 0,
-       tx = Ox(54995);
+     };
```

#### 36. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L686` → after: `L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L691) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L686)

```diff
-         this.files = {}
+         this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
```

#### 37. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L688-L689` → after: `L693-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L693-L694) · [Before (L688-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L688-L689)

```diff
-       get glTFFiles() {
-         return this.files
+       lostToPadScreen() {
+         this.regainPending = !0
```

#### 38. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L691-L697` → after: `L696-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L696-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L696-L702) · [Before (L691-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L691-L697)

```diff
-       downloadFiles() {
-         for (const xx in this.files) {
-           const Hx = this.files[xx],
-             Ox = new Blob([Hx], {
-               type: (0, tx.e)(xx)
-             });
-           Kx.Tools.Download(Ox, xx)
+       filter(ee, Me) {
+         this.regainPending && (this.regainPending = !1, this.regainedAtMs = Me, this.graceEndsMs = Me + 500);
+         const Pe = Me < this.graceEndsMs;
+         return Pe && (ee.sneakPressed || ee.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, Me + 300))), ee.sneakHeld ? Pe && ee.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
+           sneakHeld: ee.sneakHeld && !this.ignoringHeld,
+           sneakPressed: ee.sneakPressed && !this.ignoringHeld,
+           sneakTogglePressed: ee.sneakTogglePressed && !Pe
```

#### 39. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L701-L748` → after: `L706-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L706-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L706-L761) · [Before (L701-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L701-L748)

```diff
-     var Dx = Ox(43756),
-       ox = Ox(43704),
-       ix = Ox(54982),
-       Xx = Ox(43719),
-       Ix = Ox(42528),
-       jx = Ox(39456),
-       Nx = Ox(39549),
-       Ax = Ox(39472);
-     const fx = Ax.HighestCommonFactor,
-       Tx = {
-         ...Ax,
-         TwoPi: 2 * Math.PI,
-         Sign: Math.sign,
-         Log2: Math.log2,
-         HCF: fx
-       };
- ... (32 more removed lines; see GitHub link above)
+   },
+   43551: (ee, Me, Pe) => {
+     Pe(10302)
+   },
+   43560: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Ze
+     });
+     var Be = Pe(26),
+       fe = Pe(10234),
+       Ee = Pe(10250),
+       Ne = Pe(9623),
+       Qe = Pe(9652),
+       Fe = Pe(9635),
+       ge = Pe(43569),
+       Ue = Pe(43571),
+ ... (40 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L750` → after: `L763-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L763-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L763-L766) · [Before (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L750)

```diff
-         return xx[Ox]
+       }],
+       Oe = () => {
+         var ee;
+         return null !== (ee = me.find((ee => ee.isOpen()))) && void 0 !== ee ? ee : null
```

#### 41. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L752-L980` → after: `L768-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L768-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/270.js#L768-L799) · [Before (L752-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/270.js#L752-L980)

```diff
-       sx = xx => mx(xx, "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEACAYAAABccqhmAAAgAElEQVR42u29yY5tWXIlZnbuiSaTbZFUkZRKrCKhElASQA0EoQABgn6hJvoXzfUP+gP9hWb6Bg00IgRoQJaKqUxmZmTEe8/v0uB2u7Fm2T7HIyIrnz88uPvt3f2a2WrMbOvf/u3PvvzP/sUf/N6//i8vf/lv/3v5H//d//Sb//Uq/5u8yf8hV/m/5 … [truncated]
-       nx = xx => mx(xx, "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAIAAAD8GO2jAAAF9UlEQVR4nGWVy64eVxGF16X27u7/HMcyuZGYAINwmTBigngBXoc34El4B0ZMGDJjFCExQUIKiRKZYBITHdvn/L1rF4P+c+yEUqmH9WmtrrWLkdB4C1/91h/9yn947D8+8CfdlBeGGAMtqwNd6K7VWAJrw9qwLtw2nDaernh6wKuHPD3S1Vs6vaPT9 … [truncated]
-       lx = xx => mx(xx, "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAABGSklEQVR42u3cx4tb6brvcf0DmmpUoxrUoAY1KCgwFAZjME1jjGmMTWNs2tjY2MY2DjjinHPOOeec3dXOOeecU2VlaSksSc/9aq1X0pJKqmD3Dn3upvnCSe197v38nlfS2fscW1x+kbCMloAsFY/skEY5KbVySb7JXfkoT+WtvJGX8ol/67s8lDr+o … [truncated]
-     var ex = Ox(42849),
-       px = Ox(39428),
-       Ex = Ox(42912),
-       Rx = Ox(43036),
-       Ux = Ox(43108);
-     class qx extends Rx.b {
-       constructor() {
-         super(...arguments), this.BRDF_V_HEIGHT_CORRELATED = !1, this.MS_BRDF_ENERGY_CONSERVATION = !1, this.SPHERICAL_HARMONICS = !1, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !1, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, thi … [truncated]
-       }
-     }
-     let Lx = (() => {
-       var xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx;
-       let Dx, ox, ix, Xx, Ix, jx, Nx, Ax, fx, Tx = Ux.c,
- ... (213 more removed lines; see GitHub link above)
+       Re = ee => (0, Ne.T)(ee.openButton()),
+       ue = (ee, Me) => !(0, ke.C)(ee.frame.values, Me),
+       Ze = () => {
+         let ee = null,
+           Me = !1,
+           Pe = !1;
+         return Qe.c.register({
+           name: "wheel",
+           isActive: () => null !== Oe(),
+           peek: () => {
+             const ee = Oe();
+             return ee && Re(ee) ? null : {
+               over: "gameplay",
+               stick: (0, Fe.i)().swapSticks ? "right" : "left"
+             }
+           },
+ ... (16 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/271.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/271.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c)

#### 1. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/271.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/271.js#L4)

```diff
-   39456: (xx, Hx, Ox) => {
+   41012: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/271.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/271.js#L6)

```diff
-       c: () => Kx
+       e: () => de
```

#### 3. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L8-L15` → after: `L8-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L8-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/271.js#L8-L610) · [Before (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/271.js#L8-L15)

```diff
-     var rx = Ox(39463);
-     class Kx {
-       static get LastCreatedEngine() {
-         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
-       }
-       static get LastCreatedScene() {
-         return this._LastCreatedScene
-       }
+     var Be = Pe(219),
+       fe = Pe(40118);
+     const Ee = 1.2,
+       Ne = {
+         poseRig: "golem",
+         physicsBodyDimensions: {
+           width: .5,
+           height: 2.5
+         },
+         hitBoxDimensions: {
+           width: 2.2,
+           height: 2.8
+         },
+         eyeHeight: 2.3,
+         rideHeight: 2.3,
+         vN: .5,
+ ... (587 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L19` → after: `L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/271.js#L613) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/271.js#L19)

```diff
-   39450: (xx, Hx, Ox) => {
+   39525: (ee, Me, Pe) => {
```

#### 5. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L21` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/271.js#L615) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/271.js#L21)

```diff
-       e: () => rx
+       b: () => Be
```

#### 6. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L23-L32` → after: `L617-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L617-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/271.js#L617-L773) · [Before (L23-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/271.js#L23-L32)

```diff
-     class rx {
-       static SetMatrixPrecision(xx) {
-         if (rx.MatrixTrackPrecisionChange = !1, xx && !rx.MatrixUse64Bits && rx.MatrixTrackedMatrices)
-           for (let Hx = 0; Hx < rx.MatrixTrackedMatrices.length; ++Hx) {
-             const xx = rx.MatrixTrackedMatrices[Hx],
-               Ox = xx._m;
-             xx._m = new Array(16);
-             for (let Hx = 0; Hx < 16; ++Hx) xx._m[Hx] = Ox[Hx]
-           }
-         rx.MatrixUse64Bits = xx, rx.MatrixCurrentType = rx.MatrixUse64Bits ? Array : Float32Array, rx.MatrixTrackedMatrices = null
+     const Be = {
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+         cooldownMultiplier: .81,
+         ability: "eclipseField"
+       },
+       "skyblock:forged:astral-diamond-moonstone": {
+ ... (141 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L37` → after: `L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/271.js#L777) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/271.js#L37)

```diff
-   39475: (xx, Hx, Ox) => {
+   40127: (ee, Me, Pe) => {
```

#### 8. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L39-L44` → after: `L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/271.js#L779) · [Before (L39-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/271.js#L39-L44)

```diff
-       c: () => Jx,
-       e: () => Sx,
-       g: () => tx,
-       h: () => rx,
-       k: () => hx,
-       o: () => cx
+       d: () => Ne
```

#### 9. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L46` → after: `L781-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L781-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/271.js#L781-L786) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/271.js#L46)

```diff
-     class rx {}
+     var Be = Pe(359),
+       fe = Pe.n(Be),
+       Ee = Pe(2239);
+     let Ne;
+     var Qe, Fe, ge, Ue, Ke, ke, ie, de, me;
+     const Oe = [91, 0, 1, 8, 3, 17, 9, 169, "e", 228, "d", 255, "length", 90, 2, 108, 205, 122, "undefined", void 0, "c", 220, 139, 38, 63, 6, "fromCodePoint", 7, 12, "push", 143, 71, "a", 165, !1, !0, 113, 227, "h", 146, 129, 249, 5, "f", 8191, 88, 13, 14, 4, "b", 79, "i", 68, 1 … [truncated]
```

#### 10. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L48-L49` → after: `L788-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L788-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/271.js#L788-L800) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/271.js#L48-L49)

```diff
-     function Kx(xx) {
-       xx.updateFlag = rx._UpdateFlagSeed++
+     function Re(...ee) {
+       return ee[Oe[12]] = Oe[2], typeof Qe[ee[Oe[1]]] === Oe[18] ? Qe[ee[Oe[1]]] = function(...ee) {
+         for (ae(ee[Oe[12]] = Oe[2], ee[-Oe[5]] = '9RJUhdsKbVi/L]I&c>*1Q:CTPl=q4wr(G_$MpHx{Zj)DB0v~"#.%YyukS@?f|aEN+A2;!z3to57}`XmeO,8g[6^FW<n', ee[Oe[0]] = "" + (ee[Oe[1]] || ""), ee[Oe[4]] = ee[Oe[0]].length, ee[Oe[10]] = [], ee[Oe[8]] = Oe[1], ee[-Oe[9]] = Oe[1], ee[Oe[7]] = -O … [truncated]
+           if (ee[Oe[6]] = ee[-Oe[5]].indexOf(ee[Oe[0]][ee[Oe[3]]]), ee[Oe[6]] !== -Oe[2])
+             if (ee[Oe[7]] < Oe[1]) ee[Oe[7]] = ee[Oe[6]];
+             else {
+               ae(ee[Oe[7]] += ee[Oe[6]] * Oe[0], ee[Oe[8]] |= ee[Oe[7]] << ee[-Oe[9]], ee[-Oe[9]] += (ee[Oe[7]] & Oe[44]) > Oe[45] ? Oe[46] : Oe[47]);
+               do {
+                 ae(ee[Oe[10]].push(ee[Oe[8]] & Oe[11]), ee[Oe[8]] >>= Oe[3], ee[-Oe[9]] -= Oe[3])
+               } while (ee[-Oe[9]] > Oe[27]);
+               ee[Oe[7]] = -Oe[2]
+             } return ee[Oe[7]] > -Oe[2] && ee[Oe[10]].push((ee[Oe[8]] | ee[Oe[7]] << ee[-Oe[9]]) & Oe[11]), ue(ee[Oe[10]])
+       }(Fe[ee[Oe[1]]]) : Qe[ee[Oe[1]]]
```

#### 11. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L52-L88` → after: `L803-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L803-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/271.js#L803-L804) · [Before (L52-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/271.js#L52-L88)

```diff
-     function hx(xx, Hx, Ox) {
-       let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       const Kx = xx.Jhx(),
-         hx = Hx.Jhx(),
-         cx = Kx[0],
-         Jx = Kx[1],
-         tx = Kx[2],
-         Sx = Kx[3],
-         Dx = Kx[4],
-         ox = Kx[5],
-         ix = Kx[6],
-         Xx = Kx[7],
-         Ix = Kx[8],
-         jx = Kx[9],
-         Nx = Kx[10],
-         Ax = Kx[11],
- ... (21 more removed lines; see GitHub link above)
+     function ue(ee) {
+       return typeof Ue !== Oe[18] && Ue ? (new Ue).decode(new Ke(ee)) : typeof ke !== Oe[18] && ke ? ke.from(ee).toString("utf-8") : me(ee)
```

#### 12. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L91-L94` → after: `L807-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L807-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/271.js#L807-L874) · [Before (L91-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/271.js#L91-L94)

```diff
-     function cx(xx, Hx, Ox) {
-       let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       hx(xx, Hx, Ox.Jhx(), rx), Kx(Ox)
-     }
+     function Ze() {}
+     ae(Qe = {}, Fe = ['e$X.w~Zr#2HUNxzPGsI(X`ZZ^+`wcqt1sh"VDObvXb=A~3Gr@TGs', "^Qk5T~*J<?vz)=wM}H+u$mdjd1.EJH>Z5IG51zv+:]rqP~R>4HVr/^xJ", 'MTKV#%bpSAvi<"I', "?0rhp}.ZQ12#[~z(D7iGiEWv2L", "i*JqB39", "Ru&u.XaTqIQ$FJ=4m!!w?v4p}S^&,h>qZ7oV", '6Agd/"Y*T]D', "KDkhwOpJ", "p=Pmf?GP?Ei!0h … [truncated]
+       ae(ee[Oe[12]] = Oe[1], ee[-Oe[16]] = [function() {
+         return globalThis
+       }, function() {
+         return global
+       }, function() {
+         return window
+       }, function() {
+         return new Function("return this")()
+       }], ee[-Oe[13]] = Oe[19], ee[Oe[14]] = []);
+       try {
+         ae(ee[-Oe[13]] = Object, ee[Oe[14]][Oe[29]]("".__proto__.constructor.name))
+       } catch (Fe) {}
+       ee: for (ee[Oe[15]] = Oe[1]; ee[Oe[15]] < ee[-Oe[16]][Oe[12]]; ee[Oe[15]]++) try {
+         for (ee[-Oe[13]] = ee[-Oe[16]][ee[Oe[15]]](), ee[-Oe[17]] = Oe[1]; ee[-Oe[17]] < ee[Oe[14]][Oe[12]]; ee[-Oe[17]]++)
+ ... (52 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L96-L99` → after: `L876-L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L876-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/271.js#L876-L877) · [Before (L96-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/271.js#L96-L99)

```diff
-     function Jx(xx, Hx) {
-       let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const rx = xx.Jhx();
-       Hx[Ox] = rx[0], Hx[Ox + 1] = rx[1], Hx[Ox + 2] = rx[2], Hx[Ox + 3] = rx[3], Hx[Ox + 4] = rx[4], Hx[Ox + 5] = rx[5], Hx[Ox + 6] = rx[6], Hx[Ox + 7] = rx[7], Hx[Ox + 8] = rx[8], Hx[Ox + 9] = rx[9], Hx[Ox + 10] = rx[10], Hx[Ox + 11] = rx[11], Hx[Ox + 12] = rx[12], Hx[Ox + 13]  … [truncated]
+     function ae() {
+       ae = function() {}
```

#### 14. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L102-L105` → after: `L920-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L920-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/271.js#L920-L978) · [Before (L102-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/271.js#L102-L105)

```diff
-     function tx(xx, Hx) {
-       const Ox = Sx(xx, Hx.Jhx());
-       return Ox && Kx(Hx), Ox
-     }
+         function Le(...ee) {
+           return ee[Oe[12]] = Oe[2], typeof Qe[ee[Oe[1]]] === Oe[18] ? Qe[ee[Oe[1]]] = ye(Fe[ee[Oe[1]]]) : Qe[ee[Oe[1]]]
+         }
+ 
+         function Ce() {
+           var ee;
+ 
+           function Me() {}
+           ae(ee = function(...ee) {
+             for (ae(ee[Oe[12]] = Oe[14], ee[-Oe[84]] = Oe[1], ee[Oe[49]] = Oe[1], ee[Oe[20]] = new Me(Oe[1]), ee[Oe[10]] = ee[Oe[20]], ee[Oe[25]] = ee[Oe[1]], ee[Oe[43]] = ee[Oe[2]]); ee[Oe[25]] !== Oe[64] || ee[Oe[43]] !== Oe[64];) ae(ee[Oe[49]] = (ee[Oe[25]] ? ee[Oe[25]].val :  … [truncated]
+             return ee[-Oe[84]] && (ee[Oe[10]].next = new Me(ee[-Oe[84]])), ee[Oe[20]].next
+           }, console.log(ee))
+         }
+         Le(159) in Ze && Ce(), ae(Ae(re, Se, ne), Ae(Ie, ne, Se), fe()[Le(160)](De, ne, Ie));
+         const We = fe()[Le(161)](ne),
+           Ye = fe()[Le(162)](Se, ne) / ge / We,
+ ... (43 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L107-L162` → after: `L980-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L980-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/271.js#L980-L1006) · [Before (L107-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/271.js#L107-L162)

```diff
-     function Sx(xx, Hx) {
-       const Ox = xx.Jhx(),
-         rx = Ox[0],
-         Kx = Ox[1],
-         hx = Ox[2],
-         cx = Ox[3],
-         Jx = Ox[4],
-         tx = Ox[5],
-         Sx = Ox[6],
-         Dx = Ox[7],
-         ox = Ox[8],
-         ix = Ox[9],
-         Xx = Ox[10],
-         Ix = Ox[11],
-         jx = Ox[12],
-         Nx = Ox[13],
- ... (40 more removed lines; see GitHub link above)
+         function ze(...ee) {
+           return ee[Oe[12]] = Oe[2], typeof Qe[ee[Oe[1]]] === Oe[18] ? Qe[ee[Oe[1]]] = qe(Fe[ee[Oe[1]]]) : Qe[ee[Oe[1]]]
+         }
+         let pe = Pe[ze(179) + ze(180)] * Ve;
+         if (!oe) {
+           function je(...ee) {
+             for (ae(ee[Oe[12]] = Oe[2], ee[Oe[2]] = '?.}3;=JE&4SKY+js1u%(AB0VPFT8iZO|XboN9*tRnWvyd5h~Ck2Drw>$m_g{`pQ#!q<x@"cf:GzUl]HI/M[^,a6L)e7', ee[-Oe[91]] = "" + (ee[Oe[1]] || ""), ee[Oe[4]] = ee[-Oe[91]].length, ee[-Oe[82]] = [], ee[Oe[8]] = Oe[1], ee[Oe[43]] = Oe[1], ee[Oe[ … [truncated]
+               if (ee[Oe[92]] = ee[Oe[2]].indexOf(ee[-Oe[91]][ee[Oe[6]]]), ee[Oe[92]] !== -Oe[2])
+                 if (ee[Oe[93]] < Oe[1]) ee[Oe[93]] = ee[Oe[92]];
+                 else {
+                   ae(ee[Oe[93]] += ee[Oe[92]] * Oe[0], ee[Oe[8]] |= ee[Oe[93]] << ee[Oe[43]], ee[Oe[43]] += (ee[Oe[93]] & Oe[44]) > Oe[45] ? Oe[46] : Oe[47]);
+                   do {
+                     ae(ee[-Oe[82]].push(ee[Oe[8]] & Oe[11]), ee[Oe[8]] >>= Oe[3], ee[Oe[43]] -= Oe[3])
+                   } while (ee[Oe[43]] > Oe[27]);
+                   ee[Oe[93]] = -Oe[2]
+                 } return ee[Oe[93]] > -Oe[2] && ee[-Oe[82]].push((ee[Oe[8]] | ee[Oe[93]] << ee[Oe[43]]) & Oe[11]), ue(ee[-Oe[82]])
+ ... (11 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L166` → after: `L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/271.js#L1009) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/271.js#L166)

```diff
-   39428: (xx, Hx, Ox) => {
+   40118: (ee, Me, Pe) => {
```

#### 17. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L168-L174` → after: `L1011-L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L1011-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/271.js#L1011-L1012) · [Before (L168-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/271.js#L168-L174)

```diff
-       b: () => jx,
-       f: () => Ix,
-       i: () => ax,
-       j: () => Ax,
-       m: () => ox,
-       n: () => ix,
-       o: () => Xx
+       c: () => Fe,
+       e: () => Qe
```

#### 18. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L176-L2742` → after: `L1014-L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L1014-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/271.js#L1014-L1056) · [Before (L176-L2742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/271.js#L176-L2742)

```diff
-     var rx = Ox(39437),
-       Kx = Ox(39444),
-       hx = Ox(39450),
-       cx = Ox(39456),
-       Jx = Ox(39472),
-       tx = Ox(39475),
-       Sx = Ox(39478);
-     const Dx = xx => parseInt(xx.toString().replace(/\W/g, ""));
-     class ox {
-       constructor() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         this.x = xx, this.y = Hx
-       }
-       toString() {
-         return `{X: ${this.x} Y: ${this.y}}`
- ... (2551 more removed lines; see GitHub link above)
+     var Be = Pe(40127),
+       fe = Pe(2239);
+     const Ee = 2,
+       Ne = 1,
+       Qe = {
+         vN: 1,
+         fluidDrag: -1,
+         fluidDragHorizontal: -1,
+         fluidDragVertical: -1,
+         gravityMultiplier: 2,
+         width: .5,
+         height: 1.8,
+         canRun: !0,
+         jumpMultiplier: 1,
+         upwardImpulseOnUse: 0,
+         canAutoStep: !0,
+ ... (27 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L2744-L2916` → after: `L1058-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L1058-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/271.js#L1058-L1068) · [Before (L2744-L2916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/271.js#L2744-L2916)

```diff
-     function ax() {
-       Tx || (Tx = !0, Object.defineProperties(ox.prototype, {
-         dimension: {
-           value: [2]
-         },
-         rank: {
-           value: 1
-         }
-       }), Object.defineProperties(ix.prototype, {
-         dimension: {
-           value: [3]
-         },
-         rank: {
-           value: 1
-         }
-       }), Object.defineProperties(Xx.prototype, {
- ... (157 more removed lines; see GitHub link above)
+     function Fe(ee, Me, Pe, Qe, Fe, ge, Ue) {
+       if (Fe.speed) return (0, Be.d)(Me, Pe, Qe, Fe, ge, Ue, ee), void(Fe.ticksToReachMaxIdleFriction = Ee);
+       const Ke = Qe.isOnGround(),
+         ke = Me.bloxd.getSyncedClientOptions(Me.bloxd.getPlayerReader(Pe)),
+         ie = null === ke ? Me.bloxd.getClientPredictedOption(Pe, "groundFrictionScale") : ke.groundFrictionScale,
+         de = null === ke ? Me.bloxd.getClientPredictedOption(Pe, "airFrictionScale") : ke.airFrictionScale,
+         me = Ke ? ie : de,
+         Oe = Math.max(Ne, me),
+         Re = Fe.ticksToReachMaxIdleFriction / Ee,
+         ue = (0, fe.z)(Oe, me, Re);
+       ge.friction = ee.standingFriction * ((null === ke ? Me.bloxd.getClientPredictedOption(Pe, "airMomentumConservation") : ke.airMomentumConservation) ? ue : me), Fe.ticksToReachMaxIdleFriction > 0 && Fe.ticksToReachMaxIdleFriction--
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/272.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/272.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf)

#### 1. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L4` → after: `L4-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L4-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/272.js#L4-L75) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/272.js#L4)

```diff
-   39555: (xx, Hx, Ox) => {
+   42825: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       getBlockFaces: () => ke,
+       getIngameIconUrl: () => me,
+       getItemIconUrl: () => de,
+       getItemTextureUrl: () => ie,
+       getParticleTextureUrl: () => Oe
+     });
+     var Be = Pe(5440),
+       fe = Pe(39497),
+       Ee = Pe(10696),
+       Ne = Pe(4603);
+     const Qe = new Set,
+       Fe = new Set;
+     let ge = null;
+ 
+ ... (56 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L6-L9` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/272.js#L77) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/272.js#L6-L9)

```diff
-       e: () => ox,
-       g: () => ix,
-       h: () => jx,
-       j: () => Xx
+       b: () => Be
```

#### 3. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L11-L36` → after: `L79-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L79-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/272.js#L79-L235) · [Before (L11-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/272.js#L11-L36)

```diff
-     var rx = Ox(39444),
-       Kx = Ox(39437),
-       hx = Ox(39472),
-       cx = Ox(39478);
- 
-     function Jx(xx) {
-       return Math.pow(xx, Kx.h)
-     }
- 
-     function tx(xx) {
-       return xx <= .04045 ? .0773993808 * xx : Math.pow(.947867299 * (xx + .055), 2.4)
-     }
- 
-     function Sx(xx) {
-       return Math.pow(xx, Kx.g)
-     }
- ... (10 more removed lines; see GitHub link above)
+     const Be = {
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+         cooldownMultiplier: .81,
+         ability: "eclipseField"
+       },
+       "skyblock:forged:astral-diamond-moonstone": {
+ ... (141 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/273.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/273.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325)

#### 1. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/273.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/273.js#L4)

```diff
-   39456: (xx, Hx, Ox) => {
+   39558: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L6-L19` → after: `L6-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L6-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/273.js#L6-L186) · [Before (L6-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/273.js#L6-L19)

```diff
-       c: () => Kx
-     });
-     var rx = Ox(39463);
-     class Kx {
-       static get LastCreatedEngine() {
-         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
-       }
-       static get LastCreatedScene() {
-         return this._LastCreatedScene
-       }
-     }
-     Kx.Instances = [], Kx.OnEnginesDisposedObservable = new rx.c, Kx._LastCreatedScene = null, Kx.UseFallbackTexture = !0, Kx.FallbackTexture = ""
-   },
-   41062: (xx, Hx, Ox) => {
+       e: () => Ee,
+       g: () => Be,
+       i: () => fe
+     });
+     const Be = 1 / 2.2,
+       fe = 2.2;
+     Math.sqrt(5);
+     let Ee = .001
+   },
+   39582: (ee, Me, Pe) => {
+     function Be(ee) {
+       return parseInt(ee.toString().replace(/\W/g, ""))
+     }
+ 
+     function fe(ee, Me) {
+       let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
+ ... (165 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L21-L291` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/273.js#L188) · [Before (L21-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/273.js#L21-L291)

```diff
-       d: () => hx
-     });
-     var rx = Ox(41066);
-     const Kx = (xx, Hx, Ox) => xx ? xx.getClassName && "Mesh" === xx.getClassName() ? null : !xx.getClassName || "SubMesh" !== xx.getClassName() && "PhysicsBody" !== xx.getClassName() ? xx.clone ? xx.clone() : Array.isArray(xx) ? xx.slice() : Ox && "object" === typeof xx ? {
-       ...xx
-     } : null : xx.clone(Hx) : null;
-     class hx {
-       static DeepCopy(xx, Hx, Ox, hx) {
-         let cx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const Jx = function(xx) {
-           const Hx = [];
-           do {
-             const Ox = Object.getOwnPropertyNames(xx);
-             for (const xx of Ox) - 1 === Hx.indexOf(xx) && Hx.push(xx)
-           } while (xx = Object.getPrototypeOf(xx));
-           return Hx
- ... (255 more removed lines; see GitHub link above)
+       c: () => Be,
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/274.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/274.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3)

#### 1. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L2)

```diff
- export const ids = [274];
+ export const ids = [274, 281];
```

#### 2. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L4-L8` → after: `L5-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L5-L25) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L4-L8)

```diff
-   39505: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => Jx,
-       g: () => cx,
-       i: () => Kx
+   40816: ee => {
+     ee.exports = function(ee) {
+       return null != ee && null != ee.constructor && "function" === typeof ee.constructor.isBuffer && ee.constructor.isBuffer(ee)
+     }
+   },
+   40803: (ee, Me, Pe) => {
+     var Be = Pe(40808),
+       fe = Pe(40810),
+       Ee = Pe(40816);
+     Pe.g.__TYPEDARRAY_POOL || (Pe.g.__TYPEDARRAY_POOL = {
+       UINT8: fe([32, 0]),
+       UINT16: fe([32, 0]),
+       UINT32: fe([32, 0]),
+       INT8: fe([32, 0]),
+       INT16: fe([32, 0]),
+       INT32: fe([32, 0]),
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L10-L25` → after: `L27-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L27-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L27-L37) · [Before (L10-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L10-L25)

```diff
-     const rx = 1024,
-       Kx = 16,
-       hx = 36e4;
-     class cx {
-       constructor(xx) {
-         this.boneCount = xx, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * xx), this.position = new Float64Array(3 * xx), this.scale = new Float64Array(3 * xx).fill(1), this.touched = new Uint8Arra … [truncated]
-       }
-       clampToLimits() {
-         for (let xx = 0; xx < this.boneCount; xx++)
-           if (0 !== this.touched[xx])
-             for (let Hx = 3 * xx; Hx < 3 * xx + 3; Hx++) {
-               const xx = this.rotation[Hx],
-                 Ox = this.position[Hx],
-                 cx = this.scale[Hx];
-               xx >= -36e4 && xx <= hx || (this.rotation[Hx] = tx(xx, hx)), Ox >= -1024 && Ox <= rx || (this.position[Hx] = tx(Ox, rx)), cx >= -Kx && cx <= Kx || (this.scale[Hx] = tx(cx, Kx, 1))
-             }
+     var Ne = "undefined" !== typeof Uint8ClampedArray,
+       Qe = Pe.g.__TYPEDARRAY_POOL;
+     Qe.UINT8C || (Qe.UINT8C = fe([32, 0])), Qe.BUFFER || (Qe.BUFFER = fe([32, 0]));
+     var Fe = Qe.DATA,
+       ge = Qe.BUFFER;
+ 
+     function Ue(ee) {
+       if (ee) {
+         var Me = ee.length || ee.byteLength,
+           Pe = Be.log2(Me);
+         Fe[Pe].push(ee)
```

#### 4. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L27-L32` → after: `L39-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L39-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L39-L128) · [Before (L27-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L27-L32)

```diff
-       reset() {
-         for (let xx = 0; xx < this.boneCount; xx++)
-           if (0 !== this.touched[xx]) {
-             this.touched[xx] = 0;
-             for (let Hx = 3 * xx; Hx < 3 * xx + 3; Hx++) this.rotation[Hx] = 0, this.position[Hx] = 0, this.scale[Hx] = 1
-           }
+     }
+ 
+     function Ke(ee) {
+       ee = Be.nextPow2(ee);
+       var Me = Be.log2(ee),
+         Pe = Fe[Me];
+       return Pe.length > 0 ? Pe.pop() : new ArrayBuffer(ee)
+     }
+ 
+     function ke(ee) {
+       return new Uint8Array(Ke(ee), 0, ee)
+     }
+ 
+     function ie(ee) {
+       return new Uint16Array(Ke(2 * ee), 0, ee)
+     }
+ ... (74 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L35-L54` → after: `L134-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L134-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L134-L220) · [Before (L35-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L35-L54)

```diff
-     class Jx {
-       constructor(xx) {
-         this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * xx), this.position = new Float64Arra … [truncated]
-       }
-       touch(xx, Hx, Ox) {
-         0 === this.touched[xx] && (this.touched[xx] = 1, this.touchedBones[this.touchedCount++] = xx), this.boneWeight[xx] += Hx, Ox && (this.overrides[xx] = 1)
-       }
-       applyTo(xx, Hx, Ox) {
-         let rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         for (let Kx = 0; Kx < this.touchedCount; Kx++) {
-           const hx = this.touchedBones[Kx],
-             cx = this.boneWeight[hx];
-           if (Ox || 1 === this.overrides[hx]) {
-             const Ox = Hx * Math.min(1, cx);
-             for (let Hx = 3 * hx; Hx < 3 * hx + 3; Hx++) xx.rotation[Hx] += (this.rotation[Hx] / cx - xx.rotation[Hx]) * Ox, xx.position[Hx] += (this.position[Hx] / cx - xx.position[Hx]) * Ox, xx.scale[Hx] += (1 + this.scaleDelta[Hx] / cx - xx.scale[Hx]) * Ox
-           } else {
- ... (4 more removed lines; see GitHub link above)
+   },
+   40808: (ee, Me) => {
+     function Pe(ee) {
+       var Me = 32;
+       return (ee &= -ee) && Me--, 65535 & ee && (Me -= 16), 16711935 & ee && (Me -= 8), 252645135 & ee && (Me -= 4), 858993459 & ee && (Me -= 2), 1431655765 & ee && (Me -= 1), Me
+     }
+     Me.INT_BITS = 32, Me.INT_MAX = 2147483647, Me.INT_MIN = -1 << 31, Me.sign = function(ee) {
+       return (ee > 0) - (ee < 0)
+     }, Me.abs = function(ee) {
+       var Me = ee >> 31;
+       return (ee ^ Me) - Me
+     }, Me.min = function(ee, Me) {
+       return Me ^ (ee ^ Me) & -(ee < Me)
+     }, Me.max = function(ee, Me) {
+       return ee ^ (ee ^ Me) & -(ee < Me)
+     }, Me.isPow2 = function(ee) {
+ ... (71 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L57-L61` → after: `L223-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L223-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L223-L243) · [Before (L57-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L57-L61)

```diff
-       clear() {
-         for (let xx = 0; xx < this.touchedCount; xx++) {
-           const Hx = this.touchedBones[xx];
-           this.touched[Hx] = 0, this.overrides[Hx] = 0, this.boneWeight[Hx] = 0;
-           for (let xx = 3 * Hx; xx < 3 * Hx + 3; xx++) this.rotation[xx] = 0, this.position[xx] = 0, this.scaleDelta[xx] = 0
+       return Ee
+     }
+ 
+     function ge(ee, Me, Pe, Be) {
+       var Qe = ee.length,
+         ge = Me.length;
+       if (!(Qe <= 0 || ge <= 0)) {
+         var Ue = ee[0].length >>> 1;
+         if (!(Ue <= 0)) {
+           var Ke, ke = fe.mallocDouble(2 * Ue * Qe),
+             ie = fe.mallocInt32(Qe);
+           if ((Qe = Fe(ee, Ue, ke, ie)) > 0) {
+             if (1 === Ue && Be) Ee.init(Qe), Ke = Ee.sweepComplete(Ue, Pe, 0, Qe, ke, ie, 0, Qe, ke, ie);
+             else {
+               var de = fe.mallocDouble(2 * Ue * ge),
+                 me = fe.mallocInt32(ge);
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L68-L69` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L249) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L68-L69)

```diff
-       let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       return Number.isNaN(xx) ? Ox : Math.min(Hx, Math.max(-Hx, xx))
+       Be.push([ee, Me])
```

#### 8. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L72-L80` → after: `L252-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L252-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L252-L263) · [Before (L72-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L72-L80)

```diff
-   39501: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => tx,
-       e: () => Jx
-     });
-     var rx = Ox(39487),
-       Kx = Ox(409),
-       hx = Ox(2282),
-       cx = Ox(39505);
+   40843: (ee, Me) => {
+     var Pe = "d",
+       Be = "ax",
+       fe = "fp",
+       Ee = "es",
+       Ne = "rs",
+       Qe = "re",
+       Fe = "rb",
+       ge = "bs",
+       Ue = "be",
+       Ke = "bb",
+       ke = [Pe, Be, "vv", Ne, Qe, Fe, "ri", ge, Ue, Ke, "bi"];
```

#### 9. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L83-L85` → after: `L266-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L266-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L266-L270) · [Before (L83-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L83-L85)

```diff
-       if ("Th" in xx) return Fx.createAnimationScript(xx);
-       return new Dx(xx).createAnimationScript()
-     }
+       var Me = "bruteForce" + (ee ? "Full" : "Partial"),
+         Be = [],
+         Ne = ke.slice();
+       ee || Ne.splice(3, 0, fe);
+       var Qe = ["function " + Me + "(" + Ne.join() + "){"];
```

#### 10. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L87-L89` → after: `L272-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L272-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L272-L287) · [Before (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L87-L89)

```diff
-     function tx(xx, Hx, Ox, Kx) {
-       const hx = xx.Th <= 0 ? 1 : Hx + Ox * Math.max(0, Kx) / xx.Th;
-       return xx.ah === rx.h.LoopOnLastFrame ? hx % 1 : xx.ah === rx.h.NoLoop && hx >= 1 ? null : Math.min(1, hx)
+       function Fe(Me, fe) {
+         var Ne = function(ee, Me, Be) {
+           var fe = "bruteForce" + (ee ? "Red" : "Blue") + (Me ? "Flip" : "") + (Be ? "Full" : ""),
+             Ne = ["function ", fe, "(", ke.join(), "){", "var ", Ee, "=2*", Pe, ";"],
+             Qe = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
+             Fe = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (Be ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
+           return ee ? Ne.push(Qe, "Q", ":", Fe) : Ne.push(Fe, "Q", ":", Qe), Be ? Ne.push("if(y1<x0||x1<y0)continue;") : Me ? Ne.push("if(y0<=x0||x1<y0)continue;") : Ne.push("if(y0<x0||x1<y0)continue;"), Ne.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b … [truncated]
+             name: fe,
+             code: Ne.join("")
+           }
+         }(Me, fe, ee);
+         Be.push(Ne.code), Qe.push("return " + Ne.name + "(" + ke.join() + ");")
+       }
+       Qe.push("if(re-rs>be-bs){"), ee ? (Fe(!0, !1), Qe.push("}else{"), Fe(!1, !1)) : (Qe.push("if(fp){"), Fe(!0, !0), Qe.push("}else{"), Fe(!0, !1), Qe.push("}}else{if(fp){"), Fe(!1, !0), Qe.push("}else{"), Fe(!1, !1), Qe.push("}")), Qe.push("}}return " + Me);
+       var ge = Be.join("") + Qe.join("");
+       return new Function(ge)()
```

#### 11. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L91-L101` → after: `L289-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L289-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L289-L363) · [Before (L91-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L91-L101)

```diff
-     class Sx {
-       createAnimationScript(xx) {
-         const {
-           Th: Hx,
-           loop: Ox,
-           Ph: rx
-         } = xx;
-         return {
-           Th: Math.round(Hx),
-           ah: this.createLoopMode(null !== Ox && void 0 !== Ox && Ox),
-           Ph: this.createNodeSkeletonAnimationScript(null !== rx && void 0 !== rx ? rx : null)
+     Me.partial = ie(!1), Me.full = ie(!0)
+   },
+   40836: (ee, Me, Pe) => {
+     ee.exports = function(ee, Me, Pe, Ee, Ue, Ae, ae, oe, we) {
+       ! function(ee, Me) {
+         var Pe = 8 * fe.log2(Me + 1) * (ee + 1) | 0,
+           Ee = fe.nextPow2(Se * Pe);
+         Ie.length < Ee && (Be.free(Ie), Ie = Be.mallocInt32(Ee));
+         var Ne = fe.nextPow2(re * Pe);
+         De.length < Ne && (Be.free(De), De = Be.mallocDouble(Ne))
+       }(ee, Ee + ae);
+       var Je, Xe = 0,
+         le = 2 * ee;
+       be(Xe++, 0, 0, Ee, 0, ae, Pe ? 16 : 0, -1 / 0, 1 / 0), Pe || be(Xe++, 0, 0, ae, 0, Ee, 1, -1 / 0, 1 / 0);
+       for (; Xe > 0;) {
+         var Ge = (Xe -= 1) * Se,
+ ... (59 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L104-L120` → after: `L366-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L366-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L366-L410) · [Before (L104-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L104-L120)

```diff
-       createLoopMode(xx) {
-         switch (xx) {
-           case !1:
-             return rx.h.NoLoop;
-           case !0:
-             return rx.h.LoopOnLastFrame;
-           case "hold-on-last-frame":
-             return rx.h.HoldOnLastFrame
-         }
-         throw new Error(`Invalid loop mode schema: ${xx}`)
-       }
-       createNodeSkeletonAnimationScript(xx) {
-         if (null === xx) return null;
-         const Hx = {};
-         for (const Ox in xx) {
-           const rx = xx[Ox];
- ... (1 more removed lines; see GitHub link above)
+     };
+     var Be = Pe(40803),
+       fe = Pe(40808),
+       Ee = Pe(40843),
+       Ne = Ee.partial,
+       Qe = Ee.full,
+       Fe = Pe(40822),
+       ge = Pe(40850),
+       Ue = Pe(40856),
+       Ke = 128,
+       ke = 1 << 22,
+       ie = 1 << 22,
+       de = Ue("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
+       me = Ue("lo===p0", ["p0"]),
+       Oe = Ue("lo<p0", ["p0"]),
+       Re = Ue("hi<=p0", ["p0"]),
+ ... (29 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L124-L131` → after: `L413-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L413-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L413-L433) · [Before (L124-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L124-L131)

```diff
-       createNodeAnimationScript(xx) {
-         const {
-           timeline: Hx
-         } = xx, Ox = Hx.filter((xx => Number.isFinite(xx.timeFraction)));
-         return Ox.sort(((xx, Hx) => xx.timeFraction - Hx.timeFraction)), {
-           rotation: this.createTimelineFromKeyframes(Ox, "rotation", Xx),
-           position: this.createTimelineFromKeyframes(Ox, "position", jx),
-           scale: this.createTimelineFromKeyframes(Ox, "scale", jx, Ax)
+     }
+ 
+     function ne(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge) {
+       var Ue = 2 * ee,
+         Ke = Qe * Ue,
+         ke = Fe[Ke + Me];
+       ee: for (var ie = Be, de = Be * Ue; ie < fe; ++ie, de += Ue) {
+         var me = Ne[ie];
+         if (me !== ge) {
+           var Oe = Ee[de + Me],
+             Re = Ee[de + Me + ee];
+           if (!(ke < Oe || Re < ke)) {
+             for (var ue = Me + 1; ue < ee; ++ue) {
+               Oe = Ee[de + ue], Re = Ee[de + ue + ee];
+               var Ze = Fe[Ke + ue],
+                 Se = Fe[Ke + ue + ee];
+ ... (5 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L134-L142` → after: `L436-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L436-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L436-L450) · [Before (L134-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L134-L142)

```diff
-       createTimelineFromKeyframes(xx, Hx, Ox) {
-         let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xx => xx;
-         const Kx = [];
-         for (const Sx of xx) {
-           const xx = Sx[Hx];
-           if (xx) {
-             const Hx = this.createAnimationFrameWithoutPrecomputes(Sx.timeFraction, xx, rx);
-             ox(Hx) && Kx.push(Hx)
-           }
+     }
+   },
+   40850: (ee, Me, Pe) => {
+     ee.exports = function(ee, Me, Pe, Ne, Qe, Fe) {
+       if (Ne <= Pe + 1) return Pe;
+       var ge = Pe,
+         Ue = Ne,
+         Ke = Ne + Pe >>> 1,
+         ke = 2 * ee,
+         ie = Ke,
+         de = Qe[ke * Ke + Me];
+       for (; ge < Ue;) {
+         if (Ue - ge < fe) {
+           Ee(ee, Me, ge, Ue, Qe, Fe), de = Qe[ke * Ke + Me];
+           break
```

#### 15. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L144-L154` → after: `L452-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L452-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L452-L462) · [Before (L144-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L144-L154)

```diff
-         const hx = [];
-         for (let Sx = 0; Sx < Kx.length; Sx++) {
-           var cx, Jx, tx;
-           const xx = Kx[Sx],
-             Hx = null !== (cx = Kx[Sx - 1]) && void 0 !== cx ? cx : xx,
-             rx = null !== (Jx = Kx[Sx + 1]) && void 0 !== Jx ? Jx : xx,
-             Dx = null !== (tx = Kx[Sx + 2]) && void 0 !== tx ? tx : rx;
-           hx.push({
-             ...xx,
-             ...Ox(Hx.post, Hx.timeFraction, xx.post, xx.timeFraction, rx.pre, rx.timeFraction, Dx.pre, Dx.timeFraction)
-           })
+         var me = Ue - ge,
+           Oe = Math.random() * me + ge | 0,
+           Re = Qe[ke * Oe + Me],
+           ue = Math.random() * me + ge | 0,
+           Ze = Qe[ke * ue + Me],
+           Se = Math.random() * me + ge | 0,
+           re = Qe[ke * Se + Me];
+         Re <= Ze ? re >= Ze ? (ie = ue, de = Ze) : Re >= re ? (ie = Oe, de = Re) : (ie = Se, de = re) : Ze >= re ? (ie = ue, de = Ze) : re >= Re ? (ie = Oe, de = Re) : (ie = Se, de = re);
+         for (var Ie = ke * (Ue - 1), De = ke * ie, be = 0; be < ke; ++be, ++Ie, ++De) {
+           var ve = Qe[Ie];
+           Qe[Ie] = Qe[De], Qe[De] = ve
```

#### 16. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L156-L170` → after: `L464-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L464-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L464-L476) · [Before (L156-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L156-L170)

```diff
-         return hx
-       }
-       createAnimationFrameWithoutPrecomputes(xx, Hx, Ox) {
-         let rx, Kx, hx = null;
-         var cx;
-         if ("object" === typeof Hx && "point" in Hx) hx = null !== (cx = Hx.Yh) && void 0 !== cx ? cx : null, rx = Hx.point, Kx = Hx.point;
-         else if ("object" === typeof Hx && "pre" in Hx) {
-           var Jx;
-           hx = null !== (Jx = Hx.Yh) && void 0 !== Jx ? Jx : null, rx = Hx.pre, Kx = Hx.post
-         } else rx = Hx, Kx = Hx;
-         return {
-           timeFraction: xx,
-           Yh: this.createLerpMode(hx),
-           pre: Ox(rx),
-           post: Ox(Kx)
+         var ne = Fe[Ue - 1];
+         Fe[Ue - 1] = Fe[ie], Fe[ie] = ne;
+         for (Ie = ke * (Ue - 1), De = ke * (ie = Be(ee, Me, ge, Ue - 1, Qe, Fe, de)), be = 0; be < ke; ++be, ++Ie, ++De) {
+           ve = Qe[Ie];
+           Qe[Ie] = Qe[De], Qe[De] = ve
+         }
+         ne = Fe[Ue - 1];
+         if (Fe[Ue - 1] = Fe[ie], Fe[ie] = ne, Ke < ie) {
+           for (Ue = ie - 1; ge < Ue && Qe[ke * (Ue - 1) + Me] === de;) Ue -= 1;
+           Ue += 1
+         } else {
+           if (!(ie < Ke)) break;
+           for (ge = ie + 1; ge < Ue && Qe[ke * ge + Me] === de;) ge += 1
```

#### 17. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L173-L175` → after: `L479-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L479-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L479-L493) · [Before (L173-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L173-L175)

```diff
-       createLerpMode(xx) {
-         return null === xx ? rx.f.Linear : Sx.LERP_MODE_SCHEMA_MAPPING[xx]
-       }
+       return Be(ee, Me, Pe, Ke, Qe, Fe, Qe[ke * Ke + Me])
+     };
+     var Be = Pe(40856)("lo<p0", ["p0"]),
+       fe = 8;
+ 
+     function Ee(ee, Me, Pe, Be, fe, Ee) {
+       for (var Ne = 2 * ee, Qe = Ne * (Pe + 1) + Me, Fe = Pe + 1; Fe < Be; ++Fe, Qe += Ne)
+         for (var ge = fe[Qe], Ue = Fe, Ke = Ne * (Fe - 1); Ue > Pe && fe[Ke + Me] > ge; --Ue, Ke -= Ne) {
+           for (var ke = Ke, ie = Ke + Ne, de = 0; de < Ne; ++de, ++ke, ++ie) {
+             var me = fe[ke];
+             fe[ke] = fe[ie], fe[ie] = me
+           }
+           var Oe = Ee[Ue];
+           Ee[Ue] = Ee[Ue - 1], Ee[Ue - 1] = Oe
+         }
```

#### 18. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L177-L179` → after: `L495-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L495-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L495-L502) · [Before (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L177-L179)

```diff
-     Sx.LERP_MODE_SCHEMA_MAPPING = {
-       linear: rx.f.Linear,
-       "catmull-rom-spline": rx.f.CatmullRomSpline
+   },
+   40856: ee => {
+     ee.exports = function(ee, Pe) {
+       var Be = "abcdef".split("").concat(Pe),
+         fe = [];
+       ee.indexOf("lo") >= 0 && fe.push("lo=e[k+n]");
+       ee.indexOf("hi") >= 0 && fe.push("hi=e[k+o]");
+       return Be.push(Me.replace("_", fe.join()).replace("$", ee)), Function.apply(void 0, Be)
```

#### 19. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L181-L194` → after: `L504-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L504-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L504-L519) · [Before (L181-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L181-L194)

```diff
-     class Dx {
-       constructor(xx) {
-         this.animationSchema = xx
-       }
-       createAnimationScript() {
-         const {
-           animation_length: xx,
-           loop: Hx,
-           bones: Ox
-         } = this.animationSchema;
-         return {
-           Th: Math.round(1e3 * xx),
-           ah: this.createLoopMode(null !== Hx && void 0 !== Hx && Hx),
-           Ph: this.createNodeSkeletonAnimationScript(null !== Ox && void 0 !== Ox ? Ox : null)
+     var Me = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
+   },
+   40830: ee => {
+     ee.exports = function(ee, Be) {
+       Be <= 4 * Me ? Pe(0, Be - 1, ee) : ge(0, Be - 1, ee)
+     };
+     var Me = 32;
+ 
+     function Pe(ee, Me, Pe) {
+       for (var Be = 2 * (ee + 1), fe = ee + 1; fe <= Me; ++fe) {
+         for (var Ee = Pe[Be++], Ne = Pe[Be++], Qe = fe, Fe = Be - 2; Qe-- > ee;) {
+           var ge = Pe[Fe - 2],
+             Ue = Pe[Fe - 1];
+           if (ge < Ee) break;
+           if (ge === Ee && Ue < Ne) break;
+           Pe[Fe] = ge, Pe[Fe + 1] = Ue, Fe -= 2
```

#### 20. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L197-L204` → after: `L523-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L523-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L523-L590) · [Before (L197-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L197-L204)

```diff
-       createLoopMode(xx) {
-         switch (xx) {
-           case !1:
-             return rx.h.NoLoop;
-           case !0:
-             return rx.h.LoopOnLastFrame;
-           case "hold_on_last_frame":
-             return rx.h.HoldOnLastFrame
+     }
+ 
+     function Be(ee, Me, Pe) {
+       Me *= 2;
+       var Be = Pe[ee *= 2],
+         fe = Pe[ee + 1];
+       Pe[ee] = Pe[Me], Pe[ee + 1] = Pe[Me + 1], Pe[Me] = Be, Pe[Me + 1] = fe
+     }
+ 
+     function fe(ee, Me, Pe) {
+       Me *= 2, Pe[ee *= 2] = Pe[Me], Pe[ee + 1] = Pe[Me + 1]
+     }
+ 
+     function Ee(ee, Me, Pe, Be) {
+       Me *= 2, Pe *= 2;
+       var fe = Be[ee *= 2],
+ ... (52 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L206-L213` → after: `L592-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L592-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L592-L612) · [Before (L206-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L206-L213)

```diff
-         throw new Error(`Invalid Blockbench loop mode schema: ${xx}`)
-       }
-       createNodeSkeletonAnimationScript(xx) {
-         if (null === xx) return null;
-         const Hx = {};
-         for (const Ox in xx) {
-           const rx = xx[Ox];
-           Hx[Ox] = this.createNodeAnimationScript(rx)
+       Ne(ee, De - 1, ne, Ae, Ke), Ne(Ue, be + 1, ae, oe, Ke), De - 2 - ee <= Me ? Pe(ee, De - 2, Ke) : ge(ee, De - 2, Ke), Ue - (be + 2) <= Me ? Pe(be + 2, Ue, Ke) : ge(be + 2, Ue, Ke), be - De <= Me ? Pe(De, be, Ke) : ge(De, be, Ke)
+     }
+   },
+   40822: (ee, Me, Pe) => {
+     ee.exports = {
+       init: function(ee) {
+         var Me = fe.nextPow2(ee);
+         Fe.length < Me && (Be.free(Fe), Fe = Be.mallocInt32(Me));
+         ge.length < Me && (Be.free(ge), ge = Be.mallocInt32(Me));
+         Ue.length < Me && (Be.free(Ue), Ue = Be.mallocInt32(Me));
+         Ke.length < Me && (Be.free(Ke), Ke = Be.mallocInt32(Me));
+         ke.length < Me && (Be.free(ke), ke = Be.mallocInt32(Me));
+         ie.length < Me && (Be.free(ie), ie = Be.mallocInt32(Me));
+         var Pe = 8 * Me;
+         de.length < Pe && (Be.free(de), de = Be.mallocDouble(Pe))
+       },
+ ... (5 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L215-L226` → after: `L614-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L614-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L614-L693) · [Before (L215-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L215-L226)

```diff
-         return Hx
-       }
-       createNodeAnimationScript(xx) {
-         const {
-           rotation: Hx,
-           position: Ox,
-           scale: rx
-         } = xx;
-         return {
-           rotation: this.createAnimationTimeline(null !== Hx && void 0 !== Hx ? Hx : null, Tx, Xx, !0),
-           position: this.createAnimationTimeline(null !== Ox && void 0 !== Ox ? Ox : null, Px, jx, !1),
-           scale: this.createAnimationTimeline(null !== rx && void 0 !== rx ? rx : null, Nx, jx, !1)
+         for (De = ke; De < ie; ++De) {
+           be = ue[De] + Ne;
+           var ne = Se * De;
+           de[Ze++] = Re[ne + re], de[Ze++] = -be, de[Ze++] = Re[ne + Ie], de[Ze++] = be
+         }
+         var Ae = Ze >>> 1;
+         Ee(de, Ae);
+         var ae = 0,
+           oe = 0;
+         for (De = 0; De < Ae; ++De) {
+           var we = 0 | de[2 * De + 1];
+           if (we >= Ne) me(Ue, Ke, oe--, we = we - Ne | 0);
+           else if (we >= 0) me(Fe, ge, ae--, we);
+           else if (we <= -Ne) {
+             we = -we - Ne | 0;
+             for (var Je = 0; Je < ae; ++Je) {
+ ... (64 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L229-L250` → after: `L853-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L853-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L853-L864) · [Before (L229-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L229-L250)

```diff
-       createAnimationTimeline(xx, Hx, Ox, rx) {
-         if (null === xx) return [];
-         (Array.isArray(xx) || "number" === typeof xx) && (xx = {
-           "0.0": xx
-         });
-         const Kx = Object.entries(xx).map((xx => {
-           let [Ox, rx] = xx;
-           const Kx = Number(Ox) / this.animationSchema.animation_length;
-           return this.createAnimationFrameWithoutPrecomputes(Kx, rx, Hx)
-         })).filter(ox);
-         Kx.sort(((xx, Hx) => xx.timeFraction - Hx.timeFraction)), rx && function(xx) {
-           for (let Hx = 1; Hx < xx.length; Hx++) {
-             const Ox = xx[Hx - 1].post,
-               rx = xx[Hx],
-               Kx = zx(rx.pre),
-               hx = zx(rx.post),
- ... (6 more removed lines; see GitHub link above)
+ 
+       function Ke() {
+         Qe.multiComps.length && function(ee) {
+           for (var Me = 0; Me < ee.length; Me++) {
+             var {
+               entID: Pe,
+               data: Be
+             } = ee[Me], fe = Be.hash[Pe];
+             if (fe) {
+               for (var Ee = 0; Ee < fe.length; Ee++) fe[Ee] || (fe.splice(Ee, 1), Ee--);
+               0 === fe.length && (Be.remove(Pe), Qe.removals.push(Be))
+             }
```

#### 24. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L252-L263` → after: `L866-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L866-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L866-L962) · [Before (L252-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L252-L263)

```diff
-         }(Kx);
-         const hx = [];
-         for (let Sx = 0; Sx < Kx.length; Sx++) {
-           var cx, Jx, tx;
-           const xx = Kx[Sx],
-             Hx = null !== (cx = Kx[Sx - 1]) && void 0 !== cx ? cx : xx,
-             rx = null !== (Jx = Kx[Sx + 1]) && void 0 !== Jx ? Jx : xx,
-             Dx = null !== (tx = Kx[Sx + 2]) && void 0 !== tx ? tx : rx;
-           hx.push({
-             ...xx,
-             ...Ox(Hx.post, Hx.timeFraction, xx.post, xx.timeFraction, rx.pre, rx.timeFraction, Dx.pre, Dx.timeFraction)
-           })
+           ee.length = 0
+         }(Qe.multiComps), Qe.removals.length && function(ee) {
+           for (var Me = 0; Me < ee.length; Me++) {
+             ee[Me].flush()
+           }
+           ee.length = 0
+         }(Qe.removals)
+       }
+       this.Jm = fe, this._systems = Ee, this._renderSystems = Ne, this.j_ = function(Me) {
+         var Be = Pe++;
+         return Array.isArray(Me) && Me.forEach((Me => ee.rY(Be, Me))), Be
+       }, this.deleteEntity = function(Me) {
+         return Object.keys(fe).forEach((ee => {
+           fe[ee].hash[Me] && Fe(Me, ee)
+         })), ee
+       }, this.tBe = function(ee) {
+ ... (81 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L266-L274` → after: `L965-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L965-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L965-L971) · [Before (L266-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L266-L274)

```diff
-       }
-       createAnimationFrameWithoutPrecomputes(xx, Hx, Ox) {
-         let rx, Kx, hx = null;
-         if ("object" === typeof Hx && "post" in Hx) {
-           var cx;
-           hx = null !== (cx = Hx.lerp_mode) && void 0 !== cx ? cx : null, Kx = Ox(Hx.post), rx = void 0 !== Hx.pre ? Ox(Hx.pre) : Kx
-         } else {
-           const xx = Ox(Hx);
-           Kx = xx, rx = xx
+       }, this.render = function(Pe) {
+         Ke();
+         for (var Be = 0; Be < Ne.length; Be++) {
+           var Ee = Ne[Be],
+             Qe = Me[Ee],
+             Fe = fe[Ee];
+           Qe.iJ(Pe, Fe.list), Ke()
```

#### 26. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L276-L280` → after: `L973-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L973-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L973-L1024) · [Before (L276-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L276-L280)

```diff
-         return {
-           timeFraction: xx,
-           Yh: this.createLerpMode(hx),
-           pre: rx,
-           post: Kx
+         return ee
+       }, this.removeMultiComponent = function(Pe, Be, Ee) {
+         var Ne = Me[Be],
+           Fe = fe[Be];
+         if (!Fe) throw new Error(`Unknown component: ${Be}.`);
+         if (!Ne.multi) throw new Error("removeMultiComponent called on non-multi component");
+         return function(ee, Me, Pe, Be) {
+           var fe = Pe.hash[ee];
+           if (fe) {
+             var Ee = fe[Be];
+             Ee && (fe[Be] = null, Me.sL && Me.sL(ee, Ee), Qe.multiComps.push({
+               entID: ee,
+               data: Pe
+             }), ge())
+           }
+         }(Pe, Ne, Fe, Ee), ee
+ ... (36 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L283-L284` → after: `L1028-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L1028-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L1028-L1104) · [Before (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L283-L284)

```diff
-       createLerpMode(xx) {
-         return null === xx ? rx.f.Linear : Dx.LERP_MODE_SCHEMA_MAPPING[xx]
+     }
+   },
+   40562: (ee, Me, Pe) => {
+     ee = Pe.nmd(ee);
+     var Be = "__lodash_hash_undefined__",
+       fe = 9007199254740991,
+       Ee = "[object Arguments]",
+       Ne = "[object Boolean]",
+       Qe = "[object Date]",
+       Fe = "[object Function]",
+       ge = "[object GeneratorFunction]",
+       Ue = "[object Map]",
+       Ke = "[object Number]",
+       ke = "[object Object]",
+       ie = "[object Promise]",
+       de = "[object RegExp]",
+ ... (61 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L289` → after: `L1109-L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L1109-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L1109-L1113) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L289)

```diff
-       return Number.isFinite(xx.timeFraction) && ix(xx.pre) && ix(xx.post)
+       var Me = -1,
+         Pe = Array(ee.size);
+       return ee.forEach((function(ee) {
+         Pe[++Me] = ee
+       })), Pe
```

#### 29. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L293` → after: `L1152-L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L1152-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L1152-L1157) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L293)

```diff
-       return Number.isFinite(xx[0]) && Number.isFinite(xx[1]) && Number.isFinite(xx[2])
+       var Me = -1,
+         Pe = ee ? ee.length : 0;
+       for (this.clear(); ++Me < Pe;) {
+         var Be = ee[Me];
+         this.set(Be[0], Be[1])
+       }
```

#### 30. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L296-L304` → after: `L1160-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L1160-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L1160-L1165) · [Before (L296-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L296-L304)

```diff
-     function Xx(xx, Hx, Ox, rx, Kx, hx, cx, Jx) {
-       const tx = hx - Hx,
-         Sx = hx - rx,
-         Dx = Jx - rx,
-         ox = [null, null, null];
-       for (let ix = 0; ix < ox.length; ix++) ox[ix] = Ix(xx[ix], Ox[ix], Kx[ix], cx[ix], tx, Dx);
-       return {
-         Fh: Sx,
-         uh: ox
+     function aM(ee) {
+       var Me = -1,
+         Pe = ee ? ee.length : 0;
+       for (this.clear(); ++Me < Pe;) {
+         var Be = ee[Me];
+         this.set(Be[0], Be[1])
```

#### 31. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L308-L312` → after: `L1169-L1174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L1169-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L1169-L1174) · [Before (L308-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L308-L312)

```diff
-     function Ix(xx, Hx, Ox, rx, hx, cx) {
-       return {
-         Gh: Kx.b.computeShortestRotation(xx, Ox) / hx,
-         bh: Kx.b.computeShortestRotation(Hx, rx) / cx,
-         delta: Kx.b.computeShortestRotation(Hx, Ox)
+     function oM(ee) {
+       var Me = -1,
+         Pe = ee ? ee.length : 0;
+       for (this.clear(); ++Me < Pe;) {
+         var Be = ee[Me];
+         this.set(Be[0], Be[1])
```

#### 32. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L316-L328` → after: `L1178-L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L1178-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L1178-L1297) · [Before (L316-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L316-L328)

```diff
-     function jx(xx, Hx, Ox, rx, Kx, hx, cx, Jx) {
-       const tx = hx - Hx,
-         Sx = hx - rx,
-         Dx = Jx - rx,
-         ox = [null, null, null];
-       for (let ix = 0; ix < ox.length; ix++) ox[ix] = {
-         Gh: (Kx[ix] - xx[ix]) / tx,
-         bh: (cx[ix] - Ox[ix]) / Dx,
-         delta: Kx[ix] - Ox[ix]
-       };
-       return {
-         Fh: Sx,
-         uh: ox
+     function wM(ee) {
+       this.__data__ = new aM(ee)
+     }
+ 
+     function JM(ee, Me) {
+       var Pe = pM(ee) || function(ee) {
+           return function(ee) {
+             return function(ee) {
+               return !!ee && "object" == typeof ee
+             }(ee) && cM(ee)
+           }(ee) && MM.call(ee, "callee") && (!gM.call(ee, "callee") || PM.call(ee) == Ee)
+         }(ee) ? function(ee, Me) {
+           for (var Pe = -1, Be = Array(ee); ++Pe < ee;) Be[Pe] = Me(Pe);
+           return Be
+         }(ee.length, String) : [],
+         Be = Pe.length,
+ ... (104 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L333` → after: `L1319-L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L1319-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L1319-L1320) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L333)

```diff
-       return Ax("number" === typeof xx ? [xx, xx, xx] : xx)
+       return !(!hM(ee) || (Me = ee, te && te in Me)) && (sM(ee) || He(ee) ? BM : Je).test(qM(ee));
+       var Me
```

#### 34. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L337` → after: `L1324-L1423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R1324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L1324-L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L1324-L1423) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L337)

```diff
-       return [fx(xx[0]), fx(xx[1]), fx(xx[2])]
+       var Me = new ee.constructor(ee.byteLength);
+       return new NM(Me).set(new NM(ee)), Me
+     }
+ 
+     function LM(ee, Me, Pe, Be) {
+       Pe || (Pe = {});
+       for (var fe = -1, Ee = Me.length; ++fe < Ee;) {
+         var Ne = Me[fe],
+           Qe = Be ? Be(Pe[Ne], ee[Ne], Ne, Pe, ee) : void 0;
+         XM(Pe, Ne, void 0 === Qe ? ee[Ne] : Qe)
+       }
+       return Pe
+     }
+ 
+     function CM(ee, Me) {
+       var Pe = ee.__data__;
+ ... (84 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L341` → after: `L1427-L1428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R1427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L1427-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L1427-L1428) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L341)

```diff
-       return Number.isFinite(xx) ? Math.min(cx.i, Math.max(-cx.i, xx)) : xx
+       var Me = ee && ee.constructor;
+       return ee === ("function" == typeof Me && Me.prototype || se)
```

#### 36. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L345-L346` → after: `L1432-L1440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L1432-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L1432-L1440) · [Before (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L345-L346)

```diff
-       const [Hx, Ox, rx] = xx, cx = -(0, hx.n)(Hx), Jx = -(0, hx.n)(Ox), tx = (0, hx.n)(rx), Sx = Kx.b.quaternionFromEulerZYX(cx, Jx, tx);
-       return Kx.b.eulerYXZFromQuaternion(Sx)
+       if (null != ee) {
+         try {
+           return eM.call(ee)
+         } catch (Me) {}
+         try {
+           return ee + ""
+         } catch (Me) {}
+       }
+       return ""
```

#### 37. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L348-L350` → after: `L1442-L1471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L1442-L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L1442-L1471) · [Before (L348-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L348-L350)

```diff
-     Dx.LERP_MODE_SCHEMA_MAPPING = {
-       linear: rx.f.Linear,
-       catmullrom: rx.f.CatmullRomSpline
+ 
+     function zM(ee, Me) {
+       return ee === Me || ee !== ee && Me !== Me
+     }(dM && TM(new dM(new ArrayBuffer(1))) != Se || mM && TM(new mM) != Ue || OM && TM(OM.resolve()) != ie || RM && TM(new RM) != me || uM && TM(new uM) != ue) && (TM = function(ee) {
+       var Me = PM.call(ee),
+         Pe = Me == ke ? ee.constructor : void 0,
+         Be = Pe ? qM(Pe) : void 0;
+       if (Be) switch (Be) {
+         case SM:
+           return Se;
+         case rM:
+           return Ue;
+         case IM:
+           return ie;
+         case DM:
+           return me;
+ ... (14 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L355` → after: `L1475-L1476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R1475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L1475-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L1475-L1476) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L355)

```diff
-       return [-xx[0] * ax, xx[1] * ax, xx[2] * ax]
+       var Me = hM(ee) ? PM.call(ee) : "";
+       return Me == Fe || Me == ge
```

#### 39. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L359-L360` → after: `L1480-L1481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R1480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L1480-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L1480-L1481) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L359-L360)

```diff
-       const [Hx, Ox, rx] = xx;
-       return [Hx >= 0 ? Math.PI - Hx : -Math.PI - Hx, Wx(Ox + Math.PI), Wx(rx + Math.PI)]
+       var Me = typeof ee;
+       return !!ee && ("object" == Me || "function" == Me)
```

#### 40. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L364` → after: `L1485-L1490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R1485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L1485-L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L1485-L1490) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L364)

```diff
-       return Kx.b.mod(xx + Math.PI, 2 * Math.PI) - Math.PI
+       return cM(ee) ? JM(ee) : function(ee) {
+         if (!HM(ee)) return iM(ee);
+         var Me = [];
+         for (var Pe in Object(ee)) MM.call(ee, Pe) && "constructor" != Pe && Me.push(Pe);
+         return Me
+       }(ee)
```

#### 41. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L367-L368` → after: `L1523-L1550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R1523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L1523-L1550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L1523-L1550) · [Before (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L367-L368)

```diff
-     function Yx(xx, Hx) {
-       return Math.abs(Kx.b.computeShortestRotation(xx[0], Hx[0])) + Math.abs(Kx.b.computeShortestRotation(xx[1], Hx[1])) + Math.abs(Kx.b.computeShortestRotation(xx[2], Hx[2]))
+     function fe(ee) {
+       for (var Me, Pe, fe = 0, Ee = ee.length, Ne = 0; Ne < ee.length;) {
+         for (Me = ee[Ne], Pe = 0; Ne < Ee && ee[Ne] === Me;) ++Ne, ++Pe;
+         fe += Be.log2(Pe) / 7 | 0, fe += Be.log2(Me >>> 0) / 7 | 0, fe += 2
+       }
+       return fe
+     }
+     Me.size = fe, Me.encode = function(ee, Me) {
+       Me || (Me = new Uint8Array(fe(ee)));
+       for (var Pe, Be, Ee = 0, Ne = Me.length, Qe = 0; Qe < ee.length;) {
+         for (Pe = ee[Qe], Be = 0; Qe < ee.length && ee[Qe] === Pe;) ++Qe, ++Be;
+         for (; Ee < Ne && Be >= 128;) Me[Ee++] = 128 + (127 & Be), Be >>>= 7;
+         if (Ee >= Ne) throw new Error("RLE buffer overflow");
+         for (Me[Ee++] = Be, Pe >>>= 0; Ee < Ne && Pe >= 128;) Me[Ee++] = 128 + (127 & Pe), Pe >>>= 7;
+         if (Ee >= Ne) throw new Error("RLE buffer overflow");
+         Me[Ee++] = Pe
+ ... (12 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L372` → after: `L1553-L1607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R1553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L1553-L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L1553-L1607) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L372)

```diff
-   39487: (xx, Hx, Ox) => {
+   40217: (ee, Me) => {
+     function Pe(ee) {
+       var Me = 32;
+       return (ee &= -ee) && Me--, 65535 & ee && (Me -= 16), 16711935 & ee && (Me -= 8), 252645135 & ee && (Me -= 4), 858993459 & ee && (Me -= 2), 1431655765 & ee && (Me -= 1), Me
+     }
+     Me.INT_BITS = 32, Me.INT_MAX = 2147483647, Me.INT_MIN = -1 << 31, Me.sign = function(ee) {
+       return (ee > 0) - (ee < 0)
+     }, Me.abs = function(ee) {
+       var Me = ee >> 31;
+       return (ee ^ Me) - Me
+     }, Me.min = function(ee, Me) {
+       return Me ^ (ee ^ Me) & -(ee < Me)
+     }, Me.max = function(ee, Me) {
+       return ee ^ (ee ^ Me) & -(ee < Me)
+     }, Me.isPow2 = function(ee) {
+       return !(ee & ee - 1) && !!ee
+ ... (39 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L374-L377` → after: `L1609-L1610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R1609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L1609-L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L1609-L1610) · [Before (L374-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L374-L377)

```diff
-       c: () => cx,
-       d: () => hx,
-       f: () => rx,
-       h: () => Kx
+       Color3: () => Be.b,
+       d: () => Be.c
```

#### 44. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L379-L390` → after: `L1612-L1786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R1612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L1612-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/274.js#L1612-L1786) · [Before (L379-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/274.js#L379-L390)

```diff
-     let rx = function(xx) {
-         return xx[xx.Linear = 0] = "Linear", xx[xx.CatmullRomSpline = 1] = "CatmullRomSpline", xx
-       }({}),
-       Kx = function(xx) {
-         return xx[xx.NoLoop = 0] = "NoLoop", xx[xx.LoopOnLastFrame = 1] = "LoopOnLastFrame", xx[xx.HoldOnLastFrame = 2] = "HoldOnLastFrame", xx
-       }({}),
-       hx = function(xx) {
-         return xx[xx.Movement = 0] = "Movement", xx[xx.Action = 1] = "Action", xx[xx.Emote = 2] = "Emote", xx[xx.Custom = 3] = "Custom", xx
-       }({}),
-       cx = function(xx) {
-         return xx[xx.Start = 0] = "Start", xx[xx.Stop = 1] = "Stop", xx
-       }({})
+     var Be = Pe(39674);
+     (0, Be.e)()
+   },
+   40247: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => fe
+     });
+     var Be = Pe(40253);
+     class fe {
+       static GetPlanes(ee) {
+         const Me = [];
+         for (let Pe = 0; Pe < 6; Pe++) Me.push(new Be.d(0, 0, 0, 0));
+         return fe.GetPlanesToRef(ee, Me), Me
+       }
+       static GetNearPlaneToRef(ee, Me) {
+         const Pe = ee.m;
+ ... (159 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/275.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/275.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a)

#### 1. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/275.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/275.js#L2)

```diff
- export const ids = [275];
+ export const ids = [275, 281, 285];
```

#### 2. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L4-L10` → after: `L4-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L4-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/275.js#L4-L838) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/275.js#L4-L10)

```diff
-   39549: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       Color3: () => rx.e,
-       e: () => rx.g
-     });
-     var rx = Ox(39555);
-     (0, rx.h)()
+   43251: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Ne,
+       e: () => Qe
+     });
+     var Be = Pe(41287),
+       fe = Pe(43032),
+       Ee = Pe(43218),
+       Ne = {};
+     class Qe {
+       constructor(ee) {
+         this.attachedToElement = !1, this.attached = {}, this.camera = ee, this.checkInputs = () => {}
+       }
+       add(ee) {
+         const Me = ee.getSimpleName();
+         this.attached[Me] ? Be.d.Warn("camera input of type " + Me + " already exists on camera") : (this.attached[Me] = ee, ee.camera = this.camera, ee.checkInputs && (this.checkInputs = this._addCheckInputs(ee.checkInputs.bind(ee))), this.attachedToElement && ee.attachControl(t … [truncated]
+ ... (819 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/276.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/276.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6)

#### 1. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L2)

```diff
- export const ids = [276];
+ export const ids = [276, 281];
```

#### 2. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4` → after: `L4-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L4-L171) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L4)

```diff
-   65480: (xx, Hx, Ox) => {
+   55501: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Ne
+     });
+     var Be = Pe(55434),
+       fe = Pe(43001);
+     let Ee = !1;
+ 
+     function Ne() {
+       Ee || (Ee = !0, fe.b.prototype._sphericalPolynomialTargetSize = 0, fe.b.prototype.forceSphericalPolynomialsRecompute = function() {
+         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+       }, Object.defineProperty(fe.b.prototype, "sphericalPolynomial", {
+         get: function() {
+           if (this._texture) {
+             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
+             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Be.b.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
+ ... (152 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6-L7` → after: `L173-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L173-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L173-L179) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L6-L7)

```diff
-       DEVTOOLS_SHADERS: () => hx,
-       registerDevtoolsShader: () => cx
+       Matrix: () => Be.e,
+       Quaternion: () => Be.g,
+       RegisterMathVector: () => Be.k,
+       TmpVectors: () => Be.o,
+       Vector2: () => Be.s,
+       qd: () => Be.v,
+       Vector4: () => Be.x
```

#### 4. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L9-L15` → after: `L181-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L181-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L181-L284) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L9-L15)

```diff
-     var rx = Ox(42569),
-       Kx = Ox(39576);
-     const hx = {
-       devtoolsNormal: function(xx) {
-         return {
-           vertex: `\n\t\t\t${(0,Kx.d)(xx,"position","vec3")}\n\t\t\t${(0,Kx.d)(xx,"normal","vec3")}\n\t\t\t${(0,Kx.wb)(xx,"worldViewProjection","mat4")}\n\t\t\t${(0,Kx.wb)(xx,"world","mat4")}\n\t\t\t${(0,Kx.Bb)(xx,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,Kx.Db)(xx,`\n\t\t\t\t${ … [truncated]
-           fragment: `\n\t\t\t${(0,Kx.Bb)(xx,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,Kx.S)(xx,`\n\t\t\t\t\n\t\t\t\t${(0,Kx.C)(xx,"vec3","normalColor",`abs(${(0,Kx.W)(xx,"vNormal")})`)}\n\t\t\t\t${(0,Kx.N)(xx)} = ${(0,Kx.l)(xx,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
+     var Be = Pe(39549);
+     (0, Be.k)()
+   },
+   40608: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Be
+     });
+     class Be {
+       constructor(ee, Me, Pe, Be) {
+         this.x = ee, this.y = Me, this.width = Pe, this.height = Be
+       }
+       toGlobal(ee, Me) {
+         return new Be(this.x * ee, this.y * Me, this.width * ee, this.height * Me)
+       }
+       toGlobalToRef(ee, Me, Pe) {
+         return Pe.x = this.x * ee, Pe.y = this.y * Me, Pe.width = this.width * ee, Pe.height = this.height * Me, this
+ ... (88 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L17-L21` → after: `L286-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L286-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L286-L303) · [Before (L17-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L17-L21)

```diff
-       },
-       devtoolsWhite: function(xx) {
-         return {
-           vertex: `\n\t\t\t${(0,Kx.d)(xx,"position","vec3")}\n\t\t\t${(0,Kx.wb)(xx,"worldViewProjection","mat4")}\n\n\t\t\t${(0,Kx.Db)(xx,`\n\t\t\t\t${(0,Kx.j)(xx)} = ${(0,Kx.Ab)(xx,"worldViewProjection")} * ${(0,Kx.l)(xx,"vec4",(0,Kx.Gb)(xx,"position"),"1.0")};\n\t\t\t`)}\n\t\t` … [truncated]
-           fragment: `\n\t\t\t${(0,Kx.S)(xx,`\n\t\t\t\t${(0,Kx.N)(xx)} = ${(0,Kx.l)(xx,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
+         if (ee instanceof Float32Array) return Ne;
+         const ge = new(0, ee.constructor)(Ee);
+         for (let Ue = 0; Ue < Ee; Ue++) ge[Ue] = Ne[Ue] + .5 | 0;
+         return ge
+       }
+       static ConvertCubeMapToSphericalPolynomial(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const Pe = Me > 0 ? this._NearestPow2Floor(Me) : 0;
+         if (Pe > 0 && ee.size > Pe) {
+           const Me = 5 === ee.format ? 4 : 3,
+             Be = ["right", "left", "up", "down", "front", "back"],
+             fe = {};
+           for (const Ee of Be) fe[Ee] = this._DownsampleFace(ee[Ee], ee.size, Pe, Me);
+           ee = {
+             ...ee,
+             ...fe,
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L23-L27` → after: `L305-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L305-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L305-L338) · [Before (L23-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L23-L27)

```diff
-       },
-       devtoolsDepth: function(xx) {
-         return {
-           vertex: `\n\t\t\t${(0,Kx.d)(xx,"position","vec3")}\n\t\t\t${(0,Kx.wb)(xx,"worldViewProjection","mat4")}\n\t\t\t${(0,Kx.wb)(xx,"world","mat4")}\n\t\t\t${(0,Kx.wb)(xx,"cameraPosition","vec3")}\n\t\t\t${(0,Kx.Bb)(xx,"vDepth","float","mediump")}\n\n\t\t\t${(0,Kx.Db)(xx,`\n\ … [truncated]
-           fragment: `\n\t\t\t${(0,Kx.Bb)(xx,"vDepth","float","mediump")}\n\t\t\t${(0,Kx.wb)(xx,"maxDepth","float")}\n\t\t\t${(0,Kx.wb)(xx,"minDepth","float")}\n\n\t\t\t${(0,Kx.S)(xx,`\n\t\t\t\t\n\t\t\t\t${(0,Kx.C)(xx,"float","normalizedDepth",`clamp((${(0,Kx.W)(xx,"vDepth")} - ${ … [truncated]
+         const Be = new Ee.e;
+         let Fe = 0;
+         const ge = 2 / ee.size,
+           Ue = ge,
+           Ke = .5 * ge,
+           ke = Ke - 1;
+         for (let Ee = 0; Ee < 6; Ee++) {
+           const Me = this._FileFaces[Ee],
+             Pe = ee[Me.name];
+           let ie = ke;
+           const de = 5 === ee.format ? 4 : 3;
+           for (let Ee = 0; Ee < ee.size; Ee++) {
+             let me = ke;
+             for (let Ue = 0; Ue < ee.size; Ue++) {
+               const ke = Me.worldAxisForFileX.scale(me).add(Me.worldAxisForFileY.scale(ie)).add(Me.worldAxisForNormal);
+               ke.normalize();
+ ... (18 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L40` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L346) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L40)

```diff
-   39576: (xx, Hx, Ox) => {
+   55312: (ee, Me, Pe) => {
```

#### 8. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L42-L78` → after: `L348-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L348-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L348-L349) · [Before (L42-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L42-L78)

```diff
-       Ab: () => bx,
-       Bb: () => Nx,
-       C: () => Dx,
-       D: () => Yx,
-       Db: () => Tx,
-       Gb: () => ux,
-       H: () => Qx,
-       Ib: () => dx,
-       K: () => hx,
-       N: () => nx,
-       O: () => sx,
-       S: () => ax,
-       W: () => Gx,
-       Y: () => Mx,
-       Z: () => px,
-       ab: () => Kx,
- ... (21 more removed lines; see GitHub link above)
+       c: () => Be.i,
+       e: () => Be.n
```

#### 9. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L80-L86` → after: `L351-L13600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L351-L13600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L351-L13600) · [Before (L80-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L80-L86)

```diff
-     const rx = {
-       GLSL: 0,
-       WGSL: 1
-     };
- 
-     function Kx(xx) {
-       return xx === rx.WGSL
+     var Be = Pe(43056);
+     (0, Be.r)()
+   },
+   40391: (ee, Me, Pe) => {
+     function Be() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ee => {
+         const Me = 16 * Math.random() | 0;
+         return ("x" === ee ? Me : 3 & Me | 8).toString(16)
+       }))
+     }
+     Pe.d(Me, {
+       e: () => Be
+     })
+   },
+   55473: (ee, Me, Pe) => {
+     Pe.d(Me, {
+ ... (13234 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L89-L90` → after: `L13604-L13605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R13604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L13604-L13605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L13604-L13605) · [Before (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L89-L90)

```diff
-     function hx(xx, Hx, Ox) {
-       return Kx(xx) ? Ox : Hx
+     function HE() {
+       xE || (xE = !0, lB.RegisterExtension(YE, (() => new TE)))
```

#### 11. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L92-L107` → after: `L13607-L13640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R13607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L13607-L13640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L13607-L13640) · [Before (L92-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L92-L107)

```diff
-     const cx = new Map([
-       ["int", "i32"],
-       ["float", "f32"],
-       ["vec2", "vec2f"],
-       ["vec3", "vec3f"],
-       ["vec4", "vec4f"],
-       ["mat2", "mat2x2f"],
-       ["mat3", "mat3x3f"],
-       ["mat4", "mat4x4f"]
-     ]);
- 
-     function Jx(xx, Hx) {
-       if (!Kx(xx)) return Hx;
-       const Ox = cx.get(Hx);
-       if (!Ox) throw new Error(`No WGSL name for shader type "${Hx}"`);
-       return Ox
+     HE();
+     const qE = "KHR_texture_transform";
+     class zE {
+       constructor() {
+         this.name = qE, this.enabled = !0, this.required = !1, this._wasUsed = !1
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+       postExportTexture(ee, Me, Pe) {
+         if (Pe.oW() || bM.f.Warn(`${ee}: "scene" is not defined for Babylon texture ${Pe.name}!`), (0 !== Pe.uAng || 0 !== Pe.vAng) && (bM.f.Warn(`${ee}: Texture ${Pe.name} with rotation in the u or v axis is not supported in glTF.`), 0 !== Pe.uRotationCenter || 0 !== Pe.vRotatio … [truncated]
+         const Be = {};
+         let fe = !1;
+         if (0 === Pe.uOffset && 0 === Pe.vOffset || (Be.offset = [Pe.uOffset, Pe.vOffset], fe = !0), 1 === Pe.uScale && 1 === Pe.vScale || (Be.scale = [Pe.uScale, Pe.vScale], fe = !0), 0 !== Pe.wAng) {
+           if (0 !== Pe.uRotationCenter || 0 !== Pe.vRotationCenter) {
+ ... (18 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L110-L112` → after: `L13644-L13645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R13644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L13644-L13645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L13644-L13645) · [Before (L110-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L110-L112)

```diff
-     function tx(xx, Hx) {
-       for (var Ox = arguments.length, rx = new Array(Ox > 2 ? Ox - 2 : 0), Kx = 2; Kx < Ox; Kx++) rx[Kx - 2] = arguments[Kx];
-       return `${Jx(xx,Hx)}(${rx.join(", ")})`
+     function cE() {
+       pE || (pE = !0, lB.RegisterExtension(qE, (() => new zE)))
```

#### 13. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L114-L116` → after: `L13647-L13666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R13647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L13647-L13666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L13647-L13666) · [Before (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L114-L116)

```diff
- 
-     function Sx(xx, Hx) {
-       return tx(xx, "int", Hx)
+     cE();
+     var jE = Pe(43056);
+     const sE = "KHR_texture_basisu";
+     class hE {
+       get wasUsed() {
+         return this._wasUsed
+       }
+       constructor(ee) {
+         this.name = sE, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = ee
+       }
+       dispose() {}
+       postExportTexture(ee, Me) {
+         const Pe = this._exporter._textures[Me.index],
+           Be = Pe.source;
+         if (void 0 === Be) return;
+         const fe = this._exporter._images[Be];
+ ... (4 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L119-L120` → after: `L13670-L13691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R13670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L13670-L13691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L13670-L13691) · [Before (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L119-L120)

```diff
-     function Dx(xx, Hx, Ox, rx, hx) {
-       return Kx(xx) ? `var ${Ox}: ${Jx(xx,Hx)} = ${rx};` : `${Ix(xx,hx)}${Hx} ${Ox} = ${rx};`
+     function eN() {
+       tE || (tE = !0, lB.RegisterExtension(sE, (ee => new hE(ee))))
+     }
+     eN();
+     const MN = "EXT_texture_webp";
+     class PN {
+       get wasUsed() {
+         return this._wasUsed
+       }
+       constructor(ee) {
+         this.name = MN, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = ee
+       }
+       dispose() {}
+       postExportTexture(ee, Me) {
+         const Pe = this._exporter._textures[Me.index],
+           Be = Pe.source;
+ ... (6 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L123-L124` → after: `L13695-L13696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R13695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L13695-L13696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L13695-L13696) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L123-L124)

```diff
-     function ox(xx, Hx, Ox) {
-       return Kx(xx) ? `var ${Ox}: ${Jx(xx,Hx)};` : `${Hx} ${Ox};`
+     function fN() {
+       BN || (BN = !0, lB.RegisterExtension(MN, (ee => new PN(ee))))
```

#### 16. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L127-L128` → after: `L13720-L13792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R13720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L13720-L13792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L13720-L13792) · [Before (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L127-L128)

```diff
-     function ix(xx, Hx, Ox, rx) {
-       return Kx(xx) ? `const ${Ox}: ${Jx(xx,Hx)} = ${rx};` : `const ${Hx} ${Ox} = ${rx};`
+     function FN() {
+       QN || (QN = !0, lB.RegisterExtension(EN, (ee => new NN(ee))))
+     }
+     FN();
+     class gN {
+       static CreateSTL(ee) {
+         let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "stlmesh",
+           fe = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           Ee = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
+           Ne = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           Qe = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+           Fe = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+         const ge = function(ee, Me, Pe) {
+             const fe = [3 * ee[Pe], 3 * ee[Pe + 1], 3 * ee[Pe + 2]],
+               Ee = [new Be.qd(Me[fe[0]], Me[fe[0] + 2], Me[fe[0] + 1]), new Be.qd(Me[fe[1]], Me[fe[1] + 2], Me[fe[1] + 1]), new Be.qd(Me[fe[2]], Me[fe[2] + 2], Me[fe[2] + 1])],
+ ... (57 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L131-L133` → after: `L13795-L13803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R13795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L13795-L13803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L13795-L13803) · [Before (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L131-L133)

```diff
-     function Xx(xx, Hx, Ox, rx, hx) {
-       if (Kx(xx)) {
-         return `fn ${Ox}(${rx.map((Hx=>`${Hx.name}: ${Jx(xx,Hx.type)}`)).join(", ")}) -> ${Jx(xx,Hx)} {${hx}}`
+     function UN(ee, Me) {
+       let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
+         Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const fe = [];
+       for (let Ee = 0; Ee < ee.length / Pe; Ee++) {
+         const Ne = ee[Ee * Pe] * (Be ? -1 : 1),
+           Qe = ee[Ee * Pe + 1],
+           Fe = ee[Ee * Pe + 2];
+         fe.push(`(${Ne.toPrecision(Me.precision)}, ${Qe.toPrecision(Me.precision)}, ${Fe.toPrecision(Me.precision)})`)
```

#### 18. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L135` → after: `L13805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R13805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L13805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L13805) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L135)

```diff
-       return `${Hx} ${Ox}(${rx.map((xx=>`${xx.type} ${xx.name}`)).join(", ")}) {${hx}}`
+       return fe.join(", ")
```

#### 19. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L139` → after: `L13809-L13815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R13809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L13809-L13815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L13809-L13815) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L139)

```diff
-       return !Hx || Kx(xx) ? "" : `${Hx} `
+       const Pe = [];
+       for (let Be = 0; Be < ee.length / 2; Be++) {
+         const fe = ee[2 * Be],
+           Ee = ee[2 * Be + 1];
+         Pe.push(`(${fe.toPrecision(Me.precision)}, ${(1-Ee).toPrecision(Me.precision)})`)
+       }
+       return Pe.join(", ")
```

#### 20. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L143` → after: `L13819-L13825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R13819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L13819-L13825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L13819-L13825) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L143)

```diff
-       return Kx(xx) ? `attribute ${Hx}: ${Jx(xx,Ox)};` : `attribute ${Ix(xx,rx)}${Ox} ${Hx};`
+       const fe = ee.getVerticesData(Ue.g.PositionKind),
+         Ee = ee.getVerticesData(Ue.g.NormalKind);
+       if (fe && Ee) return `\n\tdef Mesh "Geometry"\n\t{\n        uniform token orientation = "${Pe}"\n\t\tint[] faceVertexCounts = [${function(ee){const Me=ee.VEe()?.length?ee.getTotalIndices():ee.getTotalVertices();return Array(Me/3).fill(3).join(", ")}(ee)}]\n\t\tint[] faceVer … [truncated]
+       n\ tcolor3f[] primvars: displayColor = [$ {
+         UN(Be, Me, Be.length / ee.getTotalVertices())
+       }](\n\ t\ tinterpolation = "vertex"\
+         n\ t\ t)`),Pe}(ee,Me)}\n\t\tuniform token subdivisionScheme = "none"\n\t}\n`
```

#### 21. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L147` → after: `L13829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R13829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L13829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L13829) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L147)

```diff
-       return Kx(xx) ? `varying ${Hx}: ${Jx(xx,Ox)};` : `varying ${Ix(xx,rx)}${Ox} ${Hx};`
+       return `\n        def "Geometry"\n        {\n        ${kN(ee,Me,Pe,Be)}\n        }\n        `
```

#### 22. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L150-L151` → after: `L13832-L13834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R13832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L13832-L13834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L13832-L13834) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L150-L151)

```diff
-     function Ax(xx, Hx, Ox) {
-       return Kx(xx) ? `uniform ${Hx}: ${Jx(xx,Ox)};` : `uniform ${Ox} ${Hx};`
+     function dN(ee) {
+       let Me = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
+       return Me += ee, fflate.strToU8(Me)
```

#### 23. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L155` → after: `L13838-L13839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R13838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L13838-L13839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L13838-L13839) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L155)

```diff
-       return Kx(xx) ? "vertexOutputs.position" : "gl_Position"
+       const Me = ee.m;
+       return `( ${ON(Me,0)}, ${ON(Me,4)}, ${ON(Me,8)}, ${ON(Me,12)} )`
```

#### 24. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L159` → after: `L13843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R13843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L13843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L13843) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L159)

```diff
-       return Kx(xx) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${Hx}}` : `void main() {${Hx}}`
+       return `(${ee[Me+0]}, ${ee[Me+1]}, ${ee[Me+2]}, ${ee[Me+3]})`
```

#### 25. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L163` → after: `L13847-L13849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R13847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L13847-L13849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L13847-L13849) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L163)

```diff
-       return Kx(xx) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${Hx}}` : `void main() {${Hx}}`
+       const Pe = "Object_" + ee.uniqueId,
+         Be = mN(Me);
+       return `def Xform "${Pe}" (\n\tprepend references = @./geometries/Geometry_${ee.geometry.uniqueId}.usda@</Geometry>\n\tprepend apiSchemas = ["MaterialBindingAPI"]\n)\n{\n\tmatrix4d xformOp:transform = ${Be}\n\tuniform token[] xformOpOrder = ["xformOp:transform"]\t\n\n    re … [truncated]
```

#### 26. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L166-L168` → after: `L13852-L13860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R13852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L13852-L13860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L13852-L13860) · [Before (L166-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L166-L168)

```diff
-     function Px(xx, Hx, Ox) {
-       if (Kx(xx)) {
-         return [`var ${Hx}Sampler: sampler;`, `var ${Hx}: ${"2dArray"===Ox?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
+     function uN(ee) {
+       switch (ee) {
+         case De.c.TEXTURE_CLAMP_ADDRESSMODE:
+           return "clamp";
+         case De.c.TEXTURE_MIRROR_ADDRESSMODE:
+           return "mirror";
+         case De.c.TEXTURE_WRAP_ADDRESSMODE:
+         default:
+           return "repeat"
```

#### 27. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L173-L174` → after: `L13864-L13865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R13864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L13864-L13865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L13864-L13865) · [Before (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L173-L174)

```diff
-     function zx(xx, Hx, Ox) {
-       return Kx(xx) ? `textureSample(${Hx}, ${Hx}Sampler, ${Ox})` : `texture2D(${Hx}, ${Ox})`
+     function ZN(ee) {
+       return `(${ee.x}, ${ee.y})`
```

#### 28. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L177-L182` → after: `L13868-L13869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R13868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L13868-L13869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L13868-L13869) · [Before (L177-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L177-L182)

```diff
-     function Wx(xx, Hx, Ox, rx, hx) {
-       if (Kx(xx)) {
-         return `${hx?"textureSampleLevel":"textureSample"}(${Hx}, ${Hx}Sampler, ${Ox}, ${Sx(xx,`round(${rx})`)}${hx?`, ${hx}`:""})`
-       }
-       const cx = tx(xx, "vec3", Ox, rx);
-       return hx ? `textureLod(${Hx}, ${cx}, ${hx})` : `texture(${Hx}, ${cx})`
+     function SN(ee) {
+       return `(${ee.r}, ${ee.g}, ${ee.b})`
```

#### 29. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L186` → after: `L13873-L13982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R13873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L13873-L13982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L13873-L13982) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L186)

```diff
-       return Kx(xx) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
+       return "image/jpeg" === ee || "image/png" === ee
+     }
+ 
+     function IN(ee, Me, Pe, fe, Ee, Ne) {
+       const Qe = ee.getInternalTexture().uniqueId + "_" + ee.invertY,
+         ge = ee.mimeType || (0, Fe.c)(ee.getInternalTexture()?.url ?? ""),
+         Ue = rN(ge) ? ge : "image/png",
+         Ke = "image/jpeg" === Ue ? "jpg" : "png";
+       Ee[Qe] = {
+         texture: ee,
+         mimeType: Ue,
+         ext: Ke
+       };
+       const ke = ee.coordinatesIndex > 0 ? "st" + ee.coordinatesIndex : "st",
+         ie = new Be.Vector2(ee.uScale, ee.vScale),
+         de = new Be.Vector2(ee.uOffset, ee.vOffset),
+ ... (94 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L190-L193` → after: `L13986-L14212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R13986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L13986-L14212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L13986-L14212) · [Before (L190-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L190-L193)

```diff
-       return Kx(xx) ? {
-         "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
-       } : {
-         "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
+       ee.computeWorldMatrix(!0);
+       const Me = ee.getWorldMatrix().clone(),
+         Pe = ee.oW().useRightHandedSystem;
+       let Be = ee.material?._getEffectiveOrientation(ee) ?? ee.sideOrientation,
+         Ne = !Pe,
+         Qe = ee.parent;
+       for (; Qe;) {
+         if (GP(Qe, Pe) && null === Qe.parent) {
+           Pe || (Me.multiplyToRef(Qe.getWorldMatrix().invert(), Me), Be = Be === Ee.b.ClockWiseSideOrientation ? Ee.b.CounterClockWiseSideOrientation : Ee.b.ClockWiseSideOrientation), Ne = !1;
+           break
+         }
+         Qe = Qe.parent
+       }
+       return Me.determinant() < 0 && fe.Tools.Warn(`Mesh ${ee.name} has a negative scale, which may look incorrect in destinations like QuickLook.`), {
+         matrix: Me,
+         windingOrder: Be === Ee.b.ClockWiseSideOrientation ? "leftHanded" : "rightHanded",
+ ... (211 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L197-L198` → after: `L14216-L14217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R14216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L14216-L14217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L14216-L14217) · [Before (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L197-L198)

```diff
-     function ux(xx, Hx) {
-       return Kx(xx) ? `vertexInputs.${Hx}` : Hx
+     function aN(ee) {
+       return "string" === typeof ee?.name
```

#### 32. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L202` → after: `L14223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R14223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L14223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L14223) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L202)

```diff
-       return Kx(xx) ? `vertexOutputs.${Hx}` : Hx
+       Object.prototype.hasOwnProperty.call(ee.metadata, oN) || (ee.metadata[oN] = []), ee.metadata[oN].push(Me)
```

#### 33. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L205-L206` → after: `L14226-L14229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R14226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L14226-L14229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L14226-L14229) · [Before (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L205-L206)

```diff
-     function Gx(xx, Hx) {
-       return Kx(xx) ? `fragmentInputs.${Hx}` : Hx
+     function XN(ee) {
+       return (Me, Pe) => {
+         Me[wN] = ee
+       }
```

#### 34. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L209-L210` → after: `L14232-L14237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R14232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L14232-L14237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L14232-L14237) · [Before (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L209-L210)

```diff
-     function bx(xx, Hx) {
-       return Kx(xx) ? `uniforms.${Hx}` : Hx
+     function lN() {
+       return (ee, Me) => JN(Me, {
+         kind: "none",
+         prop: String(Me.name),
+         ignore: !0
+       })
```

#### 35. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L213-L214` → after: `L14240-L14245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R14240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L14240-L14245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L14240-L14245) · [Before (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L213-L214)

```diff
-     function Mx(xx, Hx, Ox) {
-       return Kx(xx) ? `frame.${Hx}` : Ox
+     function GN(ee) {
+       return (Me, Pe) => JN(Pe, {
+         kind: "attr",
+         prop: String(Pe.name),
+         ...ee
+       })
```

#### 36. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L218` → after: `L14249-L14253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R14249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L14249-L14253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L14249-L14253) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L218)

```diff
-       return Kx(xx) ? "scene.vEyePosition" : "vEyePosition"
+       return (Me, Pe) => JN(Pe, {
+         kind: "elem",
+         prop: String(Pe.name),
+         ...ee
+       })
```

#### 37. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L222` → after: `L14257-L14263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R14257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L14257-L14263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L14257-L14263) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L222)

```diff
-       return Kx(xx) ? "mesh.visibility" : "visibility"
+       const Me = "function" === typeof ee ? ee : ee?.constructor,
+         Pe = Me?.[Symbol.metadata];
+       if (!Pe) return [];
+       const Be = [];
+       let fe = Pe;
+       for (; fe;) Object.prototype.hasOwnProperty.call(fe, oN) && Be.push(...fe[oN]), fe = Object.getPrototypeOf(fe);
+       return Be
```

#### 38. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L226` → after: `L14267-L14268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R14267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L14267-L14268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L14267-L14268) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L226)

```diff
-       return Kx(xx) ? "fragmentInputs.position" : "gl_FragCoord"
+       const Me = ee?.constructor?.[wN];
+       return Me || void 0
```

#### 39. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L230` → after: `L14272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R14272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L14272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L14272) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L230)

```diff
-       return Kx(xx) ? "fragmentOutputs.color" : "gl_FragColor"
+       return /^[A-Za-z_][A-Za-z0-9._-]*$/.test(ee)
```

#### 40. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L233-L234` → after: `L14275-L14295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R14275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L14275-L14295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L14275-L14295) · [Before (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L233-L234)

```diff
-     function lx(xx, Hx) {
-       return Kx(xx) ? `dpdx(${Hx})` : `dFdx(${Hx})`
+     function WN(ee) {
+       if (aN(ee)) return ee;
+       const Me = (ee ?? "").trim();
+       if (!Me) return {
+         name: ""
+       };
+       const Pe = Me.indexOf(":");
+       if (-1 === Pe) return {
+         name: Me
+       };
+       if (-1 !== Me.indexOf(":", Pe + 1)) return {
+         name: Me
+       };
+       const Be = Me.slice(0, Pe),
+         fe = Me.slice(Pe + 1);
+       return CN(Be) && CN(fe) ? {
+ ... (5 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L238` → after: `L14299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R14299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L14299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L14299) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L238)

```diff
-       return Kx(xx) ? `dpdy(${Hx})` : `dFdy(${Hx})`
+       return Me ? `${Me}:${ee}` : ee
```

#### 42. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L241-L242` → after: `L14312-L14323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R14312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L14312-L14323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L14312-L14323) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L241-L242)

```diff
-     function px(xx, Hx) {
-       return Kx(xx) ? `inverseSqrt(${Hx})` : `inversesqrt(${Hx})`
+     function HN(ee) {
+       const Me = ee?.eps ?? TN.eps;
+       return {
+         eps: Me,
+         maxDecimalsCap: ee?.maxDecimalsCap ?? TN.maxDecimalsCap,
+         trimTrailingZeros: ee?.trimTrailingZeros ?? TN.trimTrailingZeros,
+         fixedDecimals: ee?.fixedDecimals,
+         allowScientific: ee?.allowScientific ?? TN.allowScientific,
+         snapNearZero: ee?.snapNearZero ?? TN.snapNearZero,
+         zeroThreshold: ee?.zeroThreshold ?? Me,
+         perAttributeEps: ee?.perAttributeEps
+       }
```

#### 43. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L245-L246` → after: `L14326-L14351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R14326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L14326-L14351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L14326-L14351) · [Before (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L245-L246)

```diff
-     function Ex(xx, Hx, Ox, rx) {
-       return Kx(xx) ? `select(${rx}, ${Ox}, ${Hx})` : `((${Hx}) ? (${Ox}) : (${rx}))`
+     function qN(ee) {
+       return {
+         number: HN(ee?.number)
+       }
+     }
+     class zN {
+       constructor(ee) {
+         if (this.o = ee, this._o = ee.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
+       }
+       toString(ee) {
+         if (!Number.isFinite(ee)) throw new Error(`Cannot format non-finite number: ${ee}`);
+         const Me = this._o,
+           Pe = this._clampInt(Me.maxDecimalsCap ?? 15, 0, 20),
+           Be = Me.trimTrailingZeros ?? !0,
+           fe = Me.snapNearZero ?? !0,
+           Ee = Me.zeroThreshold ?? Me.eps,
+ ... (10 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L249-L250` → after: `L14354-L14355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R14354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L14354-L14355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L14354-L14355) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L249-L250)

```diff
-     function Rx(xx, Hx, Ox) {
-       return Kx(xx) ? `((${Hx}) - (${Ox}) * floor((${Hx}) / (${Ox})))` : `mod(${Hx}, ${Ox})`
+     function pN(ee) {
+       return ee instanceof Date
```

#### 45. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L253-L254` → after: `L14358-L14359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R14358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L14358-L14359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L14358-L14359) · [Before (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L253-L254)

```diff
-     function Ux(xx, Hx, Ox) {
-       return Kx(xx) ? `${Hx} = vec4f(${Ox}, ${Hx}.a);` : `${Hx}.rgb = ${Ox};`
+     function cN(ee) {
+       return "string" === typeof ee
```

#### 46. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L257-L258` → after: `L14362-L14363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R14362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L14362-L14363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L14362-L14363) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L257-L258)

```diff
-     function qx(xx, Hx, Ox) {
-       return Kx(xx) ? `${Hx} = vec4f(${Hx}.rgb * (${Ox}), ${Hx}.a);` : `${Hx}.rgb *= ${Ox};`
+     function jN(ee) {
+       return "string" === typeof ee || "number" === typeof ee || "boolean" === typeof ee || "bigint" === typeof ee || pN(ee)
```

#### 47. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L261-L262` → after: `L14366-L16059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R14366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L14366-L16059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L14366-L16059) · [Before (L261-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L261-L262)

```diff
-     function Lx(xx, Hx, Ox) {
-       return Kx(xx) ? `${Hx} = vec4f(${Ox}, ${Hx}.w);` : `${Hx}.xyz = ${Ox};`
+     function sN(ee) {
+       return "number" === typeof ee || "boolean" === typeof ee || "bigint" === typeof ee || pN(ee)
+     }
+     class hN {
+       constructor(ee, Me) {
+         this._ns = new Map, this._prefixCount = 0, this._builder = ee, this._format = qN(Me), this._nFmt = new zN(this._format)
+       }
+       withNamespace() {
+         for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
+         for (const Be of Me) this._assignNamespace(Be);
+         return this
+       }
+       serialize(ee, Me) {
+         if (!(Me = Me ?? LN(ee))) throw new Error("can not find name for given object");
+         const Pe = WN(Me);
+         Pe.ns && this._assignNamespace(Pe.ns, "xmlns"), this._gatherNamespaces(ee, new WeakSet);
+ ... (1678 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L270-L271` → after: `L16062-L16072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R16062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L16062-L16072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L16062-L16072) · [Before (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L270-L271)

```diff
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? rx.ShadersRepository : rx.ShadersRepositoryWGSL
+       static async SerializeToMemoryAsync(ee) {
+         const Me = new Array;
+         let Pe = 0;
+         for (var Be = arguments.length, fe = new Array(Be > 1 ? Be - 1 : 0), Ee = 1; Ee < Be; Ee++) fe[Ee - 1] = arguments[Ee];
+         if (await ee.serializeAsync((function(ee, Be, fe) {
+             Me.push(Be), Pe += Be.length
+           }), ...fe), !Pe) return;
+         const Ne = new Uint8Array(Pe);
+         let Qe = 0;
+         for (const Fe of Me) Ne.set(Fe, Qe), Qe += Fe.length;
+         return Ne
```

#### 49. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L273-L274` → after: `L16074-L16187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R16074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L16074-L16187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L16074-L16187) · [Before (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L273-L274)

```diff
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? rx.ShadersStore : rx.ShadersStoreWGSL
+     }
+     class jQ {}
+     jQ.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
+     class sQ {
+       constructor() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
+           Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+         this._from = ee, this._to = Me, this._step = Pe, this._i = ee
+       }
+       next() {
+         if (this._i < this._to) throw new Error("ST_ResourceID out of bound");
+         const ee = this._i;
+         return this._i += this._step, ee
+       }
+       reset() {
+ ... (98 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L276-L277` → after: `L16189-L16191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R16189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L16189-L16191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L16189-L16191) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L276-L277)

```diff
-       static GetIncludesShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? rx.IncludesShadersStore : rx.IncludesShadersStoreWGSL
+       _handleBabylonTo3mfMatrixTransformToRef(ee, Me) {
+         const Pe = ee.multiplyToRef(hQ._R_BJS_TO_3MF, Le.e.Zero()).m;
+         return Me.values = [Pe[0], Pe[1], Pe[2], Pe[4], Pe[5], Pe[6], Pe[8], Pe[9], Pe[10], Pe[12], Pe[13], Pe[14]], Me
```

#### 51. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L280` → after: `L16194-L16197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R16194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L16194-L16197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/276.js#L16194-L16197) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/276.js#L280)

```diff
-     rx.ShadersRepository = "src/Shaders/", rx.ShadersStore = {}, rx.IncludesShadersStore = {}, rx.ShadersRepositoryWGSL = "src/ShadersWGSL/", rx.ShadersStoreWGSL = {}, rx.IncludesShadersStoreWGSL = {}
+     hQ.DefaultOptions = {
+       unit: NQ.meter,
+       exportInstances: !1
+     }, hQ._PositionKind = "position", hQ._R_BJS_TO_3MF = Le.e.RotationX(Math.PI / 2).multiply(Le.e.Scaling(1, -1, 1))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/277.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/277.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410)

#### 1. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/277.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/277.js#L4)

```diff
-   43648: (xx, Hx, Ox) => {
+   39574: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/277.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/277.js#L6)

```diff
-       noaDevTools: () => ox
+       c: () => fe
```

#### 3. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L8-L247` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/277.js#L8-L11) · [Before (L8-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/277.js#L8-L247)

```diff
-     var rx = Ox(39817),
-       Kx = Ox(39795),
-       hx = Ox(2650),
-       cx = Ox(2082),
-       Jx = Ox(43579);
- 
-     function tx(xx) {
-       const {
-         yo: Hx
-       } = xx, Ox = Hx.engine, rx = {
-         width: Ox.getRenderWidth(),
-         height: Ox.getRenderHeight()
-       };
-       return {
-         canvas: Ox.getRenderingCanvas(),
-         maxTextureSize: Ox.getCaps().maxTextureSize,
- ... (224 more removed lines; see GitHub link above)
+     var Be = Pe(39579);
+     class fe {
+       static get LastCreatedEngine() {
+         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
```

#### 4. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L249-L250` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/277.js#L13-L14) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/277.js#L249-L250)

```diff
-       snapshotNextFrame() {
-         return (0, Jx.i)(tx((0, hx.f)()))
+       static get LastCreatedScene() {
+         return this._LastCreatedScene
```

#### 5. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L254` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/277.js#L19) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/277.js#L254)

```diff
-   43579: (xx, Hx, Ox) => {
+   39567: (ee, Me, Pe) => {
```

#### 6. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L256-L258` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/277.js#L21) · [Before (L256-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/277.js#L256-L258)

```diff
-       d: () => Jx,
-       f: () => Sx,
-       i: () => tx
+       b: () => Be
```

#### 7. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L260-L327` → after: `L23-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L23-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/277.js#L23-L30) · [Before (L260-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/277.js#L260-L327)

```diff
-     var rx = Ox(2098);
-     const Kx = 33177600,
-       hx = 3e4;
-     let cx = !1;
- 
-     function Jx(xx, Hx, Ox) {
-       let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-       const {
-         scale: Jx = 1,
-         type: tx = "image/png",
-         quality: Sx
-       } = rx;
-       return xx.Bo() ? cx ? Promise.reject(new Error("A screenshot is already being taken")) : (cx = !0, new Promise(((rx, Dx) => {
-         let ox, ix = 2,
-           Xx = null;
-         const Ix = () => {
- ... (52 more removed lines; see GitHub link above)
+     class Be {
+       static SetMatrixPrecision(ee) {
+         if (Be.MatrixTrackPrecisionChange = !1, ee && !Be.MatrixUse64Bits && Be.MatrixTrackedMatrices)
+           for (let Me = 0; Me < Be.MatrixTrackedMatrices.length; ++Me) {
+             const ee = Be.MatrixTrackedMatrices[Me],
+               Pe = ee._m;
+             ee._m = new Array(16);
+             for (let Me = 0; Me < 16; ++Me) ee._m[Me] = Pe[Me]
```

#### 8. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L329-L349` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/277.js#L32) · [Before (L329-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/277.js#L329-L349)

```diff
-         }))
-       }))) : Promise.reject(new Error("Screenshots need a game to be running"))
-     }
- 
-     function tx(xx) {
-       return xx.Bo() ? new Promise(((Hx, Ox) => {
-         let rx;
-         const Kx = xx.onFrameDrawn((() => {
-           Kx(), clearTimeout(rx), createImageBitmap(xx.canvas).then(Hx, Ox)
-         }));
-         rx = setTimeout((() => {
-           Kx(), Ox(new Error("No frame was drawn to take"))
-         }), hx)
-       })) : Promise.reject(new Error("No game is drawing"))
-     }
-     async function Sx(xx, Hx, Ox) {
- ... (5 more removed lines; see GitHub link above)
+         Be.MatrixUse64Bits = ee, Be.MatrixCurrentType = Be.MatrixUse64Bits ? Array : Float32Array, Be.MatrixTrackedMatrices = null
```

#### 9. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L353` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/277.js#L37) · [Before (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/277.js#L353)

```diff
-   39817: (xx, Hx, Ox) => {
+   39586: (ee, Me, Pe) => {
```

#### 10. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L357` → after: `L41-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L41-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/277.js#L41-L44) · [Before (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/277.js#L357)

```diff
-       j: () => cx
+       i: () => Fe,
+       k: () => Be,
+       m: () => Ee,
+       q: () => Ne
```

#### 11. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L359-L361` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/277.js#L46) · [Before (L359-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/277.js#L359-L361)

```diff
-     var rx = Ox(39809),
-       Kx = Ox(39822);
-     let hx = 0;
+     class Be {}
```

#### 12. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L363-L367` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/277.js#L48-L49) · [Before (L363-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/277.js#L363-L367)

```diff
-     function cx(xx, Hx) {
-       const Ox = xx;
-       Ox._noaFaceGroups = null !== Hx && void 0 !== Hx ? Hx : null, Ox._noaFaceEpoch = -1, Ox._noaFaceMask = -1, Ox._noaFaceCount = -1, Ox._noaFaceMaterial = null;
-       const rx = xx.YG;
-       rx && 1 === rx.length && (rx[0].indexStart = 0, rx[0].indexCount = xx.getTotalIndices())
+     function fe(ee) {
+       ee.updateFlag = Be._UpdateFlagSeed++
```

#### 13. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L370-L377` → after: `L52-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L52-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/277.js#L52-L88) · [Before (L370-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/277.js#L370-L377)

```diff
-     function Jx(xx, Hx) {
-       if (Hx) {
-         hx++;
-         for (const Hx of xx) {
-           const xx = Hx._noaFaceGroups;
-           xx && cx(Hx, xx)
-         }
-       } else hx = Math.max(0, hx - 1)
+     function Ee(ee, Me, Pe) {
+       let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       const fe = ee.GEe(),
+         Ee = Me.GEe(),
+         Ne = fe[0],
+         Qe = fe[1],
+         Fe = fe[2],
+         ge = fe[3],
+         Ue = fe[4],
+         Ke = fe[5],
+         ke = fe[6],
+         ie = fe[7],
+         de = fe[8],
+         me = fe[9],
+         Oe = fe[10],
+         Re = fe[11],
+ ... (21 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L381-L437` → after: `L92-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L92-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/277.js#L92-L93) · [Before (L381-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/277.js#L381-L437)

```diff
-       let Kx = -1,
-         hx = 0;
-       for (let cx = 0; cx < rx.e; cx++) {
-         const Ox = xx[cx],
-           Jx = xx[cx + 1];
-         Jx > Ox && Hx & 1 << rx.c[cx] && (Kx < 0 && (Kx = Ox), hx = Jx)
-       }
-       return Kx < 0 ? (Ox[0] = 0, Ox[1] = 0, 0) : (Ox[0] = Kx, Ox[1] = hx - Kx, hx - Kx)
-     }
-     class Sx {
-       constructor(xx, Hx) {
-         this.Ro = xx, this.engine = Hx, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
-       }
-       apply(xx, Hx) {
-         if (!Hx) return;
-         const Ox = Hx.getProjectionMatrix().m,
- ... (41 more removed lines; see GitHub link above)
+       let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       Ee(ee, Me, Pe.GEe(), Be), fe(Pe)
```

#### 15. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L450` → after: `L97-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L97-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/277.js#L97-L99) · [Before (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/277.js#L450)

```diff
-       xx._data = Hx
+       let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const Be = ee.GEe();
+       Me[Pe] = Be[0], Me[Pe + 1] = Be[1], Me[Pe + 2] = Be[2], Me[Pe + 3] = Be[3], Me[Pe + 4] = Be[4], Me[Pe + 5] = Be[5], Me[Pe + 6] = Be[6], Me[Pe + 7] = Be[7], Me[Pe + 8] = Be[8], Me[Pe + 9] = Be[9], Me[Pe + 10] = Be[10], Me[Pe + 11] = Be[11], Me[Pe + 12] = Be[12], Me[Pe + 13]  … [truncated]
```

#### 16. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L453-L478` → after: `L102-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L102-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/277.js#L102-L104) · [Before (L453-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/277.js#L453-L478)

```diff
-     function Jx(xx) {
-       var Hx, Ox;
-       (null !== (Hx = null === (Ox = xx.getBuffer()) || void 0 === Ox ? void 0 : Ox.ji) && void 0 !== Hx ? Hx : 0) > 0 && (rx.add(xx), 0 === Kx ? cx(xx, null) : hx.add(xx))
-     }
- 
-     function tx(xx) {
-       Kx++;
-       for (const Ox of function(xx) {
-           const Hx = new Set;
-           for (const Kx of xx) {
-             const xx = Kx.geometry;
-             for (const Kx of Object.values(null !== (Ox = null === xx || void 0 === xx ? void 0 : xx.getVertexBuffers()) && void 0 !== Ox ? Ox : {})) {
-               var Ox;
-               const xx = Kx.getWrapperBuffer();
-               rx.has(xx) && Hx.add(xx)
-             }
- ... (10 more removed lines; see GitHub link above)
+     function Fe(ee, Me) {
+       const Pe = ge(ee, Me.GEe());
+       return Pe && fe(Me), Pe
```

#### 17. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L481-L486` → after: `L107-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L107-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/277.js#L107-L162) · [Before (L481-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/277.js#L481-L486)

```diff
-     function Sx(xx) {
-       const Hx = xx.getBuffer();
-       if (!Hx || !(Hx.ji > 0)) return;
-       const Ox = xx._engine,
-         rx = new Uint8Array(Hx.ji);
-       Ox.bindArrayBuffer(Hx), Ox._gl.getBufferSubData(Ox._gl.ARRAY_BUFFER, 0, rx), Ox._resetVertexBufferBinding(), cx(xx, rx)
+     function ge(ee, Me) {
+       const Pe = ee.GEe(),
+         Be = Pe[0],
+         fe = Pe[1],
+         Ee = Pe[2],
+         Ne = Pe[3],
+         Qe = Pe[4],
+         Fe = Pe[5],
+         ge = Pe[6],
+         Ue = Pe[7],
+         Ke = Pe[8],
+         ke = Pe[9],
+         ie = Pe[10],
+         de = Pe[11],
+         me = Pe[12],
+         Oe = Pe[13],
+ ... (40 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L489` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/277.js#L166) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/277.js#L489)

```diff
-   39809: (xx, Hx, Ox) => {
+   39549: (ee, Me, Pe) => {
```

#### 19. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L496-L522` → after: `L171-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L171-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/277.js#L171-L174) · [Before (L496-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/277.js#L496-L522)

```diff
-       m: () => Kx,
-       p: () => Sx
-     });
-     const rx = 6,
-       Kx = [0, 2, 4, 1, 3, 5, 0, 2],
-       hx = 6,
-       cx = [1, 0, 3, 2, 5, 4];
-     for (let Dx = hx; Dx < Kx.length; Dx++)
-       if (Kx[Dx] !== Kx[Dx - hx]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
-     const Jx = Kx.length + 1,
-       tx = (() => {
-         const xx = [];
-         for (let Hx = 0; Hx < hx; Hx++) xx[Kx[Hx]] = Hx;
-         return xx
-       })();
- 
- ... (11 more removed lines; see GitHub link above)
+       o: () => Re,
+       s: () => Ke,
+       v: () => ke,
+       x: () => ie
```

#### 20. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L524-L544` → after: `L176-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L176-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/277.js#L176-L487) · [Before (L524-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/277.js#L524-L544)

```diff
-     var rx = Ox(39809);
-     const Kx = 1 / 16,
-       hx = 1 / 64,
-       cx = 2048;
-     rx.h;
- 
-     function Jx(xx, Hx, Ox) {
-       return Math.min(Math.abs(xx[0] * Hx), Math.abs(xx[5] * Ox)) / 2
-     }
- 
-     function tx(xx, Hx) {
-       return Kx + hx * xx * xx / Hx
-     }
- 
-     function Sx(xx, Hx, Ox, Kx, hx) {
-       const cx = rx.k;
- ... (5 more removed lines; see GitHub link above)
+     var Be = Pe(39558),
+       fe = Pe(39564),
+       Ee = Pe(39567),
+       Ne = Pe(39574),
+       Qe = Pe(39582),
+       Fe = Pe(39586),
+       ge = Pe(39593);
+     const Ue = ee => parseInt(ee.toString().replace(/\W/g, ""));
+     class Ke {
+       constructor() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         this.x = ee, this.y = Me
+       }
+       toString() {
+         return `{X: ${this.x} Y: ${this.y}}`
+ ... (296 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L546-L558` → after: `L489-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L489-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/277.js#L489-L629) · [Before (L546-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/277.js#L546-L558)

```diff
-     const ox = (() => {
-         const xx = [];
-         for (let Hx = 0; Hx < rx.m.length; Hx++) {
-           let Ox = 0;
-           for (let Kx = Hx + 1; Kx <= rx.m.length; Kx++) {
-             const hx = 1 << rx.m[Kx - 1];
-             if (Ox & hx) break;
-             Ox |= hx, xx.push({
-               start: Hx,
-               end: Kx,
-               PH: Ox
-             })
-           }
+     Ke._V8PerformanceHack = new Ke(.5, .5), Ke._ZeroReadOnly = Ke.Zero();
+     class ke {
+       get x() {
+         return this._x
+       }
+       set x(ee) {
+         this._x = ee, this._isDirty = !0
+       }
+       get y() {
+         return this._y
+       }
+       set y(ee) {
+         this._y = ee, this._isDirty = !0
+       }
+       get z() {
+         return this._z
+ ... (125 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L561-L603` → after: `L632-L2916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L632-L2916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/277.js#L632-L2916) · [Before (L561-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/277.js#L561-L603)

```diff
-       })(),
-       ix = [];
- 
-     function Xx(xx, Hx) {
-       const Ox = rx.g[Hx];
-       return xx[Ox + 1] - xx[Ox]
-     }
- 
-     function Ix(xx, Hx, Ox) {
-       let Kx = 0;
-       for (let cx = 0; cx < rx.h; cx++) Xx(xx, cx) > 0 && (Kx |= 1 << cx);
-       if (0 === (Hx &= Kx)) return 0;
-       if (Hx === Kx) return Ox[0] = 0, Ox[1] = xx[rx.e], 1;
-       let hx = null,
-         Jx = 1 / 0;
-       for (const Sx of function(xx) {
- ... (27 more removed lines; see GitHub link above)
+       }
+       equals(ee) {
+         return ee && this._x === ee._x && this._y === ee._y && this._z === ee._z
+       }
+       equalsWithEpsilon(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Be.e;
+         return ee && (0, Qe.WithinEpsilon)(this._x, ee._x, Me) && (0, Qe.WithinEpsilon)(this._y, ee._y, Me) && (0, Qe.WithinEpsilon)(this._z, ee._z, Me)
+       }
+       Fge(ee, Me, Pe) {
+         return this._x === ee && this._y === Me && this._z === Pe
+       }
+       multiplyInPlace(ee) {
+         return this._x *= ee._x, this._y *= ee._y, this._z *= ee._z, this._isDirty = !0, this
+       }
+       multiply(ee) {
+         return this.multiplyByFloats(ee._x, ee._y, ee._z)
+ ... (2269 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/278.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/278.js` (99 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0)

#### 1. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L2)

```diff
- export const ids = [278, 279];
+ export const ids = [278];
```

#### 2. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L4)

```diff
-   43011: (xx, Hx, Ox) => {
+   39674: (ee, Me, Pe) => {
```

#### 3. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L7` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L8-L9) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L7)

```diff
-       g: () => ix
+       e: () => me,
+       h: () => ie
```

#### 4. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L9-L92` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L11-L14) · [Before (L9-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L9-L92)

```diff
-     var rx = Ox(42735),
-       Kx = Ox(42738),
-       hx = Ox(39428),
-       cx = Ox(39555),
-       Jx = Ox(43013),
-       tx = Ox(42989),
-       Sx = Ox(39478);
-     let Dx = (() => {
-         var xx;
-         let Hx, Ox, tx = Jx.e,
-           Sx = [],
-           Dx = [],
-           ox = [],
-           ix = [];
-         return xx = class extends tx {
-           constructor(xx, Hx, Ox, Kx) {
- ... (68 more removed lines; see GitHub link above)
+     var Be = Pe(39564),
+       fe = Pe(39558),
+       Ee = Pe(39582),
+       Ne = Pe(39593);
```

#### 5. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L94-L95` → after: `L16-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L16-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L16-L29) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L94-L95)

```diff
-     function ix() {
-       ox || (ox = !0, tx.c.AddNodeConstructor("Light_Type_3", ((xx, Hx) => () => new Dx(xx, hx.n.Zero(), Hx))), (0, Sx.f)("BABYLON.HemisphericLight", Dx))
+     function Qe(ee) {
+       return Math.pow(ee, fe.i)
+     }
+ 
+     function Fe(ee) {
+       return ee <= .04045 ? .0773993808 * ee : Math.pow(.947867299 * (ee + .055), 2.4)
+     }
+ 
+     function ge(ee) {
+       return Math.pow(ee, fe.g)
+     }
+ 
+     function Ue(ee) {
+       return ee <= .0031308 ? 12.92 * ee : 1.055 * Math.pow(ee, .41666) - .055
```

#### 6. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L104-L107` → after: `L32-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L32-L36) · [Before (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L104-L107)

```diff
-       static GetPlanes(xx) {
-         const Hx = [];
-         for (let Ox = 0; Ox < 6; Ox++) Hx.push(new rx.b(0, 0, 0, 0));
-         return Kx.GetPlanesToRef(xx, Hx), Hx
+       constructor() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.r = ee, this.g = Me, this.b = Pe
```

#### 7. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L109-L111` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L38-L39) · [Before (L109-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L109-L111)

```diff
-       static GetNearPlaneToRef(xx, Hx) {
-         const Ox = xx.m;
-         Hx.normal.x = Ox[3] + Ox[2], Hx.normal.y = Ox[7] + Ox[6], Hx.normal.z = Ox[11] + Ox[10], Hx.d = Ox[15] + Ox[14], Hx.normalize()
+       toString() {
+         return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
```

#### 8. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L113-L115` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L41-L42) · [Before (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L113-L115)

```diff
-       static GetFarPlaneToRef(xx, Hx) {
-         const Ox = xx.m;
-         Hx.normal.x = Ox[3] - Ox[2], Hx.normal.y = Ox[7] - Ox[6], Hx.normal.z = Ox[11] - Ox[10], Hx.d = Ox[15] - Ox[14], Hx.normalize()
+       getClassName() {
+         return "Color3"
```

#### 9. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L117-L119` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L44-L46) · [Before (L117-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L117-L119)

```diff
-       static GetLeftPlaneToRef(xx, Hx) {
-         const Ox = xx.m;
-         Hx.normal.x = Ox[3] + Ox[0], Hx.normal.y = Ox[7] + Ox[4], Hx.normal.z = Ox[11] + Ox[8], Hx.d = Ox[15] + Ox[12], Hx.normalize()
+       getHashCode() {
+         let ee = 255 * this.r | 0;
+         return ee = 397 * ee ^ 255 * this.g, ee = 397 * ee ^ 255 * this.b, ee
```

#### 10. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L121-L123` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L48-L50) · [Before (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L121-L123)

```diff
-       static GetRightPlaneToRef(xx, Hx) {
-         const Ox = xx.m;
-         Hx.normal.x = Ox[3] - Ox[0], Hx.normal.y = Ox[7] - Ox[4], Hx.normal.z = Ox[11] - Ox[8], Hx.d = Ox[15] - Ox[12], Hx.normalize()
+       toArray(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return ee[Me] = this.r, ee[Me + 1] = this.g, ee[Me + 2] = this.b, this
```

#### 11. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L125-L127` → after: `L52-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L52-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L52-L54) · [Before (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L125-L127)

```diff
-       static GetTopPlaneToRef(xx, Hx) {
-         const Ox = xx.m;
-         Hx.normal.x = Ox[3] - Ox[1], Hx.normal.y = Ox[7] - Ox[5], Hx.normal.z = Ox[11] - Ox[9], Hx.d = Ox[15] - Ox[13], Hx.normalize()
+       sU(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return Ke.FromArrayToRef(ee, Me, this), this
```

#### 12. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L129-L131` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L56-L58) · [Before (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L129-L131)

```diff
-       static GetBottomPlaneToRef(xx, Hx) {
-         const Ox = xx.m;
-         Hx.normal.x = Ox[3] + Ox[1], Hx.normal.y = Ox[7] + Ox[5], Hx.normal.z = Ox[11] + Ox[9], Hx.d = Ox[15] + Ox[13], Hx.normalize()
+       toColor4() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
+         return new ke(this.r, this.g, this.b, ee)
```

#### 13. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L133-L134` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L60-L61) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L133-L134)

```diff
-       static GetPlanesToRef(xx, Hx) {
-         Kx.GetNearPlaneToRef(xx, Hx[0]), Kx.GetFarPlaneToRef(xx, Hx[1]), Kx.GetLeftPlaneToRef(xx, Hx[2]), Kx.GetRightPlaneToRef(xx, Hx[3]), Kx.GetTopPlaneToRef(xx, Hx[4]), Kx.GetBottomPlaneToRef(xx, Hx[5])
+       GEe() {
+         return [this.r, this.g, this.b]
```

#### 14. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L136-L139` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L63-L64) · [Before (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L136-L139)

```diff
-       static IsPointInFrustum(xx, Hx) {
-         for (let Ox = 0; Ox < 6; Ox++)
-           if (Hx[Ox].dotCoordinate(xx) < 0) return !1;
-         return !0
+       toLuminance() {
+         return .3 * this.r + .59 * this.g + .11 * this.b
```

#### 15. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L141-L150` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L66-L67) · [Before (L141-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L141-L150)

```diff
-     }
-   },
-   40114: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => Kx
-     });
-     var rx = Ox(39428);
-     class Kx {
-       constructor(xx, Hx, Ox, Kx) {
-         this.normal = new rx.n(xx, Hx, Ox), this.d = Kx
+       multiply(ee) {
+         return new Ke(this.r * ee.r, this.g * ee.g, this.b * ee.b)
```

#### 16. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L152-L153` → after: `L69-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L69-L70) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L152-L153)

```diff
-       Jhx() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
+       multiplyToRef(ee, Me) {
+         return Me.r = this.r * ee.r, Me.g = this.g * ee.g, Me.b = this.b * ee.b, Me
```

#### 17. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L155-L156` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L72-L73) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L155-L156)

```diff
-       clone() {
-         return new Kx(this.normal.x, this.normal.y, this.normal.z, this.d)
+       multiplyInPlace(ee) {
+         return this.r *= ee.r, this.g *= ee.g, this.b *= ee.b, this
```

#### 18. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L158-L159` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L75-L76) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L158-L159)

```diff
-       getClassName() {
-         return "Plane"
+       multiplyByFloats(ee, Me, Pe) {
+         return new Ke(this.r * ee, this.g * Me, this.b * Pe)
```

#### 19. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L161-L182` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L78-L79) · [Before (L161-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L161-L182)

```diff
-       getHashCode() {
-         let xx = this.normal.getHashCode();
-         return xx = 397 * xx ^ this.d, xx
-       }
-       normalize() {
-         const xx = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
-         let Hx = 0;
-         return 0 !== xx && (Hx = 1 / xx), this.normal.x *= Hx, this.normal.y *= Hx, this.normal.z *= Hx, this.d *= Hx, this
-       }
-       transform(xx) {
-         const Hx = Kx._TmpMatrix;
-         xx.invertToRef(Hx);
-         const Ox = Hx.m,
-           rx = this.normal.x,
-           hx = this.normal.y,
-           cx = this.normal.z,
- ... (6 more removed lines; see GitHub link above)
+       divide(ee) {
+         throw new ReferenceError("Can not divide a color")
```

#### 20. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L184-L205` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L81-L82) · [Before (L184-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L184-L205)

```diff
-       dotCoordinate(xx) {
-         return this.normal.x * xx.x + this.normal.y * xx.y + this.normal.z * xx.z + this.d
-       }
-       copyFromPoints(xx, Hx, Ox) {
-         const rx = Hx.x - xx.x,
-           Kx = Hx.y - xx.y,
-           hx = Hx.z - xx.z,
-           cx = Ox.x - xx.x,
-           Jx = Ox.y - xx.y,
-           tx = Ox.z - xx.z,
-           Sx = Kx * tx - hx * Jx,
-           Dx = hx * cx - rx * tx,
-           ox = rx * Jx - Kx * cx,
-           ix = Math.sqrt(Sx * Sx + Dx * Dx + ox * ox);
-         let Xx;
-         return Xx = 0 !== ix ? 1 / ix : 0, this.normal.x = Sx * Xx, this.normal.y = Dx * Xx, this.normal.z = ox * Xx, this.d = -(this.normal.x * xx.x + this.normal.y * xx.y + this.normal.z * xx.z), this
- ... (6 more removed lines; see GitHub link above)
+       divideToRef(ee, Me) {
+         throw new ReferenceError("Can not divide a color")
```

#### 21. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L207-L208` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L84-L85) · [Before (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L207-L208)

```diff
-       static FromArray(xx) {
-         return new Kx(xx[0], xx[1], xx[2], xx[3])
+       divideInPlace(ee) {
+         throw new ReferenceError("Can not divide a color")
```

#### 22. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L210-L212` → after: `L87-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L87-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L87-L88) · [Before (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L210-L212)

```diff
-       static FromPoints(xx, Hx, Ox) {
-         const rx = new Kx(0, 0, 0, 0);
-         return rx.copyFromPoints(xx, Hx, Ox), rx
+       minimizeInPlace(ee) {
+         return this.minimizeInPlaceFromFloats(ee.r, ee.g, ee.b)
```

#### 23. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L214-L216` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L90-L91) · [Before (L214-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L214-L216)

```diff
-       static FromPositionAndNormal(xx, Hx) {
-         const Ox = new Kx(0, 0, 0, 0);
-         return this.FromPositionAndNormalToRef(xx, Hx, Ox)
+       maximizeInPlace(ee) {
+         return this.maximizeInPlaceFromFloats(ee.r, ee.g, ee.b)
```

#### 24. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L218-L219` → after: `L93-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L93-L94) · [Before (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L218-L219)

```diff
-       static FromPositionAndNormalToRef(xx, Hx, Ox) {
-         return Ox.normal.xR(Hx), Ox.normal.normalize(), Ox.d = -xx.dot(Ox.normal), Ox
+       minimizeInPlaceFromFloats(ee, Me, Pe) {
+         return this.r = Math.min(ee, this.r), this.g = Math.min(Me, this.g), this.b = Math.min(Pe, this.b), this
```

#### 25. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L221-L223` → after: `L96-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L96-L97) · [Before (L221-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L221-L223)

```diff
-       static SignedDistanceToPlaneFromPositionAndNormal(xx, Hx, Ox) {
-         const Kx = -(Hx.x * xx.x + Hx.y * xx.y + Hx.z * xx.z);
-         return rx.n.Dot(Ox, Hx) + Kx
+       maximizeInPlaceFromFloats(ee, Me, Pe) {
+         return this.r = Math.max(ee, this.r), this.g = Math.max(Me, this.g), this.b = Math.max(Pe, this.b), this
```

#### 26. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L225-L234` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L99-L100) · [Before (L225-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L225-L234)

```diff
-     }
-     Kx._TmpMatrix = rx.b.Identity()
-   },
-   40448: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => rx
-     });
-     class rx {
-       constructor(xx, Hx, Ox, rx) {
-         this.x = xx, this.y = Hx, this.width = Ox, this.height = rx
+       floorToRef(ee) {
+         throw new ReferenceError("Can not floor a color")
```

#### 27. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L236-L237` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L102-L103) · [Before (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L236-L237)

```diff
-       toGlobal(xx, Hx) {
-         return new rx(this.x * xx, this.y * Hx, this.width * xx, this.height * Hx)
+       floor() {
+         throw new ReferenceError("Can not floor a color")
```

#### 28. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L239-L240` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L105-L106) · [Before (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L239-L240)

```diff
-       toGlobalToRef(xx, Hx, Ox) {
-         return Ox.x = this.x * xx, Ox.y = this.y * Hx, Ox.width = this.width * xx, Ox.height = this.height * Hx, this
+       fractToRef(ee) {
+         throw new ReferenceError("Can not fract a color")
```

#### 29. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L242-L243` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L108-L109) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L242-L243)

```diff
-       clone() {
-         return new rx(this.x, this.y, this.width, this.height)
+       fract() {
+         throw new ReferenceError("Can not fract a color")
```

#### 30. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L245-L286` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L111-L112) · [Before (L245-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L245-L286)

```diff
-     }
-   },
-   41062: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => hx
-     });
-     var rx = Ox(41066);
-     const Kx = (xx, Hx, Ox) => xx ? xx.getClassName && "Mesh" === xx.getClassName() ? null : !xx.getClassName || "SubMesh" !== xx.getClassName() && "PhysicsBody" !== xx.getClassName() ? xx.clone ? xx.clone() : Array.isArray(xx) ? xx.slice() : Ox && "object" === typeof xx ? {
-       ...xx
-     } : null : xx.clone(Hx) : null;
-     class hx {
-       static DeepCopy(xx, Hx, Ox, hx) {
-         let cx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const Jx = function(xx) {
-           const Hx = [];
-           do {
- ... (26 more removed lines; see GitHub link above)
+       equals(ee) {
+         return ee && this.r === ee.r && this.g === ee.g && this.b === ee.b
```

#### 31. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L288-L331` → after: `L114-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L114-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L114-L147) · [Before (L288-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L288-L331)

```diff
-     }
-   },
-   40270: (xx, Hx, Ox) => {
-     function rx() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (xx => {
-         const Hx = 16 * Math.random() | 0;
-         return ("x" === xx ? Hx : 3 & Hx | 8).toString(16)
-       }))
-     }
-     Ox.d(Hx, {
-       d: () => rx
-     })
-   },
-   41066: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => rx
- ... (28 more removed lines; see GitHub link above)
+       equalsFloats(ee, Me, Pe) {
+         return this.Fge(ee, Me, Pe)
+       }
+       Fge(ee, Me, Pe) {
+         return this.r === ee && this.g === Me && this.b === Pe
+       }
+       equalsWithEpsilon(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fe.e;
+         return (0, Ee.WithinEpsilon)(this.r, ee.r, Me) && (0, Ee.WithinEpsilon)(this.g, ee.g, Me) && (0, Ee.WithinEpsilon)(this.b, ee.b, Me)
+       }
+       ei() {
+         throw new ReferenceError("Can not negate a color")
+       }
+       negateInPlace() {
+         throw new ReferenceError("Can not negate a color")
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L333-L355` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L149) · [Before (L333-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L333-L355)

```diff
-         const Kx = Array.isArray(Hx) ? Hx[0] : Hx;
-         if (void 0 !== Ox && !rx._CheckLimit(Kx, Ox)) return;
-         const hx = rx._FormatMessage(Kx),
-           cx = this._Levels[xx],
-           Jx = Array.isArray(Hx) ? Hx.slice(1) : [];
-         cx.logFunc && cx.logFunc("BJS - " + hx, ...Jx);
-         const tx = `<div style='color:${cx.color}'>${hx}</div><br>`;
-         rx._AddLogEntry(tx), rx._GenerateLimitMessage(Kx, xx)
-       }
-       static get LogCache() {
-         return rx._LogCache
-       }
-       static ClearLogCache() {
-         rx._LogCache = "", rx._LogLimitOutputs = {}, rx.errorsCount = 0
-       }
-       static set LogLevels(xx) {
- ... (7 more removed lines; see GitHub link above)
+         return Pe.r = (0, Ee.Clamp)(this.r, ee, Me), Pe.g = (0, Ee.Clamp)(this.g, ee, Me), Pe.b = (0, Ee.Clamp)(this.b, ee, Me), Pe
```

#### 33. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L357-L412` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L151-L152) · [Before (L357-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L357-L412)

```diff
-     }
-     rx.NoneLogLevel = 0, rx.MessageLogLevel = 1, rx.WarningLogLevel = 2, rx.ErrorLogLevel = 4, rx.AllLogLevel = 7, rx.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", rx._LogCache = "", rx._LogLimitOutputs = {}, rx._Levels =  … [truncated]
-       color: "white",
-       logFunc: console.log,
-       name: "Log"
-     }, {
-       color: "orange",
-       logFunc: console.warn,
-       name: "Warn"
-     }, {}, {
-       color: "red",
-       logFunc: console.error,
-       name: "Error"
-     }], rx.errorsCount = 0, rx.Log = rx._LogEnabled.bind(rx, rx.MessageLogLevel), rx.Warn = rx._LogEnabled.bind(rx, rx.WarningLogLevel), rx.Error = rx._LogEnabled.bind(rx, rx.ErrorLogLevel)
-   },
-   65464: (xx, Hx, Ox) => {
- ... (40 more removed lines; see GitHub link above)
+       add(ee) {
+         return new Ke(this.r + ee.r, this.g + ee.g, this.b + ee.b)
```

#### 34. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L414-L416` → after: `L154-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L154-L155) · [Before (L414-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L414-L416)

```diff
-       bind() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         super.bind(xx), this._drawWrapper.effect.setFloat2("texelSize", this.texelSize.x, this.texelSize.y)
+       addInPlace(ee) {
+         return this.r += ee.r, this.g += ee.g, this.b += ee.b, this
```

#### 35. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L418-L445` → after: `L157-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L157-L158) · [Before (L418-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L418-L445)

```diff
-     }
-     Dx.VertexUrl = "fxaa", Dx.FragmentUrl = "fxaa", Dx.Uniforms = ["texelSize"];
-     class ox extends hx.c {
-       getClassName() {
-         return "FxaaPostProcess"
-       }
-       constructor(xx, Hx) {
-         let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-           Kx = arguments.length > 3 ? arguments[3] : void 0,
-           hx = arguments.length > 4 ? arguments[4] : void 0,
-           cx = arguments.length > 5 ? arguments[5] : void 0,
-           Jx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
-         const tx = {
-           uniforms: Dx.Uniforms,
-           size: "number" === typeof Hx ? Hx : void 0,
-           camera: Ox,
- ... (12 more removed lines; see GitHub link above)
+       addInPlaceFromFloats(ee, Me, Pe) {
+         return this.r += ee, this.g += Me, this.b += Pe, this
```

#### 36. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L447-L448` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L160-L161) · [Before (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L447-L448)

```diff
-       static _Parse(xx, Hx, Ox, rx) {
-         return cx.c.Parse((() => new ox(xx.name, xx.options, Hx, xx.renderTargetSamplingMode, Ox.rj(), xx.reusable)), xx, Ox, rx)
+       addToRef(ee, Me) {
+         return Me.r = this.r + ee.r, Me.g = this.g + ee.g, Me.b = this.b + ee.b, Me
```

#### 37. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L450-L459` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L163-L164) · [Before (L450-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L450-L459)

```diff
-     }
-     var ix = Ox(41066),
-       Xx = Ox(42853),
-       Ix = Ox(55215),
-       jx = Ox(55201),
-       Nx = Ox(42610);
-     const Ax = 0;
-     class fx {
-       constructor(xx, Hx, Ox) {
-         this.name = xx, this._parentTask = Hx, this._context = Ox, this.disabled = !1
+       subtract(ee) {
+         return new Ke(this.r - ee.r, this.g - ee.g, this.b - ee.b)
```

#### 38. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L461-L462` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L166-L167) · [Before (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L461-L462)

```diff
-       setInitializeFunc(xx) {
-         this._initFunc = xx
+       subtractToRef(ee, Me) {
+         return Me.r = this.r - ee.r, Me.g = this.g - ee.g, Me.b = this.b - ee.b, Me
```

#### 39. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L464-L465` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L169-L170) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L464-L465)

```diff
-       setExecuteFunc(xx) {
-         this._executeFunc = xx
+       wFe(ee) {
+         return this.r -= ee.r, this.g -= ee.g, this.b -= ee.b, this
```

#### 40. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L467-L468` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L172-L173) · [Before (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L467-L468)

```diff
-       _execute() {
-         this.disabled || this._executeFunc(this._context)
+       subtractFromFloats(ee, Me, Pe) {
+         return new Ke(this.r - ee, this.g - Me, this.b - Pe)
```

#### 41. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L470-L471` → after: `L175-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L175-L176) · [Before (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L470-L471)

```diff
-       _initialize() {
-         this._initFunc?.(this._context)
+       subtractFromFloatsToRef(ee, Me, Pe, Be) {
+         return Be.r = this.r - ee, Be.g = this.g - Me, Be.b = this.b - Pe, Be
```

#### 42. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L473-L474` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L178-L179) · [Before (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L473-L474)

```diff
-       _isValid() {
-         return void 0 !== this._executeFunc ? null : "Execute function is not set (call setExecuteFunc to set it)"
+       clone() {
+         return new Ke(this.r, this.g, this.b)
```

#### 43. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L476-L480` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L181-L182) · [Before (L476-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L476-L480)

```diff
-       _dispose() {}
-     }
-     class Tx extends fx {
-       static IsObjectListPass(xx) {
-         return void 0 !== xx.setObjectList
+       tV(ee) {
+         return this.r = ee.r, this.g = ee.g, this.b = ee.b, this
```

#### 44. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L482-L483` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L184-L185) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L482-L483)

```diff
-       get objectList() {
-         return this._objectList
+       FPe(ee, Me, Pe) {
+         return this.r = ee, this.g = Me, this.b = Pe, this
```

#### 45. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L485-L486` → after: `L187-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L187-L188) · [Before (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L485-L486)

```diff
-       setObjectList(xx) {
-         this._objectList = xx
+       set(ee, Me, Pe) {
+         return this.FPe(ee, Me, Pe)
```

#### 46. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L488-L489` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L190-L191) · [Before (L488-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L488-L489)

```diff
-       constructor(xx, Hx, Ox, rx) {
-         super(xx, Hx, Ox), this._engine = rx
+       XMe(ee) {
+         return this.r = this.g = this.b = ee, this
```

#### 47. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L491-L493` → after: `L193-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L193-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L193-L197) · [Before (L491-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L491-L493)

```diff
-       _isValid() {
-         const xx = super._isValid();
-         return xx || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
+       toHexString() {
+         const ee = Math.round(255 * this.r),
+           Me = Math.round(255 * this.g),
+           Pe = Math.round(255 * this.b);
+         return "#" + (0, Ee.ToHex)(ee) + (0, Ee.ToHex)(Me) + (0, Ee.ToHex)(Pe)
```

#### 48. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L495-L498` → after: `L199-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L199-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L199-L249) · [Before (L495-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L495-L498)

```diff
-     }
-     class ax extends fx {
-       static IsRenderPass(xx) {
-         return void 0 !== xx.setRenderTarget
+       fromHexString(ee) {
+         return "#" !== ee.substring(0, 1) || 7 !== ee.length || (this.r = parseInt(ee.substring(1, 3), 16) / 255, this.g = parseInt(ee.substring(3, 5), 16) / 255, this.b = parseInt(ee.substring(5, 7), 16) / 255), this
+       }
+       toHSV() {
+         return this.toHSVToRef(new Ke)
+       }
+       toHSVToRef(ee) {
+         const Me = this.r,
+           Pe = this.g,
+           Be = this.b,
+           fe = Math.max(Me, Pe, Be),
+           Ee = Math.min(Me, Pe, Be);
+         let Ne = 0,
+           Qe = 0;
+         const Fe = fe,
+           ge = fe - Ee;
+ ... (35 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L500-L501` → after: `L251-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L251-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L251-L280) · [Before (L500-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L500-L501)

```diff
-       get renderTarget() {
-         return this._renderTarget
+       static FromArray(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return new Ke(ee[Me], ee[Me + 1], ee[Me + 2])
+       }
+       static FromArrayToRef(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           Pe = arguments.length > 2 ? arguments[2] : void 0;
+         Pe.r = ee[Me], Pe.g = ee[Me + 1], Pe.b = ee[Me + 2]
+       }
+       static FromInts(ee, Me, Pe) {
+         return new Ke(ee / 255, Me / 255, Pe / 255)
+       }
+       static Lerp(ee, Me, Pe) {
+         const Be = new Ke(0, 0, 0);
+         return Ke.LerpToRef(ee, Me, Pe, Be), Be
+       }
+ ... (14 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L503-L504` → after: `L282-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L282-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L282-L284) · [Before (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L503-L504)

```diff
-       get renderTargetDepth() {
-         return this._renderTargetDepth
+       static Hermite1stDerivative(ee, Me, Pe, Be, fe) {
+         const Ee = Ke.Black();
+         return this.Hermite1stDerivativeToRef(ee, Me, Pe, Be, fe, Ee), Ee
```

#### 51. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L506-L507` → after: `L286-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L286-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L286-L288) · [Before (L506-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L506-L507)

```diff
-       get frameGraphRenderTarget() {
-         return this._frameGraphRenderTarget
+       static Hermite1stDerivativeToRef(ee, Me, Pe, Be, fe, Ee) {
+         const Ne = fe * fe;
+         Ee.r = 6 * (Ne - fe) * ee.r + (3 * Ne - 4 * fe + 1) * Me.r + 6 * (-Ne + fe) * Pe.r + (3 * Ne - 2 * fe) * Be.r, Ee.g = 6 * (Ne - fe) * ee.g + (3 * Ne - 4 * fe + 1) * Me.g + 6 * (-Ne + fe) * Pe.g + (3 * Ne - 2 * fe) * Be.g, Ee.b = 6 * (Ne - fe) * ee.b + (3 * Ne - 4 * fe + 1 … [truncated]
```

#### 52. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L509-L510` → after: `L290-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L290-L291) · [Before (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L509-L510)

```diff
-       constructor(xx, Hx, Ox, rx) {
-         super(xx, Hx, Ox), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = rx
+       static Red() {
+         return new Ke(1, 0, 0)
```

#### 53. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L512-L513` → after: `L293-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L293-L294) · [Before (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L512-L513)

```diff
-       setRenderTarget(xx) {
-         this._renderTarget = xx
+       static Green() {
+         return new Ke(0, 1, 0)
```

#### 54. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L515-L516` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L296-L297) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L515-L516)

```diff
-       setRenderTargetDepth(xx) {
-         this._renderTargetDepth = xx
+       static Blue() {
+         return new Ke(0, 0, 1)
```

#### 55. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L518-L522` → after: `L299-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L299-L300) · [Before (L518-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L518-L522)

```diff
-       addDependencies(xx) {
-         if (void 0 !== xx)
-           if (Array.isArray(xx))
-             for (const Hx of xx) this._dependencies.add(Hx);
-           else this._dependencies.add(xx)
+       static Black() {
+         return new Ke(0, 0, 0)
```

#### 56. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L524-L531` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L302-L303) · [Before (L524-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L524-L531)

```diff
-       collectDependencies(xx) {
-         const Hx = this._dependencies.keys();
-         for (let Ox = Hx.next(); !0 !== Ox.done; Ox = Hx.next()) xx.add(Ox.value);
-         if (void 0 !== this._renderTarget)
-           if (Array.isArray(this._renderTarget))
-             for (const Ox of this._renderTarget) void 0 !== Ox && xx.add(Ox);
-           else xx.add(this._renderTarget);
-         void 0 !== this._renderTargetDepth && xx.add(this._renderTargetDepth)
+       static get BlackReadOnly() {
+         return Ke._BlackReadOnly
```

#### 57. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L533-L536` → after: `L305-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L305-L306) · [Before (L533-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L533-L536)

```diff
-       setOutputLayerAndFaceIndices(xx) {
-         const Hx = this.frameGraphRenderTarget.renderTargetWrapper;
-         if (Hx)
-           for (const Ox of xx) Hx.setLayerAndFaceIndex(Ox.targetIndex, Ox.layerIndex, Ox.faceIndex)
+       static White() {
+         return new Ke(1, 1, 1)
```

#### 58. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L538-L539` → after: `L308-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L308-L309) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L538-L539)

```diff
-       _initialize() {
-         this._frameGraphRenderTarget = this._context.createRenderTarget(this.name, this._renderTarget, this._renderTargetDepth, this.depthReadOnly, this.stencilReadOnly), super._initialize()
+       static Purple() {
+         return new Ke(.5, 0, .5)
```

#### 59. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L541-L542` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L311-L312) · [Before (L541-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L541-L542)

```diff
-       _execute() {
-         this._context.bindRenderTarget(this._frameGraphRenderTarget), super._execute(), this._context.restoreDefaultFramebuffer()
+       static Magenta() {
+         return new Ke(1, 0, 1)
```

#### 60. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L544-L546` → after: `L314-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L314-L315) · [Before (L544-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L544-L546)

```diff
-       _isValid() {
-         const xx = super._isValid();
-         return xx || (void 0 !== this._renderTarget || void 0 !== this.renderTargetDepth ? null : "Render target and render target depth cannot both be undefined.")
+       static Yellow() {
+         return new Ke(1, 1, 0)
```

#### 61. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L548-L549` → after: `L317-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L317-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L317-L324) · [Before (L548-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L548-L549)

```diff
-       _dispose() {
-         this._frameGraphRenderTarget?.dispose()
+       static Gray() {
+         return new Ke(.5, .5, .5)
+       }
+       static Teal() {
+         return new Ke(0, 1, 1)
+       }
+       static Random() {
+         return new Ke(Math.random(), Math.random(), Math.random())
```

#### 62. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L552` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L327) · [Before (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L552)

```diff
-     var Px = Ox(39463);
+     Ke._V8PerformanceHack = new Ke(.5, .5, .5), Ke._BlackReadOnly = Ke.Black();
```

#### 63. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L554-L555` → after: `L329-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L329-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L329-L334) · [Before (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L554-L555)

```diff
-       get name() {
-         return this._name
+       constructor() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
+         this.r = ee, this.g = Me, this.b = Pe, this.a = Be
```

#### 64. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L557-L558` → after: `L336-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L336-L337) · [Before (L557-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L557-L558)

```diff
-       set name(xx) {
-         this._name = xx
+       GEe() {
+         return [this.r, this.g, this.b, this.a]
```

#### 65. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L560-L561` → after: `L339-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L339-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L339-L341) · [Before (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L560-L561)

```diff
-       get disabled() {
-         return this._disabled
+       toArray(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return ee[Me] = this.r, ee[Me + 1] = this.g, ee[Me + 2] = this.b, ee[Me + 3] = this.a, this
```

#### 66. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L563-L564` → after: `L343-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L343-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L343-L345) · [Before (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L563-L564)

```diff
-       set disabled(xx) {
-         this._disabled = xx
+       sU(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return this.r = ee[Me], this.g = ee[Me + 1], this.b = ee[Me + 2], this.a = ee[Me + 3], this
```

#### 67. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L566-L567` → after: `L347-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L347-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L347-L348) · [Before (L566-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L566-L567)

```diff
-       get passes() {
-         return this._passes
+       equals(ee) {
+         return ee && this.r === ee.r && this.g === ee.g && this.b === ee.b && this.a === ee.a
```

#### 68. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L569-L570` → after: `L350-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L350-L351) · [Before (L569-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L569-L570)

```diff
-       get passesDisabled() {
-         return this._passesDisabled
+       add(ee) {
+         return new ke(this.r + ee.r, this.g + ee.g, this.b + ee.b, this.a + ee.a)
```

#### 69. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L572-L632` → after: `L353-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L353-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L353-L354) · [Before (L572-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L572-L632)

```diff
-       getClassName() {
-         return "FrameGraphTask"
-       }
-       initAsync() {
-         return Promise.resolve()
-       }
-       isReady() {
-         return !0
-       }
-       dispose() {
-         this._reset(), this.onTexturesAllocatedObservable.clear(), this.onBeforeTaskExecute.clear(), this.onAfterTaskExecute.clear()
-       }
-       constructor(xx, Hx) {
-         this._passes = [], this._passesDisabled = [], this._disabled = !1, this.onTexturesAllocatedObservable = new Px.c, this.onBeforeTaskExecute = new Px.c, this.onAfterTaskExecute = new Px.c, this.name = xx, this._frameGraph = Hx, this._reset()
-       }
-       _reset() {
- ... (45 more removed lines; see GitHub link above)
+       addToRef(ee, Me) {
+         return Me.r = this.r + ee.r, Me.g = this.g + ee.g, Me.b = this.b + ee.b, Me.a = this.a + ee.a, Me
```

#### 70. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L634-L651` → after: `L356-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L356-L357) · [Before (L634-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L634-L651)

```diff
-       _execute() {
-         const xx = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
-         this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
-         try {
-           for (const Hx of xx) Hx._execute()
-         } finally {
-           this._frameGraph.engine._debugPopGroup?.()
-         }
-         this.onAfterTaskExecute.notifyObservers(this)
-       }
-       _initializePasses() {
-         this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
-         try {
-           for (const xx of this._passes) xx._initialize();
-           for (const xx of this._passesDisabled) xx._initialize()
-         } finally {
- ... (2 more removed lines; see GitHub link above)
+       addInPlace(ee) {
+         return this.r += ee.r, this.g += ee.g, this.b += ee.b, this.a += ee.a, this
```

#### 71. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L653-L658` → after: `L359-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L359-L360) · [Before (L653-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L653-L658)

```diff
-       _checkSameRenderTarget(xx, Hx) {
-         if (null === xx || null === Hx) return xx === Hx;
-         if (xx.length !== Hx.length) return !1;
-         for (let Ox = 0; Ox < xx.length; Ox++)
-           if (xx[Ox] !== Hx[Ox]) return !1;
-         return !0
+       addInPlaceFromFloats(ee, Me, Pe, Be) {
+         return this.r += ee, this.g += Me, this.b += Pe, this.a += Be, this
```

#### 72. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L660-L663` → after: `L362-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L362-L363) · [Before (L660-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L660-L663)

```diff
-     }
-     class Wx extends zx {
-       get alphaMode() {
-         return this.postProcess.alphaMode
+       subtract(ee) {
+         return new ke(this.r - ee.r, this.g - ee.g, this.b - ee.b, this.a - ee.a)
```

#### 73. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L665-L666` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L365-L366) · [Before (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L665-L666)

```diff
-       set alphaMode(xx) {
-         this.postProcess.alphaMode = xx
+       subtractToRef(ee, Me) {
+         return Me.r = this.r - ee.r, Me.g = this.g - ee.g, Me.b = this.b - ee.b, Me.a = this.a - ee.a, Me
```

#### 74. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L668-L669` → after: `L368-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L368-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L368-L369) · [Before (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L668-L669)

```diff
-       get drawWrapper() {
-         return this._postProcessDrawWrapper
+       wFe(ee) {
+         return this.r -= ee.r, this.g -= ee.g, this.b -= ee.b, this.a -= ee.a, this
```

#### 75. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L671-L672` → after: `L371-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L371-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L371-L372) · [Before (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L671-L672)

```diff
-       constructor(xx, Hx, Ox) {
-         super(xx, Hx), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = Ox, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture … [truncated]
+       subtractFromFloats(ee, Me, Pe, Be) {
+         return new ke(this.r - ee, this.g - Me, this.b - Pe, this.a - Be)
```

#### 76. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L674-L675` → after: `L374-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L374-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L374-L375) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L674-L675)

```diff
-       isReady() {
-         return this.postProcess.isReady()
+       subtractFromFloatsToRef(ee, Me, Pe, Be, fe) {
+         return fe.r = this.r - ee, fe.g = this.g - Me, fe.b = this.b - Pe, fe.a = this.a - Be, fe
```

#### 77. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L677-L678` → after: `L377-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L377-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L377-L381) · [Before (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L677-L678)

```diff
-       getClassName() {
-         return "FrameGraphPostProcessTask"
+       scale(ee) {
+         return new ke(this.r * ee, this.g * ee, this.b * ee, this.a * ee)
+       }
+       scaleInPlace(ee) {
+         return this.r *= ee, this.g *= ee, this.b *= ee, this.a *= ee, this
```

#### 78. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L680-L682` → after: `L383-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L383-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L383-L391) · [Before (L680-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L680-L682)

```diff
-       record() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           Hx = arguments.length > 1 ? arguments[1] : void 0,
+       scaleToRef(ee, Me) {
+         return Me.r = this.r * ee, Me.g = this.g * ee, Me.b = this.b * ee, Me.a = this.a * ee, Me
+       }
+       scaleAndAddToRef(ee, Me) {
+         return Me.r += this.r * ee, Me.g += this.g * ee, Me.b += this.b * ee, Me.a += this.a * ee, Me
+       }
+       clampToRef() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
```

#### 79. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L684-L703` → after: `L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L393) · [Before (L684-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L684-L703)

```diff
-         if (void 0 === this.sourceTexture && void 0 === this.targetTexture) throw new Error(`FrameGraphPostProcessTask "${this.name}": sourceTexture or targetTexture is required`);
-         const rx = void 0 !== this.sourceTexture ? this._frameGraph.textureManager.getTextureCreationOptions(this.sourceTexture) : void 0;
-         if (rx && (rx.options.samples = 1), this._frameGraph.textureManager.resolveDanglingHandle(this.outputTexture, this.targetTexture, this.name, rx), void 0 !== this.depthAttachmentTexture && this._frameGraph.textureManager.resolveDanglingHandle(this.outputDepthAttachmentText … [truncated]
-           const xx = this._frameGraph.textureManager.getTextureAbsoluteDimensions(rx);
-           this._sourceWidth = xx.width, this._sourceHeight = xx.height
-         }
-         const Kx = this._frameGraph.textureManager.getTextureDescription(this.outputTexture);
-         this._outputWidth = Kx.size.width, this._outputHeight = Kx.size.height;
-         const hx = this._frameGraph.addRenderPass(this.name);
-         if (hx.depthReadOnly = this.depthReadOnly, hx.stencilReadOnly = this.stencilReadOnly, hx.addDependencies(this.sourceTexture), hx.setRenderTarget(this.outputTexture), hx.setRenderTargetDepth(this.depthAttachmentTexture), hx.setExecuteFunc((xx => {
-             xx.pushDebugGroup(`Apply post-process (${this.name})`), void 0 !== this.sourceTexture && xx.setTextureSamplingMode(this.sourceTexture, this.sourceSamplingMode), Hx?.(xx), this.viewport && xx.setViewport(this.viewport), xx.applyFullScreenEffect(this._postProcessDrawWra … [truncated]
-               void 0 !== this.sourceTexture && xx.bindTextureHandle(this._postProcessDrawWrapper.effect, "textureSampler", this.sourceTexture), Ox?.(xx), this.postProcess.bind()
-             }), this.stencilState, this.disableColorWrite, this.drawBackFace, this.depthTest, void 0 !== this.viewport), xx.restoreDefaultFramebuffer(), xx.popDebugGroup()
-           })), !xx) {
-           const xx = this._frameGraph.addRenderPass(this.name + "_disabled", !0);
-           xx.depthReadOnly = this.depthReadOnly, xx.stencilReadOnly = this.stencilReadOnly, xx.addDependencies(this.sourceTexture), xx.setRenderTarget(this.outputTexture), xx.setRenderTargetDepth(this.depthAttachmentTexture), xx.setExecuteFunc((xx => {
- ... (4 more removed lines; see GitHub link above)
+         return Pe.r = (0, Ee.Clamp)(this.r, ee, Me), Pe.g = (0, Ee.Clamp)(this.g, ee, Me), Pe.b = (0, Ee.Clamp)(this.b, ee, Me), Pe.a = (0, Ee.Clamp)(this.a, ee, Me), Pe
```

#### 80. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L705-L706` → after: `L395-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L395-L396) · [Before (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L705-L706)

```diff
-       dispose() {
-         this.postProcess.dispose(), super.dispose()
+       multiply(ee) {
+         return new ke(this.r * ee.r, this.g * ee.g, this.b * ee.b, this.a * ee.a)
```

#### 81. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L708-L711` → after: `L398-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L398-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L398-L399) · [Before (L708-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L708-L711)

```diff
-     }
-     class Yx extends Wx {
-       constructor(xx, Hx, Ox) {
-         super(xx, Hx, Ox || new Dx(xx, Hx.engine))
+       multiplyToRef(ee, Me) {
+         return Me.r = this.r * ee.r, Me.g = this.g * ee.g, Me.b = this.b * ee.b, Me.a = this.a * ee.a, Me
```

#### 82. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L713-L714` → after: `L401-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L401-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L401-L402) · [Before (L713-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L713-L714)

```diff
-       getClassName() {
-         return "FrameGraphFXAATask"
+       multiplyInPlace(ee) {
+         return this.r *= ee.r, this.g *= ee.g, this.b *= ee.b, this.a *= ee.a, this
```

#### 83. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L716-L721` → after: `L404-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L404-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L404-L405) · [Before (L716-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L716-L721)

```diff
-       record() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           Hx = arguments.length > 1 ? arguments[1] : void 0,
-           Ox = arguments.length > 2 ? arguments[2] : void 0;
-         const rx = super.record(xx, Hx, Ox);
-         return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, rx
+       multiplyByFloats(ee, Me, Pe, Be) {
+         return new ke(this.r * ee, this.g * Me, this.b * Pe, this.a * Be)
```

#### 84. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L723-L727` → after: `L407-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L407-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L407-L457) · [Before (L723-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L723-L727)

```diff
-     }
-     var Fx = Ox(55213);
-     class ux extends Wx {
-       constructor(xx, Hx, Ox) {
-         super(xx, Hx, Ox || new Fx.h(xx, Hx.engine))
+       divide(ee) {
+         throw new ReferenceError("Can not divide a color")
+       }
+       divideToRef(ee, Me) {
+         throw new ReferenceError("Can not divide a color")
+       }
+       divideInPlace(ee) {
+         throw new ReferenceError("Can not divide a color")
+       }
+       minimizeInPlace(ee) {
+         return this.r = Math.min(this.r, ee.r), this.g = Math.min(this.g, ee.g), this.b = Math.min(this.b, ee.b), this.a = Math.min(this.a, ee.a), this
+       }
+       maximizeInPlace(ee) {
+         return this.r = Math.max(this.r, ee.r), this.g = Math.max(this.g, ee.g), this.b = Math.max(this.b, ee.b), this.a = Math.max(this.a, ee.a), this
+       }
+       minimizeInPlaceFromFloats(ee, Me, Pe, Be) {
+ ... (35 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L730` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L460) · [Before (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L730)

```diff
-         return "FrameGraphPassTask"
+         return "Color4"
```

#### 86. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L732-L744` → after: `L462-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L462-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L462-L464) · [Before (L732-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L732-L744)

```diff
-     }
-     var dx = Ox(42849),
-       Gx = Ox(42946),
-       bx = Ox(42906),
-       Mx = Ox(43011),
-       Qx = Ox(39555);
-     class mx {
-       getRenderCamera(xx) {
-         if (this._renderCamera) return this._renderCamera;
-         {
-           let Hx;
-           return Hx = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, xx && Hx && Hx.isRigCamera ? Hx.rigParent : Hx
-         }
+       getHashCode() {
+         let ee = 255 * this.r | 0;
+         return ee = 397 * ee ^ 255 * this.g, ee = 397 * ee ^ 255 * this.b, ee = 397 * ee ^ 255 * this.a, ee
```

#### 87. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L746-L813` → after: `L466-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L466-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L466-L470) · [Before (L746-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L746-L813)

```diff
-       setRenderCamera(xx) {
-         this._renderCamera = xx
-       }
-       _getSharedGizmoLight() {
-         return this._sharedGizmoLight || (this._sharedGizmoLight = new Mx.c("shared gizmo light", new Sx.n(0, 1, 0), this.utilityLayerScene), this._sharedGizmoLight.intensity = 2, this._sharedGizmoLight.groundColor = Qx.e.Gray()), this._sharedGizmoLight
-       }
-       static get DefaultUtilityLayer() {
-         return null == mx._DefaultUtilityLayer ? mx._CreateDefaultUtilityLayerFromScene(tx.c.LastCreatedScene) : mx._DefaultUtilityLayer
-       }
-       static _CreateDefaultUtilityLayerFromScene(xx) {
-         return mx._DefaultUtilityLayer = new mx(xx), mx._DefaultUtilityLayer.originalScene.gL.addOnce((() => {
-           mx._DefaultUtilityLayer = null
-         })), mx._DefaultUtilityLayer
-       }
-       static get DefaultKeepDepthUtilityLayer() {
-         return null == mx._DefaultKeepDepthUtilityLayer ? mx._CreateDefaultKeepUtilityLayerFromScene(tx.c.LastCreatedScene) : mx._DefaultKeepDepthUtilityLayer
- ... (52 more removed lines; see GitHub link above)
+       clone() {
+         return (new ke).tV(this)
+       }
+       tV(ee) {
+         return this.r = ee.r, this.g = ee.g, this.b = ee.b, this.a = ee.a, this
```

#### 88. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L815-L816` → after: `L472-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L472-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L472-L488) · [Before (L815-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L815-L816)

```diff
-       dispose() {
-         this.onPointerOutObservable.clear(), this._afterRenderObserver && this.originalScene.onAfterRenderCameraObservable.remove(this._afterRenderObserver), this._sceneDisposeObserver && this.originalScene.gL.remove(this._sceneDisposeObserver), this._originalPointerObserver && t … [truncated]
+       FPe(ee, Me, Pe, Be) {
+         return this.r = ee, this.g = Me, this.b = Pe, this.a = Be, this
+       }
+       set(ee, Me, Pe, Be) {
+         return this.FPe(ee, Me, Pe, Be)
+       }
+       XMe(ee) {
+         return this.r = this.g = this.b = this.a = ee, this
+       }
+       toHexString() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const Me = Math.round(255 * this.r),
+           Pe = Math.round(255 * this.g),
+           Be = Math.round(255 * this.b);
+         if (ee) return "#" + (0, Ee.ToHex)(Me) + (0, Ee.ToHex)(Pe) + (0, Ee.ToHex)(Be);
+         const fe = Math.round(255 * this.a);
+ ... (1 more added lines; see GitHub link above)
```

#### 89. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L818-L819` → after: `L490-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L490-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L490-L564) · [Before (L818-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L818-L819)

```diff
-       _updateCamera() {
-         this.utilityLayerScene.cameraToUseForPointers = this.getRenderCamera(), this.utilityLayerScene.activeCamera = this.getRenderCamera()
+       fromHexString(ee) {
+         return "#" !== ee.substring(0, 1) || 9 !== ee.length && 7 !== ee.length || (this.r = parseInt(ee.substring(1, 3), 16) / 255, this.g = parseInt(ee.substring(3, 5), 16) / 255, this.b = parseInt(ee.substring(5, 7), 16) / 255, 9 === ee.length && (this.a = parseInt(ee.substrin … [truncated]
+       }
+       toLinearSpace() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const Me = new ke;
+         return this.toLinearSpaceToRef(Me, ee), Me
+       }
+       toLinearSpaceToRef(ee) {
+         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (ee.r = Fe(this.r), ee.g = Fe(this.g), ee.b = Fe(this.b)) : (ee.r = Qe(this.r), ee.g = Qe(this.g), ee.b = Qe(this.b)), ee.a = this.a, this
+       }
+       toGammaSpace() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const Me = new ke;
+         return this.toGammaSpaceToRef(Me, ee), Me
+       }
+ ... (59 more added lines; see GitHub link above)
```

#### 90. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L822-L845` → after: `L567-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L567-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L567-L570) · [Before (L822-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L822-L845)

```diff
-     mx._DefaultUtilityLayer = null, mx._DefaultKeepDepthUtilityLayer = null;
-     const sx = {
-       FindMainCamera: function(xx) {
-         return xx.findMainCamera()
-       },
-       FindMainObjectRenderer: function(xx) {
-         return xx.findMainObjectRenderer()
-       },
-       CreateUtilityLayerRenderer: function(xx) {
-         let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         const Ox = xx.oN,
-           rx = new mx(Ox, Hx, !0);
-         rx.utilityLayerScene.activeCamera = Ox.activeCamera;
-         let Kx = sx.FindMainCamera(Ox.frameGraph);
-         !Kx && Ox.cameras.length > 0 && (Kx = Ox.cameras[0]), Kx && (rx.setRenderCamera(Kx), rx.utilityLayerScene.activeCamera = Kx);
-         const hx = Ox.onAfterRenderObservable.add((() => {
- ... (8 more removed lines; see GitHub link above)
+     ke._V8PerformanceHack = new ke(.5, .5, .5, .5);
+     class ie {}
+     ie.Color3 = (0, Be.c)(3, Ke.Black), ie.Color4 = (0, Be.c)(3, (() => new ke(0, 0, 0, 0)));
+     let de = !1;
```

#### 91. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L847-L886` → after: `L572-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L572-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L572-L587) · [Before (L847-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L847-L886)

```diff
-     function lx(xx, Hx, Ox, rx) {
-       let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         hx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         cx = arguments.length > 6 ? arguments[6] : void 0,
-         Jx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         tx = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
-       const {
-         height: Sx,
-         width: Dx
-       } = qx(xx, Hx, Ox);
-       if (!Sx || !Dx) return void ix.d.Error("Invalid 'size' parameter !");
-       const ox = Hx.qL();
-       let Ix = ox.activeCamera !== Hx;
-       if (ox.frameGraph) {
-         const xx = sx.FindMainObjectRenderer(ox.frameGraph);
-         xx && (Ix = xx.camera !== Hx)
- ... (24 more removed lines; see GitHub link above)
+     function me() {
+       de || (de = !0, Object.defineProperties(Ke.prototype, {
+         dimension: {
+           value: [3]
+         },
+         rank: {
+           value: 1
+         }
+       }), Object.defineProperties(ke.prototype, {
+         dimension: {
+           value: [4]
+         },
+         rank: {
+           value: 1
+         }
+       }), (0, Ne.h)("BABYLON.Color3", Ke), (0, Ne.h)("BABYLON.Color4", ke))
```

#### 92. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L888-L898` → after: `L589-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L589-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L589-L603) · [Before (L888-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L888-L898)

```diff
-     async function ex(xx, Hx, Ox) {
-       let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
-         Kx = arguments.length > 4 ? arguments[4] : void 0,
-         hx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         cx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         Jx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
-       return await new Promise(((tx, Sx) => {
-         lx(xx, Hx, Ox, (xx => {
-           "undefined" !== typeof xx ? tx(xx) : Sx(new Error("Data is undefined"))
-         }), rx, Jx, Kx, hx, cx)
-       }))
+   },
+   39558: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Ee,
+       g: () => Be,
+       i: () => fe
+     });
+     const Be = 1 / 2.2,
+       fe = 2.2;
+     Math.sqrt(5);
+     let Ee = .001
+   },
+   39582: (ee, Me, Pe) => {
+     function Be(ee) {
+       return parseInt(ee.toString().replace(/\W/g, ""))
```

#### 93. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L900-L911` → after: `L605-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L605-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L605-L608) · [Before (L900-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L900-L911)

```diff
-     async function px(xx, Hx, Ox, rx) {
-       let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         hx = arguments.length > 5 ? arguments[5] : void 0,
-         cx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-       return await new Promise((Jx => {
-         lx(xx, Hx, {
-           width: Ox,
-           height: rx
-         }, (() => {
-           Jx()
-         }), Kx, !0, hx, cx)
-       }))
+ 
+     function fe(ee, Me) {
+       let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
+       return Math.abs(ee - Me) <= Pe
```

#### 94. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L914-L986` → after: `L611-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L611-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L611-L613) · [Before (L914-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L914-L986)

```diff
-     function Ex(xx, Hx, hx, cx) {
-       let Jx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         tx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
-         Sx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         Dx = arguments.length > 7 ? arguments[7] : void 0,
-         Xx = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         Ax = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
-         fx = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
-         Tx = arguments.length > 11 ? arguments[11] : void 0,
-         ax = arguments.length > 12 ? arguments[12] : void 0,
-         Px = arguments.length > 13 ? arguments[13] : void 0,
-         zx = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
-         Wx = arguments.length > 15 ? arguments[15] : void 0;
-       const Yx = Hx.qL();
-       if (Yx.frameGraph) return void Ux(Yx.frameGraph, Hx, hx, Jx, tx, Sx, Dx, Tx, Px, !cx).then((xx => {
-         cx && cx(xx)
- ... (57 more removed lines; see GitHub link above)
+     function Ee(ee, Me, Pe) {
+       let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
+       return ee < Me - Be || ee > Pe + Be
```

#### 95. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L988-L1003` → after: `L615-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L615-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L615-L617) · [Before (L988-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L988-L1003)

```diff
-     async function Rx(xx, Hx, Ox) {
-       let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
-         Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
-         hx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         cx = arguments.length > 6 ? arguments[6] : void 0,
-         Jx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         tx = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         Sx = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
-         Dx = arguments.length > 10 ? arguments[10] : void 0,
-         ox = arguments.length > 11 ? arguments[11] : void 0,
-         ix = arguments.length > 12 ? arguments[12] : void 0;
-       return await new Promise(((Xx, Ix) => {
-         Ex(xx, Hx, Ox, (xx => {
-           "undefined" !== typeof xx ? Xx(xx) : Ix(new Error("Data is undefined"))
-         }), rx, Kx, hx, cx, Jx, tx, Sx, Dx, ox, ix)
-       }))
+ 
+     function Ne(ee, Me) {
+       return ee === Me ? ee : Math.random() * (Me - ee) + ee
```

#### 96. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1005-L1092` → after: `L619-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L619-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L619-L621) · [Before (L1005-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L1005-L1092)

```diff
-     async function Ux(xx, Hx, Ox) {
-       let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
-         Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
-         hx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         cx = arguments.length > 6 ? arguments[6] : void 0,
-         Jx = arguments.length > 7 ? arguments[7] : void 0,
-         tx = arguments.length > 8 ? arguments[8] : void 0,
-         Sx = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
-         Dx = arguments.length > 10 ? arguments[10] : void 0;
-       const ox = xx.engine,
-         ix = xx.textureManager,
-         {
-           height: Xx,
-           width: jx,
-           finalWidth: Nx,
-           finalHeight: fx
- ... (72 more removed lines; see GitHub link above)
+ 
+     function Qe(ee, Me, Pe) {
+       return ee + (Me - ee) * Pe
```

#### 97. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1096-L1108` → after: `L625-L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L625-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L625-L784) · [Before (L1096-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L1096-L1108)

```diff
-       let rx = 0,
-         Kx = 0,
-         hx = 0,
-         cx = 0;
-       if ("object" === typeof Ox) {
-         const Jx = Ox.precision ? Math.abs(Ox.precision) : 1;
-         Ox.width && Ox.height ? (rx = Ox.height * Jx, Kx = Ox.width * Jx) : Ox.width && !Ox.height ? (Kx = Ox.width * Jx, rx = Math.round(Kx / xx.getAspectRatio(Hx))) : Ox.height && !Ox.width ? (rx = Ox.height * Jx, Kx = Math.round(rx * xx.getAspectRatio(Hx))) : (Kx = Math.round( … [truncated]
-       } else isNaN(Ox) || (rx = Ox, Kx = Ox, hx = Ox, cx = Ox);
-       return Kx && (Kx = Math.floor(Kx)), rx && (rx = Math.floor(rx)), hx && (hx = Math.floor(hx)), cx && (cx = Math.floor(cx)), {
-         height: 0 | rx,
-         width: 0 | Kx,
-         finalWidth: 0 | hx,
-         finalHeight: 0 | cx
+       let Be = Oe(Me - ee, 360);
+       return Be > 180 && (Be -= 360), ee + Be * ke(Pe)
+     }
+ 
+     function ge(ee, Me, Pe) {
+       let Be;
+       return Be = ee != Me ? ke((Pe - ee) / (Me - ee)) : 0, Be
+     }
+ 
+     function Ue(ee, Me, Pe, Be, fe) {
+       const Ee = fe * fe,
+         Ne = fe * Ee;
+       return ee * (2 * Ne - 3 * Ee + 1) + Pe * (-2 * Ne + 3 * Ee) + Me * (Ne - 2 * Ee + fe) + Be * (Ne - Ee)
+     }
+ 
+     function Ke(ee, Me, Pe, Be, fe) {
+ ... (144 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1111-L1119` → after: `L787-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L787-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L787-L793) · [Before (L1111-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L1111-L1119)

```diff
-     const Lx = {
-       CreateScreenshot: lx,
-       CreateScreenshotAsync: ex,
-       CreateScreenshotWithResizeAsync: px,
-       CreateScreenshotUsingRenderTarget: Ex,
-       CreateScreenshotUsingRenderTargetAsync: Rx,
-       CreateScreenshotForFrameGraphAsync: Ux
-     };
-     let Vx = !1;
+   },
+   39593: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Ee,
+       h: () => fe
+     });
+     const Be = {};
```

#### 99. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1121-L1124` → after: `L795-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L795-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/278.js#L795-L800) · [Before (L1121-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/278.js#L1121-L1124)

```diff
-     function wx() {
-       if (Vx) return;
-       Vx = !0;
-       Xx.h.CreateScreenshot = lx, Xx.h.CreateScreenshotAsync = ex, Xx.h.CreateScreenshotUsingRenderTarget = Ex, Xx.h.CreateScreenshotUsingRenderTargetAsync = Rx
+     function fe(ee, Me) {
+       Be[ee] = Me
+     }
+ 
+     function Ee(ee) {
+       return Be[ee]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/279.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/279.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae)

#### 1. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L4-L138` → after: `L4-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/279.js#L4-L23) · [Before (L4-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/279.js#L4-L138)

```diff
-   40111: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => Kx
-     });
-     var rx = Ox(40114);
-     class Kx {
-       static GetPlanes(xx) {
-         const Hx = [];
-         for (let Ox = 0; Ox < 6; Ox++) Hx.push(new rx.b(0, 0, 0, 0));
-         return Kx.GetPlanesToRef(xx, Hx), Hx
-       }
-       static GetNearPlaneToRef(xx, Hx) {
-         const Ox = xx.m;
-         Hx.normal.x = Ox[3] + Ox[2], Hx.normal.y = Ox[7] + Ox[6], Hx.normal.z = Ox[11] + Ox[10], Hx.d = Ox[15] + Ox[14], Hx.normalize()
-       }
-       static GetFarPlaneToRef(xx, Hx) {
- ... (119 more removed lines; see GitHub link above)
+   39574: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => fe
+     });
+     var Be = Pe(39579);
+     class fe {
+       static get LastCreatedEngine() {
+         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
+       }
+       static get LastCreatedScene() {
+         return this._LastCreatedScene
+       }
+     }
+     fe.Instances = [], fe.OnEnginesDisposedObservable = new Be.d, fe._LastCreatedScene = null, fe.UseFallbackTexture = !0, fe.FallbackTexture = ""
+   },
+   41285: (ee, Me, Pe) => {
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L177` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/279.js#L62) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/279.js#L177)

```diff
-   40270: (xx, Hx, Ox) => {
+   40391: (ee, Me, Pe) => {
```

#### 3. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L181` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/279.js#L66) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/279.js#L181)

```diff
-         return ("x" === xx ? Hx : 3 & Hx | 8).toString(16)
+         return ("x" === ee ? Me : 3 & Me | 8).toString(16)
```

#### 4. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L185` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/279.js#L70) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/279.js#L185)

```diff
-       d: () => rx
+       e: () => Be
```

#### 5. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L188` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/279.js#L73) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/279.js#L188)

```diff
-   41066: (xx, Hx, Ox) => {
+   41287: (ee, Me, Pe) => {
```

#### 6. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L211` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/279.js#L96) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/279.js#L211)

```diff
-         const Hx = xx => xx < 10 ? "0" + xx : "" + xx,
+         const Me = ee => ee < 10 ? "0" + ee : "" + ee,
```

#### 7. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L226` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/279.js#L111) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/279.js#L226)

```diff
-         const tx = `<div style='color:${cx.color}'>${hx}</div><br>`;
+         const Fe = `<div style='color:${Ne.color}'>${Ee}</div><br>`;
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/280.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/280.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db)

#### 1. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/280.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/280.js#L2)

```diff
- export const ids = [279, 280];
+ export const ids = [280];
```

#### 2. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L4-L11` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/280.js#L4-L8) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/280.js#L4-L11)

```diff
-   65467: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       RegisterShaderMaterial: () => rx.d,
-       ShaderMaterial: () => rx.u,
-       ShaderMaterialCreateFromSnippetAsync: () => rx.h,
-       ShaderMaterialParse: () => rx.s,
-       ShaderMaterialParseFromFileAsync: () => rx.k,
-       ShaderMaterialParseFromSnippetAsync: () => rx.o
+   39623: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => Qe,
+       f: () => Ne,
+       g: () => fe
```

#### 3. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L13-L14` → after: `L10-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L10-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/280.js#L10-L70) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/280.js#L13-L14)

```diff
-     var rx = Ox(43221);
-     (0, rx.d)()
+     const Be = 1024,
+       fe = 16,
+       Ee = 36e4;
+     class Ne {
+       constructor(ee) {
+         this.boneCount = ee, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * ee), this.position = new Float64Array(3 * ee), this.scale = new Float64Array(3 * ee).fill(1), this.touched = new Uint8Arra … [truncated]
+       }
+       clampToLimits() {
+         for (let ee = 0; ee < this.boneCount; ee++)
+           if (0 !== this.touched[ee])
+             for (let Me = 3 * ee; Me < 3 * ee + 3; Me++) {
+               const ee = this.rotation[Me],
+                 Pe = this.position[Me],
+                 Ne = this.scale[Me];
+               ee >= -36e4 && ee <= Ee || (this.rotation[Me] = Fe(ee, Ee)), Pe >= -1024 && Pe <= Be || (this.position[Me] = Fe(Pe, Be)), Ne >= -fe && Ne <= fe || (this.scale[Me] = Fe(Ne, fe, 1))
+             }
+ ... (45 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L16` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/280.js#L72) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/280.js#L16)

```diff
-   40111: (xx, Hx, Ox) => {
+   39621: (ee, Me, Pe) => {
```

#### 5. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L18` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/280.js#L74-L75) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/280.js#L18)

```diff
-       d: () => Kx
+       d: () => Fe,
+       h: () => Qe
```

#### 6. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L20` → after: `L77-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L77-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/280.js#L77-L90) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/280.js#L20)

```diff
-     var rx = Ox(40114);
+     var Be = Pe(39608),
+       fe = Pe(349),
+       Ee = Pe(2239),
+       Ne = Pe(39623);
+ 
+     function Qe(ee) {
+       if ("cE" in ee) return ve.createAnimationScript(ee);
+       return new Ue(ee).createAnimationScript()
+     }
+ 
+     function Fe(ee, Me, Pe, fe) {
+       const Ee = ee.cE <= 0 ? 1 : Me + Pe * Math.max(0, fe) / ee.cE;
+       return ee.jE === Be.l.LoopOnLastFrame ? Ee % 1 : ee.jE === Be.l.NoLoop && Ee >= 1 ? null : Math.min(1, Ee)
+     }
```

#### 7. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L22` → after: `L92-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L92-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/280.js#L92-L135) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/280.js#L22)

```diff
-       static GetPlanes(xx) {
+       createAnimationScript(ee) {
+         const {
+           cE: Me,
+           loop: Pe,
+           sE: Be
+         } = ee;
+         return {
+           cE: Math.round(Me),
+           jE: this.createLoopMode(null !== Pe && void 0 !== Pe && Pe),
+           sE: this.createNodeSkeletonAnimationScript(null !== Be && void 0 !== Be ? Be : null)
+         }
+       }
+       createLoopMode(ee) {
+         switch (ee) {
+           case !1:
+             return Be.l.NoLoop;
+ ... (28 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L24-L59` → after: `L137-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L137-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/280.js#L137-L370) · [Before (L24-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/280.js#L24-L59)

```diff
-         for (let Ox = 0; Ox < 6; Ox++) Hx.push(new rx.b(0, 0, 0, 0));
-         return Kx.GetPlanesToRef(xx, Hx), Hx
-       }
-       static GetNearPlaneToRef(xx, Hx) {
-         const Ox = xx.m;
-         Hx.normal.x = Ox[3] + Ox[2], Hx.normal.y = Ox[7] + Ox[6], Hx.normal.z = Ox[11] + Ox[10], Hx.d = Ox[15] + Ox[14], Hx.normalize()
-       }
-       static GetFarPlaneToRef(xx, Hx) {
-         const Ox = xx.m;
-         Hx.normal.x = Ox[3] - Ox[2], Hx.normal.y = Ox[7] - Ox[6], Hx.normal.z = Ox[11] - Ox[10], Hx.d = Ox[15] - Ox[14], Hx.normalize()
-       }
-       static GetLeftPlaneToRef(xx, Hx) {
-         const Ox = xx.m;
-         Hx.normal.x = Ox[3] + Ox[0], Hx.normal.y = Ox[7] + Ox[4], Hx.normal.z = Ox[11] + Ox[8], Hx.d = Ox[15] + Ox[12], Hx.normalize()
-       }
-       static GetRightPlaneToRef(xx, Hx) {
- ... (20 more removed lines; see GitHub link above)
+         for (const ge of ee) {
+           const ee = ge[Me];
+           if (ee) {
+             const Me = this.createAnimationFrameWithoutPrecomputes(ge.timeFraction, ee, Be);
+             Ke(Me) && fe.push(Me)
+           }
+         }
+         const Ee = [];
+         for (let ge = 0; ge < fe.length; ge++) {
+           var Ne, Qe, Fe;
+           const ee = fe[ge],
+             Me = null !== (Ne = fe[ge - 1]) && void 0 !== Ne ? Ne : ee,
+             Be = null !== (Qe = fe[ge + 1]) && void 0 !== Qe ? Qe : ee,
+             Ue = null !== (Fe = fe[ge + 2]) && void 0 !== Fe ? Fe : Be;
+           Ee.push({
+             ...ee,
+ ... (218 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L61` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/280.js#L372) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/280.js#L61)

```diff
-   40114: (xx, Hx, Ox) => {
+   39608: (ee, Me, Pe) => {
```

#### 10. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L63` → after: `L374-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L374-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/280.js#L374-L377) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/280.js#L63)

```diff
-       b: () => Kx
+       e: () => Ne,
+       g: () => Ee,
+       j: () => Be,
+       l: () => fe
```

#### 11. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L65-L269` → after: `L379-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L379-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/280.js#L379-L390) · [Before (L65-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/280.js#L65-L269)

```diff
-     var rx = Ox(39428);
-     class Kx {
-       constructor(xx, Hx, Ox, Kx) {
-         this.normal = new rx.n(xx, Hx, Ox), this.d = Kx
-       }
-       Jhx() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
-       }
-       clone() {
-         return new Kx(this.normal.x, this.normal.y, this.normal.z, this.d)
-       }
-       getClassName() {
-         return "Plane"
-       }
-       getHashCode() {
-         let xx = this.normal.getHashCode();
- ... (189 more removed lines; see GitHub link above)
+     let Be = function(ee) {
+         return ee[ee.Linear = 0] = "Linear", ee[ee.CatmullRomSpline = 1] = "CatmullRomSpline", ee
+       }({}),
+       fe = function(ee) {
+         return ee[ee.NoLoop = 0] = "NoLoop", ee[ee.LoopOnLastFrame = 1] = "LoopOnLastFrame", ee[ee.HoldOnLastFrame = 2] = "HoldOnLastFrame", ee
+       }({}),
+       Ee = function(ee) {
+         return ee[ee.Movement = 0] = "Movement", ee[ee.Action = 1] = "Action", ee[ee.Emote = 2] = "Emote", ee[ee.Custom = 3] = "Custom", ee
+       }({}),
+       Ne = function(ee) {
+         return ee[ee.Start = 0] = "Start", ee[ee.Stop = 1] = "Stop", ee
+       }({})
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/281.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/281.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696)

#### 1. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/281.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/281.js#L4)

```diff
-   40852: (xx, Hx, Ox) => {
+   39666: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/281.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/281.js#L6)

```diff
-       e: () => cx
+       Color3: () => Be.b,
+       d: () => Be.c
```

#### 3. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L8-L17839` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/281.js#L9-L10) · [Before (L8-L17839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/281.js#L8-L17839)

```diff
-     var rx = Ox(40861);
-     const Kx = [0, 0, 0];
-     class hx {
-       constructor(xx) {
-         let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kx;
-         this.pool = xx, this.origin = Hx, this.count = 0, this.free = []
-       }
-       take() {
-         var xx;
-         const Hx = null !== (xx = this.free.pop()) && void 0 !== xx ? xx : this.count++;
-         return Hx >= this.pool.ji && this.pool.grow(Math.max(2 * this.pool.ji, Hx + 1)), this.hide(Hx), Hx
-       }
-       release(xx) {
-         this.hide(xx), this.free.push(xx)
-       }
-       write(xx, Hx, Ox, Kx) {
- ... (17816 more removed lines; see GitHub link above)
+     var Be = Pe(39674);
+     (0, Be.e)()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/282.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/282.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8)

#### 1. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/282.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/282.js#L4)

```diff
-   54670: (xx, Hx, Ox) => {
+   66014: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/282.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/282.js#L6)

```diff
-       PostMatchPodium: () => fx
+       DEVTOOLS_SHADERS: () => Ee,
+       registerDevtoolsShader: () => Ne
```
