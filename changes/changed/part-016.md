# Changed — Bundle Modifications Report (Part 016 / 073)

- **Updated at**: `2026-12-02T00:57 JST`
- **Part**: `16 / 73` (**307** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 015](part-015.md) · [Part 017 →](part-017.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/282.js` (2goem.1258214c → 1zrnn8.1a81ae0c · continued)

- **File**: `bundles/bloxd.io/chunks/js/282.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8)

#### 3. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L8-L72` → after: `L9-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L9-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/282.js#L9-L32) · [Before (L8-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/282.js#L8-L72)

```diff
-     var rx = Ox(64),
-       Kx = Ox(1271),
-       hx = Ox.n(Kx),
-       cx = Ox(36041),
-       Jx = Ox(54674),
-       tx = Ox(54679),
-       Sx = Ox(2355),
-       Dx = Ox(2290),
-       ox = Ox(1360),
-       ix = Ox(39049),
-       Xx = Ox(1484);
-     const Ix = [1, 0, 2],
-       jx = [.26, .17, .1],
-       Nx = [.78, .7, .7];
- 
-     function Ax(xx) {
- ... (49 more removed lines; see GitHub link above)
+     var Be = Pe(42872),
+       fe = Pe(39686);
+     const Ee = {
+       devtoolsNormal: function(ee) {
+         return {
+           vertex: `\n\t\t\t${(0,fe.e)(ee,"position","vec3")}\n\t\t\t${(0,fe.e)(ee,"normal","vec3")}\n\t\t\t${(0,fe.xb)(ee,"worldViewProjection","mat4")}\n\t\t\t${(0,fe.xb)(ee,"world","mat4")}\n\t\t\t${(0,fe.Ab)(ee,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,fe.Eb)(ee,`\n\t\t\t\t${ … [truncated]
+           fragment: `\n\t\t\t${(0,fe.Ab)(ee,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,fe.P)(ee,`\n\t\t\t\t\n\t\t\t\t${(0,fe.A)(ee,"vec3","normalColor",`abs(${(0,fe.S)(ee,"vNormal")})`)}\n\t\t\t\t${(0,fe.J)(ee)} = ${(0,fe.m)(ee,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
+         }
+       },
+       devtoolsWhite: function(ee) {
+         return {
+           vertex: `\n\t\t\t${(0,fe.e)(ee,"position","vec3")}\n\t\t\t${(0,fe.xb)(ee,"worldViewProjection","mat4")}\n\n\t\t\t${(0,fe.Eb)(ee,`\n\t\t\t\t${(0,fe.l)(ee)} = ${(0,fe.yb)(ee,"worldViewProjection")} * ${(0,fe.m)(ee,"vec4",(0,fe.Ib)(ee,"position"),"1.0")};\n\t\t\t`)}\n\t\t` … [truncated]
+           fragment: `\n\t\t\t${(0,fe.P)(ee,`\n\t\t\t\t${(0,fe.J)(ee)} = ${(0,fe.m)(ee,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
+         }
+       },
+       devtoolsDepth: function(ee) {
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L74-L104` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/282.js#L34-L37) · [Before (L74-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/282.js#L74-L104)

```diff
-         t: cx
-       } = (0, ox.D)(), Jx = (0, ix.n)(Ox, rx);
-       return (0, Xx.jsx)("div", {
-         className: hx()("PostMatchPodiumStep", `Place-${Kx+1}`, {
-           IsLocal: rx.isLocal
-         }),
-         style: {
-           "--stepHeight": .151 + jx[Kx],
-           "--teamColour": null !== (Hx = rx.colour) && void 0 !== Hx ? Hx : void 0
-         },
-         children: (0, Xx.jsxs)("div", {
-           className: "PostMatchPodiumBlock",
-           children: [(0, Xx.jsx)("span", {
-             className: "PostMatchPodiumPlace FullyFancyText",
-             children: Kx + 1
-           }), (0, Xx.jsx)("span", {
- ... (15 more removed lines; see GitHub link above)
+         vertex: Pe,
+         fragment: fe
+       } = Ee[ee](Me), Ne = Be.d.GetShadersStore(Me);
+       Ne[`${ee}VertexShader`] = Pe, Ne[`${ee}FragmentShader`] = fe
```

#### 5. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L107` → after: `L40-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L40-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/282.js#L40-L265) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/282.js#L107)

```diff
-   54679: (xx, Hx, Ox) => {
+   39686: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       A: () => Ue,
+       Ab: () => Oe,
+       B: () => be,
+       E: () => Je,
+       Eb: () => Ze,
+       I: () => Ee,
+       Ib: () => ne,
+       J: () => Ge,
+       Kb: () => Ae,
+       M: () => le,
+       P: () => Se,
+       S: () => ae,
+       U: () => we,
+       W: () => Le,
+ ... (210 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L111-L205` → after: `L269-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L269-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/282.js#L269-L280) · [Before (L111-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/282.js#L111-L205)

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
-         }
-       }), [xx, Hx]), (0, rx.useEffect)((() => {
-         cx <= 0 || Jx <= 0 || hx.current.resize(cx, Jx)
- ... (79 more removed lines; see GitHub link above)
+     class Be {
+       static GetShadersRepository() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Be.ShadersRepository : Be.ShadersRepositoryWGSL
+       }
+       static GetShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Be.ShadersStore : Be.ShadersStoreWGSL
+       }
+       static GetIncludesShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Be.IncludesShadersStore : Be.IncludesShadersStoreWGSL
+       }
+     }
+     Be.ShadersRepository = "src/Shaders/", Be.ShadersStore = {}, Be.IncludesShadersStore = {}, Be.ShadersRepositoryWGSL = "src/ShadersWGSL/", Be.ShadersStoreWGSL = {}, Be.IncludesShadersStoreWGSL = {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/283.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/283.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e)

#### 1. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L4-L73` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L4) · [Before (L4-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L4-L73)

```diff
-   42065: (xx, Hx, Ox) => {
-     xx.exports = Kx;
-     var rx = Ox(422);
- 
-     function Kx(xx, Hx) {
-       if (!(this instanceof Kx)) return new Kx(xx, Hx);
-       var Ox = rx.create();
-       rx.add(Ox, xx, Hx), this.base = rx.min(rx.create(), xx, Ox), this.vec = rx.clone(Hx), this.max = rx.max(rx.create(), xx, Ox), this.mag = rx.length(this.vec)
-     }
-     var hx = Kx.prototype;
-     hx.width = function() {
-       return this.vec[0]
-     }, hx.height = function() {
-       return this.vec[1]
-     }, hx.depth = function() {
-       return this.vec[2]
- ... (54 more removed lines; see GitHub link above)
+   43867: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L75-L76` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L6) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L75-L76)

```diff
-       e: () => Jx,
-       f: () => hx
+       noaDevTools: () => Ke
```

#### 3. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L78-L79` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L8-L12) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L78-L79)

```diff
-     var rx = Ox(3081);
-     let Kx = null;
+     var Be = Pe(39926),
+       fe = Pe(39907),
+       Ee = Pe(2595),
+       Ne = Pe(2034),
+       Qe = Pe(43795);
```

#### 4. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L82-L143` → after: `L15-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L15-L19) · [Before (L82-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L82-L143)

```diff
-       return null !== Kx && xx === Kx
-     }
- 
-     function cx() {
-       this.X3 = !1, this.stopPropagation = !1, this.I3 = !1, this.disabled = !1
-     }
-     class Jx {
-       constructor(xx, Hx) {
-         this.version = "0.7.0";
-         var Ox = Object.assign({}, new cx, Hx || {});
-         this.element = xx || document, this.X3 = !!Ox.X3, this.stopPropagation = !!Ox.stopPropagation, this.I3 = !!Ox.I3, this.disabled = !!Ox.disabled, this.filterEvents = (xx, Hx) => !0, this.ignoreEvent = xx => !1, this.down = new rx.EventEmitter, this.up = new rx.EventEmitter … [truncated]
-           dx: 0,
-           dy: 0,
-           hrx: 0,
-           crx: 0,
-           Jrx: 0
- ... (46 more removed lines; see GitHub link above)
+       const {
+         SK: Me
+       } = ee, Pe = Me.engine, Be = {
+         width: Pe.getRenderWidth(),
+         height: Pe.getRenderHeight()
```

#### 5. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L145-L165` → after: `L21-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L21-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L21-L38) · [Before (L145-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L145-L165)

```diff
-       xx.element.addEventListener("touchstart", Xx.bind(void 0, xx), {
-         passive: !1
-       }), xx.element.addEventListener("touchend", jx.bind(void 0, xx), Hx), xx.element.addEventListener("mousedown", Ax.bind(null, xx, !0), Hx), window.document.addEventListener("mouseup", Ax.bind(null, xx, !1), Hx), xx.element.addEventListener("touchmove", fx.bind(null, xx), Hx) … [truncated]
-     }
-     var Dx = 0,
-       ox = 0,
-       ix = null;
- 
-     function Xx(xx, Hx) {
-       Hx.preventDefault(), Ix(Hx)
-     }
- 
-     function Ix(xx) {
-       let Hx = !1;
-       for (let Ox = 0; Ox < xx.touches.length; ++Ox)
-         if (xx.touches[Ox].identifier === ix) {
- ... (5 more removed lines; see GitHub link above)
+       return {
+         canvas: Pe.getRenderingCanvas(),
+         maxTextureSize: Pe.getCaps().maxTextureSize,
+         mK: () => !ee.rK,
+         resize: (ee, Me) => {
+           Pe.setSize(ee, Me)
+         },
+         restoreSize: () => {
+           Pe.setSize(Be.width, Be.height), Me.resize()
+         },
+         onFrameDrawn: Pe => {
+           const Be = () => {
+             Me.ZJ && Pe()
+           };
+           return ee.on("afterRender", Be), () => {
+             ee.off("afterRender", Be)
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L170-L179` → after: `L44-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L44-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L44-L72) · [Before (L170-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L170-L179)

```diff
-       for (var Ox = Hx.changedTouches, rx = 0; rx < Ox.length; ++rx) Ox[rx].identifier === ix && (ix = null)
-     }
- 
-     function Nx(xx, Hx, Ox) {
-       if (!xx.ignoreEvent(Ox)) try {
-         Yx(xx, Ox), Hx && Ox.isTrusted && !Ox.repeat && xx._keyStates[Ox.code] && Fx(xx, Ox.code)
-       } finally {
-         ux(Ox.code, Hx, xx, Ox)
-       }
-     }
+       let {
+         width: ge,
+         height: Ue,
+         colouring: Ke
+       } = Me;
+       const ke = "normals" === Ke,
+         ie = "depth" === Ke;
+       return new Promise((Me => {
+         try {
+           const de = (0, Ee.h)();
+           if (de.SK.km) return "screenshot" !== ee || null !== Ke ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void Me()) : void(0, Qe.g)(Fe(de), ge, Ue).finally(Me);
+           const me = de.SK.engine,
+             Oe = de.SK.oW(),
+             Re = ge,
+             ue = Ue;
+           Promise.all([Promise.all([Pe.e(302), Pe.e(303), Pe.e(279)]).then((() => Pe(65983))), Promise.all([Pe.e(278), Pe.e(277), Pe.e(302), Pe.e(303), Pe.e(300), Pe.e(304), Pe.e(307), Pe.e(645), Pe.e(284)]).then((() => Pe(65991))), Promise.all([Pe.e(278), Pe.e(277), Pe.e(302), P … [truncated]
+ ... (13 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L181-L186` → after: `L74-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L74-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L74-L80) · [Before (L181-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L181-L186)

```diff
-     function Ax(xx, Hx, Ox) {
-       if (!xx.ignoreEvent(Ox)) try {
-         Yx(xx, Ox)
-       } finally {
-         ! function(xx, Hx, Ox) {
-           if ("pointerId" in Ox)
+             function De() {
+               var ee;
+               re && (re = !1, (0, Be.e)(Oe.meshes, !1)), null === (ee = Ie) || void 0 === ee || ee(), Ie = null, Se.forEach((ee => {
+                 const Me = Ze.get(ee);
+                 Me && (ee.material = Me)
+               }))
+             }
```

#### 8. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L188-L189` → after: `L82-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L82-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L82-L145) · [Before (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L188-L189)

```diff
-               if (null !== xx._touches.currID) return;
-               xx._touches.currID = Ox.pointerId
+               const ee = [],
+                 Me = [];
+               Se.forEach((Pe => {
+                 const Be = Pe.name.toLowerCase(),
+                   fe = Pe.TY().boundingBox.center,
+                   Ee = Oe.activeCamera.position.subtract(fe).length();
+                 Be.includes("sky") || Be.includes("background") || Be.includes("environment") || Ee > 1e3 ? Me.push(Pe) : ee.push(Pe)
+               })), Ke("devtoolsNormal", de);
+               const Pe = new Fe("normalMaterial", Oe, "devtoolsNormal", {
+                 attributes: ["position", "normal"],
+                 uniforms: ["worldViewProjection", "world"],
+                 shaderLanguage: de
+               });
+               Ke("devtoolsWhite", de);
+               const Be = new Fe("whiteMaterial", Oe, "devtoolsWhite", {
+                 attributes: ["position"],
+ ... (48 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L191-L196` → after: `L147-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L147-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L147-L229) · [Before (L191-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L191-L196)

```diff
-               if (xx._touches.currID !== Ox.pointerId) return;
-               xx._touches.currID = null
-             } var rx = "button" in Ox ? Ox.button + 1 : 1;
-           ux("Mouse" + rx, Hx, xx, Ox)
-         }(xx, Hx, Ox)
-       }
+               let ee = "PO";
+               ke ? ee = "scene-normals" : ie && (ee = "scene-depth"), ke || ie ? setTimeout((() => {
+                 (async function() {
+                   const {
+                     StandardMaterial: ee
+                   } = await Promise.all([Pe.e(278), Pe.e(277), Pe.e(302), Pe.e(303), Pe.e(300), Pe.e(310), Pe.e(309), Pe.e(285)]).then((() => Pe(43273))), {
+                     Color3: Me
+                   } = await Promise.all([Pe.e(278), Pe.e(281)]).then((() => Pe(39666))), Be = [], fe = [];
+                   if (Se.forEach((ee => {
+                       const Me = ee.name.toLowerCase(),
+                         Pe = ee.TY().boundingBox.center,
+                         Ee = Oe.activeCamera.position.subtract(Pe).length();
+                       Me.includes("sky") || Me.includes("background") || Me.includes("environment") || Ee > 1e3 ? fe.push(ee) : Be.push(ee)
+                     })), ke) Be.forEach(((Pe, Be) => {
+                     const fe = Pe.getVerticesData("normal");
+                     if (fe) {
+ ... (67 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L198-L212` → after: `L231-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L231-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L231-L233) · [Before (L198-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L198-L212)

```diff
- 
-     function fx(xx, Hx) {
-       var Ox = Hx.movementX || Hx.mozMovementX || 0,
-         rx = Hx.movementY || Hx.mozMovementY || 0;
-       if (Hx.touches && 0 === (Ox | rx)) {
-         var Kx = function(xx) {
-           Ix(xx);
-           for (let Hx = 0; Hx < xx.changedTouches.length; ++Hx)
-             if (xx.changedTouches[Hx].identifier == ix) {
-               const Ox = xx.changedTouches[Hx],
-                 rx = [Ox.clientX - Dx, Ox.clientY - ox];
-               return Dx = Ox.clientX, ox = Ox.clientY, rx
-             } return console.error(`Did not find touch id ${ix}`), [0, 0]
-         }(Hx);
-         Ox = Kx[0], rx = Kx[1]
+     const Ke = new class {
+       constructor() {
+         this.tools = ge.ALL_DEV_TOOLS
```

#### 11. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L214-L228` → after: `L235-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L235-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L235-L250) · [Before (L214-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L214-L228)

```diff
-       xx.B3.dx += Ox, xx.B3.dy += rx
-     }
- 
-     function Tx(xx, Hx) {
-       Yx(xx, Hx);
-       var Ox = 1;
-       switch (Hx.deltaMode) {
-         case 0:
-           Ox = 1;
-           break;
-         case 1:
-           Ox = 12;
-           break;
-         case 2:
-           Ox = xx.element.clientHeight || window.innerHeight
+       downloadScene(ee, Me) {
+         return Ue(ee, Me)
+       }
+       async setAmbientLightIntensity(ee) {
+         const {
+           Color3: Me
+         } = await Promise.all([Pe.e(278), Pe.e(281)]).then((() => Pe(39666)));
+         (0, Ee.h)().SK.oW().ambientColor = Me.FromArray([ee, ee, ee])
+       }
+       capturePhoto(ee, Me, Pe) {
+         return function(ee, Me, Pe, Be) {
+           return (0, Qe.e)(Fe(ee), Me, Pe, Be)
+         }((0, Ee.h)(), ee, Me, Pe)
+       }
+       snapshotNextFrame() {
+         return (0, Qe.i)(Fe((0, Ee.h)()))
```

#### 12. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L251-L253` → after: `L265-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L265-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L265-L286) · [Before (L251-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L251-L253)

```diff
-     function Wx(xx, Hx) {
-       for (var Ox in xx._modifiersHeldThroughBlur = {}, Px) xx._keyStates[Ox] && (xx._modifiersHeldThroughBlur[Ox] = !0);
-       Hx && Hx.isTrusted && function() {
+     function Qe(ee, Me, Pe) {
+       let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+       const {
+         scale: Qe = 1,
+         type: Fe = "image/png",
+         quality: ge
+       } = Be;
+       return ee.mK() ? Ne ? Promise.reject(new Error("A screenshot is already being taken")) : (Ne = !0, new Promise(((Be, Ue) => {
+         let Ke, ke = 2,
+           ie = null;
+         const de = () => {
+           var Me;
+           Ne = !1, null === (Me = ie) || void 0 === Me || Me(), clearTimeout(Ke);
+           try {
+             ee.restoreSize()
+           } catch (Pe) {
+ ... (6 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L255` → after: `L288-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L288-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L288-L297) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L255)

```diff
-           return window.self !== window.top
+           const Be = function(ee, Me, Pe) {
+             const Be = Math.max(1, ee),
+               Ee = Math.max(1, Me),
+               Ne = Math.min(1, Pe / Math.max(Be, Ee), Math.sqrt(fe / (Be * Ee)));
+             return {
+               width: Math.max(1, Math.floor(Be * Ne)),
+               height: Math.max(1, Math.floor(Ee * Ne))
+             }
+           }(Me, Pe, ee.maxTextureSize);
+           ee.resize(Be.width, Be.height, Qe * Be.width / Math.max(1, Me))
```

#### 14. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L257` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L299) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L257)

```diff
-           return !0
+           return de(), void Ue(me)
```

#### 15. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L259-L268` → after: `L301-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L301-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L301-L330) · [Before (L259-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L259-L268)

```diff
-       }() && (clearTimeout(xx._blurRelease), xx._blurRelease = setTimeout((function() {
-         if (!document.hasFocus())
-           for (var Hx in xx._modifiersHeldThroughBlur = {}, xx._keyStates) xx._keyStates[Hx] && !/^Mouse\d/.test(Hx) && Fx(xx, Hx)
-       }), 0))
-     }
- 
-     function Yx(xx, Hx) {
-       var Ox = xx._modifiersHeldThroughBlur;
-       if (Ox && Hx.isTrusted && document.hasFocus())
-         for (var rx in Ox) delete Ox[rx], xx._keyStates[rx] && rx !== Hx.code && (zx(Hx, rx) || Fx(xx, rx))
+         ie = ee.onFrameDrawn((() => {
+           if (ke--, ke > 0) return;
+           const {
+             canvas: Me
+           } = ee, Pe = {
+             width: Me.width,
+             height: Me.height
+           };
+           try {
+             "toBlob" in Me ? Me.toBlob((ee => {
+               ee ? Be({
+                 blob: ee,
+                 ...Pe
+               }) : Ue(new Error("The canvas gave no image"))
+             }), Fe, ge) : Me.convertToBlob({
+               type: Fe,
+ ... (14 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L271-L278` → after: `L333-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L333-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L333-L344) · [Before (L271-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L271-L278)

```diff
-     function Fx(xx, Hx) {
-       const Ox = {
-           code: Hx,
-           preventDefault: () => {},
-           stopPropagation: () => {}
-         },
-         rx = Kx;
-       Kx = Ox;
+     function Fe(ee) {
+       return ee.mK() ? new Promise(((Me, Pe) => {
+         let Be;
+         const fe = ee.onFrameDrawn((() => {
+           fe(), clearTimeout(Be), createImageBitmap(ee.canvas).then(Me, Pe)
+         }));
+         Be = setTimeout((() => {
+           fe(), Pe(new Error("No frame was drawn to take"))
+         }), Ee)
+       })) : Promise.reject(new Error("No game is drawing"))
+     }
+     async function ge(ee, Me, Pe) {
```

#### 17. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L280-L282` → after: `L346-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L346-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L346-L349) · [Before (L280-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L280-L282)

```diff
-         ux(Hx, !1, xx, Ox)
-       } finally {
-         Kx = rx
+         const fe = await Qe(ee, Me, Pe);
+         (0, Be.d)(fe.blob, `bloxd-screenshot-${fe.width}x${fe.height}-${Date.now()}.png`)
+       } catch (fe) {
+         console.error("Error taking screenshot:", fe)
```

#### 18. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L309` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L353) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L309)

```diff
-   42048: (xx, Hx, Ox) => {
+   39926: (ee, Me, Pe) => {
```

#### 19. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L311` → after: `L355-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L355-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L355-L357) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L311)

```diff
-       d: () => rx
+       d: () => ge,
+       e: () => Qe,
+       f: () => Ne
```

#### 20. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L313-L384` → after: `L359-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L359-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L359-L361) · [Before (L313-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L313-L384)

```diff
-     class rx {
-       constructor() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
-         this.yB = !1, this.xZ = !1, this.KA = 30, this.zB = 0, this.HZ = 100, this.fA = !1, this.fullscreen = !1, this.iW = function(xx) {}, this.iZ = function(xx, Hx, Ox) {}, this.ri = function() {}, this.cW = function() {}, this.uZ = function() {}, this.onFullscreenChanged = fu … [truncated]
-           function(xx) {
-             if ("loading" === document.readyState) {
-               var Hx = () => {
-                 document.removeEventListener("readystatechange", Hx), xx()
-               };
-               document.addEventListener("readystatechange", Hx)
-             } else setTimeout(xx, 0)
-           }((() => {
-             ! function(xx) {
-               var Hx = xx._data,
-                 Ox = Hx.nowObject.now();
- ... (56 more removed lines; see GitHub link above)
+     var Be = Pe(39919),
+       fe = Pe(39929);
+     let Ee = 0;
```

#### 21. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L386-L388` → after: `L363-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L363-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L363-L367) · [Before (L386-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L386-L388)

```diff
-     function Kx() {
-       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
-       this.nowObject = performance || Date, this.pollTime = xx, this.renderAccum = 0, this.lastTickStarted = 0, this.lastFrameStarted = 0, this.lastRenderStarted = 0, this.avgTickTime = 2, this.frameCB = null, this.intervalCB = null, this.intervalID = -1
+     function Ne(ee, Me) {
+       const Pe = ee;
+       Pe._noaFaceGroups = null !== Me && void 0 !== Me ? Me : null, Pe._noaFaceEpoch = -1, Pe._noaFaceMask = -1, Pe._noaFaceCount = -1, Pe._noaFaceMaterial = null;
+       const Be = ee.aJ;
+       Be && 1 === Be.length && (Be[0].indexStart = 0, Be[0].indexCount = ee.getTotalIndices())
```

#### 22. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L393-L408` → after: `L370-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L370-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L370-L377) · [Before (L393-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L393-L408)

```diff
-     function Jx(xx) {
-       for (var Hx = xx._data, Ox = 1e3 / xx.KA, rx = Hx.nowObject.now() + cx, Kx = 0; Hx.nowObject.now() >= Hx.lastTickStarted + Ox && Hx.nowObject.now() < rx && ++Kx <= hx;) xx.iW(Ox), Hx.lastTickStarted += Ox;
-       var Jx = 5 * (Ox + 5),
-         tx = Hx.nowObject.now();
-       if (tx - Hx.lastTickStarted > Jx)
-         for (; tx >= Hx.lastTickStarted + Ox;) Hx.lastTickStarted += Ox
-     }
-   },
-   41366: (xx, Hx, Ox) => {
-     function rx(xx, Hx, Ox, rx, Kx) {
-       var hx = {};
-       return Object.keys(rx).forEach((function(xx) {
-         hx[xx] = rx[xx]
-       })), hx.enumerable = !!hx.enumerable, hx.configurable = !!hx.configurable, ("value" in hx || hx.initializer) && (hx.writable = !0), hx = Ox.slice().reverse().reduce((function(Ox, rx) {
-         return rx(xx, Hx, Ox) || Ox
-       }), hx), Kx && void 0 !== hx.initializer && (hx.value = hx.initializer ? hx.initializer.call(Kx) : void 0, hx.initializer = void 0), void 0 === hx.initializer && (Object.defineProperty(xx, Hx, hx), hx = null), hx
+     function Qe(ee, Me) {
+       if (Me) {
+         Ee++;
+         for (const Me of ee) {
+           const ee = Me._noaFaceGroups;
+           ee && Ne(Me, ee)
+         }
+       } else Ee = Math.max(0, Ee - 1)
```

#### 23. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L410-L421` → after: `L379-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L379-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L379-L388) · [Before (L410-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L410-L421)

```diff
-     Ox.d(Hx, {
-       d: () => rx
-     })
-   },
-   41364: (xx, Hx, Ox) => {
-     function rx(xx, Hx, Ox, rx) {
-       Ox && Object.defineProperty(xx, Hx, {
-         enumerable: Ox.enumerable,
-         configurable: Ox.configurable,
-         writable: Ox.writable,
-         value: Ox.initializer ? Ox.initializer.call(rx) : void 0
-       })
+ 
+     function Fe(ee, Me, Pe) {
+       let fe = -1,
+         Ee = 0;
+       for (let Ne = 0; Ne < Be.f; Ne++) {
+         const Pe = ee[Ne],
+           Qe = ee[Ne + 1];
+         Qe > Pe && Me & 1 << Be.c[Ne] && (fe < 0 && (fe = Pe), Ee = Qe)
+       }
+       return fe < 0 ? (Pe[0] = 0, Pe[1] = 0, 0) : (Pe[0] = fe, Pe[1] = Ee - fe, Ee - fe)
```

#### 24. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L436-L449` → after: `L391-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L391-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L391-L409) · [Before (L436-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L436-L449)

```diff
-       static DeepCopy(xx, Hx, Ox, hx) {
-         let cx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const Jx = function(xx) {
-           const Hx = [];
-           do {
-             const Ox = Object.getOwnPropertyNames(xx);
-             for (const xx of Ox) - 1 === Hx.indexOf(xx) && Hx.push(xx)
-           } while (xx = Object.getPrototypeOf(xx));
-           return Hx
-         }(xx);
-         for (const Sx of Jx) {
-           if ("_" === Sx[0] && (!hx || -1 === hx.indexOf(Sx))) continue;
-           if (Sx.endsWith("Observable")) continue;
-           if (Ox && -1 !== Ox.indexOf(Sx)) continue;
+       constructor(ee, Me) {
+         this.UK = ee, this.engine = Me, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
+       }
+       apply(ee, Me) {
+         if (!Me) return;
+         const Pe = Me.getProjectionMatrix().m,
+           Ne = 0 === Ee && 0 === Pe[15],
+           Qe = Me.globalPosition,
+           {
+             engine: ge
+           } = this,
+           Ue = Ne ? (0, fe.b)(Pe, ge.getRenderWidth(), ge.getRenderHeight()) : 0;
+         Qe.x === this.eyeX && Qe.y === this.eyeY && Qe.z === this.eyeZ && Ue === this.focalPx && Ne === this.culling || (this.epoch++, this.eyeX = Qe.x, this.eyeY = Qe.y, this.eyeZ = Qe.z, this.focalPx = Ue, this.culling = Ne);
+         const {
+           epoch: Ke,
+           range: ke
+ ... (3 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L451-L464` → after: `L411-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L411-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L411-L432) · [Before (L451-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L451-L464)

```diff
-             Dx = typeof Jx;
-           if ("function" !== Dx) try {
-             if ("object" === Dx)
-               if (Jx instanceof Uint8Array) Hx[Sx] = Uint8Array.from(Jx);
-               else if (Jx instanceof Array) {
-               if (Hx[Sx] = [], Jx.length > 0)
-                 if ("object" == typeof Jx[0])
-                   for (let xx = 0; xx < Jx.length; xx++) {
-                     const Ox = Kx(Jx[xx], Hx, cx); - 1 === Hx[Sx].indexOf(Ox) && Hx[Sx].push(Ox)
-                   } else Hx[Sx] = Jx.slice(0)
-             } else Hx[Sx] = Kx(Jx, Hx, cx);
-             else Hx[Sx] = Jx
-           } catch (tx) {
-             rx.d.Warn(tx.message)
+             Me = ee._noaFaceGroups;
+           if (Me && (ee._noaFaceEpoch !== Ke || ee._noaFaceMaterial !== ee.material)) {
+             ee._noaFaceEpoch = Ke, ee._noaFaceMaterial = ee.material;
+             const Pe = ee.aJ,
+               Ee = Pe && 1 === Pe.length ? Pe[0] : null;
+             let ge = -1;
+             if (Ne && Ee && (0, Be.s)(ee.material)) {
+               const Pe = ee.position,
+                 Be = Qe.x - Pe.x,
+                 Ee = Qe.y - Pe.y,
+                 Ne = Qe.z - Pe.z,
+                 Fe = Be - ie,
+                 Ke = Ee - ie,
+                 ke = Ne - ie,
+                 me = Math.sqrt(Fe * Fe + Ke * Ke + ke * ke) + de;
+               ge = (0, fe.i)(Me, Be, Ee, Ne, (0, fe.f)(me, Ue))
+ ... (6 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L470` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L440) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L470)

```diff
-   41099: (xx, Hx, Ox) => {
+   39907: (ee, Me, Pe) => {
```

#### 27. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L473-L475` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L443) · [Before (L473-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L473-L475)

```diff
-       d: () => hx,
-       g: () => cx,
-       j: () => Jx
+       f: () => Qe
```

#### 28. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L477-L489` → after: `L445-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L445-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L445-L450) · [Before (L477-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L477-L489)

```diff
-     var rx = Ox(39555);
-     class Kx {
-       constructor(xx, Hx, Ox) {
-         this.gradient = xx, this.color1 = Hx, this.color2 = Ox
-       }
-       getColorToRef(xx) {
-         this.color2 ? rx.g.LerpToRef(this.color1, this.color2, Math.random(), xx) : xx.xR(this.color1)
-       }
-     }
-     class hx {
-       constructor(xx, Hx) {
-         this.gradient = xx, this.color = Hx
-       }
+     const Be = new WeakSet;
+     let fe = 0;
+     const Ee = new Set;
+ 
+     function Ne(ee, Me) {
+       ee._data = Me
```

#### 29. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L491-L497` → after: `L452-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L452-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L452-L455) · [Before (L491-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L491-L497)

```diff
-     class cx {
-       constructor(xx, Hx, Ox) {
-         this.gradient = xx, this.factor1 = Hx, this.factor2 = Ox
-       }
-       getFactor() {
-         return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
-       }
+ 
+     function Qe(ee) {
+       var Me, Pe;
+       (null !== (Me = null === (Pe = ee.getBuffer()) || void 0 === Pe ? void 0 : Pe.TK) && void 0 !== Me ? Me : 0) > 0 && (Be.add(ee), 0 === fe ? Ne(ee, null) : Ee.add(ee))
```

#### 30. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L499-L506` → after: `L457-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L457-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L457-L468) · [Before (L499-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L499-L506)

```diff
-     class Jx {
-       static GetCurrentGradient(xx, Hx, Ox) {
-         if (Hx[0].gradient > xx) return void Ox(Hx[0], Hx[0], 1);
-         for (let Kx = 0; Kx < Hx.length - 1; Kx++) {
-           const rx = Hx[Kx],
-             hx = Hx[Kx + 1];
-           if (xx >= rx.gradient && xx <= hx.gradient) {
-             return void Ox(rx, hx, (xx - rx.gradient) / (hx.gradient - rx.gradient))
+ 
+     function Fe(ee) {
+       fe++;
+       for (const Pe of function(ee) {
+           const Me = new Set;
+           for (const fe of ee) {
+             const ee = fe.geometry;
+             for (const fe of Object.values(null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.getVertexBuffers()) && void 0 !== Pe ? Pe : {})) {
+               var Pe;
+               const ee = fe.getWrapperBuffer();
+               Be.has(ee) && Me.add(ee)
+             }
```

#### 31. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L513-L569` → after: `L480-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L480-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L480-L486) · [Before (L513-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L513-L569)

```diff
-   },
-   41066: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => rx
-     });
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
- ... (41 more removed lines; see GitHub link above)
+ 
+     function ge(ee) {
+       const Me = ee.getBuffer();
+       if (!Me || !(Me.TK > 0)) return;
+       const Pe = ee._engine,
+         Be = new Uint8Array(Me.TK);
+       Pe.bindArrayBuffer(Me), Pe._gl.getBufferSubData(Pe._gl.ARRAY_BUFFER, 0, Be), Pe._resetVertexBufferBinding(), Ne(ee, Be)
```

#### 32. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L585` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L489) · [Before (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L585)

```diff
-   41106: (xx, Hx, Ox) => {
+   39919: (ee, Me, Pe) => {
```

#### 33. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L587` → after: `L491-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L491-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L491-L497) · [Before (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L587)

```diff
-       e: () => cx
+       c: () => Ne,
+       f: () => Ee,
+       h: () => Fe,
+       i: () => Be,
+       m: () => Qe,
+       q: () => fe,
+       s: () => ge
```

#### 34. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L589-L632` → after: `L499-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L499-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L499-L513) · [Before (L589-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L589-L632)

```diff
-     var rx = Ox(39428),
-       Kx = Ox(39472),
-       hx = Ox(41062);
-     class cx {
-       constructor() {
-         this.direction1 = new rx.n(0, 1, 0), this.direction2 = new rx.n(0, 1, 0), this.minEmitBox = new rx.n(-.5, -.5, -.5), this.maxEmitBox = new rx.n(.5, .5, .5)
-       }
-       startDirectionFunction(xx, Hx, Ox, hx) {
-         const cx = (0, Kx.RandomRange)(this.direction1.x, this.direction2.x),
-           Jx = (0, Kx.RandomRange)(this.direction1.y, this.direction2.y),
-           tx = (0, Kx.RandomRange)(this.direction1.z, this.direction2.z);
-         if (hx) return Hx.x = cx, Hx.y = Jx, void(Hx.z = tx);
-         rx.n.TransformNormalFromFloatsToRef(cx, Jx, tx, xx, Hx)
-       }
-       startPositionFunction(xx, Hx, Ox, hx) {
-         const cx = (0, Kx.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
- ... (28 more removed lines; see GitHub link above)
+     const Be = 6,
+       fe = [0, 2, 4, 1, 3, 5, 0, 2],
+       Ee = 6,
+       Ne = [1, 0, 3, 2, 5, 4];
+     for (let Ue = Ee; Ue < fe.length; Ue++)
+       if (fe[Ue] !== fe[Ue - Ee]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
+     const Qe = fe.length + 1,
+       Fe = (() => {
+         const ee = [];
+         for (let Me = 0; Me < Ee; Me++) ee[fe[Me]] = Me;
+         return ee
+       })();
+ 
+     function ge(ee) {
+       return !!ee && ee.backFaceCulling && (0 === ee.transparencyMode || 1 === ee.transparencyMode)
```

#### 35. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L635` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L516) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L635)

```diff
-   41055: (xx, Hx, Ox) => {
+   39929: (ee, Me, Pe) => {
```

#### 36. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L637-L638` → after: `L518-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L518-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L518-L522) · [Before (L637-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L637-L638)

```diff
-       e: () => Jx,
-       h: () => cx
+       b: () => Qe,
+       f: () => Fe,
+       g: () => Ue,
+       i: () => ge,
+       l: () => de
```

#### 37. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L640-L688` → after: `L524-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L524-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L524-L531) · [Before (L640-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L640-L688)

```diff
-     var rx = Ox(39428),
-       Kx = Ox(39472),
-       hx = Ox(41062);
-     class cx {
-       constructor() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-           Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         this.radius = xx, this.height = Hx, this.radiusRange = Ox, this.directionRandomizer = Kx, this._tempVector = rx.n.Zero()
-       }
-       startDirectionFunction(xx, Hx, Ox, hx, cx) {
-         Ox.position.subtractToRef(xx.getTranslation(), this._tempVector), this._tempVector.normalize(), rx.n.TransformNormalToRef(this._tempVector, cx, this._tempVector);
-         const Jx = (0, Kx.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
-         let tx = Math.atan2(this._tempVector.x, this._tempVector.z);
-         tx += (0, Kx.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = Jx, this._tempVector.x = Math.sin(tx), this._tempVector.z = Math.cos(tx), this._tempVector.normalize(), hx ? Hx.xR(this._tempVector) : rx.n.TransformNormalFromFloatsToRef … [truncated]
- ... (33 more removed lines; see GitHub link above)
+     var Be = Pe(39919);
+     const fe = 1 / 16,
+       Ee = 1 / 64,
+       Ne = 2048;
+     Be.i;
+ 
+     function Qe(ee, Me, Pe) {
+       return Math.min(Math.abs(ee[0] * Me), Math.abs(ee[5] * Pe)) / 2
```

#### 38. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L690-L727` → after: `L533-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L533-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L533-L535) · [Before (L690-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L690-L727)

```diff
-     class Jx extends cx {
-       constructor() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-           Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new rx.n(0, 1, 0),
-           hx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new rx.n(0, 1, 0);
-         super(xx, Hx, Ox), this.direction1 = Kx, this.direction2 = hx
-       }
-       startDirectionFunction(xx, Hx, Ox, hx) {
-         const cx = (0, Kx.RandomRange)(this.direction1.x, this.direction2.x),
-           Jx = (0, Kx.RandomRange)(this.direction1.y, this.direction2.y),
-           tx = (0, Kx.RandomRange)(this.direction1.z, this.direction2.z);
-         hx ? Hx.BHx(cx, Jx, tx) : rx.n.TransformNormalFromFloatsToRef(cx, Jx, tx, xx, Hx)
-       }
-       clone() {
- ... (22 more removed lines; see GitHub link above)
+ 
+     function Fe(ee, Me) {
+       return fe + Ee * ee * ee / Me
```

#### 39. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L729-L776` → after: `L537-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L537-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L537-L557) · [Before (L729-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L729-L776)

```diff
-   },
-   41176: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => ox
-     });
-     const rx = .5 * (Math.sqrt(3) - 1),
-       Kx = (3 - Math.sqrt(3)) / 6,
-       hx = 1 / 3,
-       cx = 1 / 6,
-       Jx = (Math.sqrt(5) - 1) / 4,
-       tx = (5 - Math.sqrt(5)) / 20,
-       Sx = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
-       Dx = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0,  … [truncated]
-     const ox = class {
-       constructor() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
- ... (32 more removed lines; see GitHub link above)
+ 
+     function ge(ee, Me, Pe, fe, Ee) {
+       const Ne = Be.m;
+       return Ue(ee[Ne], ee[Ne + 1], ee[Ne + 2], ee[Ne + 3], ee[Ne + 4], ee[Ne + 5], Me, Pe, fe, Ee)
+     }
+ 
+     function Ue(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge) {
+       return (Ne <= ee - ge ? 0 : 1) | (Ne >= Me + ge ? 0 : 2) | (Qe <= Pe - ge ? 0 : 4) | (Qe >= Be + ge ? 0 : 8) | (Fe <= fe - ge ? 0 : 16) | (Fe >= Ee + ge ? 0 : 32)
+     }
+     const Ke = (() => {
+         const ee = [];
+         for (let Me = 0; Me < Be.q.length; Me++) {
+           let Pe = 0;
+           for (let fe = Me + 1; fe <= Be.q.length; fe++) {
+             const Ee = 1 << Be.q[fe - 1];
+             if (Pe & Ee) break;
+ ... (5 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L857-L952` → after: `L560-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L560-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/283.js#L560-L603) · [Before (L857-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/283.js#L857-L952)

```diff
-         let Ux = .6 - bx * bx - Mx * Mx - Qx * Qx;
-         if (Ux < 0) Dx = 0;
-         else {
-           const xx = 3 * rx[lx + Wx + Kx[ex + Yx + Kx[px + Fx]]];
-           Ux *= Ux, Dx = Ux * Ux * (Sx[xx] * bx + Sx[xx + 1] * Mx + Sx[xx + 2] * Qx)
-         }
-         let qx = .6 - mx * mx - sx * sx - nx * nx;
-         if (qx < 0) ox = 0;
-         else {
-           const xx = 3 * rx[lx + 1 + Kx[ex + 1 + Kx[px + 1]]];
-           qx *= qx, ox = qx * qx * (Sx[xx] * mx + Sx[xx + 1] * sx + Sx[xx + 2] * nx)
-         }
-         return 32 * (Jx + tx + Dx + ox)
-       }
-       noise4D(xx, Hx, Ox, rx) {
-         const Kx = this.perm;
- ... (80 more removed lines; see GitHub link above)
+         return ee
+       })(),
+       ke = [];
+ 
+     function ie(ee, Me) {
+       const Pe = Be.h[Me];
+       return ee[Pe + 1] - ee[Pe]
+     }
+ 
+     function de(ee, Me, Pe) {
+       let fe = 0;
+       for (let Ne = 0; Ne < Be.i; Ne++) ie(ee, Ne) > 0 && (fe |= 1 << Ne);
+       if (0 === (Me &= fe)) return 0;
+       if (Me === fe) return Pe[0] = 0, Pe[1] = ee[Be.f], 1;
+       let Ee = null,
+         Qe = 1 / 0;
+ ... (28 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/284.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/284.js` (93 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887)

#### 1. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L2)

```diff
- export const ids = [284];
+ export const ids = [284, 285];
```

#### 2. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L4)

```diff
-   54962: (xx, Hx, Ox) => {
+   43260: (ee, Me, Pe) => {
```

#### 3. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L6` → after: `L6-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L6-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L6-L100) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L6)

```diff
-       b: () => hx
+       c: () => Ue,
+       d: () => ke
+     });
+     var Be = Pe(43010),
+       fe = Pe(43017),
+       Ee = Pe(39549),
+       Ne = Pe(39674),
+       Qe = Pe(43268),
+       Fe = Pe(43225),
+       ge = Pe(39593);
+     let Ue = (() => {
+         var ee;
+         let Me, Pe, Fe = Qe.e,
+           ge = [],
+           Ue = [],
+           Ke = [],
+ ... (79 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L8-L9` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L102) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L8-L9)

```diff
-     var rx = Ox(42867),
-       Kx = Ox(54967);
+     var Be = Pe(40253);
```

#### 5. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L11-L13` → after: `L104-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L104-L107) · [Before (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L11-L13)

```diff
-       constructor(xx, Hx) {
-         let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
-         this.maxDepth = Ox, this.vJx = [], this._maxBlockCapacity = Hx || 64, this._selectionContent = new rx.e(1024), this._creationFunc = xx
+       static GetPlanes(ee) {
+         const Me = [];
+         for (let Pe = 0; Pe < 6; Pe++) Me.push(new Be.d(0, 0, 0, 0));
+         return fe.GetPlanesToRef(ee, Me), Me
```

#### 6. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L15-L16` → after: `L109-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L109-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L109-L111) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L15-L16)

```diff
-       update(xx, Hx, Ox) {
-         Kx.c._CreateBlocks(xx, Hx, Ox, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
+       static GetNearPlaneToRef(ee, Me) {
+         const Pe = ee.m;
+         Me.normal.x = Pe[3] + Pe[2], Me.normal.y = Pe[7] + Pe[6], Me.normal.z = Pe[11] + Pe[10], Me.d = Pe[15] + Pe[14], Me.normalize()
```

#### 7. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L18-L21` → after: `L113-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L113-L115) · [Before (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L18-L21)

```diff
-       Khx(xx) {
-         for (let Hx = 0; Hx < this.blocks.length; Hx++) {
-           this.blocks[Hx].addEntry(xx)
-         }
+       static GetFarPlaneToRef(ee, Me) {
+         const Pe = ee.m;
+         Me.normal.x = Pe[3] - Pe[2], Me.normal.y = Pe[7] - Pe[6], Me.normal.z = Pe[11] - Pe[10], Me.d = Pe[15] - Pe[14], Me.normalize()
```

#### 8. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L23-L26` → after: `L117-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L117-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L117-L119) · [Before (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L23-L26)

```diff
-       JV(xx) {
-         for (let Hx = 0; Hx < this.blocks.length; Hx++) {
-           this.blocks[Hx].removeEntry(xx)
-         }
+       static GetLeftPlaneToRef(ee, Me) {
+         const Pe = ee.m;
+         Me.normal.x = Pe[3] + Pe[0], Me.normal.y = Pe[7] + Pe[4], Me.normal.z = Pe[11] + Pe[8], Me.d = Pe[15] + Pe[12], Me.normalize()
```

#### 9. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L28-L33` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L121-L123) · [Before (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L28-L33)

```diff
-       select(xx, Hx) {
-         this._selectionContent.reset();
-         for (let Ox = 0; Ox < this.blocks.length; Ox++) {
-           this.blocks[Ox].select(xx, this._selectionContent, Hx)
-         }
-         return Hx ? this._selectionContent.concat(this.vJx) : this._selectionContent.concatWithNoDuplicate(this.vJx), this._selectionContent
+       static GetRightPlaneToRef(ee, Me) {
+         const Pe = ee.m;
+         Me.normal.x = Pe[3] - Pe[0], Me.normal.y = Pe[7] - Pe[4], Me.normal.z = Pe[11] - Pe[8], Me.d = Pe[15] - Pe[12], Me.normalize()
```

#### 10. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L35-L40` → after: `L125-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L125-L127) · [Before (L35-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L35-L40)

```diff
-       intersects(xx, Hx, Ox) {
-         this._selectionContent.reset();
-         for (let rx = 0; rx < this.blocks.length; rx++) {
-           this.blocks[rx].intersects(xx, Hx, this._selectionContent, Ox)
-         }
-         return Ox ? this._selectionContent.concat(this.vJx) : this._selectionContent.concatWithNoDuplicate(this.vJx), this._selectionContent
+       static GetTopPlaneToRef(ee, Me) {
+         const Pe = ee.m;
+         Me.normal.x = Pe[3] - Pe[1], Me.normal.y = Pe[7] - Pe[5], Me.normal.z = Pe[11] - Pe[9], Me.d = Pe[15] - Pe[13], Me.normalize()
```

#### 11. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L42-L47` → after: `L129-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L129-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L129-L139) · [Before (L42-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L42-L47)

```diff
-       intersectsRay(xx) {
-         this._selectionContent.reset();
-         for (let Hx = 0; Hx < this.blocks.length; Hx++) {
-           this.blocks[Hx].intersectsRay(xx, this._selectionContent)
-         }
-         return this._selectionContent.concatWithNoDuplicate(this.vJx), this._selectionContent
+       static GetBottomPlaneToRef(ee, Me) {
+         const Pe = ee.m;
+         Me.normal.x = Pe[3] + Pe[1], Me.normal.y = Pe[7] + Pe[5], Me.normal.z = Pe[11] + Pe[9], Me.d = Pe[15] + Pe[13], Me.normalize()
+       }
+       static GetPlanesToRef(ee, Me) {
+         fe.GetNearPlaneToRef(ee, Me[0]), fe.GetFarPlaneToRef(ee, Me[1]), fe.GetLeftPlaneToRef(ee, Me[2]), fe.GetRightPlaneToRef(ee, Me[3]), fe.GetTopPlaneToRef(ee, Me[4]), fe.GetBottomPlaneToRef(ee, Me[5])
+       }
+       static IsPointInFrustum(ee, Me) {
+         for (let Pe = 0; Pe < 6; Pe++)
+           if (Me[Pe].dotCoordinate(ee) < 0) return !1;
+         return !0
```

#### 12. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L57` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L143) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L57)

```diff
-   54967: (xx, Hx, Ox) => {
+   40253: (ee, Me, Pe) => {
```

#### 13. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L59` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L145) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L59)

```diff
-       c: () => hx
+       d: () => fe
```

#### 14. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L61-L62` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L147) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L61-L62)

```diff
-     var rx = Ox(39428),
-       Kx = Ox(43064);
+     var Be = Pe(39549);
```

#### 15. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L64-L65` → after: `L149-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L149-L150) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L64-L65)

```diff
-       constructor(xx, Hx, Ox, rx, Kx, hx) {
-         this.entries = [], this.xtx = new Array, this._capacity = Ox, this._depth = rx, this._maxDepth = Kx, this._creationFunc = hx, this._minPoint = xx, this._maxPoint = Hx, this.xtx.push(xx.clone()), this.xtx.push(Hx.clone()), this.xtx.push(xx.clone()), this.xtx[2].x = Hx.x, t … [truncated]
+       constructor(ee, Me, Pe, fe) {
+         this.normal = new Be.v(ee, Me, Pe), this.d = fe
```

#### 16. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L67-L68` → after: `L152-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L152-L153) · [Before (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L67-L68)

```diff
-       get ji() {
-         return this._capacity
+       GEe() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
```

#### 17. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L70-L71` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L155-L156) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L70-L71)

```diff
-       get wJx() {
-         return this._minPoint
+       clone() {
+         return new fe(this.normal.x, this.normal.y, this.normal.z, this.d)
```

#### 18. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L73-L74` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L158-L159) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L73-L74)

```diff
-       get VJx() {
-         return this._maxPoint
+       getClassName() {
+         return "Plane"
```

#### 19. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L76-L80` → after: `L161-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L161-L163) · [Before (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L76-L80)

```diff
-       addEntry(xx) {
-         if (this.blocks)
-           for (let Hx = 0; Hx < this.blocks.length; Hx++) {
-             this.blocks[Hx].addEntry(xx)
-           } else this._creationFunc(xx, this), this.entries.length > this.ji && this._depth < this._maxDepth && this.createInnerBlocks()
+       getHashCode() {
+         let ee = this.normal.getHashCode();
+         return ee = 397 * ee ^ this.d, ee
```

#### 20. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L82-L90` → after: `L165-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L165-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L165-L199) · [Before (L82-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L82-L90)

```diff
-       removeEntry(xx) {
-         if (this.blocks) {
-           for (let Hx = 0; Hx < this.blocks.length; Hx++) {
-             this.blocks[Hx].removeEntry(xx)
-           }
-           return
-         }
-         const Hx = this.entries.indexOf(xx);
-         Hx > -1 && this.entries.splice(Hx, 1)
+       normalize() {
+         const ee = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
+         let Me = 0;
+         return 0 !== ee && (Me = 1 / ee), this.normal.x *= Me, this.normal.y *= Me, this.normal.z *= Me, this.d *= Me, this
+       }
+       transform(ee) {
+         const Me = fe._TmpMatrix;
+         ee.invertToRef(Me);
+         const Pe = Me.m,
+           Be = this.normal.x,
+           Ee = this.normal.y,
+           Ne = this.normal.z,
+           Qe = this.d,
+           Fe = Be * Pe[0] + Ee * Pe[1] + Ne * Pe[2] + Qe * Pe[3],
+           ge = Be * Pe[4] + Ee * Pe[5] + Ne * Pe[6] + Qe * Pe[7],
+           Ue = Be * Pe[8] + Ee * Pe[9] + Ne * Pe[10] + Qe * Pe[11],
+ ... (19 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L92-L96` → after: `L201-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L201-L202) · [Before (L92-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L92-L96)

```diff
-       addEntries(xx) {
-         for (let Hx = 0; Hx < xx.length; Hx++) {
-           const Ox = xx[Hx];
-           this.addEntry(Ox)
-         }
+       isFrontFacingTo(ee, Me) {
+         return Be.v.Dot(this.normal, ee) <= Me
```

#### 22. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L98-L107` → after: `L204-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L204-L205) · [Before (L98-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L98-L107)

```diff
-       select(xx, Hx, Ox) {
-         if (Kx.d.IsInFrustum(this.xtx, xx)) {
-           if (this.blocks) {
-             for (let rx = 0; rx < this.blocks.length; rx++) {
-               this.blocks[rx].select(xx, Hx, Ox)
-             }
-             return
-           }
-           Ox ? Hx.concat(this.entries) : Hx.concatWithNoDuplicate(this.entries)
-         }
+       signedDistanceTo(ee) {
+         return Be.v.Dot(ee, this.normal) + this.d
```

#### 23. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L109-L118` → after: `L207-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L207-L208) · [Before (L109-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L109-L118)

```diff
-       intersects(xx, Hx, Ox, rx) {
-         if (Kx.d.IntersectsSphere(this._minPoint, this._maxPoint, xx, Hx)) {
-           if (this.blocks) {
-             for (let Kx = 0; Kx < this.blocks.length; Kx++) {
-               this.blocks[Kx].intersects(xx, Hx, Ox, rx)
-             }
-             return
-           }
-           rx ? Ox.concat(this.entries) : Ox.concatWithNoDuplicate(this.entries)
-         }
+       static FromArray(ee) {
+         return new fe(ee[0], ee[1], ee[2], ee[3])
```

#### 24. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L120-L129` → after: `L210-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L210-L212) · [Before (L120-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L120-L129)

```diff
-       intersectsRay(xx, Hx) {
-         if (xx.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
-           if (this.blocks) {
-             for (let Ox = 0; Ox < this.blocks.length; Ox++) {
-               this.blocks[Ox].intersectsRay(xx, Hx)
-             }
-             return
-           }
-           Hx.concatWithNoDuplicate(this.entries)
-         }
+       static FromPoints(ee, Me, Pe) {
+         const Be = new fe(0, 0, 0, 0);
+         return Be.copyFromPoints(ee, Me, Pe), Be
```

#### 25. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L131-L132` → after: `L214-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L214-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L214-L216) · [Before (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L131-L132)

```diff
-       createInnerBlocks() {
-         hx._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
+       static FromPositionAndNormal(ee, Me) {
+         const Pe = new fe(0, 0, 0, 0);
+         return this.FromPositionAndNormalToRef(ee, Me, Pe)
```

#### 26. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L134-L144` → after: `L218-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L218-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L218-L223) · [Before (L134-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L134-L144)

```diff
-       static _CreateBlocks(xx, Hx, Ox, Kx, cx, Jx, tx, Sx) {
-         tx.blocks = new Array;
-         const Dx = new rx.n((Hx.x - xx.x) / 2, (Hx.y - xx.y) / 2, (Hx.z - xx.z) / 2);
-         for (let rx = 0; rx < 2; rx++)
-           for (let Hx = 0; Hx < 2; Hx++)
-             for (let ox = 0; ox < 2; ox++) {
-               const ix = xx.add(Dx.multiplyByFloats(rx, Hx, ox)),
-                 Xx = xx.add(Dx.multiplyByFloats(rx + 1, Hx + 1, ox + 1)),
-                 Ix = new hx(ix, Xx, Kx, cx + 1, Jx, Sx);
-               Ix.addEntries(Ox), tx.blocks.push(Ix)
-             }
+       static FromPositionAndNormalToRef(ee, Me, Pe) {
+         return Pe.normal.tV(Me), Pe.normal.normalize(), Pe.d = -ee.dot(Pe.normal), Pe
+       }
+       static SignedDistanceToPlaneFromPositionAndNormal(ee, Me, Pe) {
+         const fe = -(Me.x * ee.x + Me.y * ee.y + Me.z * ee.z);
+         return Be.v.Dot(Pe, Me) + fe
```

#### 27. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L148` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L228) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L148)

```diff
-   54974: (xx, Hx, Ox) => {
+   40608: (ee, Me, Pe) => {
```

#### 28. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L150` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L230) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L150)

```diff
-       e: () => Dx
+       b: () => Be
```

#### 29. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L160-L172` → after: `L233-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L233-L234) · [Before (L160-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L160-L172)

```diff
-       constructor(xx) {
-         this.name = Jx.b.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new cx.D(Kx.n.Zero(), new Kx.n(1, 1, 1)), (xx = xx || tx.c.LastCreatedScene) && (this.oN = xx, this.oN.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.oN.getActiveSubMeshCandidat … [truncated]
-       }
-       register() {
-         this.oN.onMeshRemovedObservable.add((xx => {
-           const Hx = this.oN.selectionOctree;
-           if (void 0 !== Hx && null !== Hx) {
-             const Ox = Hx.vJx.indexOf(xx); - 1 !== Ox && Hx.vJx.splice(Ox, 1)
-           }
-         })), this.oN.onMeshImportedObservable.add((xx => {
-           const Hx = this.oN.selectionOctree;
-           void 0 !== Hx && null !== Hx && Hx.Khx(xx)
-         }))
+       constructor(ee, Me, Pe, Be) {
+         this.x = ee, this.y = Me, this.width = Pe, this.height = Be
```

#### 30. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L174-L175` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L236-L237) · [Before (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L174-L175)

```diff
-       getActiveMeshCandidates() {
-         return this.oN.ttx?.select(this.oN.frustumPlanes) || this.oN._getDefaultMeshCandidates()
+       toGlobal(ee, Me) {
+         return new Be(this.x * ee, this.y * Me, this.width * ee, this.height * Me)
```

#### 31. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L177-L181` → after: `L239-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L239-L240) · [Before (L177-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L177-L181)

```diff
-       getActiveSubMeshCandidates(xx) {
-         if (xx._submeshesOctree && xx.useOctreeForRenderingSelection) {
-           return xx._submeshesOctree.select(this.oN.frustumPlanes)
-         }
-         return this.oN._getDefaultSubMeshCandidates(xx)
+       toGlobalToRef(ee, Me, Pe) {
+         return Pe.x = this.x * ee, Pe.y = this.y * Me, Pe.width = this.width * ee, Pe.height = this.height * Me, this
```

#### 32. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L183-L188` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L242-L243) · [Before (L183-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L183-L188)

```diff
-       getIntersectingSubMeshCandidates(xx, Hx) {
-         if (xx._submeshesOctree && xx.useOctreeForPicking) {
-           cx.D.TransformToRef(Hx, xx.getWorldMatrix(), this._tempRay);
-           return xx._submeshesOctree.intersectsRay(this._tempRay)
-         }
-         return this.oN._getDefaultSubMeshCandidates(xx)
+       clone() {
+         return new Be(this.x, this.y, this.width, this.height)
```

#### 33. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L190-L193` → after: `L245-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L245-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L245-L285) · [Before (L190-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L190-L193)

```diff
-       getCollidingSubMeshCandidates(xx, Hx) {
-         if (xx._submeshesOctree && xx.useOctreeForCollisions) {
-           const Ox = Hx._velocityWorldLength + Math.max(Hx._radius.x, Hx._radius.y, Hx._radius.z);
-           return xx._submeshesOctree.intersects(Hx._basePointWorld, Ox)
+     }
+   },
+   41285: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Ee
+     });
+     var Be = Pe(41287);
+     const fe = (ee, Me, Pe) => ee ? ee.getClassName && "Mesh" === ee.getClassName() ? null : !ee.getClassName || "SubMesh" !== ee.getClassName() && "PhysicsBody" !== ee.getClassName() ? ee.clone ? ee.clone() : Array.isArray(ee) ? ee.slice() : Pe && "object" === typeof ee ? {
+       ...ee
+     } : null : ee.clone(Me) : null;
+     class Ee {
+       static DeepCopy(ee, Me, Pe, Ee) {
+         let Ne = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const Qe = function(ee) {
+           const Me = [];
+           do {
+ ... (25 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L200-L221` → after: `L289-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L289-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L289-L298) · [Before (L200-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L200-L221)

```diff
-     let ox = !1;
-     ox || (ox = !0, rx.i.prototype.createOrUpdateSelectionOctree = function() {
-       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
-         Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
-         Ox = this._getComponent(Jx.b.NAME_OCTREE);
-       Ox || (Ox = new Dx(this), this.gKx(Ox)), this.ttx || (this.ttx = new Sx.b(Sx.b.CreationFuncForMeshes, xx, Hx));
-       const rx = this.getWorldExtends();
-       return this.ttx.update(rx.min, rx.max, this.meshes), this.ttx
-     }, Object.defineProperty(rx.i.prototype, "selectionOctree", {
-       get: function() {
-         return this.ttx
-       },
-       enumerable: !0,
-       configurable: !0
-     }), hx.e.prototype.createOrUpdateSubmeshesOctree = function() {
-       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
- ... (6 more removed lines; see GitHub link above)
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
```

#### 35. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L224` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L301) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L224)

```diff
-   54914: (xx, Hx, Ox) => {
+   41287: (ee, Me, Pe) => {
```

#### 36. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L226-L235` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L303) · [Before (L226-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L226-L235)

```diff
-       A: () => Yx,
-       D: () => ox,
-       c: () => bx,
-       g: () => jx,
-       h: () => Ix,
-       l: () => Xx,
-       n: () => dx,
-       r: () => ux,
-       v: () => Wx,
-       y: () => Fx
+       d: () => Be
```

#### 37. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L249-L251` → after: `L425-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L425-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L425-L445) · [Before (L249-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L249-L251)

```diff
-         let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
-           Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rx.c;
-         this.origin = xx, this.direction = Hx, this.length = Ox, this.epsilon = Kx
+         let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           fe = arguments.length > 3 ? arguments[3] : void 0,
+           Ee = arguments.length > 4 ? arguments[4] : void 0,
+           Ne = arguments.length > 5 ? arguments[5] : void 0,
+           Qe = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
+         const Fe = {
+           uniforms: Ue.Uniforms,
+           size: "number" === typeof Me ? Me : void 0,
+           camera: Pe,
+           samplingMode: fe || Be.d.BILINEAR_SAMPLINGMODE,
+           engine: Ee,
+           reusable: Ne,
+           textureType: Qe,
+           ...Me
+         };
+         super(ee, Ue.FragmentUrl, {
+ ... (5 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L253-L254` → after: `L447-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L447-L448) · [Before (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L253-L254)

```diff
-       clone() {
-         return new ox(this.origin.clone(), this.direction.clone(), this.length)
+       static _Parse(ee, Me, Pe, Be) {
+         return Ne.e.Parse((() => new Ke(ee.name, ee.options, Me, ee.renderTargetSamplingMode, Pe.xd(), ee.reusable)), ee, Pe, Be)
```

#### 39. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L256-L271` → after: `L450-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L450-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L450-L459) · [Before (L256-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L256-L271)

```diff
-       intersectsBoxMinMax(xx, Hx) {
-         let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         const rx = ox._TmpVector3[0].BHx(xx.x - Ox, xx.y - Ox, xx.z - Ox),
-           Kx = ox._TmpVector3[1].BHx(Hx.x + Ox, Hx.y + Ox, Hx.z + Ox);
-         let hx, cx, Jx, tx, Sx = 0,
-           Dx = Number.MAX_VALUE;
-         if (Math.abs(this.direction.x) < 1e-7) {
-           if (this.origin.x < rx.x || this.origin.x > Kx.x) return !1
-         } else if (hx = 1 / this.direction.x, cx = (rx.x - this.origin.x) * hx, Jx = (Kx.x - this.origin.x) * hx, Jx === -1 / 0 && (Jx = 1 / 0), cx > Jx && (tx = cx, cx = Jx, Jx = tx), Sx = Math.max(cx, Sx), Dx = Math.min(Jx, Dx), Sx > Dx) return !1;
-         if (Math.abs(this.direction.y) < 1e-7) {
-           if (this.origin.y < rx.y || this.origin.y > Kx.y) return !1
-         } else if (hx = 1 / this.direction.y, cx = (rx.y - this.origin.y) * hx, Jx = (Kx.y - this.origin.y) * hx, Jx === -1 / 0 && (Jx = 1 / 0), cx > Jx && (tx = cx, cx = Jx, Jx = tx), Sx = Math.max(cx, Sx), Dx = Math.min(Jx, Dx), Sx > Dx) return !1;
-         if (Math.abs(this.direction.z) < 1e-7) {
-           if (this.origin.z < rx.z || this.origin.z > Kx.z) return !1
-         } else if (hx = 1 / this.direction.z, cx = (rx.z - this.origin.z) * hx, Jx = (Kx.z - this.origin.z) * hx, Jx === -1 / 0 && (Jx = 1 / 0), cx > Jx && (tx = cx, cx = Jx, Jx = tx), Sx = Math.max(cx, Sx), Dx = Math.min(Jx, Dx), Sx > Dx) return !1;
-         return !0
+     }
+     var ke = Pe(41287),
+       ie = Pe(43104),
+       de = Pe(55493),
+       me = Pe(55475),
+       Oe = Pe(42909);
+     const Re = 0;
+     class ue {
+       constructor(ee, Me, Pe) {
+         this.name = ee, this._parentTask = Me, this._context = Pe, this.disabled = !1
```

#### 40. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L273-L275` → after: `L461-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L461-L462) · [Before (L273-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L273-L275)

```diff
-       intersectsBox(xx) {
-         let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return this.intersectsBoxMinMax(xx.minimum, xx.maximum, Hx)
+       setInitializeFunc(ee) {
+         this._initFunc = ee
```

#### 41. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L277-L288` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L464-L465) · [Before (L277-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L277-L288)

```diff
-       intersectsSphere(xx) {
-         let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const Ox = xx.center.x - this.origin.x,
-           rx = xx.center.y - this.origin.y,
-           Kx = xx.center.z - this.origin.z,
-           hx = Ox * Ox + rx * rx + Kx * Kx,
-           cx = xx.radius + Hx,
-           Jx = cx * cx;
-         if (hx <= Jx) return !0;
-         const tx = Ox * this.direction.x + rx * this.direction.y + Kx * this.direction.z;
-         if (tx < 0) return !1;
-         return hx - tx * tx <= Jx
+       setExecuteFunc(ee) {
+         this._executeFunc = ee
```

#### 42. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L290-L307` → after: `L467-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L467-L468) · [Before (L290-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L290-L307)

```diff
-       intersectsTriangle(xx, Hx, Ox) {
-         const rx = ox._TmpVector3[0],
-           hx = ox._TmpVector3[1],
-           Jx = ox._TmpVector3[2],
-           tx = ox._TmpVector3[3],
-           Sx = ox._TmpVector3[4];
-         Hx.subtractToRef(xx, rx), Ox.subtractToRef(xx, hx), Kx.n.CrossToRef(this.direction, hx, Jx);
-         const Dx = Kx.n.Dot(rx, Jx);
-         if (0 === Dx) return null;
-         const ix = 1 / Dx;
-         this.origin.subtractToRef(xx, tx);
-         const Xx = Kx.n.Dot(tx, Jx) * ix;
-         if (Xx < -this.epsilon || Xx > 1 + this.epsilon) return null;
-         Kx.n.CrossToRef(tx, rx, Sx);
-         const Ix = Kx.n.Dot(this.direction, Sx) * ix;
-         if (Ix < -this.epsilon || Xx + Ix > 1 + this.epsilon) return null;
- ... (2 more removed lines; see GitHub link above)
+       _execute() {
+         this.disabled || this._executeFunc(this._context)
```

#### 43. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L309-L316` → after: `L470-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L470-L471) · [Before (L309-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L309-L316)

```diff
-       intersectsPlane(xx) {
-         let Hx;
-         const Ox = Kx.n.Dot(xx.normal, this.direction);
-         if (Math.abs(Ox) < 9.99999997475243e-7) return null;
-         {
-           const rx = Kx.n.Dot(xx.normal, this.origin);
-           return Hx = (-xx.d - rx) / Ox, Hx < 0 ? Hx < -9.99999997475243e-7 ? null : 0 : Hx
-         }
+       _initialize() {
+         this._initFunc?.(this._context)
```

#### 44. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L318-L335` → after: `L473-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L473-L474) · [Before (L318-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L318-L335)

```diff
-       intersectsAxis(xx) {
-         let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         switch (xx) {
-           case "y": {
-             const xx = (this.origin.y - Hx) / this.direction.y;
-             return xx > 0 ? null : new Kx.n(this.origin.x + this.direction.x * -xx, Hx, this.origin.z + this.direction.z * -xx)
-           }
-           case "x": {
-             const xx = (this.origin.x - Hx) / this.direction.x;
-             return xx > 0 ? null : new Kx.n(Hx, this.origin.y + this.direction.y * -xx, this.origin.z + this.direction.z * -xx)
-           }
-           case "z": {
-             const xx = (this.origin.z - Hx) / this.direction.z;
-             return xx > 0 ? null : new Kx.n(this.origin.x + this.direction.x * -xx, this.origin.y + this.direction.y * -xx, Hx)
-           }
-           default:
- ... (2 more removed lines; see GitHub link above)
+       _isValid() {
+         return void 0 !== this._executeFunc ? null : "Execute function is not set (call setExecuteFunc to set it)"
```

#### 45. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L337-L342` → after: `L476-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L476-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L476-L480) · [Before (L337-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L337-L342)

```diff
-       Ftx(xx, Hx, Ox) {
-         let rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           hx = arguments.length > 4 ? arguments[4] : void 0,
-           cx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         const Jx = Kx.j.Matrix[0];
-         return xx.getWorldMatrix().invertToRef(Jx), this._tmpRay ? ox.TransformToRef(this, Jx, this._tmpRay) : this._tmpRay = ox.Transform(this, Jx), xx.intersects(this._tmpRay, Hx, Ox, rx, hx, cx)
+       _dispose() {}
+     }
+     class Ze extends ue {
+       static IsObjectListPass(ee) {
+         return void 0 !== ee.setObjectList
```

#### 46. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L344-L350` → after: `L482-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L482-L483) · [Before (L344-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L344-L350)

```diff
-       intersectsMeshes(xx, Hx, Ox) {
-         Ox ? Ox.length = 0 : Ox = [];
-         for (let rx = 0; rx < xx.length; rx++) {
-           const Kx = this.Ftx(xx[rx], Hx);
-           Kx.hit && Ox.push(Kx)
-         }
-         return Ox.sort(this._comparePickingInfo), Ox
+       get objectList() {
+         return this._objectList
```

#### 47. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L352-L353` → after: `L485-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L485-L486) · [Before (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L352-L353)

```diff
-       _comparePickingInfo(xx, Hx) {
-         return xx.distance < Hx.distance ? -1 : xx.distance > Hx.distance ? 1 : 0
+       setObjectList(ee) {
+         this._objectList = ee
```

#### 48. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L355-L379` → after: `L488-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L488-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L488-L489) · [Before (L355-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L355-L379)

```diff
-       intersectionSegment(xx, Hx, Ox) {
-         const rx = this.origin,
-           hx = Kx.j.hj[0],
-           cx = Kx.j.hj[1],
-           Jx = Kx.j.hj[2],
-           tx = Kx.j.hj[3];
-         Hx.subtractToRef(xx, hx), this.direction.scaleToRef(ox._Rayl, Jx), rx.addToRef(Jx, cx), xx.subtractToRef(rx, tx);
-         const Sx = Kx.n.Dot(hx, hx),
-           Dx = Kx.n.Dot(hx, Jx),
-           ix = Kx.n.Dot(Jx, Jx),
-           Xx = Kx.n.Dot(hx, tx),
-           Ix = Kx.n.Dot(Jx, tx),
-           jx = Sx * ix - Dx * Dx;
-         let Nx, Ax, fx = jx,
-           Tx = jx;
-         jx < ox._Smallnum ? (Nx = 0, fx = 1, Ax = Ix, Tx = ix) : (Nx = Dx * Ix - ix * Xx, Ax = Sx * Ix - Dx * Xx, Nx < 0 ? (Nx = 0, Ax = Ix, Tx = ix) : Nx > fx && (Nx = fx, Ax = Ix + Dx, Tx = ix)), Ax < 0 ? (Ax = 0, -Xx < 0 ? Nx = 0 : -Xx > Sx ? Nx = fx : (Nx = -Xx, fx = Sx)) : A … [truncated]
- ... (9 more removed lines; see GitHub link above)
+       constructor(ee, Me, Pe, Be) {
+         super(ee, Me, Pe), this._engine = Be
```

#### 49. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L381-L387` → after: `L491-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L491-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L491-L493) · [Before (L381-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L381-L387)

```diff
-       update(xx, Hx, Ox, rx, hx, cx, Jx) {
-         if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
-           ox._RayDistant || (ox._RayDistant = ox.Zero()), ox._RayDistant.unprojectRayToRef(xx, Hx, Ox, rx, Kx.b.IdentityReadOnly, cx, Jx);
-           const tx = Kx.j.Matrix[0];
-           hx.invertToRef(tx), ox.TransformToRef(ox._RayDistant, tx, this)
-         } else this.unprojectRayToRef(xx, Hx, Ox, rx, hx, cx, Jx);
-         return this
+       _isValid() {
+         const ee = super._isValid();
+         return ee || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
```

#### 50. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L389-L390` → after: `L495-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L495-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L495-L498) · [Before (L389-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L389-L390)

```diff
-       static Zero() {
-         return new ox(Kx.n.Zero(), Kx.n.Zero())
+     }
+     class Se extends ue {
+       static IsRenderPass(ee) {
+         return void 0 !== ee.setRenderTarget
```

#### 51. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L392-L393` → after: `L500-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L500-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L500-L501) · [Before (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L392-L393)

```diff
-       static CreateNew(xx, Hx, Ox, rx, Kx, hx, cx) {
-         return ox.Zero().update(xx, Hx, Ox, rx, Kx, hx, cx)
+       get renderTarget() {
+         return this._renderTarget
```

#### 52. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L395-L398` → after: `L503-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L503-L504) · [Before (L395-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L395-L398)

```diff
-       static CreateNewFromTo(xx, Hx) {
-         let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Kx.b.IdentityReadOnly;
-         const rx = new ox(new Kx.n(0, 0, 0), new Kx.n(0, 0, 0));
-         return ox.CreateFromToToRef(xx, Hx, rx, Ox)
+       get renderTargetDepth() {
+         return this._renderTargetDepth
```

#### 53. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L400-L405` → after: `L506-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L506-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L506-L507) · [Before (L400-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L400-L405)

```diff
-       static CreateFromToToRef(xx, Hx, Ox) {
-         let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Kx.b.IdentityReadOnly;
-         Ox.origin.xR(xx);
-         const hx = Hx.subtractToRef(xx, Ox.direction),
-           cx = Math.sqrt(hx.x * hx.x + hx.y * hx.y + hx.z * hx.z);
-         return Ox.length = cx, Ox.direction.normalize(), ox.TransformToRef(Ox, rx, Ox)
+       get frameGraphRenderTarget() {
+         return this._frameGraphRenderTarget
```

#### 54. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L407-L409` → after: `L509-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L509-L510) · [Before (L407-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L407-L409)

```diff
-       static Transform(xx, Hx) {
-         const Ox = new ox(new Kx.n(0, 0, 0), new Kx.n(0, 0, 0));
-         return ox.TransformToRef(xx, Hx, Ox), Ox
+       constructor(ee, Me, Pe, Be) {
+         super(ee, Me, Pe), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = Be
```

#### 55. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L411-L419` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L512-L513) · [Before (L411-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L411-L419)

```diff
-       static TransformToRef(xx, Hx, Ox) {
-         Kx.n.TransformCoordinatesToRef(xx.origin, Hx, Ox.origin), Kx.n.TransformNormalToRef(xx.direction, Hx, Ox.direction), Ox.length = xx.length, Ox.epsilon = xx.epsilon;
-         const rx = Ox.direction,
-           hx = rx.length();
-         if (0 !== hx && 1 !== hx) {
-           const xx = 1 / hx;
-           rx.x *= xx, rx.y *= xx, rx.z *= xx, Ox.length *= hx
-         }
-         return Ox
+       setRenderTarget(ee) {
+         this._renderTarget = ee
```

#### 56. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L421-L430` → after: `L515-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L515-L516) · [Before (L421-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L421-L430)

```diff
-       unprojectRayToRef(xx, Hx, Ox, rx, hx, cx, Jx) {
-         const Sx = Kx.j.Matrix[0];
-         hx.multiplyToRef(cx, Sx), Sx.multiplyToRef(Jx, Sx), Sx.invert();
-         const Dx = tx.c.LastCreatedEngine,
-           ox = Kx.j.hj[0];
-         ox.x = xx / Ox * 2 - 1, ox.y = -(Hx / rx * 2 - 1), ox.z = Dx?.hhx ? 1 : Dx?.isNDCHalfZRange ? 0 : -1;
-         const ix = Kx.j.hj[1].BHx(ox.x, ox.y, 1 - 1e-8),
-           Xx = Kx.j.hj[2],
-           Ix = Kx.j.hj[3];
-         Kx.n.TransformCoordinatesToRef(ox, Sx, Xx), Kx.n.TransformCoordinatesToRef(ix, Sx, Ix), this.origin.xR(Xx), Ix.subtractToRef(Xx, this.direction), this.direction.normalize()
+       setRenderTargetDepth(ee) {
+         this._renderTargetDepth = ee
```

#### 57. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L432-L501` → after: `L518-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L518-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L518-L549) · [Before (L432-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L432-L501)

```diff
-     }
- 
-     function ix(xx, Hx, Ox, rx, Kx) {
-       let hx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-       const cx = ox.Zero();
-       return Xx(xx, Hx, Ox, rx, cx, Kx, hx), cx
-     }
- 
-     function Xx(xx, Hx, Ox, rx, hx, cx) {
-       let Jx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         tx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
-       const Sx = xx.rj();
-       if (!cx && !(cx = xx.activeCamera) && !(cx = xx.cameraToUseForPointers)) return xx;
-       const Dx = cx.viewport,
-         ox = Sx.getRenderHeight(),
-         {
- ... (54 more removed lines; see GitHub link above)
+       addDependencies(ee) {
+         if (void 0 !== ee)
+           if (Array.isArray(ee))
+             for (const Me of ee) this._dependencies.add(Me);
+           else this._dependencies.add(ee)
+       }
+       collectDependencies(ee) {
+         const Me = this._dependencies.keys();
+         for (let Pe = Me.next(); !0 !== Pe.done; Pe = Me.next()) ee.add(Pe.value);
+         if (void 0 !== this._renderTarget)
+           if (Array.isArray(this._renderTarget))
+             for (const Pe of this._renderTarget) void 0 !== Pe && ee.add(Pe);
+           else ee.add(this._renderTarget);
+         void 0 !== this._renderTargetDepth && ee.add(this._renderTargetDepth)
+       }
+       setOutputLayerAndFaceIndices(ee) {
+ ... (16 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L504-L547` → after: `L552-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L552-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L552-L640) · [Before (L504-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L504-L547)

```diff
- 
-     function ax(xx, Hx, Ox, rx, Kx) {
-       const hx = xx(Ox, Hx.enableDistantPicking);
-       return hx.intersectsSphere(rx.Dtx, Kx) && hx.intersectsBox(rx.boundingBox, Kx) ? hx : null
-     }
- 
-     function Px(xx, Hx, Ox, rx, hx, cx) {
-       let tx = null;
-       const Sx = !!(xx.activeCameras && xx.activeCameras.length > 1 && xx.cameraToUseForPointers !== xx.activeCamera),
-         ox = xx.cameraToUseForPointers || xx.activeCamera,
-         ix = Dx.internalPickerForMesh || Nx,
-         Xx = ix === Nx;
-       for (let Jx = 0; Jx < xx.meshes.length; Jx++) {
-         const Dx = xx.meshes[Jx];
-         if (Ox) {
-           if (!Ox(Dx, -1)) continue
- ... (28 more removed lines; see GitHub link above)
+     var re = Pe(39579);
+     class Ie {
+       get name() {
+         return this._name
+       }
+       set name(ee) {
+         this._name = ee
+       }
+       get disabled() {
+         return this._disabled
+       }
+       set disabled(ee) {
+         this._disabled = ee
+       }
+       get passes() {
+         return this._passes
+ ... (73 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L550-L589` → after: `L644-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L644-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L644-L650) · [Before (L550-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L550-L589)

```diff
-       return tx || new Jx.b
-     }
- 
-     function zx(xx, Hx, Ox, rx) {
-       if (!Jx.b) return null;
-       const hx = [],
-         cx = !!(xx.activeCameras && xx.activeCameras.length > 1 && xx.cameraToUseForPointers !== xx.activeCamera),
-         tx = xx.cameraToUseForPointers || xx.activeCamera,
-         Sx = Dx.internalPickerForMesh || Nx,
-         ox = Sx === Nx;
-       for (let Jx = 0; Jx < xx.meshes.length; Jx++) {
-         const Dx = xx.meshes[Jx];
-         if (Ox) {
-           if (!Ox(Dx, -1)) continue
-         } else if (!Dx.isEnabled() || !Dx.isVisible || !Dx.XN) continue;
-         const ix = cx && Dx.isWorldMatrixCameraDependent(),
- ... (24 more removed lines; see GitHub link above)
+       _initializePasses() {
+         this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
+         try {
+           for (const ee of this._passes) ee._initialize();
+           for (const ee of this._passesDisabled) ee._initialize()
+         } finally {
+           this._frameGraph.engine._debugPopGroup?.()
```

#### 60. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L592-L612` → after: `L653-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L653-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L653-L659) · [Before (L592-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L592-L612)

```diff
-       return hx
-     }
- 
-     function Wx(xx, Hx, Ox, rx, hx, cx) {
-       if (!Jx.b) return null;
-       const tx = Px(xx, (rx => (xx._tempPickingRay || (xx._tempPickingRay = ox.Zero()), Xx(xx, Hx, Ox, rx, xx._tempPickingRay, cx || null), xx._tempPickingRay)), rx, hx, !0);
-       return tx && (tx.ray = ix(xx, Hx, Ox, Kx.b.Identity(), cx || null)), tx
-     }
- 
-     function Yx(xx, Hx, Ox, rx, hx, cx, Jx) {
-       const tx = Px(xx, ((rx, Kx) => (xx._tempPickingRay || (xx._tempPickingRay = ox.Zero()), Xx(xx, Hx, Ox, rx, xx._tempPickingRay, cx || null, !1, Kx), xx._tempPickingRay)), rx, hx, !1, Jx);
-       return tx && (tx.ray = ix(xx, Hx, Ox, Kx.b.Identity(), cx || null)), tx
-     }
- 
-     function Fx(xx, Hx, Ox, rx, hx) {
-       const cx = Px(xx, (Ox => (xx._pickWithRayInverseMatrix || (xx._pickWithRayInverseMatrix = Kx.b.Identity()), Ox.invertToRef(xx._pickWithRayInverseMatrix), xx._cachedRayForTransform || (xx._cachedRayForTransform = ox.Zero()), ox.TransformToRef(Hx, xx._pickWithRayInverseMatrix … [truncated]
- ... (5 more removed lines; see GitHub link above)
+       _checkSameRenderTarget(ee, Me) {
+         if (null === ee || null === Me) return ee === Me;
+         if (ee.length !== Me.length) return !1;
+         for (let Pe = 0; Pe < ee.length; Pe++)
+           if (ee[Pe] !== Me[Pe]) return !1;
+         return !0
+       }
```

#### 61. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L614-L3560` → after: `L661-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L661-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L661-L663) · [Before (L614-L3560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L614-L3560)

```diff
- 
-     function dx(xx, Hx, Ox, rx) {
-       return zx(xx, (Ox => (xx._pickWithRayInverseMatrix || (xx._pickWithRayInverseMatrix = Kx.b.Identity()), Ox.invertToRef(xx._pickWithRayInverseMatrix), xx._cachedRayForTransform || (xx._cachedRayForTransform = ox.Zero()), ox.TransformToRef(Hx, xx._pickWithRayInverseMatrix, xx … [truncated]
-     }
- 
-     function Gx(xx, Hx) {
-       let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
-         rx = arguments.length > 3 ? arguments[3] : void 0,
-         hx = arguments.length > 4 ? arguments[4] : void 0;
-       rx || (rx = xx.getWorldMatrix()), Hx.length = Ox, hx ? Hx.origin.xR(hx) : Hx.origin.xR(xx.position);
-       const cx = Kx.j.hj[2];
-       cx.set(0, 0, xx._scene.useRightHandedSystem ? -1 : 1);
-       const Jx = Kx.j.hj[3];
-       return Kx.n.TransformNormalToRef(cx, rx, Jx), Kx.n.NormalizeToRef(Jx, Hx.direction), Hx
-     }
- 
- ... (2931 more removed lines; see GitHub link above)
+     class De extends Ie {
+       get alphaMode() {
+         return this.postProcess.alphaMode
```

#### 62. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3562-L3598` → after: `L665-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L665-L666) · [Before (L3562-L3598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L3562-L3598)

```diff
-       _getWrapper(xx) {
-         var Hx;
-         const Ox = this._getCustomDrawWrapper(xx);
-         if (Ox?.effect) return Ox;
-         const rx = [];
-         this.fillDefines(rx, xx);
-         const hx = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
-           cx = MH.c._PrepareStringDefines(hx, rx),
-           Jx = cx ? MH.c.GetConfiguration(hx) : void 0;
-         let tx = this._drawWrappers[hx];
-         tx || (tx = this._drawWrappers[hx] = [], 0 === hx || this._renderPassObserver || (this._renderPassObserver = ((Hx = this._engine)._onReleaseRenderPassObservable ?? (Hx._onReleaseRenderPassObservable = new Kx.c)).add((xx => {
-           const Hx = this._drawWrappers[xx];
-           if (Hx) {
-             for (const xx of Hx) xx?.dispose();
-             delete this._drawWrappers[xx]
-           }
- ... (21 more removed lines; see GitHub link above)
+       set alphaMode(ee) {
+         this.postProcess.alphaMode = ee
```

#### 63. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3600-L3610` → after: `L668-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L668-L669) · [Before (L3600-L3610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L3600-L3610)

```diff
-       _bindGeometryRendering(xx) {
-         const Hx = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
-           Ox = MH.c.GetConfiguration(Hx);
-         if (!Ox?._defines) return;
-         xx.setFloat("objectId", 0), xx.setInt("meshBlendTag", 0);
-         const rx = this._scene?.activeCamera;
-         if (xx.setFloat2("cameraInfo", rx?.minZ ?? 0, rx?.maxZ ?? 1), this.isLocal && void 0 !== Ox.defines.PREPASS_LOCAL_POSITION_INDEX) {
-           xx.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
-           const Hx = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || hx.n.ZeroReadOnly, hx.j.hj[0]);
-           xx.setVector3("geometryWorldOffset", Hx)
-         }
+       get drawWrapper() {
+         return this._postProcessDrawWrapper
```

#### 64. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3612-L3639` → after: `L671-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L671-L672) · [Before (L3612-L3639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L3612-L3639)

```diff
-       animate() {
-         let xx, Hx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (this._started && !this.paused) {
-           if (!Hx && this._scene) {
-             if (!this.isReady()) return;
-             if (this._currentRenderId === this._scene.getFrameId()) return;
-             this._currentRenderId = this._scene.getFrameId()
-           }
-           if (this._scaledUpdateSpeed = this.updateSpeed * (Hx ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) xx = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
-           else {
-             const Hx = this._calculateEmitRate();
-             xx = Hx * this._scaledUpdateSpeed | 0, this._newPartsExcess += Hx * this._scaledUpdateSpeed - xx
-           }
-           if (this._newPartsExcess > 1 && (xx += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? xx = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopD … [truncated]
-             let xx = 0;
-             for (let Hx = 0; Hx < this._particles.length; Hx++) {
- ... (12 more removed lines; see GitHub link above)
+       constructor(ee, Me, Pe) {
+         super(ee, Me), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = Pe, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture … [truncated]
```

#### 65. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3641-L3642` → after: `L674-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L674-L675) · [Before (L3641-L3642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L3641-L3642)

```diff
-       _initFixedCapacitySnapshotData() {
-         return !this._useFixedCapacityForSnapshot && (this._useFixedCapacityForSnapshot = !0, this._vertexData.fill(0), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer?.updateDirectly(this._vertexData, 0, this._capacity), !0)
+       isReady() {
+         return this.postProcess.isReady()
```

#### 66. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3644-L3647` → after: `L677-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L677-L678) · [Before (L3644-L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L3644-L3647)

```diff
-       _clearFixedCapacitySnapshotData() {
-         if (!this._useFixedCapacityForSnapshot || !this._vertexBuffer || 0 === this._fixedCapacityHighWaterMark) return;
-         const xx = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
-         this._vertexData.fill(0, 0, this._fixedCapacityHighWaterMark * xx), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
+       getClassName() {
+         return "FrameGraphPostProcessTask"
```

#### 67. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3649-L3654` → after: `L680-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L680-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L680-L700) · [Before (L3649-L3654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L3649-L3654)

```diff
-       _calculateEmitRate() {
-         let xx = this.emitRate;
-         if (this._emitRateGradients && this._emitRateGradients.length > 0 && this.targetStopDuration) {
-           const Hx = this._actualFrame / this.targetStopDuration;
-           rx.j.GetCurrentGradient(Hx, this._emitRateGradients, ((Hx, Ox, rx) => {
-             Hx !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = Ox.getFactor(), this._currentEmitRateGradient = Hx), xx = (0, Xx.Lerp)(this._currentEmitRate1, this._currentEmitRate2, rx)
+       record() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           Me = arguments.length > 1 ? arguments[1] : void 0,
+           Pe = arguments.length > 2 ? arguments[2] : void 0;
+         if (void 0 === this.sourceTexture && void 0 === this.targetTexture) throw new Error(`FrameGraphPostProcessTask "${this.name}": sourceTexture or targetTexture is required`);
+         const Be = void 0 !== this.sourceTexture ? this._frameGraph.textureManager.getTextureCreationOptions(this.sourceTexture) : void 0;
+         if (Be && (Be.options.samples = 1), this._frameGraph.textureManager.resolveDanglingHandle(this.outputTexture, this.targetTexture, this.name, Be), void 0 !== this.depthAttachmentTexture && this._frameGraph.textureManager.resolveDanglingHandle(this.outputDepthAttachmentText … [truncated]
+           const ee = this._frameGraph.textureManager.getTextureAbsoluteDimensions(Be);
+           this._sourceWidth = ee.width, this._sourceHeight = ee.height
+         }
+         const fe = this._frameGraph.textureManager.getTextureDescription(this.outputTexture);
+         this._outputWidth = fe.size.width, this._outputHeight = fe.size.height;
+         const Ee = this._frameGraph.addRenderPass(this.name);
+         if (Ee.depthReadOnly = this.depthReadOnly, Ee.stencilReadOnly = this.stencilReadOnly, Ee.addDependencies(this.sourceTexture), Ee.setRenderTarget(this.outputTexture), Ee.setRenderTargetDepth(this.depthAttachmentTexture), Ee.setExecuteFunc((ee => {
+             ee.pushDebugGroup(`Apply post-process (${this.name})`), void 0 !== this.sourceTexture && ee.setTextureSamplingMode(this.sourceTexture, this.sourceSamplingMode), Me?.(ee), this.viewport && ee.setViewport(this.viewport), ee.applyFullScreenEffect(this._postProcessDrawWra … [truncated]
+               void 0 !== this.sourceTexture && ee.bindTextureHandle(this._postProcessDrawWrapper.effect, "textureSampler", this.sourceTexture), Pe?.(ee), this.postProcess.bind()
+ ... (5 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3714-L3721` → after: `L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L706) · [Before (L3714-L3721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L3714-L3721)

```diff
-         let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), … [truncated]
-           const xx = this._scene.QG.indexOf(this);
-           xx > -1 && this._scene.QG.splice(xx, 1), this._scene._activeParticleSystems.dispose()
-         }
-         this.gL.notifyObservers(this), this.gL.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
+         this.postProcess.dispose(), super.dispose()
```

#### 69. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3724-L3753` → after: `L709-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L709-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L709-L711) · [Before (L3724-L3753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L3724-L3753)

```diff
-     QH.ForceGLSL = !1;
-     var mH, sH = Ox(39478);
-     ! function(xx) {
-       xx[xx.ATTACHED = 0] = "ATTACHED", xx[xx.END = 1] = "END"
-     }(mH || (mH = {}));
-     class nH {
-       constructor(xx) {
-         if (this.particleSystem = xx, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !xx.emitter || !xx.emitter.dispose) {
-           const Hx = (0, sH.d)("BABYLON.AbstractMesh");
-           xx.emitter = new Hx("SubemitterSystemEmitter", xx.qL()), xx._disposeEmitterOnDispose = !0
-         }
-       }
-       clone() {
-         let xx = this.particleSystem.emitter;
-         if (xx) {
-           if (xx instanceof hx.n) xx = xx.clone();
- ... (14 more removed lines; see GitHub link above)
+     class be extends De {
+       constructor(ee, Me, Pe) {
+         super(ee, Me, Pe || new Ue(ee, Me.engine))
```

#### 70. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3755-L3758` → after: `L713-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L713-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L713-L714) · [Before (L3755-L3758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L3755-L3758)

```diff
-       static Parse(xx, Hx, Ox) {
-         const rx = xx.particleSystem,
-           Kx = new nH(nH._ParseParticleSystem(rx, Hx, Ox, !0));
-         return Kx.type = xx.type, Kx.inheritDirection = xx.inheritDirection, Kx.inheritedVelocityAmount = xx.inheritedVelocityAmount, Kx.particleSystem._isSubEmitter = !0, Kx
+       getClassName() {
+         return "FrameGraphFXAATask"
```

#### 71. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3760-L3761` → after: `L716-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L716-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L716-L721) · [Before (L3760-L3761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L3760-L3761)

```diff
-       dispose() {
-         this.particleSystem.dispose()
+       record() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           Me = arguments.length > 1 ? arguments[1] : void 0,
+           Pe = arguments.length > 2 ? arguments[2] : void 0;
+         const Be = super.record(ee, Me, Pe);
+         return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, Be
```

#### 72. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3764-L3792` → after: `L724-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L724-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L724-L727) · [Before (L3764-L3792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L3764-L3792)

```diff
-     var lH = Ox(42617),
-       eH = Ox(42758);
-     const pH = () => {};
-     class EH {
-       constructor() {
-         this.particlePositionGenerator = pH, this.particleDestinationGenerator = pH, this.particleDirectionGenerator = pH
-       }
-       startDirectionFunction(xx, Hx, Ox, rx) {
-         const Kx = hx.j.hj[0];
-         if (this.particleDirectionGenerator && this.particleDirectionGenerator !== pH) this.particleDirectionGenerator(-1, Ox, Kx);
-         else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== pH) {
-           this.particleDestinationGenerator(-1, Ox, Kx);
-           const xx = hx.j.hj[1];
-           Kx.subtractToRef(Ox.position, xx), xx.scaleToRef(1 / Ox.lifeTime, Kx)
-         } else Kx.set(0, 0, 0);
-         rx ? Hx.xR(Kx) : hx.n.TransformNormalToRef(Kx, xx, Hx)
- ... (13 more removed lines; see GitHub link above)
+     var ve = Pe(55490);
+     class ne extends De {
+       constructor(ee, Me, Pe) {
+         super(ee, Me, Pe || new ve.f(ee, Me.engine))
```

#### 73. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3795-L3802` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L730) · [Before (L3795-L3802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L3795-L3802)

```diff
-         return "CustomParticleEmitter"
-       }
-       serialize() {
-         const xx = {};
-         return xx.type = this.getClassName(), xx.particlePositionGenerator = this.particlePositionGenerator, xx.particleDestinationGenerator = this.particleDestinationGenerator, xx
-       }
-       parse(xx) {
-         xx.particlePositionGenerator && (this.particlePositionGenerator = xx.particlePositionGenerator), xx.particleDestinationGenerator && (this.particleDestinationGenerator = xx.particleDestinationGenerator)
+         return "FrameGraphPassTask"
```

#### 74. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3805-L3807` → after: `L733-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L733-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L733-L737) · [Before (L3805-L3807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L3805-L3807)

```diff
-     const RH = hx.n.Zero(),
-       UH = hx.n.Zero(),
-       qH = hx.n.Zero();
+     var Ae = Pe(43100),
+       ae = Pe(43177),
+       oe = Pe(43142),
+       we = Pe(43260),
+       Je = Pe(39674);
```

#### 75. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3809-L3834` → after: `L739-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L739-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L739-L743) · [Before (L3809-L3834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L3809-L3834)

```diff
-       constructor() {
-         this.strength = 0, this.position = hx.n.Zero()
-       }
-       _processParticle(xx, Hx) {
-         this.position.subtractToRef(xx.position, RH);
-         const Ox = RH.lengthSquared() + 1;
-         RH.normalize().scaleToRef(this.strength / Ox, UH), UH.scaleToRef(Hx._tempScaledUpdateSpeed, qH), xx.direction.addInPlace(qH)
-       }
-       serialize() {
-         return {
-           position: this.position.Jhx(),
-           strength: this.strength
-         }
-       }
-     }
-     const VH = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationC … [truncated]
- ... (10 more removed lines; see GitHub link above)
+       getRenderCamera(ee) {
+         if (this._renderCamera) return this._renderCamera;
+         {
+           let Me;
+           return Me = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, ee && Me && Me.isRigCamera ? Me.rigParent : Me
```

#### 76. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3837-L3866` → after: `L746-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L746-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L746-L747) · [Before (L3837-L3866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L3837-L3866)

```diff
-       get source() {
-         return this._source
-       }
-       get isNodeGenerated() {
-         return null !== this._source
-       }
-       get flowMap() {
-         return this._flowMap
-       }
-       set flowMap(xx) {
-         this._flowMap !== xx && (this._flowMap = xx, this._flowMapUpdate && (bH(this._flowMapUpdate), this._flowMapUpdate = null), xx && (this._flowMapUpdate = {
-           process: xx => {
-             const Hx = this.qL()?.getTransformMatrix();
-             this._flowMap._processParticle(xx, this.flowMapStrength * this._tempScaledUpdateSpeed, Hx)
-           },
-           previousItem: null,
- ... (14 more removed lines; see GitHub link above)
+       setRenderCamera(ee) {
+         this._renderCamera = ee
```

#### 77. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3868-L3870` → after: `L749-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L749-L750) · [Before (L3868-L3870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L3868-L3870)

```diff
-       start() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
-         this.canStart() && super.start(xx)
+       _getSharedGizmoLight() {
+         return this._sharedGizmoLight || (this._sharedGizmoLight = new we.c("shared gizmo light", new ge.v(0, 1, 0), this.utilityLayerScene), this._sharedGizmoLight.intensity = 2, this._sharedGizmoLight.groundColor = Je.b.Gray()), this._sharedGizmoLight
```

#### 78. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3872-L3874` → after: `L752-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L752-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L752-L753) · [Before (L3872-L3874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L3872-L3874)

```diff
-       _prepareSubEmitterInternalArray() {
-         if (this._subEmitters = new Array, this.subEmitters)
-           for (const xx of this.subEmitters) xx instanceof wH ? this._subEmitters.push([new nH(xx)]) : xx instanceof nH ? this._subEmitters.push([xx]) : xx instanceof Array && this._subEmitters.push(xx)
+       static get DefaultUtilityLayer() {
+         return null == Xe._DefaultUtilityLayer ? Xe._CreateDefaultUtilityLayerFromScene(Fe.c.LastCreatedScene) : Xe._DefaultUtilityLayer
```

#### 79. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3876-L3880` → after: `L755-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L755-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L755-L758) · [Before (L3876-L3880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L3876-L3880)

```diff
-       _stopSubEmitters() {
-         if (this.activeSubSystems) {
-           for (const xx of this.activeSubSystems) xx.stop(!0);
-           this.activeSubSystems = []
-         }
+       static _CreateDefaultUtilityLayerFromScene(ee) {
+         return Xe._DefaultUtilityLayer = new Xe(ee), Xe._DefaultUtilityLayer.originalScene.zW.addOnce((() => {
+           Xe._DefaultUtilityLayer = null
+         })), Xe._DefaultUtilityLayer
```

#### 80. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3882-L3884` → after: `L760-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L760-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L760-L761) · [Before (L3882-L3884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L3882-L3884)

```diff
-       _removeFromRoot() {
-         if (!this._rootParticleSystem) return;
-         const xx = this._rootParticleSystem.activeSubSystems.indexOf(this); - 1 !== xx && this._rootParticleSystem.activeSubSystems.splice(xx, 1), this._rootParticleSystem = null
+       static get DefaultKeepDepthUtilityLayer() {
+         return null == Xe._DefaultKeepDepthUtilityLayer ? Xe._CreateDefaultKeepUtilityLayerFromScene(Fe.c.LastCreatedScene) : Xe._DefaultKeepDepthUtilityLayer
```

#### 81. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3886-L3887` → after: `L763-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L763-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L763-L766) · [Before (L3886-L3887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L3886-L3887)

```diff
-       _preStart() {
-         this._prepareSubEmitterInternalArray(), this._subEmitters && 0 != this._subEmitters.length && (this.activeSubSystems = [])
+       static _CreateDefaultKeepUtilityLayerFromScene(ee) {
+         return Xe._DefaultKeepDepthUtilityLayer = new Xe(ee), Xe._DefaultKeepDepthUtilityLayer.utilityLayerScene.autoClearDepthAndStencil = !1, Xe._DefaultKeepDepthUtilityLayer.originalScene.zW.addOnce((() => {
+           Xe._DefaultKeepDepthUtilityLayer = null
+         })), Xe._DefaultKeepDepthUtilityLayer
```

#### 82. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3889-L3890` → after: `L768-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L768-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L768-L803) · [Before (L3889-L3890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L3889-L3890)

```diff
-       _postStop(xx) {
-         xx && this._stopSubEmitters()
+       constructor(ee) {
+         let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         this.originalScene = ee, this.handleEvents = Me, this._pointerCaptures = {}, this._lastPointerEvents = {}, this._sharedGizmoLight = null, this._renderCamera = null, this.pickUtilitySceneFirst = !0, this.shouldRender = !0, this.onlyCheckPointerDownEvents = !0, this.process … [truncated]
+           virtual: !0,
+           useFloatingOrigin: ee.floatingOriginMode
+         }), this.utilityLayerScene.useRightHandedSystem = ee.useRightHandedSystem, this.utilityLayerScene._allowPostProcessClearColor = !1, this.utilityLayerScene.postProcessesEnabled = !1, this.utilityLayerScene.detachControl(), Me && (this._originalPointerObserver = ee.onPrePoi … [truncated]
+           if (!this.utilityLayerScene.activeCamera) return;
+           if (!this.pickingEnabled) return;
+           if (!this.processAllEvents && Me.type !== ae.c.POINTERMOVE && Me.type !== ae.c.POINTERUP && Me.type !== ae.c.POINTERDOWN && Me.type !== ae.c.POINTERDOUBLETAP) return;
+           this.utilityLayerScene.pointerX = ee.pointerX, this.utilityLayerScene.pointerY = ee.pointerY;
+           const Pe = Me.event;
+           if (ee.isPointerCaptured(Pe.pointerId)) return void(this._pointerCaptures[Pe.pointerId] = !1);
+           const Be = Pe => {
+               let Be;
+               if (Me.nearInteractionPickingInfo) Be = Me.nearInteractionPickingInfo.pickedMesh.oW() == Pe ? Me.nearInteractionPickingInfo : new oe.e;
+ ... (20 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3892-L3901` → after: `L805-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L805-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L805-L806) · [Before (L3892-L3901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L3892-L3901)

```diff
-       _prepareParticle(xx) {
-         if (this._subEmitters && this._subEmitters.length > 0) {
-           const Hx = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
-           xx._properties.attachedSubEmitters = [];
-           for (const Ox of Hx)
-             if (0 === Ox.type) {
-               const Hx = Ox.clone();
-               xx._properties.attachedSubEmitters.push(Hx), Hx.particleSystem.start()
-             }
-         }
+       _notifyObservers(ee, Me, Pe) {
+         ee.skipOnPointerObservable || (this.utilityLayerScene.onPointerObservable.notifyObservers(new ae.e(ee.type, ee.event, Me), ee.type), this._lastPointerEvents[Pe.pointerId] = !0)
```

#### 84. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3903-L3915` → after: `L808-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L808-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L808-L812) · [Before (L3903-L3915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L3903-L3915)

```diff
-       _onDispose() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), xx && this.particles)
-           for (const Ox of this.particles)
-             if (Ox._properties.attachedSubEmitters)
-               for (let xx = Ox._properties.attachedSubEmitters.length - 1; xx >= 0; xx -= 1) Ox._properties.attachedSubEmitters[xx].dispose();
-         if (Hx && this.activeSubSystems)
-           for (let Ox = this.activeSubSystems.length - 1; Ox >= 0; Ox -= 1) this.activeSubSystems[Ox].dispose();
-         if (this._subEmitters && this._subEmitters.length) {
-           for (let xx = 0; xx < this._subEmitters.length; xx++)
-             for (const Hx of this._subEmitters[xx]) Hx.dispose();
-           this._subEmitters = [], this.subEmitters = []
+       render() {
+         if (this._updateCamera(), this.utilityLayerScene.activeCamera) {
+           const ee = this.utilityLayerScene.activeCamera.oW(),
+             Me = this.utilityLayerScene.activeCamera;
+           Me._scene = this.utilityLayerScene, Me.leftCamera && (Me.leftCamera._scene = this.utilityLayerScene), Me.rightCamera && (Me.rightCamera._scene = this.utilityLayerScene), this.utilityLayerScene.render(!1), Me._scene = ee, Me.leftCamera && (Me.leftCamera._scene = ee), Me. … [truncated]
```

#### 85. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3919-L4011` → after: `L815-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L815-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L815-L816) · [Before (L3919-L4011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L3919-L4011)

```diff
-       static _Parse(xx, Hx, Ox, rx) {
-         let Kx;
-         Kx = Ox instanceof lH.d ? null : Ox;
-         const cx = (0, sH.d)("BABYLON.Texture");
-         if (cx && Kx)
-           if (xx.texture) Hx.particleTexture = cx.Parse(xx.texture, Kx, rx);
-           else if (xx.textureName) {
-           const Ox = xx.textureSettings;
-           if (Hx.particleTexture = new cx(rx + xx.textureName, Kx, !1, void 0 === xx.invertY || xx.invertY, Ox ? Ox.samplingMode : void 0), Hx.particleTexture.name = xx.textureName, Ox) {
-             const xx = Hx.particleTexture;
-             for (const Hx of VH) void 0 !== Ox[Hx] && (xx[Hx] = Ox[Hx])
-           }
-         }
-         if (xx.emitterId || 0 === xx.emitterId || void 0 !== xx.emitter ? (xx.emitterId || 0 === xx.emitterId) && Kx ? (Hx.emitter = Kx.getLastMeshById(xx.emitterId), Hx.emitter || (Hx.emitter = hx.n.Zero())) : Hx.emitter = hx.n.FromArray(xx.emitter) : Hx.emitter = hx.n.Zero(), H … [truncated]
-           for (let Ox = 0; Ox < xx.animations.length; Ox++) {
-             const rx = xx.animations[Ox],
- ... (77 more removed lines; see GitHub link above)
+       dispose() {
+         this.onPointerOutObservable.clear(), this._afterRenderObserver && this.originalScene.onAfterRenderCameraObservable.remove(this._afterRenderObserver), this._sceneDisposeObserver && this.originalScene.zW.remove(this._sceneDisposeObserver), this._originalPointerObserver && t … [truncated]
```

#### 86. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4013-L4038` → after: `L818-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L818-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L818-L819) · [Before (L4013-L4038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L4013-L4038)

```diff
-       static Parse(xx, Hx, Ox) {
-         let rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           Kx = arguments.length > 4 ? arguments[4] : void 0;
-         const cx = xx.name;
-         let Jx, tx, Sx = null,
-           ox = null;
-         if (Hx instanceof lH.d ? Jx = Hx : (tx = Hx, Jx = tx.rj()), xx.customShader && (0, lx.c)(Jx.createEffectForParticles)) {
-           ox = xx.customShader;
-           const Hx = ox.shaderOptions.defines.length > 0 ? ox.shaderOptions.defines.join("\n") : "";
-           Sx = Jx.createEffectForParticles(ox.shaderPath.fragmentElement, ox.shaderOptions.uniforms, ox.shaderOptions.samplers, Hx)
-         }
-         const ix = new wH(cx, Kx || xx.ji, Hx, Sx, xx.isAnimationSheetEnabled);
-         if (ix.customShader = ox, ix._rootUrl = Ox, xx.id && (ix.id = xx.id), xx.subEmitters) {
-           ix.subEmitters = [];
-           for (const rx of xx.subEmitters) {
-             const xx = [];
- ... (10 more removed lines; see GitHub link above)
+       _updateCamera() {
+         this.utilityLayerScene.cameraToUseForPointers = this.getRenderCamera(), this.utilityLayerScene.activeCamera = this.getRenderCamera()
```

#### 87. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4040-L4055` → after: `L821-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L821-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L821-L842) · [Before (L4040-L4055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L4040-L4055)

```diff
-       serialize() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const Hx = {};
-         if (wH._Serialize(Hx, this, xx), Hx.textureMask = this.textureMask.Jhx(), Hx.customShader = this.customShader, Hx.preventAutoStart = this.preventAutoStart, Hx.worldOffset = this.worldOffset.Jhx(), this.metadata && (Hx.metadata = this.metadata), this.subEmitters) {
-           Hx.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
-           for (const Ox of this._subEmitters) {
-             const rx = [];
-             for (const Hx of Ox) Hx.particleSystem.doNotSerialize || rx.push(Hx.serialize(xx));
-             Hx.subEmitters.push(rx)
-           }
-         }
-         if (this._attractors && this._attractors.length) {
-           Hx.attractors = [];
-           for (const xx of this._attractors) Hx.attractors.push(xx.serialize())
-         }
-         return Hx
+     }
+     Xe._DefaultUtilityLayer = null, Xe._DefaultKeepDepthUtilityLayer = null;
+     const le = {
+       FindMainCamera: function(ee) {
+         return ee.findMainCamera()
+       },
+       FindMainObjectRenderer: function(ee) {
+         return ee.findMainObjectRenderer()
+       },
+       CreateUtilityLayerRenderer: function(ee) {
+         let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         const Pe = ee.PO,
+           Be = new Xe(Pe, Me, !0);
+         Be.utilityLayerScene.activeCamera = Pe.activeCamera;
+         let fe = le.FindMainCamera(Pe.frameGraph);
+         !fe && Pe.cameras.length > 0 && (fe = Pe.cameras[0]), fe && (Be.setRenderCamera(fe), Be.utilityLayerScene.activeCamera = fe);
+ ... (6 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4057-L4196` → after: `L844-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L844-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L844-L864) · [Before (L4057-L4196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L4057-L4196)

```diff
-       static _Serialize(xx, Hx, Ox) {
-         if (xx.name = Hx.name, xx.id = Hx.id, xx.ji = Hx.getCapacity(), xx.disposeOnStop = Hx.disposeOnStop, xx.manualEmitCount = Hx.manualEmitCount, Hx.emitter.position) {
-           const Ox = Hx.emitter;
-           xx.emitterId = Ox.id
-         } else {
-           const Ox = Hx.emitter;
-           xx.emitter = Ox.Jhx()
-         }
-         if (Hx.particleEmitterType && (xx.particleEmitterType = Hx.particleEmitterType.serialize()), Hx.particleTexture)
-           if (Ox) xx.texture = Hx.particleTexture.serialize();
-           else {
-             const Ox = Hx.particleTexture;
-             xx.textureName = Hx.particleTexture.name, xx.invertY = !!Ox._invertY;
-             const rx = {};
-             for (const xx of VH) rx[xx] = Ox[xx];
-             rx.samplingMode = Ox.samplingMode, xx.textureSettings = rx
- ... (124 more removed lines; see GitHub link above)
+     };
+     let Ge = null;
+ 
+     function Ve(ee, Me, Pe, Be) {
+       let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
+         Ee = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         Ne = arguments.length > 6 ? arguments[6] : void 0,
+         Qe = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         Fe = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
+       const {
+         height: ge,
+         width: Ue
+       } = Te(ee, Me, Pe);
+       if (!ge || !Ue) return void ke.d.Error("Invalid 'size' parameter !");
+       const Ke = Me.oW();
+       let de = Ke.activeCamera !== Me;
+ ... (5 more added lines; see GitHub link above)
```

#### 89. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4198-L4213` → after: `L866-L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L866-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L866-L977) · [Before (L4198-L4213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L4198-L4213)

```diff
-           xx.limitVelocityGradients = [];
-           for (const Hx of Ix) {
-             const Ox = {
-               gradient: Hx.gradient,
-               factor1: Hx.factor1
-             };
-             void 0 !== Hx.factor2 ? Ox.factor2 = Hx.factor2 : Ox.factor2 = Hx.factor1, xx.limitVelocityGradients.push(Ox)
-           }
-           xx.limitVelocityDamping = Hx.limitVelocityDamping
-         }
-         Hx.noiseTexture && (xx.noiseTexture = Hx.noiseTexture.serialize())
-       }
-       clone(xx, Hx) {
-         let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const rx = {
-           ...this._customWrappers
+           const Me = new Blob([ee]);
+           ie.f.DownloadBlob(Me), Be && Be("")
+         } else Be && Be(ee)
+       }), fe, 1, ee.getCreationOptions().antialias, void 0, void 0, void 0, void 0, Ne) : ee.onEndFrameObservable.addOnce((() => {
+         Ge || (Ge = document.createElement("canvas")), Ge.width = Ue, Ge.height = ge;
+         const Me = Ge.getContext("2d"),
+           Pe = ee.getRenderingCanvas();
+         if (!Me || !Pe) return void ke.d.Error("Failed to create screenshot. Rendering context or rendering canvas is not available.");
+         const de = Pe.width,
+           me = Pe.height,
+           Oe = Ge.width,
+           Re = Ge.height,
+           ue = Oe / de,
+           Ze = Re / me,
+           Se = Qe ? Math.max(ue, Ze) : Math.min(ue, Ze),
+           re = de * Se,
+ ... (96 more added lines; see GitHub link above)
```

#### 90. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4215-L4228` → after: `L979-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L979-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L979-L1003) · [Before (L4215-L4228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L4215-L4228)

```diff
-         let Kx = null;
-         const hx = this._engine;
-         if ((0, lx.c)(hx.createEffectForParticles) && null != this.customShader) {
-           Kx = this.customShader;
-           const xx = Kx.shaderOptions.defines.length > 0 ? Kx.shaderOptions.defines.join("\n") : "",
-             Hx = hx.createEffectForParticles(Kx.shaderPath.fragmentElement, Kx.shaderOptions.uniforms, Kx.shaderOptions.samplers, xx);
-           rx[0] ? rx[0].effect = Hx : this.setCustomEffect(Hx, 0)
-         }
-         const cx = this.serialize(Ox),
-           Jx = !1 === Ox && this.particleTexture ? this.particleTexture.clone() : null;
-         Jx && (cx.textureName = void 0);
-         const tx = wH.Parse(cx, this._scene || this._engine, this._rootUrl);
-         return tx.name = xx, tx.customShader = Kx, tx._customWrappers = rx, Jx && (tx.particleTexture = Jx), void 0 === Hx && (Hx = this.emitter), this.noiseTexture && (tx.noiseTexture = this.noiseTexture.clone()), tx.emitter = Hx, this.preventAutoStart || tx.start(), tx
-       }
+       if (ge) {
+         const ee = new Ke("antialiasing", 1, be.activeCamera);
+         Xe.addPostProcess(ee), ee.autoClear = !0, ee.onEffectCreatedObservable.addOnce((ee => {
+           ee.isReady() ? Ge() : ee.onCompiled = () => {
+             Ge()
+           }
+         }))
+       } else Ge()
+     }
+     async function We(ee, Me, Pe) {
+       let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
+         fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
+         Ee = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         Ne = arguments.length > 6 ? arguments[6] : void 0,
+         Qe = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         Fe = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+ ... (9 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4230-L4255` → after: `L1005-L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1005-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L1005-L1077) · [Before (L4230-L4255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L4230-L4255)

```diff
-     wH.BILLBOARDMODE_Y = 2, wH.BILLBOARDMODE_ALL = 7, wH.BILLBOARDMODE_STRETCHED = 8, wH.BILLBOARDMODE_STRETCHED_LOCAL = 9;
-     let BH = !1;
-     BH || (BH = !0, nH._ParseParticleSystem = wH.Parse)
-   },
-   55003: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       SkyMaterial: () => Tx,
-       _MaxColorValueForRenderTarget: () => fx
-     });
-     var rx = Ox(42735),
-       Kx = Ox(42738),
-       hx = Ox(42758),
-       cx = Ox(39424),
-       Jx = Ox(43036),
-       tx = Ox(43093),
-       Sx = Ox(54943),
- ... (10 more removed lines; see GitHub link above)
+     async function Ye(ee, Me, Pe) {
+       let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
+         fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
+         Ee = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         Ne = arguments.length > 6 ? arguments[6] : void 0,
+         Qe = arguments.length > 7 ? arguments[7] : void 0,
+         Fe = arguments.length > 8 ? arguments[8] : void 0,
+         ge = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
+         Ue = arguments.length > 10 ? arguments[10] : void 0;
+       const Ke = ee.engine,
+         ke = ee.textureManager,
+         {
+           height: ie,
+           width: me,
+           finalWidth: Oe,
+           finalHeight: ue
+ ... (57 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4259-L4266` → after: `L1095-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1095-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L1095-L1108) · [Before (L4259-L4266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L4259-L4266)

```diff
-     function fx(xx) {
-       switch (xx) {
-         case Sx.e.TEXTURETYPE_HALF_FLOAT:
-           return 65504;
-         case Sx.e.TEXTURETYPE_FLOAT:
-           return 3e38;
-         default:
-           return 1
+     function Te(ee, Me, Pe) {
+       let Be = 0,
+         fe = 0,
+         Ee = 0,
+         Ne = 0;
+       if ("object" === typeof Pe) {
+         const Qe = Pe.precision ? Math.abs(Pe.precision) : 1;
+         Pe.width && Pe.height ? (Be = Pe.height * Qe, fe = Pe.width * Qe) : Pe.width && !Pe.height ? (fe = Pe.width * Qe, Be = Math.round(fe / ee.getAspectRatio(Me))) : Pe.height && !Pe.width ? (Be = Pe.height * Qe, fe = Math.round(Be * ee.getAspectRatio(Me))) : (fe = Math.round( … [truncated]
+       } else isNaN(Pe) || (Be = Pe, fe = Pe, Ee = Pe, Ne = Pe);
+       return fe && (fe = Math.floor(fe)), Be && (Be = Math.floor(Be)), Ee && (Ee = Math.floor(Ee)), Ne && (Ne = Math.floor(Ne)), {
+         height: 0 | Be,
+         width: 0 | fe,
+         finalWidth: 0 | Ee,
+         finalHeight: 0 | Ne
```

#### 93. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4269-L4594` → after: `L1111-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1111-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/284.js#L1111-L1126) · [Before (L4269-L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/284.js#L4269-L4594)

```diff
-     let Tx = (() => {
-       var xx;
-       let Hx, Jx, Sx, ix, Tx, ax, Px, zx, Wx, Yx, Fx, ux, dx, Gx, bx, Mx = tx.d,
-         Qx = [],
-         mx = [],
-         sx = [],
-         nx = [],
-         lx = [],
-         ex = [],
-         px = [],
-         Ex = [],
-         Rx = [],
-         Ux = [],
-         qx = [],
-         Lx = [],
-         Vx = [],
- ... (310 more removed lines; see GitHub link above)
+     const xe = {
+       CreateScreenshot: Ve,
+       CreateScreenshotAsync: ye,
+       CreateScreenshotWithResizeAsync: Le,
+       CreateScreenshotUsingRenderTarget: Ce,
+       CreateScreenshotUsingRenderTargetAsync: We,
+       CreateScreenshotForFrameGraphAsync: Ye
+     };
+     let He = !1;
+ 
+     function qe() {
+       if (He) return;
+       He = !0;
+       ie.f.CreateScreenshot = Ve, ie.f.CreateScreenshotAsync = ye, ie.f.CreateScreenshotUsingRenderTarget = Ce, ie.f.CreateScreenshotUsingRenderTargetAsync = We
+     }
+     qe()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/285.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/285.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2)

#### 1. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L4-L163` → after: `L4-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L4-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/285.js#L4-L72) · [Before (L4-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/285.js#L4-L163)

```diff
-   43690: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => cx,
-       f: () => Dx,
-       h: () => Sx
-     });
-     var rx, Kx = Ox(39472),
-       hx = Ox(39428);
-     ! function(xx) {
-       xx[xx.CW = 0] = "CW", xx[xx.CCW = 1] = "CCW"
-     }(rx || (rx = {}));
-     class cx {
-       static Interpolate(xx, Hx, Ox, rx, Kx) {
-         if (0 === xx) return 0;
-         const hx = 1 - 3 * rx + 3 * Hx,
-           cx = 3 * rx - 6 * Hx,
- ... (144 more removed lines; see GitHub link above)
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
+         Me.normal.x = Pe[3] + Pe[2], Me.normal.y = Pe[7] + Pe[6], Me.normal.z = Pe[11] + Pe[10], Me.d = Pe[15] + Pe[14], Me.normalize()
+       }
+       static GetFarPlaneToRef(ee, Me) {
+ ... (53 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L165-L300` → after: `L74-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L74-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/285.js#L74-L138) · [Before (L165-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/285.js#L165-L300)

```diff
-         for (let Ox = xx - 1, rx = 0; rx < xx; Ox = rx++) Hx += this._points[Ox].x * this._points[rx].y - this._points[rx].x * this._points[Ox].y;
-         return .5 * Hx
-       }
-       getPoints() {
-         return this._points
-       }
-       getPointAtLengthPosition(xx) {
-         if (xx < 0 || xx > 1) return hx.m.Zero();
-         const Hx = xx * this.length();
-         let Ox = 0;
-         for (let rx = 0; rx < this._points.length; rx++) {
-           const xx = (rx + 1) % this._points.length,
-             Kx = this._points[rx],
-             cx = this._points[xx].subtract(Kx),
-             Jx = cx.length() + Ox;
-           if (Hx >= Ox && Hx <= Jx) {
- ... (120 more removed lines; see GitHub link above)
+         return 0 !== ee && (Me = 1 / ee), this.normal.x *= Me, this.normal.y *= Me, this.normal.z *= Me, this.d *= Me, this
+       }
+       transform(ee) {
+         const Me = fe._TmpMatrix;
+         ee.invertToRef(Me);
+         const Pe = Me.m,
+           Be = this.normal.x,
+           Ee = this.normal.y,
+           Ne = this.normal.z,
+           Qe = this.d,
+           Fe = Be * Pe[0] + Ee * Pe[1] + Ne * Pe[2] + Qe * Pe[3],
+           ge = Be * Pe[4] + Ee * Pe[5] + Ne * Pe[6] + Qe * Pe[7],
+           Ue = Be * Pe[8] + Ee * Pe[9] + Ne * Pe[10] + Qe * Pe[11],
+           Ke = Be * Pe[12] + Ee * Pe[13] + Ne * Pe[14] + Qe * Pe[15];
+         return new fe(Fe, ge, Ue, Ke)
+       }
+ ... (49 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L339` → after: `L177-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L177-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/285.js#L177-L188) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/285.js#L339)

```diff
-   41066: (xx, Hx, Ox) => {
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
+   41287: (ee, Me, Pe) => {
```

#### 4. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L362` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/285.js#L211) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/285.js#L362)

```diff
-         const Hx = xx => xx < 10 ? "0" + xx : "" + xx,
+         const Me = ee => ee < 10 ? "0" + ee : "" + ee,
```

#### 5. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L377` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/285.js#L226) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/285.js#L377)

```diff
-         const tx = `<div style='color:${cx.color}'>${hx}</div><br>`;
+         const Fe = `<div style='color:${Ne.color}'>${Ee}</div><br>`;
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/286.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/286.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469)

#### 1. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/286.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/286.js#L2)

```diff
- export const ids = [286];
+ export const ids = [285, 286];
```

#### 2. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L4-L40` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/286.js#L4-L11) · [Before (L4-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/286.js#L4-L40)

```diff
-   41538: (xx, Hx, Ox) => {
-     function rx(xx) {
-       return void 0 === xx ? void 0 : [xx[0], xx[1], xx[2]]
-     }
- 
-     function Kx(xx) {
-       const Hx = xx.particles;
-       return {
-         opts: {
-           texture: Hx.texture,
-           ji: Hx.ji,
-           minLifeTime: Hx.minLifeTime,
-           maxLifeTime: Hx.maxLifeTime,
-           minSize: Hx.minSize,
-           maxSize: Hx.maxSize,
-           minEmitPower: Hx.minEmitPower,
- ... (21 more removed lines; see GitHub link above)
+   65995: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       RegisterShaderMaterial: () => Be.b,
+       ShaderMaterial: () => Be.l,
+       ShaderMaterialCreateFromSnippetAsync: () => Be.d,
+       ShaderMaterialParse: () => Be.j,
+       ShaderMaterialParseFromFileAsync: () => Be.g,
+       ShaderMaterialParseFromSnippetAsync: () => Be.h
```

#### 3. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L42-L57` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/286.js#L13-L14) · [Before (L42-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/286.js#L42-L57)

```diff
-     var rx = Ox(224);
-     const Kx = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2" … [truncated]
-       hx = "PetRoot";
-     let cx = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
-       Jx = Kx;
-     new Map, new Map;
- 
-     function tx(xx) {
-       var Hx;
-       return null !== (Hx = (0, rx.b)(cx, xx)) && void 0 !== Hx ? Hx : null
-     }
- 
-     function Sx(xx) {
-       var Hx;
-       return null !== (Hx = (0, rx.b)(Jx, xx)) && void 0 !== Hx ? Hx : null
-     }
+     var Be = Pe(43480);
+     (0, Be.b)()
```

#### 4. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L59` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/286.js#L16) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/286.js#L59)

```diff
-   41544: (xx, Hx, Ox) => {
+   40247: (ee, Me, Pe) => {
```

#### 5. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L61-L63` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/286.js#L18) · [Before (L61-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/286.js#L61-L63)

```diff
-       d: () => rx,
-       f: () => Kx,
-       h: () => hx
+       d: () => fe
```

#### 6. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L66-L73` → after: `L22-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/286.js#L22-L25) · [Before (L66-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/286.js#L66-L73)

```diff
-       constructor() {
-         this.pose = {
-           pos: [0, 0, 0],
-           yaw: 0,
-           mode: "flying",
-           seated: !1,
-           clip: void 0
-         }, this.sN = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0
+       static GetPlanes(ee) {
+         const Me = [];
+         for (let Pe = 0; Pe < 6; Pe++) Me.push(new Be.d(0, 0, 0, 0));
+         return fe.GetPlanesToRef(ee, Me), Me
```

#### 7. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L75-L106` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/286.js#L27-L29) · [Before (L75-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/286.js#L75-L106)

```diff
-       step(xx) {
-         var Hx;
-         const {
-           feet: Ox,
-           heading: rx,
-           tuning: cx
-         } = xx, Jx = Math.min(Math.max(xx.dt, 0), .1), {
-           pose: tx,
-           sN: Sx,
-           target: Dx
-         } = this;
-         if (this.started && Jx > 0) {
-           const xx = Math.hypot(Ox[0] - this.lastFeet[0], Ox[1] - this.lastFeet[1], Ox[2] - this.lastFeet[2]);
-           this.speed += (xx / Jx - this.speed) * Math.min(Jx / .15, 1)
-         }
-         this.lastFeet[0] = Ox[0], this.lastFeet[1] = Ox[1], this.lastFeet[2] = Ox[2], this.stillS = this.speed > .3 ? 0 : this.stillS + Jx;
- ... (16 more removed lines; see GitHub link above)
+       static GetNearPlaneToRef(ee, Me) {
+         const Pe = ee.m;
+         Me.normal.x = Pe[3] + Pe[2], Me.normal.y = Pe[7] + Pe[6], Me.normal.z = Pe[11] + Pe[10], Me.d = Pe[15] + Pe[14], Me.normalize()
```

#### 8. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L108-L109` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/286.js#L31-L33) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/286.js#L108-L109)

```diff
-       reset() {
-         this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.pose.mode = "flying", this.pose.seated = !1
+       static GetFarPlaneToRef(ee, Me) {
+         const Pe = ee.m;
+         Me.normal.x = Pe[3] - Pe[2], Me.normal.y = Pe[7] - Pe[6], Me.normal.z = Pe[11] - Pe[10], Me.d = Pe[15] - Pe[14], Me.normalize()
```

#### 9. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L111-L112` → after: `L35-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L35-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/286.js#L35-L57) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/286.js#L111-L112)

```diff
-       Nh(xx) {
-         return "perched" === xx ? this.perchLocked ? "perch" : "land" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
+       static GetLeftPlaneToRef(ee, Me) {
+         const Pe = ee.m;
+         Me.normal.x = Pe[3] + Pe[0], Me.normal.y = Pe[7] + Pe[4], Me.normal.z = Pe[11] + Pe[8], Me.d = Pe[15] + Pe[12], Me.normalize()
+       }
+       static GetRightPlaneToRef(ee, Me) {
+         const Pe = ee.m;
+         Me.normal.x = Pe[3] - Pe[0], Me.normal.y = Pe[7] - Pe[4], Me.normal.z = Pe[11] - Pe[8], Me.d = Pe[15] - Pe[12], Me.normalize()
+       }
+       static GetTopPlaneToRef(ee, Me) {
+         const Pe = ee.m;
+         Me.normal.x = Pe[3] - Pe[1], Me.normal.y = Pe[7] - Pe[5], Me.normal.z = Pe[11] - Pe[9], Me.d = Pe[15] - Pe[13], Me.normalize()
+       }
+       static GetBottomPlaneToRef(ee, Me) {
+         const Pe = ee.m;
+         Me.normal.x = Pe[3] + Pe[1], Me.normal.y = Pe[7] + Pe[5], Me.normal.z = Pe[11] + Pe[9], Me.d = Pe[15] + Pe[13], Me.normalize()
+       }
+ ... (7 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L125` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/286.js#L61) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/286.js#L125)

```diff
-   41515: (xx, Hx, Ox) => {
+   40253: (ee, Me, Pe) => {
```

#### 11. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L127` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/286.js#L63) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/286.js#L127)

```diff
-       c: () => hx
+       d: () => fe
```

#### 12. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L129-L137` → after: `L65-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L65-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/286.js#L65-L142) · [Before (L129-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/286.js#L129-L137)

```diff
-     var rx = Ox(39424),
-       Kx = Ox(40224);
- 
-     function hx(xx, Hx) {
-       var Ox;
-       xx.blendMode = Hx.blendMode, xx.minLifeTime = Hx.minLifeTime, xx.maxLifeTime = Hx.maxLifeTime, xx.minSize = Hx.minSize, xx.maxSize = Hx.maxSize, xx.minEmitPower = Hx.minEmitPower, xx.maxEmitPower = Hx.maxEmitPower;
-       const hx = null !== (Ox = Hx.gravity) && void 0 !== Ox ? Ox : [0, 0, 0];
-       xx.gravity = new rx.hj(hx[0], hx[1], hx[2]);
-       for (const rx of Hx.colorGradients) xx.addColorGradient(rx.timeFraction, (0, Kx.k)(rx.minColor), rx.maxColor ? (0, Kx.k)(rx.maxColor) : void 0)
+     var Be = Pe(39549);
+     class fe {
+       constructor(ee, Me, Pe, fe) {
+         this.normal = new Be.v(ee, Me, Pe), this.d = fe
+       }
+       GEe() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
+       }
+       clone() {
+         return new fe(this.normal.x, this.normal.y, this.normal.z, this.d)
+       }
+       getClassName() {
+         return "Plane"
+       }
+       getHashCode() {
+         let ee = this.normal.getHashCode();
+ ... (62 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L140` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/286.js#L146) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/286.js#L140)

```diff
-   41129: (xx, Hx, Ox) => {
+   41285: (ee, Me, Pe) => {
```

#### 14. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L142-L147` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/286.js#L148) · [Before (L142-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/286.js#L142-L147)

```diff
-       d: () => ax,
-       h: () => Wx,
-       i: () => zx,
-       k: () => Fx,
-       m: () => ux,
-       o: () => Tx
+       c: () => Ee
```

#### 15. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L149-L205` → after: `L150-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L150-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/286.js#L150-L181) · [Before (L149-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/286.js#L149-L205)

```diff
-     var rx = Ox(390),
-       Kx = Ox(41138),
-       hx = Ox(4121),
-       cx = Ox(4125),
-       Jx = Ox(41131),
-       tx = Ox(41136),
-       Sx = Ox(17),
-       Dx = Ox(107),
-       ox = Ox(4249),
-       ix = Ox(99),
-       Xx = Ox(136),
-       Ix = Ox(29),
-       jx = Ox(369),
-       Nx = Ox(5125),
-       Ax = Ox(120);
-     const fx = {
- ... (41 more removed lines; see GitHub link above)
+     var Be = Pe(41287);
+     const fe = (ee, Me, Pe) => ee ? ee.getClassName && "Mesh" === ee.getClassName() ? null : !ee.getClassName || "SubMesh" !== ee.getClassName() && "PhysicsBody" !== ee.getClassName() ? ee.clone ? ee.clone() : Array.isArray(ee) ? ee.slice() : Pe && "object" === typeof ee ? {
+       ...ee
+     } : null : ee.clone(Me) : null;
+     class Ee {
+       static DeepCopy(ee, Me, Pe, Ee) {
+         let Ne = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const Qe = function(ee) {
+           const Me = [];
+           do {
+             const Pe = Object.getOwnPropertyNames(ee);
+             for (const ee of Pe) - 1 === Me.indexOf(ee) && Me.push(ee)
+           } while (ee = Object.getPrototypeOf(ee));
+           return Me
+         }(ee);
+         for (const ge of Qe) {
+ ... (16 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L207-L210` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/286.js#L183) · [Before (L207-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/286.js#L207-L210)

```diff
-             const xx = (0, Kx.b)(Nx);
-             (0, ix.setWebGpuFallbackReason)(xx ? fx[xx] : Dx);
-             const Hx = null === Nx || void 0 === Nx ? void 0 : Nx.fallbackReason;
-             return "string" === typeof Hx ? (console.warn(`Lite could not start, falling back to WebGL: ${String(Nx)}`), Hx) : (console.error("Failed to initialise the Lite renderer, falling back to WebGL.", Nx), "it failed to start (see the console)")
+             Be.d.Warn(Fe.message)
```

#### 17. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L212-L223` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/286.js#L185) · [Before (L212-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/286.js#L212-L223)

```diff
-         }(xx, Hx, "setting" === Ox.source, Ox.choice);
-         if ("lite" === Ox.choice && Ix.g.setItem(Ax.u, "string" === typeof Jx), "string" !== typeof Jx) return Sx.b.followGameGpu((0, Xx.l)(), Jx.sampleCount > 1), (0, ix.setWebGpuFallbackReason)("none"), (0, cx.t)(Ox), (0, hx.y)(Jx), {
-           lite: Jx
-         };
-         Dx = (0, cx.b)(Ox.choice, [Jx]), xx.replaceWith(xx.cloneNode(!1))
-       } else "lite" === Ox.requested ? (0, ix.setWebGpuFallbackReason)("load_failed") : "default" === Ox.source && Hx.webGpuDefaultOffReason ? (0, ix.setWebGpuFallbackReason)(Hx.webGpuDefaultOffReason) : (0, ix.setWebGpuFallbackReason)("not_requested");
-       return (0, cx.t)({
-         ...Ox,
-         choice: "webgl2",
-         fallbackReason: Dx
-       }), Sx.b.followGameGpu(null), {
-         lite: null
+         }
```

#### 18. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L226` → after: `L188-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/286.js#L188-L189) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/286.js#L226)

```diff
- 
+   },
+   40391: (ee, Me, Pe) => {
```

#### 19. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L228-L247` → after: `L191-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L191-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/286.js#L191-L193) · [Before (L228-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/286.js#L228-L247)

```diff
-       return Promise.all([Ox.e(296), Ox.e(297), Ox.e(294), Ox.e(304), Ox.e(298), Ox.e(303), Ox.e(301), Ox.e(293), Ox.e(306), Ox.e(316), Ox.e(305), Ox.e(299), Ox.e(300), Ox.e(284), Ox.e(0)]).then((() => Ox(54908)))
-     }
-     async function zx() {
-       return (await Px()).createSceneParticleSystem
-     }
-     async function Wx() {
-       Promise.all([Ox.e(296), Ox.e(626)]).then((() => Ox(54991))).then((xx => {
-         xx.installImageBitmapTextureLoader()
-       })).catch((() => {}));
-       const [xx, Hx] = await Promise.all([Px(), Promise.all([Ox.e(296), Ox.e(297), Ox.e(294), Ox.e(304), Ox.e(298), Ox.e(303), Ox.e(301), Ox.e(293), Ox.e(306), Ox.e(316), Ox.e(305), Ox.e(299), Ox.e(300), Ox.e(284), Ox.e(0)]).then((() => Ox(55003))), Promise.all([Ox.e(296), Ox.e(2 … [truncated]
-       return (0, Jx.f)(Hx.SkyMaterial), xx.default
-     }
- 
-     function Yx(xx) {
-       return "lite" === (0, cx.q)((0, cx.m)(xx, !1)).choice && (0, ix.getWebGpuSupported)() && !Ix.g.getItem(Ax.u)
-     }
- ... (4 more removed lines; see GitHub link above)
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ee => {
+         const Me = 16 * Math.random() | 0;
+         return ("x" === ee ? Me : 3 & Me | 8).toString(16)
```

#### 20. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L263-L278` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/286.js#L198) · [Before (L263-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/286.js#L263-L278)

```diff
-     });
-     var rx = Ox(17),
-       Kx = Ox(35895),
-       hx = Ox(4249);
- 
-     function cx(xx) {
-       var Hx;
-       return null !== (Hx = xx.parentElement) && void 0 !== Hx ? Hx : xx
-     }
- 
-     function Jx(xx, Hx) {
-       if (xx.clientWidth <= 0 || xx.clientHeight <= 0 || Kx.b.isHeld()) return null;
-       const Ox = (0, hx.s)(),
-         [cx, Jx] = Hx.size(Ox);
-       return (0, hx.y)(cx, Jx, Ox, rx.b.get("clientEscMenuOptions").pixelScale)
-     }
+     })
```

#### 21. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L280` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/286.js#L200) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/286.js#L280)

```diff
-   41256: (xx, Hx, Ox) => {
+   41287: (ee, Me, Pe) => {
```

#### 22. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L285-L713` → after: `L204-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L204-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/286.js#L204-L210) · [Before (L285-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/286.js#L285-L713)

```diff
-     const rx = 2.2;
- 
-     function Kx(xx) {
-       let Hx = 0;
-       return xx > 5 && (Hx = .12 * Math.min(xx - 5, 15), xx > 20 && (Hx += .01 * (xx - 20))), 1.4 + Hx
-     }
-   },
-   41248: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => cx,
-       e: () => Jx,
-       h: () => hx,
-       l: () => Xx,
-       p: () => tx,
-       q: () => Dx,
-       s: () => Sx,
- ... (413 more removed lines; see GitHub link above)
+     class Be {
+       static _CheckLimit(ee, Me) {
+         let Pe = Be._LogLimitOutputs[ee];
+         return Pe ? Pe.current++ : (Pe = {
+           limit: Me,
+           current: 1
+         }, Be._LogLimitOutputs[ee] = Pe), Pe.current <= Pe.limit
```

#### 23. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L715-L725` → after: `L212-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L212-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/286.js#L212-L217) · [Before (L715-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/286.js#L715-L725)

```diff
-       const rx = Ox + ex.VERTICAL_PADDING,
-         Kx = [];
-       let hx = 0;
-       hx += xH(void 0, xx[0]);
-       for (let cx = 0; cx < xx.length; cx++) {
-         const Ox = xx[cx],
-           rx = {
-             x: hx,
-             width: 0
-           };
-         hx += yx(Ox, Hx), hx += xH(Ox, xx[cx + 1]), rx.width = hx - rx.x, Kx.push(rx)
+       static _GenerateLimitMessage(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const Pe = Be._LogLimitOutputs[ee];
+         if (!Pe || !Be.MessageLimitReached) return;
+         const fe = this._Levels[Me];
+         Pe.current === Pe.limit && Be[fe.name](Be.MessageLimitReached.replace(/%LIMIT%/g, "" + Pe.limit).replace(/%TYPE%/g, fe.name ?? ""))
```

#### 24. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L727-L730` → after: `L219-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/286.js#L219-L220) · [Before (L727-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/286.js#L727-L730)

```diff
-       return {
-         width: hx,
-         height: rx,
-         sizeCache: Kx
+       static _AddLogEntry(ee) {
+         Be._LogCache = ee + Be._LogCache, Be.OnNewCacheEntry && Be.OnNewCacheEntry(ee)
```

#### 25. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L732-L856` → after: `L222-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L222-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/286.js#L222-L225) · [Before (L732-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/286.js#L732-L856)

```diff
-     }
- 
-     function yx(xx, Hx) {
-       if (Vx(xx)) return SH(xx);
-       if (wx(xx)) return function(xx) {
-         const Hx = Zx(xx);
-         if (!Hx) return Ex;
-         const [Ox, rx] = Hx.icon;
-         return Ex * (Ox / rx)
-       }(xx.icon) + ex.HORIZONTAL_PADDING;
-       const Ox = Bx(xx);
-       return function(xx, Hx, Ox) {
-         return Ox.font = Hx, Ox.measureText(xx).width
-       }(Cx(xx), Ox, Hx)
-     }
- 
- ... (109 more removed lines; see GitHub link above)
+       static _FormatMessage(ee) {
+         const Me = ee => ee < 10 ? "0" + ee : "" + ee,
+           Pe = new Date;
+         return "[" + Me(Pe.getHours()) + ":" + Me(Pe.getMinutes()) + ":" + Me(Pe.getSeconds()) + "]: " + ee
```

#### 26. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L858-L878` → after: `L227-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L227-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/286.js#L227-L239) · [Before (L858-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/286.js#L858-L878)

```diff
-       const Xx = (0, Dx.h)(Kx);
-       if (wx(xx)) {
-         const Kx = null !== cx && void 0 !== cx ? cx : yx(xx, Xx);
-         return function(xx, Hx, Ox, rx, Kx, hx) {
-           var cx, Jx;
-           hx.fillStyle = xx.mainRGB, hx.fillRect(Hx, Ox, rx, Kx);
-           const tx = Zx(xx.icon);
-           if (!tx) return;
-           const Sx = (null === (cx = xx.nameTag) || void 0 === cx ? void 0 : cx.iconRGB) || "white",
-             Dx = (null === (Jx = xx.nameTag) || void 0 === Jx ? void 0 : Jx.iconShadowRGB) || "black",
-             [ox, ix, , , Xx] = tx.icon,
-             Ix = "string" === typeof Xx ? Xx : Xx.join(" "),
-             jx = Ex / ix,
-             Nx = Hx + (rx - ox * jx) / 2,
-             Ax = Ox + (Kx - Ex) / 2,
-             fx = new Path2D(Ix),
- ... (5 more removed lines; see GitHub link above)
+       static _LogDisabled(ee, Me) {}
+       static _LogEnabled() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           Me = arguments.length > 1 ? arguments[1] : void 0,
+           Pe = arguments.length > 2 ? arguments[2] : void 0;
+         const fe = Array.isArray(Me) ? Me[0] : Me;
+         if (void 0 !== Pe && !Be._CheckLimit(fe, Pe)) return;
+         const Ee = Be._FormatMessage(fe),
+           Ne = this._Levels[ee],
+           Qe = Array.isArray(Me) ? Me.slice(1) : [];
+         Ne.logFunc && Ne.logFunc("BJS - " + Ee, ...Qe);
+         const Fe = `<div style='color:${Ne.color}'>${Ee}</div><br>`;
+         Be._AddLogEntry(Fe), Be._GenerateLimitMessage(fe, ee)
```

#### 27. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L880-L909` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/286.js#L241-L242) · [Before (L880-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/286.js#L880-L909)

```diff
-       const Ix = Cx(xx);
-       if (0 === Ix.length) return 0;
-       const jx = Bx(xx);
-       Xx.font = jx;
-       const Nx = null !== cx && void 0 !== cx ? cx : yx(xx, Xx),
-         Ax = Lx(xx) && null !== (ox = (0, hx.Ub)(xx.style)) && void 0 !== ox ? ox : "white";
-       let Tx = Ox + rx;
-       return Tx -= ex.VERTICAL_PADDING, Tx += Lx(xx) ? 5 : 0,
-         function(xx, Hx, Ox, rx, Kx, hx, cx) {
-           let Jx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : ex.TEXT_SHADOW_WIDTH;
-           for (const tx of [-1, 1])
-             for (const Kx of [-1, 1]) JH(cx, xx, Hx + Jx * tx, Ox + Jx * Kx, rx, hx);
-           JH(cx, xx, Hx, Ox, rx, Kx)
-         }(Ix, Hx, Tx, jx, Ax, "black", Xx), Nx
-     }
- 
- ... (14 more removed lines; see GitHub link above)
+       static get LogCache() {
+         return Be._LogCache
```

#### 28. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L911-L961` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/286.js#L244-L245) · [Before (L911-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/286.js#L911-L961)

```diff
-       return ex.DEFAULT_FONT_SIZE
-     }
- 
-     function DH(xx, Hx, Ox) {
-       let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-         Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
-         hx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-       const cx = xx.yo.qL(),
-         Jx = (0, fx.e)(xx, `${Ox}Tex`, rx, Kx, {
-           mipped: ox.l.nearestLinearMipLinear,
-           unmipped: ox.l.nearestLinearMipNearest
-         }),
-         tx = (0, ix.r)(xx.yo, Ox, (0, Xx.i)({
-           width: 1,
-           height: 1
-         }));
- ... (35 more removed lines; see GitHub link above)
+       static ClearLogCache() {
+         Be._LogCache = "", Be._LogLimitOutputs = {}, Be.errorsCount = 0
```

#### 29. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L963-L1056` → after: `L247-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L247-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/286.js#L247-L254) · [Before (L963-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/286.js#L963-L1056)

```diff
-     }
- 
-     function oH(xx, Hx) {
-       let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const Kx = (0, Nx.p)(Hx, Ox, rx);
-       return xx.renderingGroupId = Kx ? Nx.c : Nx.h, Kx
-     }
-   },
-   41069: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => Sx,
-       e: () => cx,
-       g: () => tx,
-       i: () => Jx
-     });
- ... (78 more removed lines; see GitHub link above)
+       static set LogLevels(ee) {
+         Be.Log = Be._LogDisabled, Be.Warn = Be._LogDisabled, Be.Error = Be._LogDisabled;
+         const Me = [Be.MessageLogLevel, Be.WarningLogLevel, Be.ErrorLogLevel];
+         for (const Pe of Me)
+           if ((ee & Pe) === Pe) {
+             const ee = this._Levels[Pe];
+             Be[ee.name] = Be._LogEnabled.bind(Be, Pe)
+           }
```

#### 30. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1060-L1062` → after: `L257-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L257-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/286.js#L257-L269) · [Before (L1060-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/286.js#L1060-L1062)

```diff
-     Kx.keys = function() {
-       return Object.keys(rx)
-     }, Kx.resolve = hx, xx.exports = Kx, Kx.id = 41182
+     Be.NoneLogLevel = 0, Be.MessageLogLevel = 1, Be.WarningLogLevel = 2, Be.ErrorLogLevel = 4, Be.AllLogLevel = 7, Be.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Be._LogCache = "", Be._LogLimitOutputs = {}, Be._Levels =  … [truncated]
+       color: "white",
+       logFunc: console.log,
+       name: "Log"
+     }, {
+       color: "orange",
+       logFunc: console.warn,
+       name: "Warn"
+     }, {}, {
+       color: "red",
+       logFunc: console.error,
+       name: "Error"
+     }], Be.errorsCount = 0, Be.Log = Be._LogEnabled.bind(Be, Be.MessageLogLevel), Be.Warn = Be._LogEnabled.bind(Be, Be.WarningLogLevel), Be.Error = Be._LogEnabled.bind(Be, Be.ErrorLogLevel)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/287.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/287.js` (78 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1)

#### 1. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L4` → after: `L4-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L4-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L4-L74) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L4)

```diff
-   43627: (xx, Hx, Ox) => {
+   41061: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Ne
+     });
+     var Be = Pe(41067);
+     const fe = [0, 0, 0];
+     class Ee {
+       constructor(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fe;
+         this.pool = ee, this.origin = Me, this.count = 0, this.free = []
+       }
+       take() {
+         var ee;
+         const Me = null !== (ee = this.free.pop()) && void 0 !== ee ? ee : this.count++;
+         return Me >= this.pool.TK && this.pool.grow(Math.max(2 * this.pool.TK, Me + 1)), this.hide(Me), Me
+       }
+ ... (55 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L7` → after: `L77-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L77-L78) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L7)

```diff
-       f: () => cx
+       g: () => Qe,
+       h: () => Fe
```

#### 3. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L9-L10` → after: `L80-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L80-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L80-L82) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L9-L10)

```diff
-     var rx = Ox(2322);
-     let Kx = !1;
+     const Be = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
+       fe = [0, 1, 2, 0, 2, 3],
+       Ee = [4, 5];
```

#### 4. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L12-L13` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L84-L85) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L12-L13)

```diff
-     function hx() {
-       Kx = !0
+     function Ne(ee, Me, Pe, Be, fe) {
+       for (let Ne = 0; Ne < 6; Ne++) Ee.includes(Ne) === fe && ge(ee, Me, Pe, Be, Ne)
```

#### 5. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L16-L17` → after: `L88-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L88-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L88-L115) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L16-L17)

```diff
-     function cx() {
-       Kx && (Kx = !1, (0, rx.e)())
+     function Qe(ee, Me, Pe, Be) {
+       for (let fe = 0; fe < 6; fe++) ge(ee, Me, Pe, Be, fe)
+     }
+ 
+     function Fe(ee, Me, Pe, Ee, Ne) {
+       for (let Qe = 0; Qe < 6; Qe++)
+         for (const Fe of [0, 1]) {
+           const [ge, Ue, Ke] = [Fe + 2, Fe + 1, (Fe + 3) % 4], ke = ee.length / 3;
+           for (const [Me, fe] of [
+               [Fe, Ue],
+               [ge, Ue],
+               [ge, Ke],
+               [Fe, Ke]
+             ])
+             for (let Fe = 0; Fe < 3; Fe++) {
+               const ge = Be[3 * (4 * Qe + Me) + Fe],
+ ... (12 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L20-L39` → after: `L118-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L118-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L118-L120) · [Before (L20-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L20-L39)

```diff
-   43476: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       B: () => sx,
-       F: () => Cx,
-       H: () => ex,
-       J: () => Mx,
-       L: () => lx,
-       M: () => bx,
-       N: () => Vx,
-       O: () => Lx,
-       S: () => mx,
-       b: () => wx,
-       d: () => Ex,
-       h: () => dx,
-       l: () => Bx,
-       n: () => Gx,
- ... (4 more removed lines; see GitHub link above)
+   41027: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       default: () => mu
```

#### 7. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L41-L62` → after: `L122-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L122-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L122-L581) · [Before (L41-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L41-L62)

```diff
-     var rx = Ox(1703),
-       Kx = Ox(21),
-       hx = Ox(1499),
-       cx = Ox(3594),
-       Jx = Ox(5983),
-       tx = Ox(5939),
-       Sx = Ox(4983);
-     let Dx, ox = !1,
-       ix = !1,
-       Xx = !1,
-       Ix = !1;
-     const jx = 1300,
-       Nx = 3e3;
-     let Ax = 0,
-       fx = !1,
-       Tx = !1,
- ... (6 more removed lines; see GitHub link above)
+     var Be = Pe(59);
+     const fe = [{
+         nameKey: "tierBurner",
+         cost: [],
+         islandRadius: 11.5,
+         machineAllowance: 16,
+         beltAllowance: 64,
+         newDeposits: [],
+         unlocks: [],
+         reward: null
+       }, {
+         nameKey: "tierCurrent",
+         cost: [{
+           item: "Iron Bar",
+           amount: 40
+         }, {
+ ... (444 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L68-L69` → after: `L587-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L587-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L587-L588) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L68-L69)

```diff
-     function dx() {
-       return Tx
+     function Fe(ee) {
+       Ne = ee
```

#### 9. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L73` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L599) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L73)

```diff
-       return Wx
+       return Ne ? fe.length : Ee
```

#### 10. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L76-L77` → after: `L602-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L602-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L602-L604) · [Before (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L76-L77)

```diff
-     function bx() {
-       return (0, hx.z)() && !Wx
+     function Ke(ee) {
+       var Me, Pe;
+       return null !== (Me = null === (Pe = fe[ee - 1]) || void 0 === Pe ? void 0 : Pe.reactorTier) && void 0 !== Me ? Me : 0
```

#### 11. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L80-L85` → after: `L607-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L607-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L607-L622) · [Before (L80-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L80-L85)

```diff
-     function Mx(xx) {
-       let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-       if (xx !== Wx) {
-         Wx = xx;
-         for (const xx of [...Fx]) xx(Wx);
-         Hx && Lx()
+     function ke(ee, Me) {
+       let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ke(ee) > 0;
+       return Pe && !Ne ? "hidden" : ee <= Me ? "open" : Pe ? Me < 5 ? "hidden" : Me < Ee ? "teaser" : "locked" : "locked"
+     }
+ 
+     function ie(ee, Me) {
+       let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const {
+         kind: Be,
+         n: fe
+       } = Oe(ee);
+       return {
+         key: Me[Be],
+         params: {
+           [Be]: Pe ? String(fe) : fe
+         }
```

#### 12. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L90-L91` → after: `L636-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L636-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L636-L652) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L90-L91)

```diff
-       return Fx.add(xx), () => {
-         Fx.delete(xx)
+       const Me = Ke(ee);
+       if (Me > 0) return {
+         kind: "atomic",
+         n: Me,
+         short: `A${Me}`
+       };
+       const Pe = function(ee) {
+         return ee >= 6 && ee <= 10 ? ee - 6 + 1 : 0
+       }(ee);
+       return Pe > 0 ? {
+         kind: "stage",
+         n: Pe,
+         short: `S${Pe}`
+       } : {
+         kind: "tier",
+         n: ee,
+ ... (1 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L95-L96` → after: `L656-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L656-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L656-L657) · [Before (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L95-L96)

```diff
-     function mx() {
-       (0, Jx.l)(cx.z.Menu, (0, hx.z)() ? 0 : cx.z.Menu)
+     function Re(ee) {
+       return fe[Math.max(1, Math.min(ee, fe.length)) - 1]
```

#### 14. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L99-L100` → after: `L660-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L660-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L660-L664) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L99-L100)

```diff
-     function sx() {
-       Tx = !1, ax = 0, mx(), Lx()
+     function ue(ee, Me) {
+       return ee < Me ? function(ee) {
+         var Me;
+         return null !== (Me = fe[ee]) && void 0 !== Me ? Me : null
+       }(ee) : null
```

#### 15. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L104-L106` → after: `L672-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L672-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L672-L673) · [Before (L104-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L104-L106)

```diff
-       return Yx.add(xx), () => {
-         Yx.delete(xx)
-       }
+       var Me;
+       return null !== (Me = ee.baf2CoreOpen) && void 0 !== Me ? Me : Ee
```

#### 16. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L110` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L678) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L110)

```diff
-       ix = !1, xx !== ox && (ox = xx, Ix = !1, clearTimeout(Dx), Xx = !ox && zx, ox ? (fx = !1, Tx = !1, ax = 0) : bx() && !zx && (Tx = !0), zx = !1, ox && !bx() && gx(), kx(), Xx && Lx())
+       return be.includes(ee)
```

#### 17. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L114` → after: `L685-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L685-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L685-L686) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L114)

```diff
-       xx !== fx && (fx = xx, xx || Lx())
+       var Me;
+       return null !== (Me = Ae[ee]) && void 0 !== Me ? Me : ["Workbench"]
```

#### 18. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L117-L118` → after: `L689-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L689-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L689-L690) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L117-L118)

```diff
-     function px() {
-       ix = !1, Ix || !0 !== (0, Sx.i)() || (Ix = !0, clearTimeout(Dx), Dx = setTimeout(Rx, jx))
+     function oe(ee) {
+       return ae(ee)[0]
```

#### 19. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L121-L122` → after: `L696-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L696-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L696-L697) · [Before (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L121-L122)

```diff
-     function Ex() {
-       return (!ix || performance.now() - Ax > Nx) && (ix = (0, tx.J)().lockPointer(), Ax = performance.now()), ix
+     function Xe(ee) {
+       return "on" === ee
```

#### 20. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L125-L126` → after: `L722-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L722-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L722-L723) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L125-L126)

```diff
-     function Rx() {
-       Ux() && qx() && Ex()
+     function Te(ee) {
+       return `lifeform:${(0,le.De)(ee)}`
```

#### 21. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L129-L130` → after: `L726-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L726-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L726-L736) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L129-L130)

```diff
-     function Ux() {
-       return bx() && !ox && !fx && !(0, rx.j)()
+     function xe(ee) {
+       if (!ee) return null;
+       if (ee.startsWith(We)) {
+         const Me = ee.slice(6);
+         return ye.includes(Me) ? Me : null
+       }
+       if (ee.endsWith(Ye)) {
+         const Me = ee.slice(0, -14);
+         return void 0 !== Ve[Me] ? Me : null
+       }
+       return null
```

#### 22. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L133-L134` → after: `L739-L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L739-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L739-L740) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L133-L134)

```diff
-     function qx() {
-       return Xx && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, Sx.e)()
+     function He(ee) {
+       return !0 === ee.mobFarm
```

#### 23. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L137-L138` → after: `L743-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L743-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L743-L744) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L137-L138)

```diff
-     function Lx() {
-       bx() ? Ux() && !Tx && qx() && Ex() : ox && !zx && gx()
+     function qe(ee, Me) {
+       return Le[Ve[Me]] * ee.opMs / 1e3
```

#### 24. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L141-L142` → after: `L750-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L750-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L750-L752) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L141-L142)

```diff
-     function Vx() {
-       Tx ? (0, Sx.g)() ? Zx() : ax = Px : Lx()
+     function je(ee) {
+       const Me = fe.findIndex((Me => Me.unlocks.includes(ee)));
+       return Me < 0 ? 1 : Me + 1
```

#### 25. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L145-L146` → after: `L755-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L755-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L755-L756) · [Before (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L145-L146)

```diff
-     function wx() {
-       ax > 0 && 0 === --ax && Zx()
+     function se(ee) {
+       return Math.floor(ee).toLocaleString("en-US")
```

#### 26. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L149-L150` → after: `L763-L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L763-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L763-L764) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L149-L150)

```diff
-     function Bx() {
-       ax = 0
+     function PM(ee, Me, Pe) {
+       return `${te} ${ee} ${Me} ${Pe}`
```

#### 27. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L153-L154` → after: `L767-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L767-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L767-L768) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L153-L154)

```diff
-     function Zx() {
-       Ux() && !0 === (0, Sx.i)() && Ex()
+     function BM(ee, Me, Pe) {
+       return `${eM} ${ee} ${Me} ${Pe}`
```

#### 28. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L157-L158` → after: `L771-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L771-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L771-L772) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L157-L158)

```diff
-     function gx() {
-       zx = !0, (0, tx.J)().unlockPointer()
+     function fM(ee) {
+       return `${eM} ${ee}`
```

#### 29. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L161-L164` → after: `L779-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L779-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L779-L801) · [Before (L161-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L161-L164)

```diff
-     function Cx() {
-       ix = !1, Xx = !1, Ix = !1, clearTimeout(Dx), fx = !1, Tx = !1, ax = 0, zx = !1;
-       const xx = ox;
-       ox = !1, xx && kx()
+     function NM(ee) {
+       const Me = EM.find((Me => {
+         let [Pe] = Me;
+         return ee.startsWith(Pe)
+       }));
+       if (!Me) return null;
+       const [Pe, Be] = Me, [fe, Ee, ...Ne] = ee.slice(Pe.length).trim().split(" "), Qe = Number(fe);
+       if (!Number.isSafeInteger(Qe) || Qe <= 0) return null;
+       if ("put" === Be && void 0 === Ee) return {
+         kind: "putAll",
+         seq: Qe
+       };
+       const Fe = function(ee) {
+         if (MM.includes(ee)) return ee;
+         const Me = Number(ee);
+         return /^\d+$/.test(ee) && Number.isSafeInteger(Me) && Me > 0 ? Me : null
+ ... (7 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L167-L169` → after: `L804-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L804-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L804-L806) · [Before (L167-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L167-L169)

```diff
-     function kx() {
-       for (const xx of [...Yx]) xx(ox);
-       Kx.j.ao("pointerLockUpdate", ox)
+     function QM(ee, Me) {
+       const Pe = "number" === typeof ee ? ee : "one" === ee ? 1 : "stack" === ee ? 99 : Me;
+       return Math.min(Me, Pe)
```

#### 31. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L186-L187` → after: `L809-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L809-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L809-L811) · [Before (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L186-L187)

```diff
-     function cx(xx) {
-       rx = xx
+     function FM(ee, Me) {
+       const Pe = ee => "number" === typeof ee ? ee : "one" === ee ? 1 : 99;
+       return "fill" === ee || "fill" === Me ? "fill" : Pe(ee) + Pe(Me)
```

#### 32. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L190-L191` → after: `L814-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L814-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L814-L830) · [Before (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L190-L191)

```diff
-     function Jx() {
-       return rx
+     function gM(ee, Me) {
+       const Pe = NM(ee),
+         Be = NM(Me),
+         fe = Pe && Be ? function(ee, Me) {
+           return "take" === ee.kind || "take" === Me.kind ? "take" === ee.kind && "take" === Me.kind && ee.item === Me.item ? {
+             ...Me,
+             mode: FM(ee.mode, Me.mode)
+           } : null : "putAll" === ee.kind || "putAll" === Me.kind ? {
+             kind: "putAll",
+             seq: Me.seq
+           } : ee.item === Me.item ? {
+             ...Me,
+             mode: FM(ee.mode, Me.mode)
+           } : null
+         }(Pe, Be) : null;
+       return fe ? "putAll" === (Ee = fe).kind ? fM(Ee.seq) : "put" === Ee.kind ? BM(Ee.seq, Ee.mode, Ee.item) : PM(Ee.seq, Ee.mode, Ee.item) : null;
+ ... (1 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L194-L195` → after: `L834-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L834-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L834-L836) · [Before (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L194-L195)

```diff
-     function tx(xx) {
-       Kx = xx
+     function KM(ee, Me) {
+       for (var Pe = arguments.length, Be = new Array(Pe > 2 ? Pe - 2 : 0), fe = 2; fe < Pe; fe++) Be[fe - 2] = arguments[fe];
+       return [UM, ee[0], ee[1], ee[2], Me, ...Be].join(" ")
```

#### 34. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L198-L199` → after: `L876-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L876-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L876-L882) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L198-L199)

```diff
-     function Sx() {
-       return Kx
+     function vM(ee) {
+       return {
+         input: DM,
+         inputAmount: 1,
+         output: ee,
+         outputAmount: 1
+       }
```

#### 35. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L203` → after: `L1117-L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1117-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L1117-L1118) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L203)

```diff
-       hx = xx
+       var Me, Pe;
+       return null !== (Me = null !== (Pe = ee.fuelSlot) && void 0 !== Pe ? Pe : ee.couplerSlot) && void 0 !== Me ? Me : null
```

#### 36. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L206` → after: `L1121-L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1121-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L1121-L1144) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L206)

```diff
-     function ox() {
+     function TM(ee) {
+       let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       if (!ee.couplable) throw new Error(`${ee.kind} takes no Power Coupler`);
+       let Pe = WM.get(ee);
+       Pe || (Pe = [], WM.set(ee, Pe));
+       let Be = Pe[Me];
+       if (!Be) {
+         var fe;
+         const {
+           divisor: Ee,
+           powerPerS: Ne
+         } = CM[Me - 1], Qe = ee.opMs / Ee, Fe = void 0 !== ee.fluidMade || void 0 !== ee.cryoMade ? ee.powerPerOp : Ne * Qe / 1e3;
+         Be = {
+           ...ee,
+           fuelSlot: null,
+           couplerSlot: null !== (fe = YM(ee)) && void 0 !== fe ? fe : void 0,
+ ... (8 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L210-L212` → after: `L1150-L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1150-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L1150-L1157) · [Before (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L210-L212)

```diff
-     function ix() {
-       var xx, Hx;
-       return !0 === (null === (xx = Kx) || void 0 === xx || null === (Hx = xx.currentViewer) || void 0 === Hx ? void 0 : Hx.inPlayback)
+     function qM(ee, Me) {
+       if (null === Me || (Pe = Me, !bM.includes(Pe))) return ee;
+       var Pe;
+       let Be = HM.get(Me);
+       return Be || (Be = {
+         ...ee,
+         recipes: [vM(Me)]
+       }, HM.set(Me, Be)), Be
```

#### 38. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L214-L269` → after: `L1159-L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1159-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L1159-L1161) · [Before (L214-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L214-L269)

```diff
-   },
-   43623: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => cx,
-       e: () => hx,
-       f: () => Jx
-     });
-     var rx = Ox(43324),
-       Kx = Ox(38598);
- 
-     function hx(xx) {
-       if (xx.queries.drawCensus() < rx.Bb.BYTES) return null;
-       const Hx = xx.memoryData(xx.scratch(), rx.Bb.BYTES, 4, "the draw census");
-       return null === Hx ? null : {
-         terrainOpaque: rx.Bb.terrainOpaque(Hx, 0),
-         terrainTransparent: rx.Bb.terrainTransparent(Hx, 0),
- ... (40 more removed lines; see GitHub link above)
+ 
+     function zM(ee) {
+       return !0 === ee.synth
```

#### 39. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L272-L305` → after: `L1281-L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1281-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L1281-L1305) · [Before (L272-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L272-L305)

```diff
-     function Jx() {
-       const xx = (0, Kx.g)();
-       return !0 === (null === xx || void 0 === xx ? void 0 : xx.isCoreRunning) ? function(xx) {
-         const Hx = hx(xx);
-         if (null === Hx) return [];
-         const {
-           terrainOpaque: Ox,
-           terrainTransparent: rx,
-           terrainPack: Kx,
-           earthSky: Jx,
-           skyMeshes: tx,
-           regular: Sx,
-           thin: Dx,
-           line: ox,
-           text: ix,
-           particles: Xx
- ... (18 more removed lines; see GitHub link above)
+     function sM(ee, Me) {
+       let Pe = lM[ee];
+       if (Me.atomic && (Pe = function(ee) {
+           const Me = GM[ee.kind];
+           if (!Me) return ee;
+           let Pe = xM.get(ee.kind);
+           if (!Pe) {
+             const Be = new Set(Me.map((ee => ee.input))),
+               fe = ee.recipes.filter((ee => !Be.has(ee.input)));
+             Pe = {
+               ...ee,
+               recipes: [...fe, ...Me]
+             }, xM.set(ee.kind, Pe)
+           }
+           return Pe
+         }(Pe)), Pe.synth) return qM(Pe, Me.taught);
+ ... (9 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L307-L321` → after: `L1307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L1307) · [Before (L307-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L307-L321)

```diff
-   },
-   43614: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => Ix,
-       h: () => ix,
-       k: () => Xx
-     });
-     var rx = Ox(2326),
-       Kx = Ox(1502),
-       hx = Ox(38598),
-       cx = Ox(43349),
-       Jx = Ox(43355),
-       tx = Ox(43367);
-     const Sx = new Kx.e;
-     let Dx = !1;
+     const hM = ["Diamond", "Moonstone"];
```

#### 41. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L324-L325` → after: `L1310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L1310) · [Before (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L324-L325)

```diff
-       const Hx = (0, hx.g)();
-       return null !== Hx && +xx === Hx.api.localId
+       return new Set(ee.flatMap((ee => ee.bonus ? [ee.output, ee.bonus.item] : [ee.output])).filter((ee => !hM.includes(ee))))
```

#### 42. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L328-L347` → after: `L1315-L1316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1315-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L1315-L1316) · [Before (L328-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L328-L347)

```diff
-     function ix() {
-       Dx || (Dx = !0, (0, tx.j)(cx.m, (xx => {
-         var Hx, Ox;
-         const rx = (0, Jx.e)(cx.m, xx);
-         if (!(0, Jx.b)(rx)) return;
-         const Kx = rx;
-         ox(Kx.xx) && Xx(Kx.Hx, {
-           icon: Kx.Kx,
-           level: Kx.Jx,
-           displayName: null !== (Hx = Kx.Ox) && void 0 !== Hx ? Hx : null,
-           durationMs: null !== (Ox = Kx.hx) && void 0 !== Ox ? Ox : null
-         })
-       })), (0, tx.j)(cx.N, (xx => {
-         const Hx = (0, Jx.e)(cx.N, xx);
-         if (!(0, Jx.b)(Hx)) return;
-         const Ox = Hx;
- ... (4 more removed lines; see GitHub link above)
+     function MP(ee) {
+       return null === ee.inputSlot && void 0 === ee.inputSlots && void 0 === ee.powerMade && void 0 === ee.fluidMade && !ee.treeCutter && void 0 === ee.table
```

#### 43. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L350-L353` → after: `L1319-L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1319-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L1319-L1320) · [Before (L350-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L350-L353)

```diff
-     function Xx(xx, Hx) {
-       rx.d.update(xx, Hx), Sx.forEach((Hx => {
-         Hx(xx)
-       }))
+     function PP(ee) {
+       return !0 === ee.treeCutter
```

#### 44. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L355-L358` → after: `L1322-L1326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1322-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L1322-L1326) · [Before (L355-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L355-L358)

```diff
-     const Ix = {
-       localEffectUpdated: {
-         watch: xx => Sx.add(xx)
-       }
+     const BP = ["Voltite Cell"];
+ 
+     function fP(ee) {
+       var Me, Pe;
+       return null !== (Me = null === (Pe = ee.fuels) || void 0 === Pe ? void 0 : Pe.some((ee => BP.includes(ee)))) && void 0 !== Me && Me
```

#### 45. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L360-L371` → after: `L1328-L1346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1328-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L1328-L1346) · [Before (L360-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L360-L371)

```diff
-   },
-   43617: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => Dx
-     });
-     var rx = Ox(5964),
-       Kx = Ox(5956),
-       hx = Ox(43357),
-       cx = Ox(43367);
-     const Jx = new Set(rx.J),
-       tx = rx.J.map((xx => (new TextEncoder).encode(xx))),
-       Sx = new Map;
+     const EP = {
+         Coal: 32e3,
+         Charcoal: 32e3,
+         ...Object.fromEntries(le.Tc.map((ee => [ee, 8e3]))),
+         ...Object.fromEntries(le.Dd.map((ee => [ee, 2e3]))),
+         "Voltite Cell": 12e4
+       },
+       NP = {
+         "Coal Deposit": "Coal",
+         "Iron Deposit": "Raw Iron",
+         "Stone Deposit": "Messy Stone",
+         "Copper Deposit": "Raw Copper",
+         "Gold Deposit": "Raw Gold",
+         "Voltite Deposit": "Raw Voltite",
+         "Uranium Deposit": "Raw Uranium"
+       },
+ ... (3 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L373` → after: `L1348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L1348) · [Before (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L373)

```diff
-     function Dx(xx, Hx) {
+     function FP(ee) {
```

#### 47. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L375-L382` → after: `L1350-L1387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1350-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L1350-L1387) · [Before (L375-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L375-L382)

```diff
-       return null === (Ox = Sx.get(xx)) || void 0 === Ox ? void 0 : Ox[Hx]
-     }(0, cx.j)(rx.dc.NewOtherEntitySettings, (xx => {
-       xx.payloadKind === Kx.ac.Msgpack && tx.some((Hx => function(xx, Hx) {
-         const Ox = Hx[0];
-         for (let rx = xx.indexOf(Ox); - 1 !== rx && rx + Hx.length <= xx.length; rx = xx.indexOf(Ox, rx + 1)) {
-           let Ox = 1;
-           for (; Ox < Hx.length && xx[rx + Ox] === Hx[Ox];) Ox++;
-           if (Ox === Hx.length) return !0
+       return null !== (Me = Object.keys(NP).find((Me => NP[Me] === ee))) && void 0 !== Me ? Me : null
+     }
+ 
+     function gP(ee) {
+       return AM.includes(ee)
+     }
+ 
+     function UP(ee) {
+       return !0 !== ee.nuclear || Qe()
+     }
+     var KP = Pe(340);
+     var kP = Pe(10793),
+       iP = Pe(10714),
+       dP = Pe(10795),
+       mP = Pe(10791);
+     const OP = "Reactor Controller",
+ ... (22 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L384-L414` → after: `L1389-L1407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1389-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L1389-L1407) · [Before (L384-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L384-L414)

```diff
-         return !1
-       }(xx.payload, Hx))) && function(xx) {
-         if (null === xx || "object" !== typeof xx || null === xx.settings || "object" !== typeof xx.settings) return;
-         const Hx = String(xx.eId),
-           Ox = xx.settings;
-         let rx = Sx.get(Hx);
-         for (const Kx in Ox) {
-           if (!Jx.has(Kx)) continue;
-           const xx = Ox[Kx];
-           null === xx || void 0 === xx ? rx && delete rx[Kx] : (rx ??= {}, rx[Kx] = xx)
-         }
-         rx && Sx.set(Hx, rx)
-       }((0, hx.b)(xx.payload))
-     })), (0, cx.d)((() => {
-       Sx.clear()
-     }))
- ... (15 more removed lines; see GitHub link above)
+       },
+       DP = "Reactor Frame",
+       bP = "Reactor Glass",
+       vP = {
+         edge: [DP],
+         cap: [bP, RP],
+         wall: [bP, RP],
+         inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
+         ctrl: [OP]
+       },
+       nP = {
+         edge: [uP],
+         cap: [uP],
+         wall: [uP],
+         inside: [uP],
+         ctrl: [uP]
+ ... (3 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L417` → after: `L1410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L1410) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L417)

```diff
-       return Dx[xx]
+       return aP.includes(wP(ee))
```

#### 50. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L422` → after: `L1414-L1415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1414-L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L1414-L1415) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L422)

```diff
-       return ix.add(xx)
+       const Me = ee.indexOf("|");
+       return Me < 0 ? ee : ee.slice(0, Me)
```

#### 51. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L426-L503` → after: `L1419-L1420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1419-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L1419-L1420) · [Before (L426-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L426-L503)

```diff
-       ix.callEach(xx, "a roster listener")
-     }(0, tx.j)(cx.ab, (xx => {
-       const Hx = (0, Jx.e)(cx.ab, xx);
-       if (void 0 === Hx) return;
-       const Ox = Hx.Br.some((xx => {
-           let {
-             Zr: Hx,
-             gr: Ox
-           } = xx;
-           return null !== Ox && Sx.has(Hx) && Sx.getName(Hx) !== Ox
-         })),
-         {
-           added: rx,
-           removed: hx,
-           settingChanges: tx
-         } = Sx.apply(Hx),
- ... (62 more removed lines; see GitHub link above)
+       return wP(ee) === OP ? "reactor" : null
+     }
```

#### 52. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L506-L512` → after: `L1423-L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1423-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L1423-L1465) · [Before (L506-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L506-L512)

```diff
-       let {
-         deadEId: Hx,
-         killerEId: Ox,
-         killerLifeformType: rx,
-         withItem: Kx,
-         killstreak: hx
-       } = xx;
+       return wP(ee) !== RP ? null : ee.endsWith("|Water") ? "water" : ee.endsWith("|Waste") ? "waste" : "fuel"
+     }
+ 
+     function lP(ee) {
+       const Me = XP(ee);
+       return null === Me ? null : yP(SP[ZP[(ZP.indexOf(Me) + 1) % ZP.length]], function(ee) {
+         return ee.includes(GP)
+       }(ee))
+     }
+     const GP = "|meta|rot1|Formed",
+       VP = new Set([DP, bP, RP]);
+ 
+     function yP(ee, Me) {
+       var Pe;
+       const Be = wP(ee);
+       if (!VP.has(Be)) return ee;
+ ... (27 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L514-L522` → after: `L1467-L1473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1467-L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L1467-L1473) · [Before (L514-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L514-L522)

```diff
-         killer: ax({
-           eId: Ox,
-           lifeformType: rx
-         }),
-         victim: ax({
-           eId: Hx
-         }),
-         withItem: Kx,
-         killstreak: hx
+         ctrl: [ee[0], ee[1], ee[2]],
+         rot: rP[Me] ? Me : 1,
+         w: Pe,
+         h: Be,
+         d: fe,
+         cu: Ee[0],
+         cv: Ee[1]
```

#### 54. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L527-L531` → after: `L1494-L1623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1494-L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L1494-L1623) · [Before (L527-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L527-L531)

```diff
-       let {
-         killer: Hx,
-         victim: Ox,
-         withItem: rx
-       } = xx;
+       return ee.w * ee.h * ee.d
+     }
+ 
+     function cP(ee) {
+       const Me = YP(ee.rot);
+       return [ee.ctrl[0] - Me[0] * ee.cu, ee.ctrl[1] - ee.cv, ee.ctrl[2] - Me[2] * ee.cu]
+     }
+ 
+     function jP(ee) {
+       return ee.cv * ee.d * ee.w + ee.cu
+     }
+ 
+     function sP(ee, Me) {
+       const Pe = Me % ee.w,
+         Be = Math.floor(Me / ee.w) % ee.d;
+       return [Pe, Math.floor(Me / (ee.w * ee.d)), Be]
+ ... (114 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L533-L536` → after: `L1625-L1626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1625-L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L1625-L1626) · [Before (L533-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L533-L536)

```diff
-         killer: ax(Hx),
-         victim: ax(Ox),
-         withItem: rx,
-         killstreak: 0
+         dir: Be < 0 ? 0 : Pe > 0 ? 1 : Be > 0 ? 2 : 3,
+         KQ: fe
```

#### 56. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L541` → after: `L1654-L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1654-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L1654-L1656) · [Before (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L541)

```diff
-       Yx && ux((() => "killed" === xx.kind ? Ix(xx.body) : jx(xx.body)))
+       const Me = ee.split("|")[0];
+       return IB.includes(Me) ? "Solar Panel" : Me === dP.d ? "Fluid Pipe" : kB(Me) >= 0 ? "Collider" : (Pe = Me, SB.includes(Pe) ? Me : null);
+       var Pe
```

#### 57. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L543-L544` → after: `L1658-L1659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1658-L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L1658-L1659) · [Before (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L543-L544)

```diff
-     const Ax = "#2727f1",
-       fx = "#912c2c";
+     const bB = "buildAFactory2Game:solarPanelDescription";
+     const vB = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];
```

#### 58. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L548` → after: `L1663-L1666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1663-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L1663-L1666) · [Before (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L548)

```diff
-       return ox.f.has(xx) ? null === (Ox = ox.f.getSettings(xx)) || void 0 === Ox ? void 0 : Ox[Hx] : (0, Dx.e)(xx, Hx)
+       return null !== (Pe = vB.find((Pe => {
+         var Be;
+         return (null !== (Be = ee.level(Pe)) && void 0 !== Be ? Be : 0) >= Me
+       }))) && void 0 !== Pe ? Pe : null
```

#### 59. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L551-L554` → after: `L1696-L1712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1696-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L1696-L1712) · [Before (L551-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L551-L554)

```diff
-     function ax(xx) {
-       var Hx, Ox, cx, Jx, Dx;
-       let {
-         eId: ix,
+     function lB(ee, Me) {
+       var Pe, Be, fe;
+       let Ee = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Me;
+       if ("Solar Panel" === DB(Me)) return {
+         name: (0, le.Pe)(ee.displayName("Solar Panel")),
+         detail: bB,
+         detailItem: null
+       };
+       const Ne = Me.endsWith(" Ore"),
+         Fe = (aB ??= new Set([...Object.keys((0, iP.h)()), ...Object.keys((0, dP.q)())].map((ee => ee.split("|")[0]))), aB).has(Me),
+         ge = Ne || Fe ? null : function(ee) {
+           var Me;
+           return ee.endsWith(" Log") && !ee.startsWith("Barkless ") ? "lookLog" : ee.endsWith(" Sapling") ? "lookSapling" : ee.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (Me = oB[ee]) && void 0 !== Me ? Me : null
+         }(Me);
+       if (!ee.isBlock(Me) || !Ne && !Fe && null === ge) return null;
+       const Ue = null !== (Pe = XB[Me]) && void 0 !== Pe ? Pe : (0, le.Vb)(Me, null !== (Be = ee.displayName(Ee)) && void 0 !== Be ? Be : ee.displayName(Me));
+ ... (1 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L556-L579` → after: `L1714-L1741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1714-L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L1714-L1741) · [Before (L556-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L556-L579)

```diff
-         colour: Ix,
-         lifeformType: jx
-       } = xx;
-       if (void 0 === ix || null === ix || "" === ix) {
-         const xx = Xx || null;
-         return {
-           id: null,
-           shownName: xx,
-           lifeformType: null === xx && null !== jx && void 0 !== jx ? jx : null,
-           colour: Ix || null,
-           local: !1,
-           realName: null
-         }
-       }
-       const Nx = String(ix),
-         ax = null === (Hx = (0, Sx.g)()) || void 0 === Hx ? void 0 : Hx.api,
- ... (8 more removed lines; see GitHub link above)
+         detail: `${AB}${ge}`,
+         detailItem: null
+       };
+       const Ke = null !== (fe = wB[Me]) && void 0 !== fe ? fe : Qe() ? JB[Me] : void 0;
+       if (Fe && void 0 !== Ke) return {
+         name: Ue,
+         detail: `${AB}${Ke}`,
+         detailItem: null
+       };
+       const ke = NP[Me];
+       if (void 0 !== ke) return {
+         name: Ue,
+         detail: `${AB}lookDeposit`,
+         detailItem: (0, le.Vb)(ke, ee.displayName(ke))
+       };
+       const ie = ee.harvestLevel(Me);
+ ... (12 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L582-L587` → after: `L1744-L1746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1744-L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L1744-L1746) · [Before (L582-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L582-L587)

```diff
-         id: Nx,
-         shownName: Yx,
-         lifeformType: null === Yx && null !== (Jx = null !== (Dx = Fx) && void 0 !== Dx ? Dx : jx) && void 0 !== Jx ? Jx : null,
-         colour: Ix || Tx(Nx, "killfeedColour") || (Px ? Ax : fx),
-         local: Px,
-         realName: zx
+         name: Ue,
+         detail: (0, le.Pe)(ee.description(Me)),
+         detailItem: null
```

#### 62. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L597` → after: `L1751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L1751) · [Before (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L597)

```diff
-       null === Wx ? (zx.length === Px && zx.shift(), zx.push(xx)) : Wx(xx())
+       return ee < kP.p - 24
```

#### 63. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L600-L609` → after: `L1757-L1758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1757-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L1757-L1758) · [Before (L600-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L600-L609)

```diff
-     function dx() {
-       Fx || (Fx = !0, (0, Xx.j)(cx.dc.PlayerKilled, (xx => {
-         const Hx = (0, ix.g)(xx);
-         (0, ix.b)(Hx) && ux((() => Ix(Hx)))
-       })), (0, Xx.j)(cx.dc.CustomKillfeed, (xx => {
-         const Hx = (0, ix.g)(xx);
-         (0, ix.b)(Hx) && (0, ix.b)(Hx.killer) && (0, ix.b)(Hx.victim) && ux((() => jx(Hx)))
-       })), (0, Xx.d)((() => {
-         zx = []
-       })))
+     function CB(ee) {
+       return ee === yB || ee === LB
```

#### 64. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L611-L613` → after: `L1760-L1761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1760-L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L1760-L1761) · [Before (L611-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L611-L613)

```diff
-     const Gx = Object.freeze([0, 0, 0]),
-       bx = [0, 0, 0],
-       Mx = [0, 0, 0],
+     const WB = [...kP.B, "Belt Lift", "Belt Drop"];
+     const YB = ["Belt Lift", "Belt Drop"],
```

#### 65. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L615-L632` → after: `L1763-L1835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1763-L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L1763-L1835) · [Before (L615-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L615-L632)

```diff
-         kill: {
-           watch(xx) {
-             if (Yx = !0, 0 === zx.length) return Wx = xx, () => {
-               Yx = !1, Wx = null
-             };
-             const Hx = setTimeout((() => {
-               const Hx = zx;
-               zx = [], Wx = xx;
-               for (const rx of Hx) try {
-                 xx(rx())
-               } catch (Ox) {
-                 console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", Ox)
-               }
-             }), 0);
-             return () => {
-               clearTimeout(Hx), Yx = !1, Wx = null
- ... (2 more removed lines; see GitHub link above)
+         leftRight: "leftFront",
+         leftFront: "frontRight",
+         frontRight: null
+       };
+ 
+     function xB(ee) {
+       return ee.split("|")[0]
+     }
+ 
+     function HB(ee) {
+       const Me = /\|rot(\d)/.exec(ee);
+       return Me ? Number(Me[1]) : 1
+     }
+ 
+     function qB(ee) {
+       return ee % 4 + 1
+ ... (57 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L636-L648` → after: `L1889-L1920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1889-L1920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L1889-L1920) · [Before (L636-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L636-L648)

```diff
-         localPos() {
-           const xx = (0, Sx.g)();
-           if (null === xx) return Gx;
-           const Hx = xx.api.apiView;
-           for (let Ox = 0; Ox < 3; Ox++) bx[Ox] = Jx.r.localPos(Hx, 0, Ox);
-           return bx
-         },
-         targetedBlockPos() {
-           const xx = (0, Sx.g)();
-           if (null === xx || Jx.r.targetBlockId(xx.api.apiView, 0) === Jx.fd) return null;
-           for (let Hx = 0; Hx < 3; Hx++) Mx[Hx] = Jx.r.targetBlock(xx.api.apiView, 0, Hx);
-           return Mx
-         }
+         Helmet: "Nova Helmet",
+         Chestplate: "Nova Chestplate",
+         Gauntlets: "Nova Gauntlets",
+         Leggings: "Nova Leggings",
+         Boots: "Nova Boots"
+       },
+       Uf = Object.values(gf);
+ 
+     function Kf(ee, Me, Pe) {
+       return Math.min(function(ee) {
+         return Qe() && Ke(ee) >= 5 ? 20 : 10
+       }(Pe), Math.floor(function(ee, Me) {
+         return Math.max(0, ee) + (Qe() ? Math.max(0, Me) : 0)
+       }(ee, Me) / 5))
+     }
+ 
+ ... (16 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L650-L654` → after: `L1922-L1961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1922-L1961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L1922-L1961) · [Before (L650-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L650-L654)

```diff
-   },
-   41377: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => rx
-     });
+     }
+     const df = {
+       6: "gearPerkStage1",
+       7: "gearPerkStage2",
+       8: "gearPerkStage3",
+       9: "gearPerkStage4",
+       10: "gearPerkStage5",
+       11: "gearPerkAtomic1",
+       12: "gearPerkAtomic2",
+       13: "gearPerkAtomic3",
+       14: "gearPerkAtomic4",
+       15: "gearPerkAtomic5"
+     };
+     var mf = Pe(39290),
+       Of = Pe(3551),
+       Rf = Pe(3547),
+ ... (24 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L657` → after: `L1964-L1981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1964-L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L1964-L1981) · [Before (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L657)

```diff
-         this.members = new Map
+         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
+         this.requestBook = ee, this.view = {
+           name: null,
+           rows: [],
+           reward: null,
+           goal: null,
+           pulse: 0,
+           itemNames: {},
+           side: null,
+           sideCameUpAt: 0,
+           tier: null,
+           core: null,
+           chapters: null,
+           also: [],
+           depth: null,
+           tutorial: "on",
+ ... (2 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L659-L688` → after: `L1983-L1984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1983-L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L1983-L1984) · [Before (L659-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L659-L688)

```diff
-       apply(xx) {
-         const Hx = {
-           added: [],
-           removed: [],
-           settingChanges: []
-         };
-         for (const rx of xx.Br) {
-           let xx = this.members.get(rx.Zr);
-           if (xx || (xx = {
-               name: null,
-               settings: {}
-             }, this.members.set(rx.Zr, xx), Hx.added.push(rx.Zr)), null !== rx.gr && (xx.name = rx.gr), null !== rx.Cr || rx.kr.length > 0) {
-             const Ox = null === rx.Cr ? {} : JSON.parse(rx.Cr);
-             Object.assign(xx.settings, Ox);
-             for (const Hx of rx.kr) delete xx.settings[Hx], Ox[Hx] = void 0;
-             Hx.settingChanges.push({
- ... (14 more removed lines; see GitHub link above)
+       get() {
+         return this.view
```

#### 70. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L690-L691` → after: `L1986-L2031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1986-L2031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L1986-L2031) · [Before (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L690-L691)

```diff
-       has(xx) {
-         return this.members.has(xx)
+       set(ee, Me) {
+         var Pe, Be, fe, Ee, Ne, Qe, Fe, ge;
+         const Ue = JSON.stringify(ee.baf2QuestName) === JSON.stringify(this.view.name),
+           Ke = new Set(this.view.rows.filter((ee => ee.done)).map((ee => ee.id))),
+           ke = new Set(this.view.rows.filter((ee => ee.justFinished)).map((ee => ee.id))),
+           ie = ee.baf2QuestSide,
+           de = null !== ie && !0 === ee.baf2QuestSideFocus;
+         let me = !1,
+           Oe = 0;
+         const Re = ee.baf2QuestSteps.map((ee => {
+             const Me = qf(ee, Vf.has(ee[0]) ? ee[0] : "" + Oe++),
+               Pe = Ue && Me.done && !Ke.has(Me.id);
+             return Me.justFinished = Pe || Ue && Me.done && ke.has(Me.id), me ||= Pe, Me
+           })),
+           ue = Hf(Re);
+         ue >= 0 && !de && (Re[ue].current = !0);
+ ... (30 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L693-L694` → after: `L2033-L2042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R2033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L2033-L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L2033-L2042) · [Before (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L693-L694)

```diff
-       ids() {
-         return [...this.members.keys()]
+       setTutorial(ee) {
+         return this.endPick(), this.pickedTutorial = ee, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
+           this.pickTimer = null, this.pickedTutorial = null, this.view = {
+             ...this.view,
+             tutorial: this.serverTutorial
+           }, this.cU()
+         }), 1e4), this.view = {
+           ...this.view,
+           tutorial: ee
+         }, this.cU(), this.pickSeq
```

#### 72. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L696` → after: `L2044-L16928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R2044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L2044-L16928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L2044-L16928) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L696)

```diff
-       getName(xx) {
+       onPlayerY(ee) {
+         const Me = Math.floor(ee);
+         Me !== this.playerY && (this.playerY = Me, this.view.depth && Jf.i.cU(Gf, Me))
+       }
+       lastPlayerY() {
+         return this.playerY
+       }
+       setBook(ee) {
+         this.view = {
+           ...this.view,
+           chapters: ee.baf2BookChapters
+         }, this.cU()
+       }
+       dispose() {
+         this.stopClear(), this.endPick()
+       }
+ ... (14869 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L698` → after: `L16930-L16947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R16930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L16930-L16947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L16930-L16947) · [Before (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L698)

```diff
-         return null !== (Hx = null === (Ox = this.members.get(xx)) || void 0 === Ox ? void 0 : Ox.name) && void 0 !== Hx ? Hx : void 0
+         this.tracker && this.sizes.unobserve(this.tracker), null === (Me = this.hud) || void 0 === Me || Me.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = ee, this.hud = null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.closest(". … [truncated]
+           passive: !0
+         }), this.hudStyle.observe(this.hud, {
+           attributes: !0,
+           attributeFilter: ["style", "class"]
+         }))
+       }
+       shiftLeftOf(ee, Me) {
+         var Pe;
+         const Be = this.anchorOf(ee);
+         if (!Be) return 0;
+         const {
+           y: fe
+         } = Be, Ee = Be.x + (null !== (Pe = this.labelOffsets.get(ee)) && void 0 !== Pe ? Pe : 0), Ne = this.em, {
+           halfWidth: Qe,
+           labelled: Fe
+ ... (2 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L700` → after: `L16949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R16949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L16949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L16949) · [Before (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L700)

```diff
-       getSettings(xx) {
+       shiftOnScreen(ee) {
```

#### 75. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L702` → after: `L16951-L16956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R16951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L16951-L16956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L16951-L16956) · [Before (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L702)

```diff
-         return null === (Hx = this.members.get(xx)) || void 0 === Hx ? void 0 : Hx.settings
+         const Pe = this.anchorOf(ee);
+         if (!Pe) return 0;
+         const {
+           halfWidth: Be
+         } = this.extentOf(ee), fe = Pe.x + (null !== (Me = this.labelOffsets.get(ee)) && void 0 !== Me ? Me : 0), Ee = fe + Be - (this.innerWidth - 6);
+         return Ee > 0 ? -Ee : Math.max(0, 6 - (fe - Be))
```

#### 76. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L704` → after: `L16958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R16958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L16958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L16958) · [Before (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L704)

```diff
-       getSetting(xx, Hx) {
+       runLabelAside(ee, Me) {
```

#### 77. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L706` → after: `L16960-L17028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R16960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L16960-L17028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L16960-L17028) · [Before (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L706)

```diff
-         return null === (Ox = this.members.get(xx)) || void 0 === Ox ? void 0 : Ox.settings[Hx]
+         let Be = null;
+         for (let Ne = 0; Ne < ee.children.length; Ne++) ee.children[Ne].classList.contains("DirectionArrowLabel") && (Be = ee.children[Ne]);
+         if (!Be) return 0;
+         const fe = ee.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(ee) : null,
+           Ee = (fe && this.api ? this.side.sideOf(this.api, {
+             x: fe.x / this.innerWidth * 100,
+             y: fe.y / this.innerHeight * 100
+           }, Me, this.project) : 0) * this.halfWidthOf(Be);
+         return Ee !== (null !== (Pe = this.sideLabels.get(Be)) && void 0 !== Pe ? Pe : 0) && (Be.style.transform = 0 === Ee ? "" : `translateX(-50%) translateX(${Ee}px)`, 0 === Ee ? this.sideLabels.delete(Be) : this.sideLabels.set(Be, Ee)), Ee
+       }
+       extentOf(ee) {
+         let Me = this.em,
+           Pe = !1;
+         for (let Be = 0; Be < ee.children.length; Be++) {
+           const fe = ee.children[Be],
+             Ee = fe.classList.contains("DirectionArrowLabel");
+ ... (53 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L709` → after: `L17031-L17781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R17031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L17031-L17781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/287.js#L17031-L17781) · [Before (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/287.js#L709)

```diff
-         this.members.clear()
+         this.picks.clear()
+       }
+       ki(ee, Me, Pe) {
+         this.picks.set(ee, {
+           item: Me,
+           had: Pe(Me)
+         }), this.select(ee, Me)
+       }
+     }(Xf.u);
+ 
+     function eu(ee) {
+       return Me => {
+         let Pe = 0;
+         for (const Be of ee.getInventoryItems())(null === Be || void 0 === Be ? void 0 : Be.name) === Me && (Pe += null === Be.amount ? 1 : Math.max(Be.amount, 0));
+         return Pe
+       }
+ ... (735 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/288.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/288.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1)

#### 1. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4-L15` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/288.js#L4) · [Before (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/288.js#L4-L15)

```diff
-   41832: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => Kx
-     });
-     const rx = 1e3;
- 
-     function Kx(xx, Hx) {
-       const Ox = performance.now() + xx;
-       return 0 !== Hx && Math.abs(Ox - Hx) < rx ? Hx : Ox
-     }
-   },
-   42030: (xx, Hx, Ox) => {
+   54947: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L17` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/288.js#L6) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/288.js#L17)

```diff
-       default: () => iO
+       PostMatchWinners: () => me
```

#### 3. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L19-L34` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/288.js#L8-L9) · [Before (L19-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/288.js#L19-L34)

```diff
-     var rx = Ox(64);
-     const Kx = "shootingLobby",
-       hx = {
-         Red: "#fc6464",
-         Blue: "#4f94f1"
-       };
- 
-     function cx(xx, Hx) {
-       const Ox = xx.reduce(((xx, Hx) => xx + Hx[5]), 0);
-       return 0 === Ox ? 0 === xx.length ? 0 : Math.round(100 / xx.length) : Math.round(xx[Hx][5] / Ox * 100)
-     }
-     var Jx = Ox(21),
-       tx = Ox(3663),
-       Sx = Ox(41830),
-       Dx = Ox(41825),
-       ox = Ox(1271),
+     var Be = Pe(59),
+       fe = Pe(1251),
```

#### 4. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L36-L649` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/288.js#L11-L18) · [Before (L36-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/288.js#L36-L649)

```diff
-       Xx = Ox(2355),
-       Ix = Ox(1641),
-       jx = Ox(1778),
-       Nx = Ox(5633),
-       Ax = Ox(6092),
-       fx = Ox(39061),
-       Tx = Ox(1360),
-       ax = Ox(409),
-       Px = Ox(3536),
-       zx = Ox(1444),
-       Wx = Ox(1484);
-     const Yx = "shootingOverlays:";
- 
-     function Fx(xx, Hx) {
-       var Ox;
-       return "tdm" === Hx && bx(xx) ? hx[xx] : null !== (Ox = (0, ax.rb)(xx)) && void 0 !== Ox ? Ox : "#ffffff"
- ... (598 more removed lines; see GitHub link above)
+       Ne = Pe(36198),
+       Qe = Pe(54953),
+       Fe = Pe(54957),
+       ge = Pe(2306),
+       Ue = Pe(1355),
+       Ke = Pe(39151),
+       ke = Pe(39160),
+       ie = Pe(1456);
```

#### 5. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L652-L675` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/288.js#L21) · [Before (L652-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/288.js#L652-L675)

```diff
-       var Hx;
-       let {
-         store: Ox,
-         votes: rx,
-         variation: Kx
-       } = xx;
-       const hx = Rx(Ox, "lobby"),
-         cx = (0, Xx.i)("localPlayerAlive"),
-         Jx = (0, Xx.g)("connectedGame", (xx => xx.replay));
-       if ("lobby" !== hx.wire[0] || Jx) return null;
-       const tx = hx.wire;
-       return (0, Wx.jsxs)(Wx.Fragment, {
-         children: [(0, Wx.jsx)(IH, {
-           wire: tx,
-           startsAt: hx.startsAt,
-           variation: Kx
- ... (8 more removed lines; see GitHub link above)
+       return Ne.i.openMobLineup(ee)
```

#### 6. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L679-L681` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/288.js#L26) · [Before (L679-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/288.js#L679-L681)

```diff
-         wire: Hx,
-         startsAt: Ox,
-         variation: Kx
+         view: fe
```

#### 7. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L685-L692` → after: `L30-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L30-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/288.js#L30-L43) · [Before (L685-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/288.js#L685-L692)

```diff
-       } = (0, Tx.D)(), [cx, Jx] = (0, rx.useState)(null), [tx, Sx] = (0, rx.useState)(null), Dx = (0, Bx.o)(cx, tx), [, ox, , ix, Xx, jx, Nx, Ax, fx] = Hx, {
-         isTouchScreen: ax
-       } = (0, Zx.k)(["isTouchScreen"]);
-       return (0, Wx.jsx)("div", {
-         ref: Sx,
-         className: "ShootingLobbyStatusContainer",
-         style: null === Dx ? void 0 : {
-           top: Dx
+       } = (0, Ue.A)(), me = (0, ge.h)("players"), Oe = (0, Be.useRef)(null), Re = fe.winners.slice(0, (0, Ke.m)(fe)), ue = fe.winners.length - Re.length, Ze = (0, Be.useMemo)((() => Re.map((ee => ({
+         cosmetics: (0, Ke.c)(ee, me.byId),
+         size: .8,
+         eJ: null,
+         animation: Qe.l
+       })))), [fe.BK]), Se = (0, Be.useMemo)((() => ({
+         figures: Ze,
+         shown: Ze.map((() => !0))
+       })), [Ze]);
+       return (0, Fe.d)(Oe, de, Se), (0, ie.jsxs)("div", {
+         className: "PostMatchWinners",
+         style: {
+           "--figures": Re.length,
+           "--teamColour": null !== (Me = null === (Pe = Re[0]) || void 0 === Pe ? void 0 : Pe.colour) && void 0 !== Me ? Me : void 0
```

#### 8. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L911-L914` → after: `L46-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L46-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/288.js#L46-L50) · [Before (L911-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/288.js#L911-L914)

```diff
-           className: ix()("CubeWarfareClockTime", {
-             Urgent: rx < 60
-           }),
-           children: (0, fx.e)(rx)
+           className: "PostMatchWinnersTitle SmallTextBold",
+           children: void 0 !== fe.winningGroup && "coop" !== fe.BK.outcome ? (0, ie.jsx)(ke.j, {
+             BK: fe.BK,
+             group: fe.winningGroup
+           }) : Ne(1 === fe.winners.length ? "postMatch:winner" : "postMatch:winners")
```

#### 9. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L916-L942` → after: `L52-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L52-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/288.js#L52-L56) · [Before (L916-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/288.js#L916-L942)

```diff
-           className: "CubeWarfareClockLabel",
-           children: Ox
-         })]
-       })
-     }
- 
-     function WH(xx) {
-       const {
-         t: Hx
-       } = (0, Tx.D)(), Ox = Hx => xx.leaderboard.filter((xx => xx[2] === Hx)), rx = {
-         team: "Red",
-         name: Hx(dx.Red),
-         score: xx.redScore,
-         members: Ox("Red")
-       }, Kx = {
-         team: "Blue",
- ... (11 more removed lines; see GitHub link above)
+           className: "PostMatchWinnersStage",
+           children: (0, ie.jsx)("div", {
+             className: "PostMatchWinnersFigures MobPreview",
+             ref: Oe
+           })
```

#### 10. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L944-L961` → after: `L58-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L58-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/288.js#L58-L64) · [Before (L944-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/288.js#L944-L961)

```diff
-           className: "CubeWarfareHeads",
-           children: Ox.members.map((xx => {
-             let [Hx, , , , , , Ox] = xx;
-             return (0, Wx.jsx)("span", {
-               className: ix()("CubeWarfareHead", {
-                 Dead: !Ox
-               }),
-               children: (0, Wx.jsx)(sx, {
-                 playerId: Hx
-               })
-             }, Hx)
-           }))
-         }), (0, Wx.jsxs)("div", {
-           className: "CubeWarfareSideText",
-           children: [(0, Wx.jsx)("div", {
-             className: "CubeWarfareSideName",
- ... (2 more removed lines; see GitHub link above)
+           className: "PostMatchWinnersNames",
+           children: Re.map((ee => (0, ie.jsxs)("div", {
+             className: Ee()("PostMatchWinnersName", {
+               IsLocal: ee.isLocal
+             }),
+             children: [(0, ie.jsx)("span", {
+               className: "PostMatchWinnersNameText SmallTextBold",
```

#### 11. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L963-L1004` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/288.js#L66-L67) · [Before (L963-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/288.js#L963-L1004)

```diff
-             })
-           }), (0, Wx.jsx)("div", {
-             className: "CubeWarfareSideScore SmallTextBold",
-             children: Ox.score
-           })]
-         }), (0, Wx.jsx)(FH, {
-           score: Ox.score,
-           target: xx.target
-         })]
-       });
-       return (0, Wx.jsxs)(Wx.Fragment, {
-         children: [Jx(hx, "Left"), xx.clock, Jx(cx, "Right")]
-       })
-     }
- 
-     function YH(xx) {
- ... (26 more removed lines; see GitHub link above)
+             }), (0, ie.jsx)(ke.e, {
+               row: ee
```

#### 12. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1006-L1030` → after: `L69-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L69-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/288.js#L69-L72) · [Before (L1006-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/288.js#L1006-L1030)

```diff
-           }), (0, Wx.jsx)(FH, {
-             score: xx.myScore,
-             target: xx.target
-           })]
-         }), xx.clock, null !== Kx && (0, Wx.jsxs)("div", {
-           className: ix()("CubeWarfareSide", "Right", "Ffa"),
-           children: [(0, Wx.jsxs)("div", {
-             className: "CubeWarfareSideText",
-             children: [(0, Wx.jsxs)("div", {
-               className: "CubeWarfareSideName",
-               children: [(0, Wx.jsx)("span", {
-                 className: "CubeWarfareSideLabel",
-                 children: null !== xx.second ? Ox("cubeWarfareHud:second") : Ox("cubeWarfareHud:leader")
-               }), (0, Wx.jsx)("span", {
-                 className: "CubeWarfareSideWho",
-                 children: rx(Kx[1])
- ... (9 more removed lines; see GitHub link above)
+           }, ee.index)))
+         }), ue > 0 && (0, ie.jsxs)("div", {
+           className: "PostMatchWinnersMore SmallTextBold",
+           children: ["+", ue]
```

#### 13. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1033-L1134` → after: `L75-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L75-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/288.js#L75-L89) · [Before (L1033-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/288.js#L1033-L1134)

```diff
-     }
- 
-     function FH(xx) {
-       let {
-         score: Hx,
-         target: Ox
-       } = xx;
-       return (0, Wx.jsx)("div", {
-         className: ix()("CubeWarfareStrip", {
-           Progress: Ox > 0
-         }),
-         children: Ox > 0 && (0, Wx.jsx)("i", {
-           style: {
-             transform: `scaleX(${Math.min(1,Hx/Ox)})`
-           }
-         })
- ... (86 more removed lines; see GitHub link above)
+     }))
+   },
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
```

#### 14. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1136-L1140` → after: `L91-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L91-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/288.js#L91-L93) · [Before (L1136-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/288.js#L1136-L1140)

```diff
-         const Ox = xx - performance.now();
-         if (0 === xx || Ox <= 0) return;
-         const rx = window.setTimeout(Hx, Ox);
-         return () => {
-           window.clearTimeout(rx)
+         const Pe = Me(ee.current);
+         return Ee.current = Pe, () => {
+           Pe.close(), Ee.current = null
```

#### 15. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1144-L1244` → after: `L101-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L101-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/288.js#L101-L109) · [Before (L1144-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/288.js#L1144-L1244)

```diff
-     const bH = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];
- 
-     function MH(xx) {
-       let {
-         store: Hx
-       } = xx;
-       const Ox = nH(Rx(Hx, "kill"), 2500),
-         rx = mx();
-       return Ox ? (0, Wx.jsx)(mH, {
-         victimName: rx(Ox.wire[2]),
-         headshot: Ox.wire[4],
-         killsThisLife: Ox.wire[5],
-         gold: Ox.wire[6]
-       }, Ox.seq) : null
-     }
- 
- ... (85 more removed lines; see GitHub link above)
+   },
+   54953: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => ke,
+       h: () => Ke,
+       l: () => Fe
+     });
+     var Be = Pe(39621),
+       fe = Pe(41247);
```

#### 16. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1247-L1868` → after: `L112-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L112-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/288.js#L112-L117) · [Before (L1247-L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/288.js#L1247-L1868)

```diff
-       return GH(xx ? xx.at + Hx : 0), xx && performance.now() - xx.at < Hx ? xx : null
-     }
-     var lH = Ox(3633);
- 
-     function eH() {
-       var xx, Hx;
-       const Ox = null === (xx = (0, lH.k)("currencyAmounts")) || void 0 === xx || null === (Hx = xx.gold) || void 0 === Hx ? void 0 : Hx.amount,
-         [Kx, hx] = (0, rx.useState)(0),
-         cx = (0, rx.useRef)(Ox);
-       return (0, rx.useEffect)((() => {
-         void 0 !== Ox && void 0 !== cx.current && Ox > cx.current && hx((xx => xx + 1)), cx.current = Ox
-       }), [Ox]), void 0 === Ox ? null : (0, Wx.jsx)(wx.d, {
-         placement: "statBars",
-         children: (0, Wx.jsxs)("div", {
-           className: ix()("CubeWarfareWallet SmallTextBold", {
-             Bump: Kx > 0
- ... (606 more removed lines; see GitHub link above)
+       let [Pe, Be, fe] = ee;
+       return [0, .5, 1].map((ee => ({
+         timeFraction: ee,
+         rotation: {
+           eN: "catmull-rom-spline",
+           point: [Pe, Be, fe + (.5 === ee ? Me : 0)]
```

#### 17. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1870-L1876` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/288.js#L119) · [Before (L1870-L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/288.js#L1870-L1876)

```diff
-       }), [cx]), (0, rx.useEffect)((() => (0, tx.H)((xx => (0, Wx.jsx)(gH, {
-         store: Kx,
-         variation: hx,
-         state: xx
-       })))), [Kx, hx]), (0, Wx.jsx)(rO, {
-         store: Kx
-       })
+       })))
```

#### 18. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1879-L1918` → after: `L122-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L122-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/288.js#L122-L134) · [Before (L1879-L1918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/288.js#L1879-L1918)

```diff
-     function SO(xx) {
-       return (0, Wx.jsxs)(Wx.Fragment, {
-         children: [(0, Wx.jsx)(VH, {
-           ...xx
-         }), (0, Wx.jsx)(tO, {
-           ...xx
-         }), (0, Wx.jsx)(XH, {
-           ...xx
-         })]
-       })
-     }
-     const DO = "CubeWarfareUi",
-       oO = "CubeWarfareFfa",
-       iO = function(xx, Hx, Ox, hx) {
-         let {
-           localPlayerId: cx
- ... (24 more removed lines; see GitHub link above)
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
+               }
+             })))
```

#### 19. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1920-L1922` → after: `L136-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L136-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/288.js#L136-L143) · [Before (L1920-L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/288.js#L1920-L1922)

```diff
-           onClose: () => {
-             var xx, Hx, Ox;
-             document.body.classList.remove(DO, oO), null === (xx = Xx) || void 0 === xx || xx(), Xx = null, null === (Hx = Ix) || void 0 === Hx || Hx.dispose(), Ix = null, null === (Ox = jx) || void 0 === Ox || Ox.dispose(), jx = null
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((ee => ({
+               timeFraction: ee,
+               rotation: {
+                 eN: "catmull-rom-spline",
+                 point: [0, .25 === ee ? .12 : .75 === ee ? -.12 : 0, 0]
+               }
+             })))
```

#### 20. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1924-L1926` → after: `L145-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/288.js#L145-L146) · [Before (L1924-L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/288.js#L1924-L1926)

```diff
-           onAfterRender: (xx, Hx) => {
-             var Ox;
-             null === (Ox = Ix) || void 0 === Ox || Ox.frame(Hx.cameraHeading)
+           ArmLeftMesh: {
+             timeline: Ee(ee, Pe)
```

#### 21. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1928-L1930` → after: `L148-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/288.js#L148-L149) · [Before (L1928-L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/288.js#L1928-L1930)

```diff
-           onReceivedMessageFromServer: (xx, Hx) => {
-             var Ox;
-             (ox.ko(xx, Hx), xx === Kx) && (null === (Ox = jx) || void 0 === Ox || Ox.onLobby(ox.get("lobby").wire))
+           ArmRightMesh: {
+             timeline: Ee(Me, -Pe)
```

#### 22. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1935-L1959` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/288.js#L161) · [Before (L1935-L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/288.js#L1935-L1959)

```diff
-   41830: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => hx
-     });
-     var rx = Ox(64),
-       Kx = Ox(1484);
-     const hx = (0, rx.memo)((function(xx) {
-       let {
-         controller: Hx
-       } = xx;
-       return (0, Kx.jsxs)("div", {
-         className: "DamageFeedback",
-         ref: Hx.bindElement,
-         children: [(0, Kx.jsx)("div", {
-           className: "DamageFeedbackLow",
-           children: (0, Kx.jsx)("div", {
- ... (9 more removed lines; see GitHub link above)
+   41247: (ee, Me, Pe) => {
```

#### 23. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1961` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/288.js#L163-L164) · [Before (L1961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/288.js#L1961)

```diff
-       c: () => Jx
+       c: () => fe,
+       d: () => Ee
```

#### 24. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1963-L2195` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/288.js#L166) · [Before (L1963-L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/288.js#L1963-L2195)

```diff
-     var rx = Ox(21);
-     const Kx = "DamageFeedbackArcsShown",
-       hx = .45,
-       cx = .2;
-     class Jx {
-       constructor(xx, Hx) {
-         let {
-           arcs: Ox = !0,
-           edgeGlow: Kx = !0,
-           lowHealthShade: hx = !0,
-           enabled: cx = !0
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.api = xx, this.localPlayerId = Hx, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
-           frac: 0,
-           at: -1 / 0
-         }, this.maxHealth = null, this.oK = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = xx => {
- ... (217 more removed lines; see GitHub link above)
+     const Be = new WeakMap;
```

#### 25. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L2198` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/288.js#L169) · [Before (L2198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/288.js#L2198)

```diff
-       return Math.abs(Math.atan2(Math.sin(xx - Hx), Math.cos(xx - Hx)))
+       return Be.set(ee, Me), ee
```

#### 26. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L2202-L2206` → after: `L173-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/288.js#L173-L174) · [Before (L2202-L2206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/288.js#L2202-L2206)

```diff
-       return Math.max(0, Math.min(1, xx))
-     }
- 
-     function Dx(xx, Hx) {
-       const Ox = xx.indexOf(Hx); - 1 !== Ox && xx.splice(Ox, 1)
+       var Me;
+       return null !== (Me = Be.get(ee)) && void 0 !== Me ? Me : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/289.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/289.js` (73 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848)

#### 1. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L4)

```diff
-   42232: (xx, Hx, Ox) => {
+   55281: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L6)

```diff
-       b: () => Sx
+       e: () => Ee
```

#### 3. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L8-L16` → after: `L8-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L8-L20) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L8-L16)

```diff
-     var rx = Ox(5801);
-     const Kx = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"];
- 
-     function hx(xx) {
-       return new Promise(((Hx, Ox) => {
-         xx.onsuccess = () => {
-           Hx(xx.result)
-         }, xx.onerror = () => {
-           Ox(xx.error)
+     var Be = Pe(43112),
+       fe = Pe(55290);
+     class Ee {
+       constructor(ee, Me) {
+         let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
+         this.maxDepth = Pe, this.vFe = [], this._maxBlockCapacity = Me || 64, this._selectionContent = new Be.c(1024), this._creationFunc = ee
+       }
+       update(ee, Me, Pe) {
+         fe.b._CreateBlocks(ee, Me, Pe, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
+       }
+       JEe(ee) {
+         for (let Me = 0; Me < this.blocks.length; Me++) {
+           this.blocks[Me].addEntry(ee)
```

#### 4. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L18-L29` → after: `L22-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L22-L25) · [Before (L18-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L18-L29)

```diff
-       }))
-     }
- 
-     function cx(xx) {
-       return new Promise(((Hx, Ox) => {
-         xx.oncomplete = () => {
-           Hx()
-         }, xx.onerror = () => {
-           Ox(xx.error)
-         }, xx.onabort = () => {
-           var Hx;
-           Ox(null !== (Hx = xx.error) && void 0 !== Hx ? Hx : new Error("IndexedDB transaction aborted"))
+       }
+       FY(ee) {
+         for (let Me = 0; Me < this.blocks.length; Me++) {
+           this.blocks[Me].removeEntry(ee)
```

#### 5. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L31-L35` → after: `L27-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L27-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L27-L48) · [Before (L31-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L31-L35)

```diff
-       }))
-     }
- 
-     function Jx(xx) {
-       return IDBKeyRange.bound([xx], [xx, []])
+       }
+       select(ee, Me) {
+         this._selectionContent.reset();
+         for (let Pe = 0; Pe < this.blocks.length; Pe++) {
+           this.blocks[Pe].select(ee, this._selectionContent, Me)
+         }
+         return Me ? this._selectionContent.concat(this.vFe) : this._selectionContent.concatWithNoDuplicate(this.vFe), this._selectionContent
+       }
+       intersects(ee, Me, Pe) {
+         this._selectionContent.reset();
+         for (let Be = 0; Be < this.blocks.length; Be++) {
+           this.blocks[Be].intersects(ee, Me, this._selectionContent, Pe)
+         }
+         return Pe ? this._selectionContent.concat(this.vFe) : this._selectionContent.concatWithNoDuplicate(this.vFe), this._selectionContent
+       }
+       intersectsRay(ee) {
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L37-L39` → after: `L50-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L50-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L50-L54) · [Before (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L37-L39)

```diff
- 
-     function tx(xx, Hx) {
-       return IDBKeyRange.bound([xx, Hx], [xx, Hx, []])
+     Ee.CreationFuncForMeshes = (ee, Me) => {
+       const Pe = ee.TY();
+       !ee.isBlocked && Pe.boundingBox.intersectsMinMax(Me.uFe, Me.RFe) && Me.entries.push(ee)
+     }, Ee.CreationFuncForSubMeshes = (ee, Me) => {
+       ee.TY().boundingBox.intersectsMinMax(Me.uFe, Me.RFe) && Me.entries.push(ee)
```

#### 7. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L42-L46` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L64-L65) · [Before (L42-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L42-L46)

```diff
-       constructor() {
-         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
-       }
-       get working() {
-         return !this.failed
+       constructor(ee, Me, Pe, Be, fe, Ee) {
+         this.entries = [], this.nFe = new Array, this._capacity = Pe, this._depth = Be, this._maxDepth = fe, this._creationFunc = Ee, this._minPoint = ee, this._maxPoint = Me, this.nFe.push(ee.clone()), this.nFe.push(Me.clone()), this.nFe.push(ee.clone()), this.nFe[2].x = Me.x, t … [truncated]
```

#### 8. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L48-L53` → after: `L67-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L67-L68) · [Before (L48-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L48-L53)

```diff
-       static get supported() {
-         try {
-           return "undefined" !== typeof indexedDB
-         } catch {
-           return !1
-         }
+       get TK() {
+         return this._capacity
```

#### 9. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L55-L58` → after: `L70-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L70-L71) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L55-L58)

```diff
-       putRecording(xx) {
-         this.write(["recordings"], (Hx => {
-           Hx.objectStore("recordings").put(xx)
-         }))
+       get uFe() {
+         return this._minPoint
```

#### 10. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L60-L67` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L73-L74) · [Before (L60-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L60-L67)

```diff
-       putVideoSequence(xx, Hx, Ox) {
-         this.write(["recordings", "videoSequences"], (rx => {
-           rx.objectStore("recordings").put(xx), rx.objectStore("videoSequences").put({
-             recordingId: xx.recordingId,
-             segmentId: Hx,
-             sequence: Ox
-           })
-         }))
+       get RFe() {
+         return this._maxPoint
```

#### 11. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L69-L74` → after: `L76-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L76-L80) · [Before (L69-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L69-L74)

```diff
-       appendVideo(xx, Hx) {
-         this.write(["videoHeaders", "videoChunks"], (Ox => {
-           Ox.objectStore("videoHeaders").put(xx);
-           const rx = Ox.objectStore("videoChunks");
-           for (const xx of Hx) rx.put(xx)
-         }))
+       addEntry(ee) {
+         if (this.blocks)
+           for (let Me = 0; Me < this.blocks.length; Me++) {
+             this.blocks[Me].addEntry(ee)
+           } else this._creationFunc(ee, this), this.entries.length > this.TK && this._depth < this._maxDepth && this.createInnerBlocks()
```

#### 12. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L76-L83` → after: `L82-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L82-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L82-L85) · [Before (L76-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L76-L83)

```diff
-       putVideoProgress(xx, Hx) {
-         this.write(["videoProgress", "videoChunks"], (Ox => {
-           if (Ox.objectStore("videoProgress").put(xx), Hx > 0) {
-             const {
-               recordingId: rx,
-               segmentId: Kx
-             } = xx;
-             Ox.objectStore("videoChunks").delete(IDBKeyRange.bound([rx, Kx, 0], [rx, Kx, Hx], !1, !0))
+       removeEntry(ee) {
+         if (this.blocks) {
+           for (let Me = 0; Me < this.blocks.length; Me++) {
+             this.blocks[Me].removeEntry(ee)
```

#### 13. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L85-L90` → after: `L87-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L87-L90) · [Before (L85-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L85-L90)

```diff
-         }))
-       }
-       removeVideoChunks(xx, Hx) {
-         this.write(["videoChunks"], (Ox => {
-           Ox.objectStore("videoChunks").delete(tx(xx, Hx))
-         }))
+           return
+         }
+         const Me = this.entries.indexOf(ee);
+         Me > -1 && this.entries.splice(Me, 1)
```

#### 14. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L92-L95` → after: `L92-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L92-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L92-L96) · [Before (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L92-L95)

```diff
-       removeVideo(xx, Hx) {
-         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (Ox => {
-           Ox.objectStore("videoHeaders").delete([xx, Hx]), Ox.objectStore("videoChunks").delete(tx(xx, Hx)), Ox.objectStore("videoSequences").delete([xx, Hx]), Ox.objectStore("videoProgress").delete([xx, Hx])
-         }))
+       addEntries(ee) {
+         for (let Me = 0; Me < ee.length; Me++) {
+           const Pe = ee[Me];
+           this.addEntry(Pe)
+         }
```

#### 15. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L97-L100` → after: `L98-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L98-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L98-L107) · [Before (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L97-L100)

```diff
-       putTelemetry(xx) {
-         this.write(["telemetry"], (Hx => {
-           Hx.objectStore("telemetry").put(xx)
-         }))
+       select(ee, Me, Pe) {
+         if (fe.e.IsInFrustum(this.nFe, ee)) {
+           if (this.blocks) {
+             for (let Be = 0; Be < this.blocks.length; Be++) {
+               this.blocks[Be].select(ee, Me, Pe)
+             }
+             return
+           }
+           Pe ? Me.concat(this.entries) : Me.concatWithNoDuplicate(this.entries)
+         }
```

#### 16. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L102-L105` → after: `L109-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L109-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L109-L118) · [Before (L102-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L102-L105)

```diff
-       removeTelemetry(xx, Hx) {
-         this.write(["telemetry"], (Ox => {
-           Ox.objectStore("telemetry").delete([xx, Hx])
-         }))
+       intersects(ee, Me, Pe, Be) {
+         if (fe.e.IntersectsSphere(this._minPoint, this._maxPoint, ee, Me)) {
+           if (this.blocks) {
+             for (let fe = 0; fe < this.blocks.length; fe++) {
+               this.blocks[fe].intersects(ee, Me, Pe, Be)
+             }
+             return
+           }
+           Be ? Pe.concat(this.entries) : Pe.concatWithNoDuplicate(this.entries)
+         }
```

#### 17. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L107-L110` → after: `L120-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L120-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L120-L129) · [Before (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L107-L110)

```diff
-       putDom(xx) {
-         this.write(["dom"], (Hx => {
-           Hx.objectStore("dom").put(xx)
-         }))
+       intersectsRay(ee, Me) {
+         if (ee.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
+           if (this.blocks) {
+             for (let Pe = 0; Pe < this.blocks.length; Pe++) {
+               this.blocks[Pe].intersectsRay(ee, Me)
+             }
+             return
+           }
+           Me.concatWithNoDuplicate(this.entries)
+         }
```

#### 18. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L112-L119` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L131-L132) · [Before (L112-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L112-L119)

```diff
-       queueDom(xx, Hx, Ox) {
-         this.write(["recordings", "dom", "domTail"], (rx => {
-           rx.objectStore("recordings").put(xx), rx.objectStore("dom").put(Hx), rx.objectStore("domTail").delete(tx(Hx.recordingId, Ox))
-         }), (rx => {
-           console.warn(`Session replay couldn't journal page recording chunk ${Hx.sequence}; a closing tab may lose it.`, rx), this.write(["recordings", "domTail"], (rx => {
-             rx.objectStore("recordings").put(xx), rx.objectStore("domTail").delete(tx(Hx.recordingId, Ox))
-           }))
-         }))
+       createInnerBlocks() {
+         Ee._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
```

#### 19. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L121-L124` → after: `L134-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L134-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L134-L144) · [Before (L121-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L121-L124)

```diff
-       putDomTail(xx) {
-         this.tailRecordings.add(xx.recordingId), this.write(["domTail"], (Hx => {
-           Hx.objectStore("domTail").put(xx)
-         }))
+       static _CreateBlocks(ee, Me, Pe, fe, Ne, Qe, Fe, ge) {
+         Fe.blocks = new Array;
+         const Ue = new Be.v((Me.x - ee.x) / 2, (Me.y - ee.y) / 2, (Me.z - ee.z) / 2);
+         for (let Be = 0; Be < 2; Be++)
+           for (let Me = 0; Me < 2; Me++)
+             for (let Ke = 0; Ke < 2; Ke++) {
+               const ke = ee.add(Ue.multiplyByFloats(Be, Me, Ke)),
+                 ie = ee.add(Ue.multiplyByFloats(Be + 1, Me + 1, Ke + 1)),
+                 de = new Ee(ke, ie, fe, Ne + 1, Qe, ge);
+               de.addEntries(Pe), Fe.blocks.push(de)
+             }
```

#### 20. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L126-L129` → after: `L146-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L146-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L146-L161) · [Before (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L126-L129)

```diff
-       removeDomTail(xx, Hx) {
-         this.write(["domTail"], (Ox => {
-           Ox.objectStore("domTail").delete(tx(xx, Hx))
-         }))
+     }
+   },
+   55298: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Ue
+     });
+     var Be = Pe(43100),
+       fe = Pe(39549),
+       Ee = Pe(43445),
+       Ne = Pe(55230),
+       Qe = Pe(43174),
+       Fe = Pe(39574),
+       ge = Pe(55281);
+     class Ue {
+       constructor(ee) {
+         this.name = Qe.d.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new Ne.E(fe.v.Zero(), new fe.v(1, 1, 1)), (ee = ee || Fe.c.LastCreatedScene) && (this.PO = ee, this.PO.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.PO.getActiveSubMeshCandidat … [truncated]
```

#### 21. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L131-L133` → after: `L163-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L163-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L163-L171) · [Before (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L131-L133)

```diff
-       removeDom(xx, Hx) {
-         this.write(["dom"], (Ox => {
-           Ox.objectStore("dom").delete([xx, Hx])
+       register() {
+         this.PO.onMeshRemovedObservable.add((ee => {
+           const Me = this.PO.selectionOctree;
+           if (void 0 !== Me && null !== Me) {
+             const Pe = Me.vFe.indexOf(ee); - 1 !== Pe && Me.vFe.splice(Pe, 1)
+           }
+         })), this.PO.onMeshImportedObservable.add((ee => {
+           const Me = this.PO.selectionOctree;
+           void 0 !== Me && null !== Me && Me.JEe(ee)
```

#### 22. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L136-L138` → after: `L174-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L174-L175) · [Before (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L136-L138)

```diff
-       async listRecordings() {
-         const xx = await this.open();
-         return await hx(xx.transaction("recordings", "readonly").objectStore("recordings").getAll())
+       getActiveMeshCandidates() {
+         return this.PO.XFe?.select(this.PO.frustumPlanes) || this.PO._getDefaultMeshCandidates()
```

#### 23. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L140-L158` → after: `L177-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L177-L179) · [Before (L140-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L140-L158)

```diff
-       async read(xx) {
-         const Hx = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"], "readonly"),
-           Ox = Jx(xx.recordingId),
-           rx = xx => hx(Hx.objectStore(xx).getAll(Ox)),
-           [Kx, cx, tx, Sx, Dx, ox, ix] = await Promise.all([rx("videoHeaders"), rx("videoChunks"), rx("videoSequences"), rx("videoProgress"), rx("telemetry"), rx("dom"), rx("domTail")]);
-         return {
-           recording: xx,
-           telemetry: Dx,
-           dom: ox,
-           domTails: ix,
-           video: Kx.map((xx => {
-             var Hx, Ox, rx;
-             return {
-               header: xx,
-               sequence: null !== (Hx = null === (Ox = tx.find((Hx => Hx.segmentId === xx.segmentId))) || void 0 === Ox ? void 0 : Ox.sequence) && void 0 !== Hx ? Hx : null,
-               progress: null !== (rx = Sx.find((Hx => Hx.segmentId === xx.segmentId))) && void 0 !== rx ? rx : null,
- ... (3 more removed lines; see GitHub link above)
+       getActiveSubMeshCandidates(ee) {
+         if (ee._submeshesOctree && ee.useOctreeForRenderingSelection) {
+           return ee._submeshesOctree.select(this.PO.frustumPlanes)
```

#### 24. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L161-L198` → after: `L183-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L183-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L183-L188) · [Before (L161-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L161-L198)

```diff
-       async deleteRecording(xx) {
-         const Hx = (await this.open()).transaction([...Kx], "readwrite");
-         Hx.objectStore("recordings").delete(xx);
-         for (const Ox of Kx.slice(1)) Hx.objectStore(Ox).delete(Jx(xx));
-         await cx(Hx)
-       }
-       async forgetSent(xx, Hx) {
-         const Ox = (await this.open()).transaction([...Kx], "readwrite"),
-           {
-             recordingId: rx
-           } = xx;
-         Ox.objectStore("recordings").put(xx);
-         for (const Kx of Hx.videoSegmentIds) Ox.objectStore("videoHeaders").delete([rx, Kx]), Ox.objectStore("videoChunks").delete(tx(rx, Kx)), Ox.objectStore("videoSequences").delete([rx, Kx]), Ox.objectStore("videoProgress").delete([rx, Kx]);
-         for (const Kx of Hx.telemetrySequences) Ox.objectStore("telemetry").delete([rx, Kx]);
-         for (const Kx of Hx.domSequences) Ox.objectStore("dom").delete([rx, Kx]);
-         for (const Kx of Hx.domTailChunks) Ox.objectStore("domTail").delete(tx(rx, Kx));
- ... (22 more removed lines; see GitHub link above)
+       getIntersectingSubMeshCandidates(ee, Me) {
+         if (ee._submeshesOctree && ee.useOctreeForPicking) {
+           Ne.E.TransformToRef(Me, ee.getWorldMatrix(), this._tempRay);
+           return ee._submeshesOctree.intersectsRay(this._tempRay)
+         }
+         return this.PO._getDefaultSubMeshCandidates(ee)
```

#### 25. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L200-L247` → after: `L190-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L190-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L190-L195) · [Before (L200-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L200-L247)

```diff
-       dropTails() {
-         if (null === this.db || 0 === this.tailRecordings.size) return;
-         const xx = xx => {
-           console.warn("Session replay couldn't drop its page recording tails from its upload journal.", xx)
-         };
-         try {
-           const Hx = this.db.transaction(["domTail"], "readwrite");
-           for (const xx of this.tailRecordings) Hx.objectStore("domTail").delete(Jx(xx));
-           cx(Hx).catch(xx)
-         } catch (Hx) {
-           xx(Hx)
-         }
-       }
-       open() {
-         return this.opening ??= new Promise(((xx, Hx) => {
-           const Ox = indexedDB.open(rx.m, 4);
- ... (32 more removed lines; see GitHub link above)
+       getCollidingSubMeshCandidates(ee, Me) {
+         if (ee._submeshesOctree && ee.useOctreeForCollisions) {
+           const Pe = Me._velocityWorldLength + Math.max(Me._radius.x, Me._radius.y, Me._radius.z);
+           return ee._submeshesOctree.intersects(Me._basePointWorld, Pe)
+         }
+         return this.PO._getDefaultSubMeshCandidates(ee)
```

#### 26. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L251` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L224) · [Before (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L251)

```diff
-   42192: (xx, Hx, Ox) => {
+   55230: (ee, Me, Pe) => {
```

#### 27. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L254-L255` → after: `L229-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L229-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L229-L235) · [Before (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L254-L255)

```diff
-       f: () => hx,
-       h: () => Jx
+       i: () => me,
+       j: () => de,
+       m: () => ie,
+       q: () => Ae,
+       u: () => ne,
+       v: () => De,
+       w: () => ve
```

#### 28. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L257-L264` → after: `L237-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L237-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L237-L246) · [Before (L257-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L257-L264)

```diff
-     var rx = Ox(42188);
-     const Kx = new TextEncoder;
- 
-     function hx(xx, Hx) {
-       return new Blob([Kx.encode(`${JSON.stringify(xx)}\n`), Hx], {
-         type: "text/plain"
-       })
-     }
+     var Be = Pe(39558),
+       fe = Pe(39549),
+       Ee = Pe(39564),
+       Ne = Pe(43304),
+       Qe = Pe(43142),
+       Fe = Pe(39574),
+       ge = Pe(43192);
+     const Ue = {
+       internalPickerForMesh: void 0
+     };
```

#### 29. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L267-L284` → after: `L249-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L249-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L249-L309) · [Before (L267-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L267-L284)

```diff
-         let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
-         this.token = xx, this.relay = Hx, this.nowMs = Ox, this.refused = !1, this.skipUntilMs = 0
-       }
-       async send(xx, Hx, Ox, Kx, cx) {
-         if (this.goesDirect(Hx, Ox)) return null;
-         const Jx = hx({
-             token: this.token,
-             contentType: Ox,
-             target: xx
-           }, Hx),
-           tx = {
-             method: "POST",
-             headers: {
-               "Content-Type": "text/plain"
-             },
-             body: Jx,
- ... (2 more removed lines; see GitHub link above)
+         let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
+           fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Be.e;
+         this.origin = ee, this.direction = Me, this.length = Pe, this.epsilon = fe
+       }
+       clone() {
+         return new Ke(this.origin.clone(), this.direction.clone(), this.length)
+       }
+       intersectsBoxMinMax(ee, Me) {
+         let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         const Be = Ke._TmpVector3[0].FPe(ee.x - Pe, ee.y - Pe, ee.z - Pe),
+           fe = Ke._TmpVector3[1].FPe(Me.x + Pe, Me.y + Pe, Me.z + Pe);
+         let Ee, Ne, Qe, Fe, ge = 0,
+           Ue = Number.MAX_VALUE;
+         if (Math.abs(this.direction.x) < 1e-7) {
+           if (this.origin.x < Be.x || this.origin.x > fe.x) return !1
+         } else if (Ee = 1 / this.direction.x, Ne = (Be.x - this.origin.x) * Ee, Qe = (fe.x - this.origin.x) * Ee, Qe === -1 / 0 && (Qe = 1 / 0), Ne > Qe && (Fe = Ne, Ne = Qe, Qe = Fe), ge = Math.max(Ne, ge), Ue = Math.min(Qe, Ue), ge > Ue) return !1;
+ ... (45 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L286-L292` → after: `L311-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L311-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L311-L348) · [Before (L286-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L286-L292)

```diff
-         try {
-           const xx = Hx.byteLength <= rx.e ? await rx.h.fetch(this.relay.url, tx, Jx.size, Ox) : await fetch(this.relay.url, tx);
-           if (!xx.ok) throw new Error(`HTTP ${xx.status}`);
-           if (Sx = await xx.json(), "refused" !== Sx.outcome && ("forwarded" !== Sx.outcome || !Number.isInteger(Sx.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(Sx)}`)
-         } catch (Dx) {
-           if (!0 === (null === cx || void 0 === cx ? void 0 : cx.aborted)) throw Dx;
-           return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", Dx), this.skipUntilMs = this.nowMs() + 12e4, null
+         const Pe = fe.v.Dot(ee.normal, this.direction);
+         if (Math.abs(Pe) < 9.99999997475243e-7) return null;
+         {
+           const Be = fe.v.Dot(ee.normal, this.origin);
+           return Me = (-ee.d - Be) / Pe, Me < 0 ? Me < -9.99999997475243e-7 ? null : 0 : Me
+         }
+       }
+       intersectsAxis(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         switch (ee) {
+           case "y": {
+             const ee = (this.origin.y - Me) / this.direction.y;
+             return ee > 0 ? null : new fe.v(this.origin.x + this.direction.x * -ee, Me, this.origin.z + this.direction.z * -ee)
+           }
+           case "x": {
+             const ee = (this.origin.x - Me) / this.direction.x;
+ ... (22 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L294` → after: `L350-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L350-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/289.js#L350-L390) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/289.js#L294)

```diff
-         return "refused" === Sx.outcome ? (console.info(`Session replay's part joiner refused to relay (${Sx.reason}); uploading straight to storage.`), this.refused = !0, null) : Sx.status
+         return Pe.sort(this._comparePickingInfo), Pe
+       }
+       _comparePickingInfo(ee, Me) {
+         return ee.distance < Me.distance ? -1 : ee.distance > Me.distance ? 1 : 0
+       }
+       intersectionSegment(ee, Me, Pe) {
+         const Be = this.origin,
+           Ee = fe.o.qd[0],
+           Ne = fe.o.qd[1],
+           Qe = fe.o.qd[2],
+           Fe = fe.o.qd[3];
+         Me.subtractToRef(ee, Ee), this.direction.scaleToRef(Ke._Rayl, Qe), Be.addToRef(Qe, Ne), ee.subtractToRef(Be, Fe);
+         const ge = fe.v.Dot(Ee, Ee),
+           Ue = fe.v.Dot(Ee, Qe),
+           ke = fe.v.Dot(Qe, Qe),
+           ie = fe.v.Dot(Ee, Fe),
+ ... (25 more added lines; see GitHub link above)
```
