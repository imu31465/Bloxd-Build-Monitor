# Changed — Bundle Modifications Report (Part 025 / 082)

- **Updated at**: `2026-12-08T00:22 JST`
- **Part**: `25 / 82` (**310** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 024](part-024.md) · [Part 026 →](part-026.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/663.js` (g2svyd.62c6887b → c6caxy.bad429cd · continued)

- **File**: `bundles/bloxd.io/chunks/js/663.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c1b36f027d2a50414fbd6d8518499dca2a075cabbbb89df1e0d2d5e9b3f554ca)

#### 5. `bundles/bloxd.io/chunks/js/663.js` (Changed code · before: `L1066-L1069` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c1b36f027d2a50414fbd6d8518499dca2a075cabbbb89df1e0d2d5e9b3f554caR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c1b36f027d2a50414fbd6d8518499dca2a075cabbbb89df1e0d2d5e9b3f554ca) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/663.js#L23-L24) · [Before (L1066-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/663.js#L1066-L1069)

```diff
-     function ws() {
-       xs && (xs?.then((ss => {
-         ss.canvas instanceof HTMLCanvasElement && ss.canvas.remove(), ss.dumpEngine && (ss.dumpEngine.engine.dispose(), ss.dumpEngine.renderer.dispose(), ss.dumpEngine.wrapper.dispose())
-       })), xs = null)
+     function Fb(bb) {
+       return Ab((0, rb.q)(bb.name, "")).replace(/\/$/, "")
```

#### 6. `bundles/bloxd.io/chunks/js/663.js` (Changed code · before: `L1079-L1082` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c1b36f027d2a50414fbd6d8518499dca2a075cabbbb89df1e0d2d5e9b3f554caR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c1b36f027d2a50414fbd6d8518499dca2a075cabbbb89df1e0d2d5e9b3f554ca) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/663.js#L27-L28) · [Before (L1079-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/663.js#L1079-L1082)

```diff
-     function Ss() {
-       if (As) return;
-       As = !0;
-       Es.h.DumpData = Ms, Es.h.DumpDataAsync = Ts, Es.h.DumpFramebuffer = Hs
+     function wb(bb) {
+       return bb.typesVfsPath.slice(bb.typesVfsPath.lastIndexOf("/") + 1)
```

#### 7. `bundles/bloxd.io/chunks/js/663.js` (Changed code · before: `L1179-L1364` → after: `L31-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c1b36f027d2a50414fbd6d8518499dca2a075cabbbb89df1e0d2d5e9b3f554caR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c1b36f027d2a50414fbd6d8518499dca2a075cabbbb89df1e0d2d5e9b3f554ca) · [After (L31-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/663.js#L31-L42) · [Before (L1179-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/663.js#L1179-L1364)

```diff
-     function qs(ss, Cs, ts, ks, os, Es, Os, zs) {
-       const hs = Cs.zH();
-       return Cs.isReady = !1, os = os ?? Cs.samplingMode, ks = ks ?? Cs.type, Es = Es ?? Cs.format, Os = Os ?? Cs.width, zs = zs ?? Cs.height, -1 === ks && (ks = 0), new Promise((ps => {
-         const xs = new Ps.d("postprocess", ss, null, null, 1, null, os, hs, !1, void 0, ks, void 0, null, !1, Es);
-         xs.externalTextureSamplerBinding = !0;
-         const Ds = hs.createRenderTargetTexture({
-           width: Os,
-           height: zs
-         }, {
-           generateDepthBuffer: !1,
-           generateMipMaps: !1,
-           generateStencilBuffer: !1,
-           samplingMode: os,
-           type: ks,
-           format: Es
-         });
- ... (170 more removed lines; see GitHub link above)
+     function Xb(bb) {
+       return JSON.stringify({
+         name: bb.specifier,
+         types: wb(bb)
+       }, null, "\t") + "\n"
+     }
+     async function Gb(bb) {
+       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+       const Qb = [];
+       for await (const [Yb, Vb] of bb.entries()) {
+         const bb = Lb ? `${Lb}/${Yb}` : Yb;
+         "directory" !== Vb.kind ? Qb.push(bb) : Qb.push(...await Gb(Vb, bb))
```

#### 8. `bundles/bloxd.io/chunks/js/663.js` (Changed code · before: `L1368-L1976` → after: `L46-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c1b36f027d2a50414fbd6d8518499dca2a075cabbbb89df1e0d2d5e9b3f554caR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c1b36f027d2a50414fbd6d8518499dca2a075cabbbb89df1e0d2d5e9b3f554ca) · [After (L46-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/663.js#L46-L66) · [Before (L1368-L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/663.js#L1368-L1976)

```diff
-     const Hs = {
-       CreateResizedCopy: function(ss, Cs, ts) {
-         let Es = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-         const Ps = ss.JY(),
-           Os = Ps.zH(),
-           zs = new os.b("resized" + ss.name, {
-             width: Cs,
-             height: ts
-           }, Ps, !ss.noMipmap, !0, ss._texture.type, !1, ss.samplingMode, !1);
-         zs.wrapU = ss.wrapU, zs.wrapV = ss.wrapV, zs.uOffset = ss.uOffset, zs.vOffset = ss.vOffset, zs.uScale = ss.uScale, zs.vScale = ss.vScale, zs.uAng = ss.uAng, zs.vAng = ss.vAng, zs.wAng = ss.wAng, zs.coordinatesIndex = ss.coordinatesIndex, zs.level = ss.level, zs.anisotropi … [truncated]
-         const hs = new ps("pass", 1, null, Es ? ks.f.BILINEAR_SAMPLINGMODE : ks.f.NEAREST_SAMPLINGMODE, Os, !1, 0);
-         return hs.externalTextureSamplerBinding = !0, hs.onEffectCreatedObservable.addOnce((Cs => {
-           Cs.executeWhenCompiled((() => {
-             hs.onApply = function(Cs) {
-               Cs.setTexture("textureSampler", ss)
-             };
- ... (593 more removed lines; see GitHub link above)
+     async function Tb(bb, Lb, Qb) {
+       const Yb = Fb(Lb),
+         Vb = await (0, fb.g)(bb, Yb);
+       if (!Vb) return;
+       const Hb = new Set([wb(Lb), "package.json"]);
+       if (Qb)
+         for (const fb of Object.keys(Lb.files)) Hb.add(fb);
+       const Sb = await Gb(Vb),
+         rb = new Set;
+       for (const Fb of Sb) {
+         if (Hb.has(Fb)) continue;
+         await (0, fb.y)(bb, `${Yb}/${Fb}`);
+         const Lb = Fb.split("/");
+         for (let bb = 1; bb < Lb.length; bb++) rb.add(Lb.slice(0, bb).join("/"))
+       }
+       const mb = [...rb].sort(((bb, Lb) => Lb.split("/").length - bb.split("/").length));
+ ... (5 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/663.js` (Changed code · before: `L1979-L2018` → after: `L69-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c1b36f027d2a50414fbd6d8518499dca2a075cabbbb89df1e0d2d5e9b3f554caR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c1b36f027d2a50414fbd6d8518499dca2a075cabbbb89df1e0d2d5e9b3f554ca) · [After (L69-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/663.js#L69-L107) · [Before (L1979-L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/663.js#L1979-L2018)

```diff
-     Es.FragmentUrl = "pass";
-     class Ps extends ks.c {
-       _gatherImports(ss, Cs) {
-         ss ? (this._webGPUReady = !0, Cs.push(Promise.all([ts.e(725).then((() => ts(67360)))]))) : Cs.push(Promise.all([ts.e(726).then((() => ts(67369)))])), super._gatherImports(ss, Cs)
-       }
-       constructor(ss) {
-         super({
-           ...arguments.length > 2 ? arguments[2] : void 0,
-           name: ss,
-           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || os.e.LastCreatedEngine,
-           useShaderStore: !0,
-           useAsPostProcess: !0,
-           fragmentShader: Ps.FragmentUrl,
-           defines: "#define POSITIVEX"
-         }), this._face = 0
-       }
- ... (24 more removed lines; see GitHub link above)
+ 
+     function kb(bb) {
+       const Lb = {
+         "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
+       };
+       for (const Yb of Object.values(Sb.f)) Lb[Yb.specifier] = [`.${Yb.typesVfsPath}`];
+       const Qb = [];
+       for (const Yb of bb)
+         for (const bb of Object.keys(Yb.files)) Qb.push(Ab((0, rb.q)(Yb.name, bb)));
+       return JSON.stringify({
+         compilerOptions: {
+           allowJs: !0,
+           checkJs: !1,
+           strict: !1,
+           module: "ESNext",
+           moduleResolution: "bundler",
+ ... (23 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/664.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/664.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-be961f7deccca76cd1123a467214f5fb9c0edf868e3a22bc91385cb718c6abac)

#### 1. `bundles/bloxd.io/chunks/js/664.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-be961f7deccca76cd1123a467214f5fb9c0edf868e3a22bc91385cb718c6abacR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-be961f7deccca76cd1123a467214f5fb9c0edf868e3a22bc91385cb718c6abac) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/664.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/664.js#L4)

```diff
-   56728: (ss, Cs, ts) => {
+   57264: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/664.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-be961f7deccca76cd1123a467214f5fb9c0edf868e3a22bc91385cb718c6abacR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-be961f7deccca76cd1123a467214f5fb9c0edf868e3a22bc91385cb718c6abac) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/664.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/664.js#L6)

```diff
-       _HDRTextureLoader: () => ps
+       installImageBitmapTextureLoader: () => mb
```

#### 3. `bundles/bloxd.io/chunks/js/664.js` (Changed code · before: `L8-L81` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-be961f7deccca76cd1123a467214f5fb9c0edf868e3a22bc91385cb718c6abacR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-be961f7deccca76cd1123a467214f5fb9c0edf868e3a22bc91385cb718c6abac) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/664.js#L8-L10) · [Before (L8-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/664.js#L8-L81)

```diff
-     var ks = ts(40170);
-     class os {
-       static ConvertPanoramaToCubemap(ss, Cs, ts, ks) {
-         let os, Es = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           Ps = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         if (!ss) throw "ConvertPanoramaToCubemap: input cannot be null";
-         if (ss.length != Cs * ts * 3) {
-           if (ss.length != Cs * ts * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
-           os = 4
-         } else os = 3;
-         return {
-           front: this.CreateCubemapTexture(ks, this.FACE_FRONT, ss, Cs, ts, Es, Ps, os),
-           back: this.CreateCubemapTexture(ks, this.FACE_BACK, ss, Cs, ts, Es, Ps, os),
-           left: this.CreateCubemapTexture(ks, this.FACE_LEFT, ss, Cs, ts, Es, Ps, os),
-           right: this.CreateCubemapTexture(ks, this.FACE_RIGHT, ss, Cs, ts, Es, Ps, os),
-           up: this.CreateCubemapTexture(ks, this.FACE_UP, ss, Cs, ts, Es, Ps, os),
- ... (58 more removed lines; see GitHub link above)
+     var Yb = Qb(44060),
+       Vb = Qb(57268),
+       Hb = Qb(5281);
```

#### 4. `bundles/bloxd.io/chunks/js/664.js` (Changed code · before: `L84-L86` → after: `L13-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-be961f7deccca76cd1123a467214f5fb9c0edf868e3a22bc91385cb718c6abacR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-be961f7deccca76cd1123a467214f5fb9c0edf868e3a22bc91385cb718c6abac) · [After (L13-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/664.js#L13-L21) · [Before (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/664.js#L84-L86)

```diff
-       let ts, ks = "";
-       for (let os = Cs; os < ss.length - Cs && (ts = String.fromCharCode(ss[os]), "\n" != ts); os++) ks += ts;
-       return ks
+       if ("string" === typeof bb) {
+         const Qb = (0, Hb.h)(bb);
+         return Qb ? new Blob([(0, Hb.b)(Qb.base64)], {
+           type: Qb.mimeType || Lb
+         }) : null
+       }
+       return bb instanceof Blob ? bb : new Blob([bb], {
+         type: Lb
+       })
```

#### 5. `bundles/bloxd.io/chunks/js/664.js` (Changed code · before: `L89-L109` → after: `L44-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-be961f7deccca76cd1123a467214f5fb9c0edf868e3a22bc91385cb718c6abacR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-be961f7deccca76cd1123a467214f5fb9c0edf868e3a22bc91385cb718c6abac) · [After (L44-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/664.js#L44-L63) · [Before (L89-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/664.js#L89-L109)

```diff
-     function Os(ss) {
-       let Cs = Ps(ss, 0);
-       if ("#" != Cs[0] || "?" != Cs[1]) throw "Bad HDR Format.";
-       let ts = !1,
-         ks = !1,
-         os = 0;
-       do {
-         os += Cs.length + 1, Cs = Ps(ss, os), "FORMAT=32-bit_rle_rgbe" == Cs ? ks = !0 : 0 == Cs.length && (ts = !0)
-       } while (!ts);
-       if (!ks) throw "HDR Bad header format, unsupported FORMAT";
-       os += Cs.length + 1, Cs = Ps(ss, os);
-       const Es = /^-Y (.*) \+X (.*)$/g.exec(Cs);
-       if (!Es || Es.length < 3) throw "HDR Bad header format, no size";
-       const Os = parseInt(Es[2]),
-         zs = parseInt(Es[1]);
-       if (Os < 8 || Os > 32767) throw "HDR Bad header format, unsupported size";
- ... (5 more removed lines; see GitHub link above)
+     function mb() {
+       "idle" === fb && "function" === typeof createImageBitmap && (fb = "pending", async function() {
+         const bb = document.createElement("canvas");
+         bb.width = 1, bb.height = 2;
+         const Lb = bb.getContext("2d");
+         if (!Lb) throw new Error("2d context unavailable");
+         Lb.fillStyle = "#f00", Lb.fillRect(0, 0, 1, 1), Lb.fillStyle = "#0f0", Lb.fillRect(0, 1, 1, 1);
+         const Qb = Sb(bb.toDataURL(), "");
+         if (!Qb) throw new Error("toDataURL did not produce a base64 data URL");
+         const Yb = await createImageBitmap(Qb, {
+           premultiplyAlpha: "none",
+           colorSpaceConversion: "none",
+           imageOrientation: "flipY"
+         });
+         Lb.drawImage(Yb, 0, 0);
+         const Vb = Lb.getImageData(0, 0, 1, 1).data;
+ ... (4 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/664.js` (Changed code · before: `L111-L172` → after: `L65-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-be961f7deccca76cd1123a467214f5fb9c0edf868e3a22bc91385cb718c6abacR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-be961f7deccca76cd1123a467214f5fb9c0edf868e3a22bc91385cb718c6abac) · [After (L65-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/664.js#L65-L72) · [Before (L111-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/664.js#L111-L172)

```diff
- 
-     function zs(ss, Cs) {
-       return function(ss, Cs) {
-         let ts = Cs.height;
-         const ks = Cs.width;
-         let os, Ps, Os, zs, ps, xs, Ds, qs, fs = Cs.dataPosition;
-         const Hs = new ArrayBuffer(4 * ks),
-           Ts = new Uint8Array(Hs),
-           Ms = new ArrayBuffer(Cs.width * Cs.height * 4 * 3),
-           ws = new Float32Array(Ms);
-         for (; ts > 0;) {
-           if (os = ss[fs++], Ps = ss[fs++], Os = ss[fs++], zs = ss[fs++], 2 != os || 2 != Ps || 128 & Os || Cs.width < 8 || Cs.width > 32767) return hs(ss, Cs);
-           if ((Os << 8 | zs) != ks) throw "HDR Bad header format, wrong scan line width";
-           for (xs = 0, qs = 0; qs < 4; qs++)
-             for (Ds = (qs + 1) * ks; xs < Ds;)
-               if (os = ss[fs++], Ps = ss[fs++], os > 128) {
- ... (46 more removed lines; see GitHub link above)
+   },
+   57268: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Yb.f,
+       e: () => Yb.n
+     });
+     var Yb = Qb(44226);
+     (0, Yb.p)()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/665.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/665.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29)

#### 1. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/665.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/665.js#L4-L6)

```diff
-   56732: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       _KTXTextureLoader: () => fs
+   57344: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Hb
```

#### 2. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L8-L24` → after: `L8-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/665.js#L8-L19) · [Before (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/665.js#L8-L24)

```diff
-     var ks = ts(41872);
-     class os {
-       constructor(ss, Cs) {
-         if (this.data = ss, this.isInvalid = !1, !os.IsValid(ss)) return this.isInvalid = !0, void ks.e.Error("texture missing KTX identifier");
-         const ts = Uint32Array.BYTES_PER_ELEMENT,
-           Es = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * ts),
-           Ps = 67305985 === Es.getUint32(0, !0);
-         return this.glType = Es.getUint32(1 * ts, Ps), this.glTypeSize = Es.getUint32(2 * ts, Ps), this.glFormat = Es.getUint32(3 * ts, Ps), this.glInternalFormat = Es.getUint32(4 * ts, Ps), this.glBaseInternalFormat = Es.getUint32(5 * ts, Ps), this.pixelWidth = Es.getUint32(6 *  … [truncated]
-       }
-       uploadLevels(ss, Cs) {
-         switch (this.loadType) {
-           case os.COMPRESSED_2D:
-             this._upload2DCompressedLevels(ss, Cs);
-           case os.TEX_2D:
-           case os.COMPRESSED_3D:
-           case os.TEX_3D:
- ... (1 more removed lines; see GitHub link above)
+     var Yb = Qb(57331),
+       Vb = Qb(57347);
+ 
+     function Hb(bb) {
+       (0, Vb.d)(bb), (0, Yb.r)(bb);
+       const Lb = bb._surfaces;
+       for (const Qb of Lb) Qb._renderingContexts.length = 0, Qb._ro?.disconnect(), Qb._context.unconfigure();
+       Lb.length = 0;
+       try {
+         bb._disposeManagedResources?.(), bb._disposeStorageBuffers?.()
+       } finally {
+         bb._device.destroy()
```

#### 3. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L26-L36` → after: `L21-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L21-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/665.js#L21-L62) · [Before (L26-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/665.js#L26-L36)

```diff
-       _upload2DCompressedLevels(ss, Cs) {
-         let ts = os.HEADER_LEN + this.bytesOfKeyValueData,
-           ks = this.pixelWidth,
-           Es = this.pixelHeight;
-         const Ps = Cs ? this.numberOfMipmapLevels : 1;
-         for (let os = 0; os < Ps; os++) {
-           const Cs = new Int32Array(this.data.buffer, this.data.byteOffset + ts, 1)[0];
-           ts += 4;
-           for (let Ps = 0; Ps < this.numberOfFaces; Ps++) {
-             const Os = new Uint8Array(this.data.buffer, this.data.byteOffset + ts, Cs);
-             ss.zH()._uploadCompressedDataToTextureDirectly(ss, ss.format, ks, Es, Os, Ps, os), ts += Cs, ts += 3 - (Cs + 3) % 4
+     }
+   },
+   57331: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => wb,
+       f: () => ib,
+       h: () => Xb,
+       l: () => Gb,
+       m: () => Nb,
+       q: () => ab,
+       r: () => lb
+     });
+     var Yb = Qb(57278);
+     var Vb = "Babylon Lite v1.32.0",
+       Hb = Qb(57338);
+ 
+ ... (26 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L38-L46` → after: `L64-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L64-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/665.js#L64-L76) · [Before (L38-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/665.js#L38-L46)

```diff
-           ks = Math.max(1, .5 * ks), Es = Math.max(1, .5 * Es)
-         }
-       }
-       static IsValid(ss) {
-         if (ss.byteLength >= 12) {
-           const Cs = new Uint8Array(ss.buffer, ss.byteOffset, 12);
-           if (171 === Cs[0] && 75 === Cs[1] && 84 === Cs[2] && 88 === Cs[3] && 32 === Cs[4] && 49 === Cs[5] && 49 === Cs[6] && 187 === Cs[7] && 13 === Cs[8] && 10 === Cs[9] && 26 === Cs[10] && 10 === Cs[11]) return !0
-         }
-         return !1
+         });
+       return Gb._eager = !0, {
+         engine: bb,
+         canvas: Lb,
+         format: Ab,
+         msaaSamples: Xb,
+         scRT: Gb,
+         maxDevicePixelRatio: Qb?.maxDevicePixelRatio ?? 1 / 0,
+         _uniqueId: rb++,
+         _context: fb,
+         _configureFormat: mb,
+         _alphaMode: wb,
+         _renderingContexts: []
```

#### 5. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L53-L55` → after: `L80-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L80-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/665.js#L80-L85) · [Before (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/665.js#L53-L55)

```diff
-     function ps(ss, Cs) {
-       const ts = Cs?.jsDecoderModule || KTX2DECODER;
-       ss && (ss.wasmBaseUrl && (ts.Transcoder.WasmBaseUrl = ss.wasmBaseUrl), ss.wasmUASTCToASTC && (ts.LiteTranscoder_UASTC_ASTC.WasmModuleURL = ss.wasmUASTCToASTC), ss.wasmUASTCToBC7 && (ts.LiteTranscoder_UASTC_BC7.WasmModuleURL = ss.wasmUASTCToBC7), ss.wasmUASTCToRGBA_UNORM &&  … [truncated]
+     function mb(bb) {
+       const Lb = bb._context.getCurrentTexture(),
+         Qb = bb.scRT;
+       Qb._colorTexture = Lb, Qb._colorView = Lb.createView({
+         format: bb.format
+       }), Qb._width = Lb.width, Qb._height = Lb.height
```

#### 6. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L59-L155` → after: `L89-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L89-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/665.js#L89-L104) · [Before (L59-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/665.js#L59-L155)

```diff
-       let Cs;
-       "undefined" === typeof ss && "undefined" !== typeof KTX2DECODER && (ss = KTX2DECODER), onmessage = ts => {
-         if (ts.data) switch (ts.data.action) {
-           case "init": {
-             const ks = ts.data.urls;
-             ks && (ks.jsDecoderModule && "undefined" === typeof ss && (importScripts(ks.jsDecoderModule), ss = KTX2DECODER), ps(ks)), ts.data.wasmBinaries && ps(void 0, {
-               ...ts.data.wasmBinaries,
-               jsDecoderModule: ss
-             }), Cs = new ss.KTX2Decoder, postMessage({
-               action: "init"
-             });
-             break
-           }
-           case "setDefaultDecoderOptions":
-             ss.KTX2Decoder.DefaultDecoderOptions = ts.data.options;
-             break;
- ... (81 more removed lines; see GitHub link above)
+       const Lb = bb.canvas;
+       if (!Sb(Lb)) return;
+       const Qb = bb._w ?? Lb.clientWidth,
+         Yb = bb._h ?? Lb.clientHeight;
+       if (!(Qb > 0 && Yb > 0)) return;
+       const Vb = Math.min(globalThis.devicePixelRatio || 1, bb.maxDevicePixelRatio);
+       Fb(bb, Qb * Vb | 0, Yb * Vb | 0)
+     }
+ 
+     function Fb(bb, Lb, Qb) {
+       const Yb = bb.canvas,
+         Vb = 0 | Lb,
+         Hb = 0 | Qb;
+       if (Vb > 0 && Hb > 0 && (Vb !== Yb.width || Hb !== Yb.height)) {
+         Yb.width = Vb, Yb.height = Hb, bb.scRT._width = Vb, bb.scRT._height = Hb;
+         for (const Lb of bb._renderingContexts) Lb._resize?.()
```

#### 7. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L157-L159` → after: `L106-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L106-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/665.js#L106-L138) · [Before (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/665.js#L157-L159)

```diff
-       async _uploadAsync(ss, Cs, ts) {
-         const ks = await this._decodeAsync(ss, ts);
-         this._createTexture(ks, Cs, ts)
+     }
+     var wb = 0;
+ 
+     function Xb(bb, Lb) {
+       return -1 !== bb._renderingContexts.indexOf(Lb)
+     }
+ 
+     function Gb(bb, Lb) {
+       return -1 === bb._renderingContexts.indexOf(Lb) && (bb._renderingContexts.push(Lb), !0)
+     }
+     var Tb = null;
+     var kb = ["float32-filterable", "texture-compression-astc", "texture-compression-bc", "texture-compression-etc2", "texture-compression-unaligned", "timestamp-query", "primitive-index"];
+     async function ib(bb, Lb) {
+       const Hb = await navigator.gpu.requestAdapter({
+         powerPreference: "high-performance",
+         ...Tb ? Tb() : {}
+ ... (17 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L161-L209` → after: `L140-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L140-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/665.js#L140-L149) · [Before (L161-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/665.js#L161-L209)

```diff
-       async _decodeAsync(ss, Cs) {
-         const ts = this._engine.getCaps(),
-           ks = {
-             astc: !!ts.astc,
-             bptc: !!ts.bptc,
-             s3tc: !!ts.s3tc,
-             pvrtc: !!ts.pvrtc,
-             etc2: !!ts.etc2,
-             etc1: !!ts.etc1
-           };
-         if (Ds._WorkerPoolPromise) {
-           const ts = await Ds._WorkerPoolPromise;
-           return await new Promise(((os, Es) => {
-             ts.push(((ts, Ps) => {
-               const Os = ss => {
-                   ts.removeEventListener("error", Os), ts.removeEventListener("message", zs), Es(ss), Ps()
- ... (33 more removed lines; see GitHub link above)
+       let Xb, Gb, ib, ab;
+       if (wb) {
+         const [{
+           wrapRenderableForFO: bb,
+           lightFoVersion: Lb,
+           applyLightFoOffset: Yb
+         }, {
+           makePackMeshWorld: Vb
+         }] = await Promise.all([Qb.e(718).then((() => Qb(68144))), Qb.e(719).then((() => Qb(68152)))]);
+         Xb = bb, Gb = Vb, ib = Lb, ab = Yb
```

#### 9. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L211-L232` → after: `L151-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L151-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/665.js#L151-L210) · [Before (L211-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/665.js#L211-L232)

```diff
-       _createTexture(ss, Cs, ts) {
-         if ((ss.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
-         this._engine._bindTextureDirectly(3553, Cs), ts && (ts.transcodedFormat = ss.transcodedFormat, ts.isInGammaSpace = ss.isInGammaSpace, ts.hasAlpha = ss.hasAlpha, ts.transcoderName = ss.transcoderName);
-         let ks = !0;
-         switch (ss.transcodedFormat) {
-           case 32856:
-             Cs.type = 0, Cs.format = 5;
-             break;
-           case 33321:
-             Cs.type = 0, Cs.format = 6;
-             break;
-           case 33323:
-             Cs.type = 0, Cs.format = 7;
-             break;
-           default:
-             Cs.format = ss.transcodedFormat, ks = !1
- ... (6 more removed lines; see GitHub link above)
+       const lb = {
+           _device: rb
+         },
+         Nb = [lb];
+       return Object.assign(lb, {
+         engine: lb,
+         surfaces: Nb,
+         _surfaces: Nb,
+         _device: rb,
+         _options: Lb,
+         drawCallCount: 0,
+         gpuFrameTimeMs: 0,
+         useHighPrecisionMatrix: Fb,
+         useFloatingOrigin: wb,
+         _animFrameId: 0,
+         _renderFn: null,
+ ... (44 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L234-L239` → after: `L212-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L212-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/665.js#L212-L215) · [Before (L234-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/665.js#L234-L239)

```diff
-         Cs._extension = ".ktx2", Cs.isReady = !0, this._engine._bindTextureDirectly(3553, null)
-       }
-       static IsValid(ss) {
-         if (ss.byteLength >= 12) {
-           const Cs = new Uint8Array(ss.buffer, ss.byteOffset, 12);
-           if (171 === Cs[0] && 75 === Cs[1] && 84 === Cs[2] && 88 === Cs[3] && 32 === Cs[4] && 50 === Cs[5] && 48 === Cs[6] && 187 === Cs[7] && 13 === Cs[8] && 10 === Cs[9] && 26 === Cs[10] && 10 === Cs[11]) return !0
+         const Lb = bb._currentEncoder;
+         for (let bb = 0; bb < Qb.length; bb++) {
+           const Yb = Qb[bb];
+           Yb._captureService?.(Yb, Lb)
```

#### 11. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L241` → after: `L217-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/665.js#L217-L219) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/665.js#L241)

```diff
-         return !1
+         bb._gpuTimerEnd?.(Lb), bb._cbs[0] = Lb.finish(), bb._device.queue.submit(bb._cbs), bb._flushGpuRetirements?.(bb), bb.drawCallCount = Yb, bb._gpuTimerResolve?.()
+       } finally {
+         bb._currentEncoder = void 0
```

#### 12. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L246-L305` → after: `L240-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L240-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/665.js#L240-L243) · [Before (L246-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/665.js#L246-L305)

```diff
-       switch (ss) {
-         case 35916:
-           return 33776;
-         case 35918:
-           return 33778;
-         case 35919:
-           return 33779;
-         case 37493:
-           return 37492;
-         case 37497:
-           return 37496;
-         case 37495:
-           return 37494;
-         case 37840:
-           return 37808;
-         case 37841:
- ... (44 more removed lines; see GitHub link above)
+       for (const Qb of bb) try {
+         Qb()
+       } catch (Lb) {
+         console.error("GPU resource retirement failed.", Lb)
```

#### 13. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L307-L317` → after: `L245-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L245-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/665.js#L245-L295) · [Before (L307-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/665.js#L307-L317)

```diff
-       get isDirty() {
-         return this._isDirty
-       }
-       get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
-         return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
-       }
-       set useRGBAIfASTCBC7NotAvailableWhenUASTC(ss) {
-         this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== ss && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = ss, this._isDirty = !0)
-       }
-       get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
-         return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
+     }
+ 
+     function Hb(bb, Lb) {
+       bb._flushGpuRetirements ??= Sb, (bb._retirements ??= []).push(Lb)
+     }
+ 
+     function Sb(bb) {
+       const Lb = bb._retirements;
+       if (!Lb) return;
+       bb._retirements = null;
+       const Qb = bb._retiring ??= new Set;
+       Qb.add(Lb), queueMicrotask((() => {
+         bb._device.queue.onSubmittedWorkDone().then((() => {
+           Qb.delete(Lb), Yb(Lb)
+         })).catch((() => {}))
+       }))
+ ... (35 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L319-L320` → after: `L297-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L297-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/665.js#L297-L338) · [Before (L319-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/665.js#L319-L320)

```diff
-       set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(ss) {
-         this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== ss && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = ss, this._isDirty = !0)
+     }
+ 
+     function Sb(bb, Lb) {
+       if (bb._eager) return void bb._syncEager?.(Lb);
+       rb(bb);
+       const Qb = bb._descriptor,
+         {
+           width: Hb,
+           height: Sb
+         } = (bb._resolveSize ?? Vb)(Qb);
+       bb._width = Hb, bb._height = Sb;
+       const fb = Lb._device;
+       Qb.format && (bb._colorTexture = fb.createTexture({
+         label: Qb.lbl,
+         size: {
+           width: Hb,
+ ... (26 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L322-L323` → after: `L340-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L340-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/665.js#L340-L427) · [Before (L322-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/665.js#L322-L323)

```diff
-       get forceRGBA() {
-         return this._forceRGBA
+     }
+   },
+   57357: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Yb,
+       i: () => Vb,
+       m: () => Hb
+     });
+     var Yb = Float32Array,
+       Vb = Float64Array,
+       Hb = Uint32Array
+   },
+   57363: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Yb
+     });
+ ... (72 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L325-L326` → after: `L429-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L429-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/665.js#L429-L446) · [Before (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/665.js#L325-L326)

```diff
-       set forceRGBA(ss) {
-         this._forceRGBA !== ss && (this._forceRGBA = ss, this._isDirty = !0)
+       let mb = rb.get(fb);
+       return mb || rb.set(fb, mb = Vb.createSampler(Lb)), mb
+     }
+   },
+   57355: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Bb,
+       f: () => Cb
+     });
+     var Yb = Qb(57338),
+       Vb = Qb(57331);
+ 
+     function Hb(bb, Lb) {
+       Lb._passes.length = 0, bb._currentProcessedTask = Lb;
+       try {
+         Lb.record()
+ ... (2 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L328-L329` → after: `L448-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L448-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/665.js#L448-L519) · [Before (L328-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/665.js#L328-L329)

```diff
-       get forceR8() {
-         return this._forceR8
+     }
+     var Sb = Qb(57357);
+ 
+     function rb(bb) {
+       const Lb = bb.worldMatrixVersion;
+       if (bb._viewVer === Lb) return bb._viewCache;
+       const Qb = bb._viewCache,
+         Yb = bb.worldMatrix,
+         Vb = bb._useFloatingOrigin,
+         Hb = Vb ? 0 : Yb[12],
+         Sb = Vb ? 0 : Yb[13],
+         rb = Vb ? 0 : Yb[14];
+       return Qb[0] = Yb[0], Qb[1] = Yb[4], Qb[2] = Yb[8], Qb[3] = 0, Qb[4] = Yb[1], Qb[5] = Yb[5], Qb[6] = Yb[9], Qb[7] = 0, Qb[8] = Yb[2], Qb[9] = Yb[6], Qb[10] = Yb[10], Qb[11] = 0, Qb[12] = -(Yb[0] * Hb + Yb[1] * Sb + Yb[2] * rb), Qb[13] = -(Yb[4] * Hb + Yb[5] * Sb + Yb[6] * r … [truncated]
+     }
+     var fb = null;
+ 
+ ... (56 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L331-L332` → after: `L521-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L521-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/665.js#L521-L538) · [Before (L331-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/665.js#L331-L332)

```diff
-       set forceR8(ss) {
-         this._forceR8 !== ss && (this._forceR8 = ss, this._isDirty = !0)
+       return Vb
+     }
+     var ib = Qb(57363),
+       ab = new Sb.m(1),
+       lb = new Sb.e(ab.buffer);
+ 
+     function Nb(bb) {
+       let Lb = 0;
+       for (const Qb of bb) Lb += Qb._lightVersion ?? 0;
+       return Lb
+     }
+ 
+     function sb(bb, Lb) {
+       bb.fill(0);
+       let Qb = 0;
+       for (const Yb of Lb) {
+ ... (2 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L334-L335` → after: `L540-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L540-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/665.js#L540-L616) · [Before (L334-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/665.js#L334-L335)

```diff
-       get forceRG8() {
-         return this._forceRG8
+       ab[0] = Qb, bb[0] = lb[0]
+     }
+ 
+     function xb(bb, Lb) {
+       let Qb = Lb._lightGpuState;
+       const Yb = 16 + 16 * ib.e * 4;
+       if (Qb && Qb._byteSize === Yb) return Qb;
+       const Vb = !Qb;
+       Qb?._buffer.destroy();
+       const Hb = new Sb.e(Yb / 4);
+       return sb(Hb, Lb.lights), bb._applyLightFoOffset?.(Hb, Lb), Qb = {
+         _buffer: kb(bb, Hb),
+         _scratch: Hb,
+         jbb: Nb(Lb.lights) + (bb._lightFoVersion?.(Lb) ?? 0),
+         _listVersion: Lb._lightListVersion ?? 0,
+         _lightCount: Lb.lights.length,
+ ... (61 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L337-L338` → after: `L618-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L618-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/665.js#L618-L746) · [Before (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/665.js#L337-L338)

```diff
-       set forceRG8(ss) {
-         this._forceRG8 !== ss && (this._forceRG8 = ss, this._isDirty = !0)
+     }
+ 
+     function Jb(bb, Lb, Qb) {
+       bb.clr ??= !0;
+       const Vb = bb.rt._descriptor,
+         Hb = bb.depth?._descriptor,
+         fb = {
+           _colorFormat: Vb.format,
+           _depthStencilFormat: Hb?.dFormat ?? Vb.dFormat,
+           _depthCompare: Vb.depthCompare ?? Hb?.depthCompare,
+           _sampleCount: Vb.samples
+         },
+         Ab = {
+           loadOp: "clear",
+           storeOp: "store"
+         },
+ ... (113 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L340-L341` → after: `L748-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L748-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/665.js#L748-L760) · [Before (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/665.js#L340-L341)

```diff
-       get bypassTranscoders() {
-         return this._bypassTranscoders
+       const {
+         _opaqueBindings: Ab,
+         _directBindings: Fb,
+         _transparentBindings: wb
+       } = mb;
+       try {
+         for (const Qb of Lb) {
+           const Lb = Qb.bind(bb.engine, bb._targetSignature);
+           mb._batchState = bb._targetSignature._collectBatches?.(mb._batchState, Lb), Qb.isTransparent || Qb._transmissive ? wb.push(Lb) : Qb._direct ? Fb.push(Lb) : Ab.push(Lb)
+         }
+         Ab.sort(Kb), Fb.sort(Kb), Qb && ob(bb, bb.engine, !1)
+       } catch (Xb) {
+         throw mb._batchState?._release(void 0, Hb ?? [fb]), Xb
```

#### 22. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L343-L344` → after: `L762-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L762-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/665.js#L762-L806) · [Before (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/665.js#L343-L344)

```diff
-       set bypassTranscoders(ss) {
-         this._bypassTranscoders !== ss && (this._bypassTranscoders = ss, this._isDirty = !0)
+       return Qb && (! function(bb, Lb) {
+         const Qb = bb._config,
+           Yb = bb._colorAttachment;
+         Yb.view = Lb._colorView, bb._renderPassDescriptor.colorAttachments = Lb._colorView ? [Yb] : [];
+         const Vb = Qb.depth ?? Lb,
+           Hb = Vb._depthView;
+         let Sb;
+         if (Hb) {
+           const bb = Vb._descriptor,
+             Lb = (Qb.depth ? Vb._eager : !1 === Qb.depthClear) ? "load" : "clear";
+           Sb = {
+             view: Hb,
+             depthClearValue: bb.depthClearValue ?? 0,
+             depthLoadOp: Lb,
+             depthStoreOp: "store"
+           }, bb.dFormat?.includes("stencil") && (Sb.stencilClearValue = 0, Sb.stencilLoadOp = Lb, Sb.stencilStoreOp = "store")
+ ... (29 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L346-L357` → after: `L808-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L808-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/665.js#L808-L821) · [Before (L346-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/665.js#L346-L357)

```diff
-       _getKTX2DecoderOptions() {
-         if (!this._isDirty) return this._ktx2DecoderOptions;
-         this._isDirty = !1;
-         const ss = {};
-         return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (ss.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (ss.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (ss.forceR8 = this._force … [truncated]
-           UASTC: {
-             transcodeFormat: [Ps.BC1_RGB, Ps.BC3_RGBA],
-             yes: {
-               transcodeFormat: Ps.RGBA32,
-               engineFormat: 32856,
-               roundToMultiple4: !1
-             }
+       let Ab = rb.length;
+       return Lb.executeBundles(fb), Lb.setBindGroup(0, mb), Ab += Ib(Lb, bb._directBindings, Qb), Ab += Ib(Lb, bb._transparentBindings, Qb), Ab
+     }
+ 
+     function ob(bb, Lb) {
+       let Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+       const Yb = xb(Lb, bb.hT)._buffer;
+       if (Yb === bb._lightsUBO) return;
+       const Vb = Lb._device.createBindGroup({
+         layout: Tb(Lb),
+         entries: [{
+           binding: 0,
+           resource: {
+             buffer: bb._sceneUBO
```

#### 24. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L359` → after: `L823-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L823-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/665.js#L823-L842) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/665.js#L359)

```diff
-         }), this._ktx2DecoderOptions = ss, ss
+         }, {
+           binding: 1,
+           resource: {
+             buffer: Yb
+           }
+         }]
+       });
+       bb._lightsUBO = Yb, bb._sceneBG = Vb, Qb && (bb._ob = [])
+     }
+ 
+     function jb(bb, Lb) {
+       for (const Qb of bb) Qb.update?.(Lb)
+     }
+ 
+     function Ib(bb, Lb, Qb) {
+       let Yb = null,
+ ... (4 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L361-L364` → after: `L844-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L844-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/665.js#L844-L881) · [Before (L361-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/665.js#L361-L364)

```diff
-     };
-     class fs {
-       constructor() {
-         this.supportCascades = !1
+       return Vb
+     }
+ 
+     function Eb(bb) {
+       const Lb = bb._materialSwapQueue;
+       if (!Lb[0] || bb._runtimeBuilds?.w) return;
+       let Yb, Vb, Hb;
+       const Sb = bb._renderables;
+       for (const Qb of Lb) {
+         const Lb = Qb.material;
+         if (!Lb) continue;
+         const rb = Qb._runtimeThinBuild;
+         if (rb) {
+           Vb = rb(bb, Qb, Vb);
+           continue
+         }
+ ... (22 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L366-L374` → after: `L883-L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L883-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/665.js#L883-L998) · [Before (L366-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/665.js#L366-L374)

```diff
-       loadCubeData(ss, Cs, ts, ks) {
-         if (Array.isArray(ss)) return;
-         Cs._invertVScale = !Cs.invertY;
-         const Es = Cs.zH(),
-           Ps = new os(ss, 6),
-           Os = qs(Ps.glInternalFormat);
-         null !== Os ? (Cs.format = Os, Cs._useSRGBBuffer = Es._getUseSRGBBuffer(!0, !Cs.generateMipMaps), Cs._gammaSpace = !0) : Cs.format = Ps.glInternalFormat;
-         const zs = Ps.numberOfMipmapLevels > 1 && Cs.generateMipMaps;
-         Es._unpackFlipY(!0), Ps.uploadLevels(Cs, Cs.generateMipMaps), Cs.width = Ps.pixelWidth, Cs.height = Ps.pixelHeight, Es._setCubeMapTextureParams(Cs, zs, Ps.numberOfMipmapLevels - 1), Cs.isReady = !0, Cs.onLoadedObservable.notifyObservers(Cs), Cs.onLoadedObservable.clear(), … [truncated]
+       if (Yb && (Sb.sort(((bb, Lb) => bb.order - Lb.order)), bb._renderableVersion++, bb._materialEpoch++), Lb.length = 0, !Hb) return Vb;
+       const rb = Hb;
+       return Qb.e(723).then((() => Qb(68167))).then((Lb => {
+         let {
+           C: Qb
+         } = Lb;
+         return Qb(bb, rb, Vb)
+       }), (Lb => {
+         const Qb = bb._runtimeBuilds;
+         Qb ? Qb._x(Lb) : console.error(Lb)
+       }))
+     }
+     var Ob = null;
+ 
+     function Bb(bb, Lb) {
+       const Qb = bb.engine,
+ ... (100 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L376-L390` → after: `L1000-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L1000-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/665.js#L1000-L1006) · [Before (L376-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/665.js#L376-L390)

```diff
-       loadData(ss, Cs, ts, Es) {
-         if (os.IsValid(ss)) {
-           Cs._invertVScale = !Cs.invertY;
-           const ks = new os(ss, 1),
-             Es = qs(ks.glInternalFormat);
-           null !== Es ? (Cs.format = Es, Cs._useSRGBBuffer = Cs.zH()._getUseSRGBBuffer(!0, !Cs.generateMipMaps), Cs._gammaSpace = !0) : Cs.format = ks.glInternalFormat, ts(ks.pixelWidth, ks.pixelHeight, Cs.generateMipMaps, !0, (() => {
-             ks.uploadLevels(Cs, Cs.generateMipMaps)
-           }), ks.isInvalid)
-         } else if (Ds.IsValid(ss)) {
-           new Ds(Cs.zH())._uploadAsync(ss, Cs, Es).then((() => {
-             ts(Cs.width, Cs.height, Cs.generateMipMaps, !0, (() => {}), !1)
-           }), (ss => {
-             ks.e.Warn(`Failed to load KTX2 texture data: ${ss.message}`), ts(0, 0, !1, !1, (() => {}), !0)
-           }))
-         } else ks.e.Error("texture missing KTX identifier"), ts(0, 0, !1, !1, (() => {}), !0)
+       return Vb._disposables.push((() => Sb.dispose())), Vb
+     }
+     async function hb(bb) {
+       const Lb = bb;
+       for (Lb._built || (Lb._materialSwapQueue.length = 0); Lb._deferredBuilders.length;) {
+         const bb = Lb._deferredBuilders.splice(0);
+         await Promise.all(bb.map((bb => bb())))
```

#### 28. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L394` → after: `L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/665.js#L1018) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/665.js#L394)

```diff
-   56737: (ss, Cs, ts) => {
+   57325: (bb, Lb, Qb) => {
```

#### 29. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L396` → after: `L1020-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L1020-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/665.js#L1020-L1021) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/665.js#L396)

```diff
-       b: () => os
+       e: () => mb,
+       g: () => Ab
```

#### 30. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L398-L426` → after: `L1023-L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L1023-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/665.js#L1023-L1071) · [Before (L398-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/665.js#L398-L426)

```diff
-     class ks {
-       constructor(ss) {
-         this._pendingActions = new Array, this._workerInfos = ss.map((ss => ({
-           workerPromise: Promise.resolve(ss),
-           idle: !0
-         })))
-       }
-       dispose() {
-         for (const ss of this._workerInfos) ss.workerPromise.then((ss => {
-           ss.terminate()
-         }));
-         this._workerInfos.length = 0, this._pendingActions.length = 0
-       }
-       push(ss) {
-         this._executeOnIdleWorker(ss) || this._pendingActions.push(ss)
-       }
- ... (13 more removed lines; see GitHub link above)
+     var Yb = Qb(57278),
+       Vb = Qb(57285),
+       Hb = Qb(57287),
+       Sb = Qb(57292),
+       rb = Qb(57295),
+       fb = Qb(57304);
+ 
+     function mb(bb, Lb, Qb) {
+       let rb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+       (Lb < 1 || Qb < 1) && (0, Yb.c)(676, Lb, Qb);
+       const mb = bb._device,
+         Ab = rb.mipMaps ?? !1,
+         Fb = rb.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
+         wb = Ab ? (0, fb.e)(Lb, Qb) : 1,
+         Xb = mb.createTexture({
+           size: {
+ ... (33 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L428-L441` → after: `L1073-L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L1073-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/665.js#L1073-L1190) · [Before (L428-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/665.js#L428-L441)

```diff
-     class os extends ks {
-       constructor(ss, Cs) {
-         let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : os.DefaultOptions;
-         super([]), this._maxWorkers = ss, this._createWorkerAsync = Cs, this._options = ts
-       }
-       push(ss) {
-         if (!this._executeOnIdleWorker(ss))
-           if (this._workerInfos.length < this._maxWorkers) {
-             const Cs = {
-               workerPromise: this._createWorkerAsync(),
-               idle: !1
-             };
-             this._workerInfos.push(Cs), this._execute(Cs, ss)
-           } else this._pendingActions.push(ss)
+ 
+     function Ab(bb, Lb, Qb) {
+       let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+       const Vb = Yb.invertY ?? !0,
+         Hb = Yb.premultiplyAlpha ?? !1;
+       bb._device.queue.copyExternalImageToTexture({
+         source: Qb,
+         flipY: Vb
+       }, {
+         texture: Lb.texture,
+         premultipliedAlpha: Hb
+       }, [Lb.width, Lb.height]);
+       const Sb = Lb._recoverySource;
+       Sb && "dynamic" === Sb.kind && (Sb.source = Qb, Sb.flipY = Vb, Sb.premultipliedAlpha = Hb), Lb.texture.mipLevelCount > 1 && (0, rb.generateMipmaps)(bb, Lb.texture)
+     }
+   },
+ ... (102 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L443-L453` → after: `L1192-L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L1192-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/665.js#L1192-L1305) · [Before (L443-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/665.js#L443-L453)

```diff
-       _execute(ss, Cs) {
-         ss.timeoutId && (clearTimeout(ss.timeoutId), delete ss.timeoutId), super._execute(ss, ((ts, ks) => {
-           Cs(ts, (() => {
-             ks(), ss.idle && (ss.timeoutId = setTimeout((() => {
-               ss.workerPromise.then((ss => {
-                 ss.terminate()
-               }));
-               const Cs = this._workerInfos.indexOf(ss); - 1 !== Cs && this._workerInfos.splice(Cs, 1)
-             }), this._options.idleTimeElapsedBeforeRelease))
-           }))
-         }))
+     }
+   },
+   57295: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       generateMipmaps: () => Xb,
+       recordMipmaps: () => Gb
+     });
+     var Yb = Qb(57285),
+       Vb = Qb(57292),
+       Hb = {
+         magFilter: "linear",
+         minFilter: "linear"
+       };
+     var Sb = "@group(0)@binding(0)var t:texture_2d<f32>;@group(0)@binding(1)var s:sampler;struct V{@builtin(position)p:vec4f,@location(0)u:vec2f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{let p=array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[i];return V(vec4f(p,0,1),p*ve … [truncated]
+       rb = null,
+       fb = null,
+ ... (98 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L456-L457` → after: `L1308-L1378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R1308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L1308-L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/665.js#L1308-L1378) · [Before (L456-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/665.js#L456-L457)

```diff
-     os.DefaultOptions = {
-       idleTimeElapsedBeforeRelease: 1e3
+   },
+   57304: (bb, Lb, Qb) => {
+     function Yb(bb, Lb) {
+       return Math.floor(Math.log2(Math.max(bb, Lb))) + 1
+     }
+     Qb.d(Lb, {
+       e: () => Yb
+     })
+   },
+   57275: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => mb,
+       e: () => Ab
+     });
+     var Yb = Qb(57278),
+       Vb = Qb(57285),
+ ... (55 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/666.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/666.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878)

#### 1. `bundles/bloxd.io/chunks/js/666.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/666.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/666.js#L4-L6)

```diff
-   56746: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       _TGATextureLoader: () => Os
+   57397: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => mb
```

#### 2. `bundles/bloxd.io/chunks/js/666.js` (Changed code · before: `L8` → after: `L8-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878) · [After (L8-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/666.js#L8-L156) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/666.js#L8)

```diff
-     var ks = ts(41872);
+     var Yb = Qb(40628),
+       Vb = Qb(40659),
+       Hb = Qb(44178),
+       Sb = Qb(40630),
+       rb = Qb(40749);
+     class fb {
+       constructor(bb, Lb, Qb, Yb) {
+         this.name = bb, this.worldAxisForNormal = Lb, this.worldAxisForFileX = Qb, this.worldAxisForFileY = Yb
+       }
+     }
+     class mb {
+       static _NearestPow2Floor(bb) {
+         return bb <= 1 ? 1 : 1 << Math.floor(Math.log2(bb))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(bb) {
+         if (!bb.isCube) return null;
+ ... (133 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/666.js` (Changed code · before: `L11-L24` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/666.js#L159) · [Before (L11-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/666.js#L11-L24)

```diff
-       let Cs = 0;
-       return {
-         id_length: ss[Cs++],
-         colormap_type: ss[Cs++],
-         image_type: ss[Cs++],
-         colormap_index: ss[Cs++] | ss[Cs++] << 8,
-         colormap_length: ss[Cs++] | ss[Cs++] << 8,
-         colormap_size: ss[Cs++],
-         origin: [ss[Cs++] | ss[Cs++] << 8, ss[Cs++] | ss[Cs++] << 8],
-         width: ss[Cs++] | ss[Cs++] << 8,
-         height: ss[Cs++] | ss[Cs++] << 8,
-         pixel_size: ss[Cs++],
-         flags: ss[17]
-       }
+       return bb.charCodeAt(0) + (bb.charCodeAt(1) << 8) + (bb.charCodeAt(2) << 16) + (bb.charCodeAt(3) << 24)
```

#### 4. `bundles/bloxd.io/chunks/js/666.js` (Changed code · before: `L26-L85` → after: `L161-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878) · [After (L161-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/666.js#L161-L427) · [Before (L26-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/666.js#L26-L85)

```diff
- 
-     function Es(ss, Cs) {
-       if (Cs.length < 19) return void ks.e.Error("Unable to load TGA file - Not enough data to contain header");
-       let ts = 18;
-       const Es = os(Cs);
-       if (Es.id_length + ts > Cs.length) return void ks.e.Error("Unable to load TGA file - Not enough data");
-       ts += Es.id_length;
-       let Os, zs = !1,
-         hs = !1,
-         ps = !1;
-       switch (Es.image_type) {
-         case 9:
-           zs = !0;
-         case 1:
-           hs = !0;
-           break;
- ... (44 more removed lines; see GitHub link above)
+     const Ab = mb("DXT1"),
+       Fb = mb("DXT3"),
+       wb = mb("DXT5"),
+       Xb = mb("DX10");
+     class Gb {
+       static GetDDSInfo(bb) {
+         const Lb = new Int32Array(bb.buffer, bb.byteOffset, 31),
+           Qb = new Int32Array(bb.buffer, bb.byteOffset, 35);
+         let Yb = 1;
+         Lb[2] & rb && (Yb = Math.max(1, Lb[7]));
+         const Vb = Lb[21],
+           Hb = Vb === Xb ? Qb[32] : 0;
+         let Sb = 0;
+         switch (Vb) {
+           case 113:
+             Sb = 2;
+ ... (251 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/666.js` (Changed code · before: `L87-L172` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/666.js#L429) · [Before (L87-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/666.js#L87-L172)

```diff
-     const Ps = {
-       GetTGAHeader: os,
-       UploadContent: Es,
-       _getImageData8bits: function(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
-         const hs = ts,
-           ps = Cs,
-           xs = ss.width,
-           Ds = ss.height;
-         let qs, fs, Hs, Ts = 0;
-         const Ms = new Uint8Array(xs * Ds * 4);
-         for (Hs = ks; Hs !== Es; Hs += os)
-           for (fs = Ps; fs !== zs; fs += Os, Ts++) qs = hs[Ts], Ms[4 * (fs + xs * Hs) + 3] = 255, Ms[4 * (fs + xs * Hs) + 2] = ps[3 * qs + 0], Ms[4 * (fs + xs * Hs) + 1] = ps[3 * qs + 1], Ms[4 * (fs + xs * Hs) + 0] = ps[3 * qs + 2];
-         return Ms
-       },
-       _getImageData16bits: function(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
-         const hs = ts,
- ... (70 more removed lines; see GitHub link above)
+     Gb.StoreLODInAlphaChannel = !1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/667.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/667.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a)

#### 1. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/667.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/667.js#L2)

```diff
- export const ids = [667];
+ export const ids = [666, 667];
```

#### 2. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/667.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/667.js#L4)

```diff
-   56754: (ss, Cs, ts) => {
+   57407: (bb, Lb, Qb) => {
```

#### 3. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/667.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/667.js#L6-L7)

```diff
-       ReadExrDataAsync: () => qC,
-       _ExrTextureLoader: () => DC
+       _DDSTextureLoader: () => Hb
```

#### 4. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L9-L170` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/667.js#L8-L12) · [Before (L9-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/667.js#L9-L170)

```diff
-     var ks = ts(41872),
-       os = ts(40206),
-       Es = ts(43664);
-     const Ps = 4,
-       Os = 4,
-       zs = 1,
-       hs = 2,
-       ps = 8,
-       xs = 65536,
-       Ds = xs >> 3,
-       qs = 14,
-       fs = 65537,
-       Hs = 1 << qs,
-       Ts = Hs - 1,
-       Ms = 59,
-       ws = 63,
- ... (146 more removed lines; see GitHub link above)
+     var Yb = Qb(44178),
+       Vb = Qb(57390);
+     class Hb {
+       constructor() {
+         this.supportCascades = !0
```

#### 5. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L172-L207` → after: `L14-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L14-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/667.js#L14-L32) · [Before (L172-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/667.js#L172-L207)

```diff
-     }
- 
-     function Rs(ss, Cs) {
-       let ts = 0,
-         ks = Math.floor((ss.length + 1) / 2),
-         os = 0;
-       const Es = ss.length - 1;
-       for (; !(os > Es) && (Cs[os++] = ss[ts++], !(os > Es));) Cs[os++] = ss[ks++]
-     }! function(ss) {
-       ss[ss.NO_COMPRESSION = 0] = "NO_COMPRESSION", ss[ss.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", ss[ss.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", ss[ss.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", ss[ss.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", ss[ss.PXR24_COMPRESSION = 5] = "PX … [truncated]
-     }(As || (As = {})),
-     function(ss) {
-       ss[ss.INCREASING_Y = 0] = "INCREASING_Y", ss[ss.DECREASING_Y = 1] = "DECREASING_Y"
-     }(Ss || (Ss = {}));
-     const Ls = 20000630;
- 
- ... (20 more removed lines; see GitHub link above)
+       loadCubeData(bb, Lb, Qb, Hb) {
+         const Sb = Lb.MG();
+         let rb, fb = !1,
+           mb = 1e3;
+         if (Array.isArray(bb))
+           for (let Yb = 0; Yb < bb.length; Yb++) {
+             const Qb = bb[Yb];
+             rb = Vb.DDSTools.GetDDSInfo(Qb), Lb.width = rb.width, Lb.height = rb.height, fb = (rb.isRGB || rb.isLuminance || rb.mipmapCount > 1) && Lb.generateMipMaps, Sb._unpackFlipY(rb.isCompressed), Vb.DDSTools.UploadDDSLevels(Sb, Lb, Qb, rb, fb, 6, -1, Yb), rb.isFourCC || 1 ! … [truncated]
+           } else {
+             const Hb = bb;
+             rb = Vb.DDSTools.GetDDSInfo(Hb), Lb.width = rb.width, Lb.height = rb.height, Qb && (rb.sphericalPolynomial = new Yb.h), fb = (rb.isRGB || rb.isLuminance || rb.mipmapCount > 1) && Lb.generateMipMaps, Sb._unpackFlipY(rb.isCompressed), Vb.DDSTools.UploadDDSLevels(Sb, Lb, … [truncated]
+           }
+         Sb._setCubeMapTextureParams(Lb, fb, mb), Lb.isReady = !0, Lb.onLoadedObservable.notifyObservers(Lb), Lb.onLoadedObservable.clear(), Hb && Hb({
+           isDDS: !0,
+           width: Lb.width,
+           info: rb,
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L209-L213` → after: `L34-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L34-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/667.js#L34-L39) · [Before (L209-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/667.js#L209-L213)

```diff
-       if (0 != (-5 & os)) throw new Error("Unsupported file format");
-       return {
-         version: ts,
-         spec: Es,
-         ...Ps
+       loadData(bb, Lb, Qb) {
+         const Yb = Vb.DDSTools.GetDDSInfo(bb),
+           Hb = (Yb.isRGB || Yb.isLuminance || Yb.mipmapCount > 1) && Lb.generateMipMaps && Math.max(Yb.width, Yb.height) >> Yb.mipmapCount - 1 === 1;
+         Qb(Yb.width, Yb.height, Hb, Yb.isFourCC, (() => {
+           Vb.DDSTools.UploadDDSLevels(Lb.MG(), Lb, bb, Yb, Hb, 1)
+         }))
```

#### 7. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L216-L224` → after: `L42-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L42-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/667.js#L42-L54) · [Before (L216-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/667.js#L216-L224)

```diff
-     const Us = 32768,
-       ys = 65535;
- 
-     function Ws(ss, Cs, ts, ks, os) {
-       for (; ts < ss;) Cs = Cs << 8 | Gs(ks, os), ts += 8;
-       return {
-         l: Cs >> (ts -= ss) & (1 << ss) - 1,
-         c: Cs,
-         lc: ts
+   },
+   57397: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => mb
+     });
+     var Yb = Qb(40628),
+       Vb = Qb(40659),
+       Hb = Qb(44178),
+       Sb = Qb(40630),
+       rb = Qb(40749);
+     class fb {
+       constructor(bb, Lb, Qb, Yb) {
+         this.name = bb, this.worldAxisForNormal = Lb, this.worldAxisForFileX = Qb, this.worldAxisForFileY = Yb
```

#### 8. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L227-L231` → after: `L57-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/667.js#L57-L59) · [Before (L227-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/667.js#L227-L231)

```diff
- 
-     function is(ss, Cs, ts, ks) {
-       return {
-         c: ss = ss << 8 | Gs(ts, ks),
-         lc: Cs += 8
+     class mb {
+       static _NearestPow2Floor(bb) {
+         return bb <= 1 ? 1 : 1 << Math.floor(Math.log2(bb))
```

#### 9. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L233-L247` → after: `L61-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L61-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/667.js#L61-L100) · [Before (L233-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/667.js#L233-L247)

```diff
-     }
- 
-     function rs(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
-       if (ss == Cs) {
-         if (ks < 8) {
-           const ss = is(ts, ks, os, Es);
-           ts = ss.c, ks = ss.lc
-         }
-         let ss = ts >> (ks -= 8);
-         if (ss = new Uint8Array([ss])[0], Os.value + ss > zs) return null;
-         const Cs = Ps[Os.value - 1];
-         for (; ss-- > 0;) Ps[Os.value++] = Cs
-       } else {
-         if (!(Os.value < zs)) return null;
-         Ps[Os.value++] = ss
+       static ConvertCubeMapTextureToSphericalPolynomial(bb) {
+         if (!bb.isCube) return null;
+         bb.N_()?.MG().flushFramebuffer();
+         const Lb = bb.getSize().width,
+           Qb = bb._sphericalPolynomialTargetSize,
+           Yb = Qb > 0 ? this._NearestPow2Floor(Qb) : 0,
+           Vb = !bb.noMipmap && !0 === bb._texture?.generateMipMaps,
+           Hb = Yb > 0 && Yb < Lb && Vb,
+           Sb = Hb ? Math.max(0, Math.round(Math.log2(Lb / Yb))) : 0,
+           rb = Hb ? Math.max(1, Math.floor(Lb / Math.pow(2, Sb))) : Lb,
+           fb = bb.readPixels(0, Sb, void 0, !1),
+           mb = bb.readPixels(1, Sb, void 0, !1);
+         let Ab, Fb;
+         bb.isRenderTarget ? (Ab = bb.readPixels(3, Sb, void 0, !1), Fb = bb.readPixels(2, Sb, void 0, !1)) : (Ab = bb.readPixels(2, Sb, void 0, !1), Fb = bb.readPixels(3, Sb, void 0, !1));
+         const wb = bb.readPixels(4, Sb, void 0, !1),
+           Xb = bb.readPixels(5, Sb, void 0, !1),
+ ... (24 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L249-L251` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/667.js#L102-L103) · [Before (L249-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/667.js#L249-L251)

```diff
-       return {
-         c: ts,
-         lc: ks
+       static _AreaElement(bb, Lb) {
+         return Math.atan2(bb * Lb, Math.sqrt(bb * bb + Lb * Lb + 1))
```

#### 11. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L253-L332` → after: `L105-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L105-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/667.js#L105-L122) · [Before (L253-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/667.js#L253-L332)

```diff
-     }
-     const Zs = new Array(59);
- 
-     function Qs(ss, Cs, ts, ks, os, Es) {
-       const Ps = Cs;
-       let Os = 0,
-         zs = 0;
-       for (; ks <= os; ks++) {
-         if (Ps.value - Cs.value > ts) return;
-         let hs = Ws(6, Os, zs, ss, Ps);
-         const ps = hs.l;
-         if (Os = hs.c, zs = hs.lc, Es[ks] = ps, ps == ws) {
-           if (Ps.value - Cs.value > ts) throw new Error("Error in HufUnpackEncTable");
-           hs = Ws(8, Os, zs, ss, Ps);
-           let ps = hs.l + Xs;
-           if (Os = hs.c, zs = hs.lc, ks + ps > os + 1) throw new Error("Error in HufUnpackEncTable");
- ... (64 more removed lines; see GitHub link above)
+       static _DownsampleFace(bb, Lb, Qb, Yb) {
+         const Vb = bb instanceof Float32Array ? bb : Float32Array.from(bb),
+           Hb = Qb * Qb * Yb,
+           Sb = new Float32Array(Hb),
+           rb = Lb / Qb,
+           fb = 1 / (rb * rb);
+         for (let Ab = 0; Ab < Qb; Ab++) {
+           const bb = Math.floor(Ab * rb),
+             Hb = Math.floor((Ab + 1) * rb);
+           for (let mb = 0; mb < Qb; mb++) {
+             const Fb = Math.floor(mb * rb),
+               wb = Math.floor((mb + 1) * rb),
+               Xb = (Ab * Qb + mb) * Yb;
+             for (let Qb = 0; Qb < Yb; Qb++) {
+               let rb = 0;
+               for (let Sb = bb; Sb < Hb; Sb++)
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L336-L364` → after: `L126-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L126-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/667.js#L126-L142) · [Before (L336-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/667.js#L336-L364)

```diff
-       }(ps, Os, zs, xs),
-       function(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
-         let hs = 0,
-           ps = 0;
-         const xs = Ps,
-           Ds = Math.trunc(ks.value + (os + 7) / 8);
-         for (; ks.value < Ds;) {
-           let os = is(hs, ps, ts, ks);
-           for (hs = os.c, ps = os.lc; ps >= qs;) {
-             const Ps = Cs[hs >> ps - qs & Ts];
-             if (Ps.len) {
-               ps -= Ps.len;
-               const ss = rs(Ps.lit, Es, hs, ps, ts, ks, Os, zs, xs);
-               ss && (hs = ss.c, ps = ss.lc)
-             } else {
-               if (!Ps.p) throw new Error("hufDecode issues");
- ... (13 more removed lines; see GitHub link above)
+         if (bb instanceof Float32Array) return Sb;
+         const mb = new(0, bb.constructor)(Hb);
+         for (let Ab = 0; Ab < Hb; Ab++) mb[Ab] = Sb[Ab] + .5 | 0;
+         return mb
+       }
+       static ConvertCubeMapToSphericalPolynomial(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const Qb = Lb > 0 ? this._NearestPow2Floor(Lb) : 0;
+         if (Qb > 0 && bb.size > Qb) {
+           const Lb = 5 === bb.format ? 4 : 3,
+             Yb = ["right", "left", "up", "down", "front", "back"],
+             Vb = {};
+           for (const Hb of Yb) Vb[Hb] = this._DownsampleFace(bb[Hb], bb.size, Qb, Lb);
+           bb = {
+             ...bb,
+             ...Vb,
+ ... (1 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L367-L374` → after: `L145-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L145-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/667.js#L145-L177) · [Before (L367-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/667.js#L367-L374)

```diff
-         const fs = 8 - os & 7;
-         for (hs >>= fs, ps -= fs; ps > 0;) {
-           const ss = Cs[hs << qs - ps & Ts];
-           if (!ss.len) throw new Error("HufDecode issues");
-           {
-             ps -= ss.len;
-             const Cs = rs(ss.lit, Es, hs, ps, ts, ks, Os, zs, xs);
-             Cs && (hs = Cs.c, ps = Cs.lc)
+         const Yb = new Hb.e;
+         let fb = 0;
+         const mb = 2 / bb.size,
+           Ab = mb,
+           Fb = .5 * mb,
+           wb = Fb - 1;
+         for (let Hb = 0; Hb < 6; Hb++) {
+           const Lb = this._FileFaces[Hb],
+             Qb = bb[Lb.name];
+           let Xb = wb;
+           const Gb = 5 === bb.format ? 4 : 3;
+           for (let Hb = 0; Hb < bb.size; Hb++) {
+             let Tb = wb;
+             for (let Ab = 0; Ab < bb.size; Ab++) {
+               const wb = Lb.worldAxisForFileX.scale(Tb).add(Lb.worldAxisForFileY.scale(Xb)).add(Lb.worldAxisForNormal);
+               wb.normalize();
+ ... (17 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L377-L397` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/667.js#L180-L181) · [Before (L377-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/667.js#L377-L397)

```diff
-       }(ps, xs, ss, ts, hs, zs, Es, os, {
-         value: 0
-       })
-     }
- 
-     function es(ss) {
-       return 65535 & ss
-     }
- 
-     function Ns(ss) {
-       const Cs = es(ss);
-       return Cs > 32767 ? Cs - 65536 : Cs
-     }
- 
-     function ms(ss, Cs) {
-       const ts = Ns(ss),
- ... (5 more removed lines; see GitHub link above)
+         const Xb = 6 * (4 * Math.PI) / 6 / fb;
+         return Yb.scaleInPlace(Xb), Yb.convertIncidentRadianceToIrradiance(), Yb.convertIrradianceToLambertianRadiance(), Hb.h.FromHarmonics(Yb)
```

#### 15. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L401-L408` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/667.js#L197-L198) · [Before (L401-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/667.js#L401-L408)

```diff
-     function sC(ss, Cs) {
-       const ts = es(ss),
-         ks = es(Cs),
-         os = ts - (ks >> 1) & ys;
-       return {
-         a: ks + os - Us & ys,
-         b: os
-       }
+     function mb(bb) {
+       return bb.charCodeAt(0) + (bb.charCodeAt(1) << 8) + (bb.charCodeAt(2) << 16) + (bb.charCodeAt(3) << 24)
```

#### 16. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L410-L436` → after: `L200-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L200-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/667.js#L200-L227) · [Before (L410-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/667.js#L410-L436)

```diff
- 
-     function CC(ss, Cs, ts, ks, os, Es, Ps) {
-       const Os = Ps < 16384,
-         zs = ts > os ? os : ts;
-       let hs, ps, xs = 1;
-       for (; xs <= zs;) xs <<= 1;
-       for (xs >>= 1, hs = xs, xs >>= 1; xs >= 1;) {
-         ps = 0;
-         const Ps = ps + Es * (os - hs),
-           zs = Es * xs,
-           Ds = Es * hs,
-           qs = ks * xs,
-           fs = ks * hs;
-         let Hs, Ts, Ms, ws;
-         for (; ps <= Ps; ps += Ds) {
-           let os = ps;
- ... (11 more removed lines; see GitHub link above)
+     const Ab = mb("DXT1"),
+       Fb = mb("DXT3"),
+       wb = mb("DXT5"),
+       Xb = mb("DX10");
+     class Gb {
+       static GetDDSInfo(bb) {
+         const Lb = new Int32Array(bb.buffer, bb.byteOffset, 31),
+           Qb = new Int32Array(bb.buffer, bb.byteOffset, 35);
+         let Yb = 1;
+         Lb[2] & rb && (Yb = Math.max(1, Lb[7]));
+         const Vb = Lb[21],
+           Hb = Vb === Xb ? Qb[32] : 0;
+         let Sb = 0;
+         switch (Vb) {
+           case 113:
+             Sb = 2;
+ ... (12 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L445-L452` → after: `L230-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L230-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/667.js#L230-L240) · [Before (L445-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/667.js#L445-L452)

```diff
-         if (os & xs) {
-           let os = ps;
-           const Es = ps + ks * (ts - hs);
-           for (; os <= Es; os += fs) {
-             const ts = os + qs;
-             let ks;
-             ks = Os ? ms(ss[os + Cs], ss[ts + Cs]) : sC(ss[os + Cs], ss[ts + Cs]), Hs = ks.a, ss[ts + Cs] = ks.b, ss[os + Cs] = Hs
-           }
+         return {
+           width: Lb[4],
+           height: Lb[3],
+           mipmapCount: Yb,
+           isFourCC: 4 === (4 & Lb[20]),
+           isRGB: 64 === (64 & Lb[20]),
+           isLuminance: (Lb[20] & fb) === fb,
+           isCube: 512 === (512 & Lb[28]),
+           isCompressed: Vb === Ab || Vb === Fb || Vb === wb,
+           dxgiFormat: Hb,
+           textureType: Sb
```

#### 18. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L456-L467` → after: `L243-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L243-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/667.js#L243-L257) · [Before (L456-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/667.js#L456-L467)

```diff
-       return ps
-     }
- 
-     function tC(ss) {
-       return new DataView(ss.array.buffer, ss.offset.value, ss.size)
-     }
- 
-     function kC(ss) {
-       const Cs = ss.viewer.buffer.slice(ss.offset.value, ss.offset.value + ss.size),
-         ts = new Uint8Array(function(ss) {
-           let Cs = ss.byteLength;
-           const ts = [];
+       static _GetHalfFloatAsFloatRGBAArrayBuffer(bb, Lb, Qb, Yb, Vb, Hb) {
+         const rb = new Float32Array(Yb),
+           fb = new Uint16Array(Vb, Qb);
+         let mb = 0;
+         for (let Ab = 0; Ab < Lb; Ab++)
+           for (let Lb = 0; Lb < bb; Lb++) {
+             const Qb = 4 * (Lb + Ab * bb);
+             rb[mb] = (0, Sb.c)(fb[Qb]), rb[mb + 1] = (0, Sb.c)(fb[Qb + 1]), rb[mb + 2] = (0, Sb.c)(fb[Qb + 2]), Gb.StoreLODInAlphaChannel ? rb[mb + 3] = Hb : rb[mb + 3] = (0, Sb.c)(fb[Qb + 3]), mb += 4
+           }
+         return rb
+       }
+       static _GetHalfFloatRGBAArrayBuffer(bb, Lb, Qb, Yb, Vb, Hb) {
+         if (Gb.StoreLODInAlphaChannel) {
+           const rb = new Uint16Array(Yb),
+             fb = new Uint16Array(Vb, Qb);
```

#### 19. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L469-L480` → after: `L259-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L259-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/667.js#L259-L262) · [Before (L469-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/667.js#L469-L480)

```diff
-           const os = new DataView(ss);
-           for (; Cs > 0;) {
-             const ss = os.getInt8(ks++);
-             if (ss < 0) {
-               const Es = -ss;
-               Cs -= Es + 1;
-               for (let ss = 0; ss < Es; ss++) ts.push(os.getUint8(ks++))
-             } else {
-               const Es = ss;
-               Cs -= 2;
-               const Ps = os.getUint8(ks++);
-               for (let ss = 0; ss < Es + 1; ss++) ts.push(Ps)
+           for (let Qb = 0; Qb < Lb; Qb++)
+             for (let Lb = 0; Lb < bb; Lb++) {
+               const Yb = 4 * (Lb + Qb * bb);
+               rb[mb] = fb[Yb], rb[mb + 1] = fb[Yb + 1], rb[mb + 2] = fb[Yb + 2], rb[mb + 3] = (0, Sb.j)(Hb), mb += 4
```

#### 20. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L521-L540` → after: `L266-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L266-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/667.js#L266-L271) · [Before (L521-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/667.js#L521-L540)

```diff
-       return new DataView(os.buffer)
-     }
- 
-     function PC(ss) {
-       const Cs = ss.viewer,
-         ts = {
-           value: ss.offset.value
-         },
-         ks = new Uint16Array(ss.width * ss.scanlineBlockSize * (ss.channels * ss.type)),
-         os = new Uint8Array(Ds);
-       let Es = 0;
-       const Ps = new Array(ss.channels);
-       for (let hs = 0; hs < ss.channels; hs++) Ps[hs] = {}, Ps[hs].start = Es, Ps[hs].end = Ps[hs].start, Ps[hs].nx = ss.width, Ps[hs].ny = ss.lines, Ps[hs].size = ss.type, Es += Ps[hs].nx * Ps[hs].ny * Ps[hs].size;
-       const Os = Vs(Cs, ts),
-         zs = Vs(Cs, ts);
-       if (zs >= Ds) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
- ... (4 more removed lines; see GitHub link above)
+         return new Uint16Array(Vb, Qb, Yb)
+       }
+       static _GetFloatRGBAArrayBuffer(bb, Lb, Qb, Yb, Vb, Hb) {
+         if (Gb.StoreLODInAlphaChannel) {
+           const Sb = new Float32Array(Yb),
+             rb = new Float32Array(Vb, Qb);
```

#### 21. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L542-L544` → after: `L273-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L273-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/667.js#L273-L277) · [Before (L542-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/667.js#L542-L544)

```diff
-           for (let os = 0; os < xs; ++os)(0 == os || ss[os >> 3] & 1 << (7 & os)) && (Cs[ts++] = os);
-           const ks = ts - 1;
-           for (; ts < xs;) Cs[ts++] = 0;
+           for (let Qb = 0; Qb < Lb; Qb++)
+             for (let Lb = 0; Lb < bb; Lb++) {
+               const Yb = 4 * (Lb + Qb * bb);
+               Sb[fb] = rb[Yb], Sb[fb + 1] = rb[Yb + 1], Sb[fb + 2] = rb[Yb + 2], Sb[fb + 3] = Hb, fb += 4
+             }
```

#### 22. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L656-L670` → after: `L282-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L282-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/667.js#L282-L288) · [Before (L656-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/667.js#L656-L670)

```diff
-       if (1 === os.type) switch (ks) {
-         case OC.Float:
-           os.getter = Bs, os.inputSize = hs;
-           break;
-         case OC.HalfFloat:
-           os.getter = Vs, os.inputSize = hs
-       } else {
-         if (2 !== os.type) throw new Error("Unsupported pixelType " + os.type + " for " + ss.compression);
-         switch (ks) {
-           case OC.Float:
-             os.getter = Fs, os.inputSize = Os;
-             break;
-           case OC.HalfFloat:
-             os.getter = bs, os.inputSize = Os
-         }
+       static _GetFloatAsHalfFloatRGBAArrayBuffer(bb, Lb, Qb, Yb, Vb, Hb) {
+         const rb = new Uint16Array(Yb),
+           fb = new Float32Array(Vb, Qb);
+         let mb = 0;
+         for (let Ab = 0; Ab < Lb; Ab++)
+           for (let Lb = 0; Lb < bb; Lb++) rb[mb] = (0, Sb.j)(fb[mb]), rb[mb + 1] = (0, Sb.j)(fb[mb + 1]), rb[mb + 2] = (0, Sb.j)(fb[mb + 2]), Gb.StoreLODInAlphaChannel ? rb[mb + 3] = (0, Sb.j)(Hb) : rb[mb + 3] = (0, Sb.j)(fb[mb + 3]), mb += 4;
+         return rb
```

#### 23. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L672-L683` → after: `L290-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L290-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/667.js#L290-L299) · [Before (L672-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/667.js#L672-L683)

```diff
-       os.blockCount = os.height / os.scanlineBlockSize;
-       for (let Os = 0; Os < os.blockCount; Os++) as(Cs, ts);
-       const zs = os.width * os.height * os.outputChannels;
-       switch (ks) {
-         case OC.Float:
-           os.byteArray = new Float32Array(zs), os.textureType = 1, Ps && os.byteArray.fill(1, 0, zs);
-           break;
-         case OC.HalfFloat:
-           os.byteArray = new Uint16Array(zs), os.textureType = 2, Ps && os.byteArray.fill(15360, 0, zs);
-           break;
-         default:
-           throw new Error("Unsupported type: " + ks)
+       static _GetFloatAsUIntRGBAArrayBuffer(bb, Lb, Qb, Vb, Hb, Sb) {
+         const rb = new Uint8Array(Vb),
+           fb = new Float32Array(Hb, Qb);
+         let mb = 0;
+         for (let Ab = 0; Ab < Lb; Ab++)
+           for (let Lb = 0; Lb < bb; Lb++) {
+             const Qb = 4 * (Lb + Ab * bb);
+             rb[mb] = 255 * (0, Yb.Clamp)(fb[Qb]), rb[mb + 1] = 255 * (0, Yb.Clamp)(fb[Qb + 1]), rb[mb + 2] = 255 * (0, Yb.Clamp)(fb[Qb + 2]), Gb.StoreLODInAlphaChannel ? rb[mb + 3] = Sb : rb[mb + 3] = 255 * (0, Yb.Clamp)(fb[Qb + 3]), mb += 4
+           }
+         return rb
```

#### 24. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L685-L715` → after: `L301-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L301-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/667.js#L301-L308) · [Before (L685-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/667.js#L685-L715)

```diff
-       let ps = 0;
-       for (const Os of ss.channels) void 0 !== os.decodeChannels[Os.name] && (os.channelLineOffsets[Os.name] = ps * os.width), ps += 2 * Os.pixelType;
-       return os.bytesPerLine = os.width * ps, os.outLineWidth = os.width * os.outputChannels, "INCREASING_Y" === ss.lineOrder ? os.scanOrder = ss => ss : os.scanOrder = ss => os.height - 1 - ss, 4 == os.outputChannels ? (os.format = 5, os.linearSpace = !0) : (os.format = 6, os.li … [truncated]
-     }
- 
-     function xC(ss, Cs, ts, ks) {
-       const os = {
-         value: 0
-       };
-       for (let Es = 0; Es < ss.height / ss.scanlineBlockSize; Es++) {
-         const Ps = ns(ts, ks) - Cs.dataWindow.yMin;
-         ss.size = vs(ts, ks), ss.lines = Ps + ss.scanlineBlockSize > ss.height ? ss.height - Ps : ss.scanlineBlockSize;
-         const Os = ss.size < ss.lines * ss.bytesPerLine && ss.uncompress ? ss.uncompress(ss) : tC(ss);
-         ks.value += ss.size;
-         for (let ts = 0; ts < ss.scanlineBlockSize; ts++) {
-           const ks = Es * ss.scanlineBlockSize,
- ... (15 more removed lines; see GitHub link above)
+       static _GetHalfFloatAsUIntRGBAArrayBuffer(bb, Lb, Qb, Vb, Hb, rb) {
+         const fb = new Uint8Array(Vb),
+           mb = new Uint16Array(Hb, Qb);
+         let Ab = 0;
+         for (let Fb = 0; Fb < Lb; Fb++)
+           for (let Lb = 0; Lb < bb; Lb++) {
+             const Qb = 4 * (Lb + Fb * bb);
+             fb[Ab] = 255 * (0, Yb.Clamp)((0, Sb.c)(mb[Qb])), fb[Ab + 1] = 255 * (0, Yb.Clamp)((0, Sb.c)(mb[Qb + 1])), fb[Ab + 2] = 255 * (0, Yb.Clamp)((0, Sb.c)(mb[Qb + 2])), Gb.StoreLODInAlphaChannel ? fb[Ab + 3] = rb : fb[Ab + 3] = 255 * (0, Yb.Clamp)((0, Sb.c)(mb[Qb + 3])), Ab … [truncated]
```

#### 25. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L717` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/667.js#L310) · [Before (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/667.js#L717)

```diff
-         }
+         return fb
```

#### 26. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L719-L723` → after: `L312-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L312-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/667.js#L312-L321) · [Before (L719-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/667.js#L719-L723)

```diff
-     }
-     hC.DefaultOutputType = OC.HalfFloat, hC.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
-     class DC {
-       constructor() {
-         this.supportCascades = !1
+       static _GetRGBAArrayBuffer(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
+         const mb = new Uint8Array(Yb),
+           Ab = new Uint8Array(Vb, Qb);
+         let Fb = 0;
+         for (let wb = 0; wb < Lb; wb++)
+           for (let Lb = 0; Lb < bb; Lb++) {
+             const Qb = 4 * (Lb + wb * bb);
+             mb[Fb] = Ab[Qb + Hb], mb[Fb + 1] = Ab[Qb + Sb], mb[Fb + 2] = Ab[Qb + rb], mb[Fb + 3] = Ab[Qb + fb], Fb += 4
+           }
+         return mb
```

#### 27. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L725-L726` → after: `L323-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/667.js#L323-L324) · [Before (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/667.js#L725-L726)

```diff
-       loadCubeData(ss, Cs, ts, ks, os) {
-         throw ".exr not supported in Cube."
+       static _ExtractLongWordOrder(bb) {
+         return 0 === bb || 255 === bb || -16777216 === bb ? 0 : 1 + Gb._ExtractLongWordOrder(bb >> 8)
```

#### 28. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L728-L744` → after: `L326-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L326-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/667.js#L326-L335) · [Before (L728-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/667.js#L728-L744)

```diff
-       loadData(ss, Cs, ts) {
-         const os = new DataView(ss.buffer),
-           Es = {
-             value: 0
-           },
-           Ps = gs(os, Es);
-         pC(Ps, os, Es, hC.DefaultOutputType).then((ss => {
-           xC(ss, Ps, os, Es);
-           const ks = Ps.dataWindow.xMax - Ps.dataWindow.xMin + 1,
-             Os = Ps.dataWindow.yMax - Ps.dataWindow.yMin + 1;
-           ts(ks, Os, Cs.generateMipMaps, !1, (() => {
-             const ts = Cs.zH();
-             Cs.format = Ps.format, Cs.type = ss.textureType, Cs.invertY = !1, Cs._gammaSpace = !Ps.linearSpace, ss.byteArray && ts._uploadDataToTextureDirectly(Cs, ss.byteArray, 0, 0, void 0, !0)
-           }))
-         })).catch((ss => {
-           ks.e.Error("Failed to load EXR texture: ", ss)
- ... (1 more removed lines; see GitHub link above)
+       static _GetRGBArrayBuffer(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) {
+         const fb = new Uint8Array(Yb),
+           mb = new Uint8Array(Vb, Qb);
+         let Ab = 0;
+         for (let Fb = 0; Fb < Lb; Fb++)
+           for (let Lb = 0; Lb < bb; Lb++) {
+             const Qb = 3 * (Lb + Fb * bb);
+             fb[Ab] = mb[Qb + Hb], fb[Ab + 1] = mb[Qb + Sb], fb[Ab + 2] = mb[Qb + rb], Ab += 3
+           }
+         return fb
```

#### 29. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L746-L765` → after: `L337-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L337-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/667.js#L337-L346) · [Before (L746-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/667.js#L746-L765)

```diff
-     }
-     async function qC(ss) {
-       const Cs = new DataView(ss),
-         ts = {
-           value: 0
-         },
-         os = gs(Cs, ts);
-       try {
-         const ss = await pC(os, Cs, ts, OC.Float);
-         return xC(ss, os, Cs, ts), ss.byteArray ? {
-           width: os.dataWindow.xMax - os.dataWindow.xMin + 1,
-           height: os.dataWindow.yMax - os.dataWindow.yMin + 1,
-           data: new Float32Array(ss.byteArray)
-         } : (ks.e.Error("Failed to decode EXR data: No byte array available."), {
-           width: 0,
-           height: 0,
- ... (4 more removed lines; see GitHub link above)
+       static _GetLuminanceArrayBuffer(bb, Lb, Qb, Yb, Vb) {
+         const Hb = new Uint8Array(Yb),
+           Sb = new Uint8Array(Vb, Qb);
+         let rb = 0;
+         for (let fb = 0; fb < Lb; fb++)
+           for (let Lb = 0; Lb < bb; Lb++) {
+             const Qb = Lb + fb * bb;
+             Hb[rb] = Sb[Qb], rb++
+           }
+         return Hb
```

#### 30. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L767-L770` → after: `L348-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L348-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/667.js#L348-L465) · [Before (L767-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/667.js#L767-L770)

```diff
-       return {
-         width: 0,
-         height: 0,
-         data: null
+       static UploadDDSLevels(bb, Lb, Qb, Yb, Sb, fb) {
+         let mb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
+           Tb = arguments.length > 7 ? arguments[7] : void 0,
+           kb = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
+           ib = null;
+         Yb.sphericalPolynomial && (ib = []);
+         const ab = !!bb.getCaps().s3tc;
+         Lb.generateMipMaps = Sb;
+         const lb = new Int32Array(Qb.buffer, Qb.byteOffset, 31);
+         let Nb, sb, xb, zb, Pb, gb, Jb, eb = 0,
+           Kb = 0,
+           pb = 1;
+         if (542327876 !== lb[0]) return void Vb.d.Error("Invalid magic number in DDS header");
+         if (!Yb.isFourCC && !Yb.isRGB && !Yb.isLuminance) return void Vb.d.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
+         if (Yb.isCompressed && !ab) return void Vb.d.Error("Compressed textures are not supported on this platform.");
+         let Mb = lb[22];
+ ... (102 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/668.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/668.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910)

#### 1. `bundles/bloxd.io/chunks/js/668.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/668.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/668.js#L4-L6)

```diff
-   56916: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Ps
+   57415: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       _ENVTextureLoader: () => gb
```

#### 2. `bundles/bloxd.io/chunks/js/668.js` (Changed code · before: `L8-L14` → after: `L8-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910) · [After (L8-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/668.js#L8-L245) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/668.js#L8-L14)

```diff
-     var ks = ts(43442);
-     const os = "bumpVertex",
-       Es = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
+     var Yb = Qb(44115),
+       Vb = Qb(40628),
+       Hb = Qb(40659),
+       Sb = Qb(44178),
+       rb = Qb(44007),
+       fb = Qb(44180),
+       mb = (Qb(44283), Qb(57417)),
+       Ab = Qb(42366),
+       Fb = (Qb(57424), Qb(57446), Qb(44258));
+     const wb = "image/png",
+       Xb = [134, 22, 135, 150, 246, 214, 150, 54];
+ 
+     function Gb(bb) {
+       const Lb = new DataView(bb.buffer, bb.byteOffset, bb.byteLength);
+       let Qb = 0;
+       for (let Sb = 0; Sb < Xb.length; Sb++)
+ ... (222 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/668.js` (Changed code · before: `L17-L30` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/668.js#L248) · [Before (L17-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/668.js#L17-L30)

```diff
-   56831: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "bumpVertexDeclaration",
-       Es = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
-   },
-   56783: (ss, Cs, ts) => {
+   57452: (bb, Lb, Qb) => {
```

#### 4. `bundles/bloxd.io/chunks/js/668.js` (Changed code · before: `L34-L41` → after: `L252-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910) · [After (L252-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/668.js#L252-L274) · [Before (L34-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/668.js#L34-L41)

```diff
-     var ks = ts(43442);
-     ts(56770), ts(56777);
-     const os = "defaultUboDeclaration",
-       Es = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
+     var Yb = Qb(57397),
+       Vb = Qb(44180);
+     let Hb = !1;
+ 
+     function Sb() {
+       Hb || (Hb = !0, Vb.e.prototype._sphericalPolynomialTargetSize = 0, Vb.e.prototype.forceSphericalPolynomialsRecompute = function() {
+         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+       }, Object.defineProperty(Vb.e.prototype, "sphericalPolynomial", {
+         get: function() {
+           if (this._texture) {
+             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
+             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Yb.b.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
+               this._texture._sphericalPolynomial = bb, this._texture._sphericalPolynomialComputed = !0
+             }))), null
+           }
+           return null
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/668.js` (Changed code · before: `L44-L46` → after: `L277-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910) · [After (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/668.js#L277-L279) · [Before (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/668.js#L44-L46)

```diff
-   56761: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       defaultVertexShader: () => es
+   57397: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => mb
```

#### 6. `bundles/bloxd.io/chunks/js/668.js` (Changed code · before: `L48-L104` → after: `L281-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910) · [After (L281-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/668.js#L281-L462) · [Before (L48-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/668.js#L48-L104)

```diff
-     var ks = ts(43442),
-       os = ts(56767);
-     const Es = "defaultVertexDeclaration",
-       Ps = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
-     ks.e.IncludesShadersStore[Es] || (ks.e.IncludesShadersStore[Es] = Ps);
-     const Os = {
-       name: Es,
-       shader: Ps
-     };
-     var zs = ts(56770),
-       hs = ts(56777),
-       ps = ts(56783),
-       xs = ts(56785),
-       Ds = ts(56787),
-       qs = ts(56795),
-       fs = ts(56802),
- ... (41 more removed lines; see GitHub link above)
+     var Yb = Qb(40628),
+       Vb = Qb(40659),
+       Hb = Qb(44178),
+       Sb = Qb(40630),
+       rb = Qb(40749);
+     class fb {
+       constructor(bb, Lb, Qb, Yb) {
+         this.name = bb, this.worldAxisForNormal = Lb, this.worldAxisForFileX = Qb, this.worldAxisForFileY = Yb
+       }
+     }
+     class mb {
+       static _NearestPow2Floor(bb) {
+         return bb <= 1 ? 1 : 1 << Math.floor(Math.log2(bb))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(bb) {
+         if (!bb.isCube) return null;
+ ... (166 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/669.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/669.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5)

#### 1. `bundles/bloxd.io/chunks/js/669.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/669.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/669.js#L4-L6)

```diff
-   56896: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Ps
+   57400: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       _IESTextureLoader: () => rb
```

#### 2. `bundles/bloxd.io/chunks/js/669.js` (Changed code · before: `L8-L14` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/669.js#L8-L11) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/669.js#L8-L14)

```diff
-     var ks = ts(43442);
-     const os = "bakedVertexAnimation",
-       Es = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
+     var Yb = Qb(40659);
+ 
+     function Vb(bb) {
+       return bb.split(" ").filter((bb => "" !== bb)).map((bb => parseFloat(bb)))
```

#### 3. `bundles/bloxd.io/chunks/js/669.js` (Changed code · before: `L16-L27` → after: `L13-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5) · [After (L13-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/669.js#L13-L18) · [Before (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/669.js#L16-L27)

```diff
-   },
-   56802: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "bakedVertexAnimationDeclaration",
-       Es = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
+ 
+     function Hb(bb, Lb, Qb) {
+       for (; Qb.length !== Lb;) {
+         const Lb = Vb(bb.lines[bb.index++]);
+         Qb.push(...Lb)
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/669.js` (Changed code · before: `L29-L40` → after: `L20-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5) · [After (L20-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/669.js#L20-L44) · [Before (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/669.js#L29-L40)

```diff
-   },
-   56795: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "bonesDeclaration",
-       Es = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
+ 
+     function Sb(bb, Lb, Qb) {
+       let Vb = 0,
+         Hb = 0,
+         Sb = 0,
+         rb = 0,
+         fb = 0,
+         mb = 0;
+       for (let Yb = 0; Yb < bb.numberOfHorizontalAngles - 1; Yb++)
+         if (Qb < bb.horizontalAngles[Yb + 1] || Yb === bb.numberOfHorizontalAngles - 2) {
+           Hb = Yb, Sb = bb.horizontalAngles[Yb], rb = bb.horizontalAngles[Yb + 1];
+           break
+         } for (let Yb = 0; Yb < bb.numberOfVerticalAngles - 1; Yb++)
+         if (Lb < bb.verticalAngles[Yb + 1] || Yb === bb.numberOfVerticalAngles - 2) {
+           Vb = Yb, fb = bb.verticalAngles[Yb], mb = bb.verticalAngles[Yb + 1];
+           break
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/669.js` (Changed code · before: `L42-L404` → after: `L46-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5) · [After (L46-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/669.js#L46-L100) · [Before (L42-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/669.js#L42-L404)

```diff
-   },
-   56893: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "bonesVertex",
-       Es = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
-   },
-   56922: (ss, Cs, ts) => {
-     ts.d(Cs, {
- ... (347 more removed lines; see GitHub link above)
+     class rb {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".ies not supported in Cube."
+       }
+       loadData(bb, Lb, Qb) {
+         const Yb = function(bb) {
+           const Lb = {
+               lines: new TextDecoder("utf-8").decode(bb).split("\n"),
+               index: 0
+             },
+             Qb = {
+               version: Lb.lines[0],
+               candelaValues: [],
+ ... (39 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/670.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/670.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35)

#### 1. `bundles/bloxd.io/chunks/js/670.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/670.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/670.js#L4-L6)

```diff
-   56955: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Ps
+   57411: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       _BasisTextureLoader: () => ab
```

#### 2. `bundles/bloxd.io/chunks/js/670.js` (Changed code · before: `L8-L11` → after: `L8-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35) · [After (L8-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/670.js#L8-L135) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/670.js#L8-L11)

```diff
-     var ks = ts(43442);
-     const os = "decalFragmentDeclaration",
-       Es = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
+     var Yb, Vb = Qb(44290),
+       Hb = Qb(42366),
+       Sb = Qb(44671),
+       rb = Qb(44007);
+ 
+     function fb() {
+       const bb = 0,
+         Lb = 1,
+         Qb = 2,
+         Yb = 3,
+         Vb = 6,
+         Hb = 8,
+         Sb = 9,
+         rb = 10,
+         fb = 14;
+       let mb = null;
+ ... (112 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/670.js` (Changed code · before: `L13-L183` → after: `L137-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35) · [After (L137-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/670.js#L137-L284) · [Before (L13-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/670.js#L13-L183)

```diff
-       name: os,
-       shader: Es
-     }
-   },
-   57064: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "depthPrePass",
-       Es = "#ifdef DEPTHPREPASS\ngl_FragColor=vec4(0.,0.,0.,1.0);return;\n#endif\n";
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
- ... (155 more removed lines; see GitHub link above)
+       JSModuleURL: `${Vb.g._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
+       WasmModuleURL: `${Vb.g._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
+     };
+     let Ab = null,
+       Fb = null,
+       wb = 0;
+     const Xb = async () => (Ab || (Ab = new Promise(((bb, Lb) => {
+       Fb ? bb(Fb) : Vb.g.LoadFileAsync(Vb.g.GetBabylonScriptURL(mb.WasmModuleURL)).then((Qb => {
+         if ("function" !== typeof URL) return Lb("Basis transcoder requires an environment with a URL constructor");
+         const Yb = URL.createObjectURL(new Blob([`(${fb})()`], {
+           type: "application/javascript"
+         }));
+         Fb = new Worker(Yb), async function(bb, Lb, Qb) {
+           return await new Promise(((Yb, Hb) => {
+             const Sb = Lb => {
+               "init" === Lb.data.action ? (bb.removeEventListener("message", Sb), Yb(bb)) : "error" === Lb.data.action && Hb(Lb.data.error || "error initializing worker")
+ ... (132 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/671.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/671.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0)

#### 1. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L4-L17` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/671.js#L4) · [Before (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/671.js#L4-L17)

```diff
-   57051: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "bumpFragment",
-       Es = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
-   },
-   57037: (ss, Cs, ts) => {
+   57432: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L21-L28` → after: `L8-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L8-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/671.js#L8-L341) · [Before (L21-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/671.js#L21-L28)

```diff
-     var ks = ts(43442);
-     ts(57e3);
-     const os = "bumpFragmentFunctions",
-       Es = "#if defined(BUMP)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)\n#endif\n#if defined(DETAIL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)\n#endif\n#if defined(BUMP … [truncated]
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
+     var Yb = Qb(40655),
+       Vb = Qb(40628),
+       Hb = Qb(44671),
+       Sb = Qb(44345),
+       rb = Qb(44115),
+       fb = Qb(42366),
+       mb = Qb(44326),
+       Ab = Qb(44362),
+       Fb = Qb(40638),
+       wb = Qb(44076),
+       Xb = Qb(44306),
+       Gb = Qb(44395);
+     class Tb {
+       get renderList() {
+         return this._renderList
+       }
+ ... (318 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L30-L41` → after: `L343-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L343-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/671.js#L343-L742) · [Before (L30-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/671.js#L30-L41)

```diff
-   },
-   57034: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "bumpFragmentMainFunctions",
-       Es = "#ifndef TEXRD_DEFINED\n#define TEXRD(s,uv) texture2D(s,uv)\n#define TEXRD_DEFINED\n#endif\n#if defined(BUMP) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(DETAIL)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#ifdef OBJECTSPACE … [truncated]
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
+     Tb.REFRESHRATE_RENDER_ONCE = 0, Tb.REFRESHRATE_RENDER_ONEVERYFRAME = 1, Tb.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
+     var kb = Qb(44066);
+     class ib extends Hb.f {
+       get renderListPredicate() {
+         return this._objectRenderer.renderListPredicate
+       }
+       set renderListPredicate(bb) {
+         this._objectRenderer.renderListPredicate = bb
+       }
+       get renderList() {
+         return this._objectRenderer.renderList
+       }
+       set renderList(bb) {
+         this._objectRenderer.renderList = bb
+       }
+       get particleSystemList() {
+ ... (384 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L44` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/671.js#L747) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/671.js#L44)

```diff
-   57049: (ss, Cs, ts) => {
+   57420: (bb, Lb, Qb) => {
```

#### 5. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L46` → after: `L749-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/671.js#L749-L750) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/671.js#L46)

```diff
-       d: () => Ps
+       d: () => mb,
+       f: () => Ab
```

#### 6. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L48-L51` → after: `L752-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L752-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/671.js#L752-L756) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/671.js#L48-L51)

```diff
-     var ks = ts(43442);
-     const os = "clipPlaneFragment",
-       Es = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
+     var Yb = Qb(44337),
+       Vb = Qb(41678),
+       Hb = Qb(40655),
+       Sb = Qb(44023),
+       rb = Qb(44517);
```

#### 7. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L53-L54` → after: `L758-L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L758-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/671.js#L758-L810) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/671.js#L53-L54)

```diff
-       name: os,
-       shader: Es
+       positions: [1, 1, -1, 1, -1, -1, 1, -1],
+       indices: [0, 1, 2, 0, 2, 3]
+     };
+     class mb {
+       constructor(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fb;
+         this._fullscreenViewport = new Vb.e(0, 0, 1, 1);
+         const Qb = Lb.positions ?? fb.positions,
+           Hb = Lb.indices ?? fb.indices;
+         this.engine = bb, this._vertexBuffers = {
+           [Yb.j.PositionKind]: new Yb.j(bb, Qb, Yb.j.PositionKind, !1, !1, 2)
+         }, this._indexBuffer = bb.createIndexBuffer(Hb), this._indexBufferLength = Hb.length, this._onContextRestoredObserver = bb.pG.add((() => {
+           this._indexBuffer = bb.createIndexBuffer(Hb);
+           for (const bb in this._vertexBuffers) {
+             this._vertexBuffers[bb]._rebuild()
+           }
+ ... (37 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L56-L67` → after: `L812-L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L812-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/671.js#L812-L932) · [Before (L56-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/671.js#L56-L67)

```diff
-   },
-   57041: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "clipPlaneFragmentDeclaration",
-       Es = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
+     class Ab {
+       static RegisterShaderCodeProcessing(bb, Lb) {
+         Lb ? Ab._CustomShaderCodeProcessing[bb ?? ""] = Lb : delete Ab._CustomShaderCodeProcessing[bb ?? ""]
+       }
+       static _GetShaderCodeProcessing(bb) {
+         return Ab._CustomShaderCodeProcessing[bb] ?? Ab._CustomShaderCodeProcessing[""]
+       }
+       get name() {
+         return this.options.name
+       }
+       set name(bb) {
+         this.options.name = bb
+       }
+       isReady() {
+         return this._drawWrapper.effect?.isReady() ?? !1
+       }
+ ... (105 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L70-L72` → after: `L936-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L936-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/671.js#L936-L944) · [Before (L70-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/671.js#L70-L72)

```diff
-   56787: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Ps
+   57446: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       Dispose: () => ab,
+       DumpData: () => ib,
+       DumpDataAsync: () => kb,
+       DumpFramebuffer: () => Tb,
+       DumpTools: () => lb,
+       EncodeImageAsync: () => Gb,
+       RegisterDumpTools: () => sb
```

#### 10. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L74-L80` → after: `L946-L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L946-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/671.js#L946-L993) · [Before (L74-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/671.js#L74-L80)

```diff
-     var ks = ts(43442);
-     const os = "helperFunctions",
-       Es = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
+     var Yb = Qb(44185),
+       Vb = Qb(57420),
+       Hb = Qb(44290),
+       Sb = Qb(40659),
+       rb = Qb(40647),
+       fb = Qb(42366),
+       mb = Qb(44250),
+       Ab = Qb(44189);
+     let Fb = null;
+     async function wb() {
+       return Fb || (Fb = async function() {
+         const bb = rb.e.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
+         bb instanceof OffscreenCanvas && fb.d.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
+         const {
+           ThinEngine: Lb
+         } = await Promise.resolve().then((() => Qb(44018)));
+ ... (32 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L82-L93` → after: `L995-L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L995-L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/671.js#L995-L1036) · [Before (L82-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/671.js#L82-L93)

```diff
-   },
-   56961: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "objectIdFunctions",
-       Es = "highp vec4 encodeObjectId(highp float objectId) {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4(objectId/255.0,0.0,0.0,1.0);\n#else\nhighp float id=floor(objectId);highp vec3 encodedId=vec3(\nfloor(mod(id,16777216.0)/65536.0),\nfloor(mod(id,65536.0)/256.0),\nmod(id,256.0) … [truncated]
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
+     let Xb = (() => {
+       var bb;
+       let Lb, Qb = [];
+       return bb = class {
+         static async EncodeImageAsync(bb, Lb, Qb, Yb, Vb, Sb) {
+           const rb = await wb(),
+             fb = rb.dumpEngine;
+           fb.engine.setSize(Lb, Qb, !0);
+           const mb = fb.engine.createRawTexture(bb, Lb, Qb, 5, !1, !Vb, 1);
+           return fb.renderer.setViewport(), fb.renderer.applyEffectWrapper(fb.wrapper), fb.wrapper.effect._bindTexture("textureSampler", mb), fb.renderer.draw(), mb.dispose(), await new Promise(((bb, Lb) => {
+             Hb.g.ToBlob(rb.canvas, (Qb => {
+               Qb ? bb(Qb) : Lb(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
+             }), Yb, Sb)
+           }))
+         }
+       }, (() => {
+ ... (26 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L95-L106` → after: `L1038-L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L1038-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/671.js#L1038-L1056) · [Before (L95-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/671.js#L95-L106)

```diff
-   },
-   67639: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "openpbrDielectricReflectance",
-       Es = "struct ReflectanceParams\n{float F0;float F90;vec3 coloredF0;vec3 coloredF90;};\n#define pbr_inline\nReflectanceParams dielectricReflectance(\nin float insideIOR,in float outsideIOR,in vec3 specularColor,in float specularWeight\n)\n{ReflectanceParams outParams;float d … [truncated]
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
+     async function kb(bb, Lb, Qb) {
+       let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
+         Vb = arguments.length > 4 ? arguments[4] : void 0,
+         rb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         Ab = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         Fb = arguments.length > 7 ? arguments[7] : void 0;
+       if (Qb instanceof Float32Array) {
+         const bb = new Uint8Array(Qb.length);
+         let Lb = Qb.length;
+         for (; Lb--;) {
+           const Yb = Qb[Lb];
+           bb[Lb] = Math.round(255 * (0, Sb.Clamp)(Yb))
+         }
+         Qb = bb
+       }
+       const wb = await Xb.EncodeImageAsync(Qb, bb, Lb, Yb, rb, Fb);
+ ... (3 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L108-L119` → after: `L1058-L1063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L1058-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/671.js#L1058-L1063) · [Before (L108-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/671.js#L108-L119)

```diff
-   },
-   67647: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "openpbrGeometryInfo",
-       Es = "struct geometryInfoOutParams\n{float NdotV;float NdotVUnclamped;vec3 environmentBrdf;float horizonOcclusion;};struct geometryInfoAnisoOutParams\n{float NdotV;float NdotVUnclamped;vec3 environmentBrdf;float horizonOcclusion;float anisotropy;vec3 anisotropicTangent;vec3 … [truncated]
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
+ 
+     function ib(bb, Lb, Qb, Yb) {
+       let Vb = arguments.length > 5 ? arguments[5] : void 0;
+       void 0 !== Vb || Yb || (Vb = ""), kb(bb, Lb, Qb, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", Vb, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.len … [truncated]
+         Yb && Yb(bb)
+       }))
```

#### 14. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L121-L132` → after: `L1065-L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L1065-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/671.js#L1065-L1069) · [Before (L121-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/671.js#L121-L132)

```diff
-   },
-   67649: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "openpbrIblFunctions",
-       Es = "#ifdef REFLECTION\nvec3 sampleIrradiance(\nin vec3 surfaceNormal\n#if defined(NORMAL) && defined(USESPHERICALINVERTEX)\n,in vec3 vEnvironmentIrradianceSH\n#endif\n#if (defined(USESPHERICALFROMREFLECTIONMAP) && (!defined(NORMAL) || !defined(USESPHERICALINVERTEX))) || ( … [truncated]
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
+ 
+     function ab() {
+       Fb && (Fb?.then((bb => {
+         bb.canvas instanceof HTMLCanvasElement && bb.canvas.remove(), bb.dumpEngine && (bb.dumpEngine.engine.dispose(), bb.dumpEngine.renderer.dispose(), bb.dumpEngine.wrapper.dispose())
+       })), Fb = null)
```

#### 15. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L144-L145` → after: `L1072-L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L1072-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/671.js#L1072-L1082) · [Before (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/671.js#L144-L145)

```diff
-       name: os,
-       shader: Es
+       DumpData: ib,
+       DumpDataAsync: kb,
+       DumpFramebuffer: Tb,
+       Dispose: ab
+     };
+     let Nb = !1;
+ 
+     function sb() {
+       if (Nb) return;
+       Nb = !0;
+       Hb.g.DumpData = ib, Hb.g.DumpDataAsync = kb, Hb.g.DumpFramebuffer = Tb
```

#### 16. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L148` → after: `L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R1085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/671.js#L1085) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/671.js#L148)

```diff
-   67652: (ss, Cs, ts) => {
+   57427: (bb, Lb, Qb) => {
```

#### 17. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L150` → after: `L1087-L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L1087-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/671.js#L1087-L1089) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/671.js#L150)

```diff
-       e: () => Ps
+       d: () => Xb,
+       f: () => Gb,
+       i: () => Tb
```

#### 18. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L152-L158` → after: `L1091-L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L1091-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/671.js#L1091-L1202) · [Before (L152-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/671.js#L152-L158)

```diff
-     var ks = ts(43442);
-     const os = "openpbrTransmissionLayerData",
-       Es = "float transmission_weight=vTransmissionWeight;vec3 transmission_color=vTransmissionColor.rgb;float transmission_depth=vTransmissionDepth;vec3 transmission_scatter=vTransmissionScatter.rgb;float transmission_scatter_anisotropy=clamp(vTransmissionScatterAnisotropy,-0.99 … [truncated]
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
+     var Yb = Qb(44671),
+       Vb = Qb(57432),
+       Hb = Qb(44185),
+       Sb = Qb(57417),
+       rb = Qb(44202),
+       fb = Qb(57440),
+       mb = Qb(44189);
+     class Ab extends Sb.d {
+       getClassName() {
+         return "PassPostProcess"
+       }
+       constructor(bb, Lb) {
+         let Qb = arguments.length > 4 ? arguments[4] : void 0;
+         const Yb = {
+           size: "number" === typeof Lb ? Lb : void 0,
+           camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+ ... (96 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L160-L171` → after: `L1204-L1366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L1204-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/671.js#L1204-L1366) · [Before (L160-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/671.js#L160-L171)

```diff
-   },
-   67418: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "pbrBRDFFunctions",
-       Es = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
+     async function Gb(bb, Lb, Hb) {
+       let rb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+         fb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
+         mb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         Ab = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
+       await async function(bb) {
+         if (bb.isReady()) return;
+         if (bb.loadingError) throw new Error(bb.errorObject?.message || `Texture ${bb.name} errored while loading.`);
+         const Lb = bb.onLoadObservable;
+         if (Lb) return await new Promise((bb => Lb.addOnce((() => bb()))));
+         const Qb = bb._texture?.onLoadedObservable;
+         if (Qb) return await new Promise((bb => Qb.addOnce((() => bb()))));
+         throw new Error(`Cannot determine readiness of texture ${bb.name}.`)
+       }(bb);
+       const wb = bb.getInternalTexture(),
+         Xb = bb.is3D || !!wb?.is3D,
+ ... (147 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L183-L184` → after: `L1369-L1392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R1369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L1369-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/671.js#L1369-L1392) · [Before (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/671.js#L183-L184)

```diff
-       name: os,
-       shader: Es
+       CreateResizedCopy: function(bb, Lb, Qb) {
+         let Hb = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         const Sb = bb.N_(),
+           rb = Sb.MG(),
+           fb = new Vb.b("resized" + bb.name, {
+             width: Lb,
+             height: Qb
+           }, Sb, !bb.noMipmap, !0, bb._texture.type, !1, bb.samplingMode, !1);
+         fb.wrapU = bb.wrapU, fb.wrapV = bb.wrapV, fb.uOffset = bb.uOffset, fb.vOffset = bb.vOffset, fb.uScale = bb.uScale, fb.vScale = bb.vScale, fb.uAng = bb.uAng, fb.vAng = bb.vAng, fb.wAng = bb.wAng, fb.coordinatesIndex = bb.coordinatesIndex, fb.level = bb.level, fb.anisotropi … [truncated]
+         const mb = new Ab("pass", 1, null, Hb ? Yb.f.BILINEAR_SAMPLINGMODE : Yb.f.NEAREST_SAMPLINGMODE, rb, !1, 0);
+         return mb.externalTextureSamplerBinding = !0, mb.onEffectCreatedObservable.addOnce((Lb => {
+           Lb.executeWhenCompiled((() => {
+             mb.onApply = function(Lb) {
+               Lb.setTexture("textureSampler", bb)
+             };
+             const Lb = fb.renderTarget;
+ ... (8 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L187-L213` → after: `L1395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R1395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/671.js#L1395) · [Before (L187-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/671.js#L187-L213)

```diff
-   67478: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "pbrIBLFunctions",
-       Es = "#if defined(REFLECTION) || defined(SS_REFRACTION)\nfloat getLodFromAlphaG(float cubeMapDimensionPixels,float microsurfaceAverageSlope) {float microsurfaceAverageSlopeTexels=cubeMapDimensionPixels*microsurfaceAverageSlope;float lod=log2(microsurfaceAverageSlopeTexels); … [truncated]
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
-   },
-   57005: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Ps
- ... (11 more removed lines; see GitHub link above)
+   57417: (bb, Lb, Qb) => {
```

#### 22. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L217-L236` → after: `L1399-L1952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R1399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L1399-L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/671.js#L1399-L1952) · [Before (L217-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/671.js#L217-L236)

```diff
-     var ks = ts(43442);
-     const os = "samplerFragmentDeclaration",
-       Es = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
-   },
-   67633: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "sceneFragmentDeclaration",
-       Es = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nuniform mat4 viewProjectionR;\n#endif\nuniform mat4 view;uniform mat4 projection;uniform vec4 vEyePosition;uniform mat4 inverseProjection;\n";
- ... (4 more removed lines; see GitHub link above)
+     var Yb = Qb(44185),
+       Vb = Qb(44306),
+       Hb = Qb(40655),
+       Sb = Qb(40628),
+       rb = Qb(44023),
+       fb = Qb(44189),
+       mb = Qb(44202),
+       Ab = Qb(40674),
+       Fb = Qb(44085),
+       wb = Qb(44115),
+       Xb = Qb(57420);
+     let Gb = (() => {
+         var bb;
+         let Lb, rb, Fb, Gb, Tb, ib, ab, lb, Nb, sb, xb, zb, Pb, gb, Jb, eb, Kb = [],
+           pb = [],
+           Mb = [],
+ ... (538 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L239` → after: `L1955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R1955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L1955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/671.js#L1955) · [Before (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/671.js#L239)

```diff
-   56770: (ss, Cs, ts) => {
+   57440: (bb, Lb, Qb) => {
```

#### 24. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L241` → after: `L1957-L1958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R1957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L1957-L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/671.js#L1957-L1958) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/671.js#L241)

```diff
-       d: () => Ps
+       c: () => Sb,
+       f: () => Hb
```

#### 25. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L243-L249` → after: `L1960-L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R1960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L1960-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/671.js#L1960-L1977) · [Before (L243-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/671.js#L243-L249)

```diff
-     var ks = ts(43442);
-     const os = "sceneUboDeclaration",
-       Es = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
+     var Yb = Qb(57420),
+       Vb = Qb(40647);
+     class Hb extends Yb.f {
+       _gatherImports(bb, Lb) {
+         bb ? (this._webGPUReady = !0, Lb.push(Promise.all([Qb.e(731).then((() => Qb(68235)))]))) : Lb.push(Promise.all([Qb.e(732).then((() => Qb(68241)))])), super._gatherImports(bb, Lb)
+       }
+       constructor(bb) {
+         let Lb = arguments.length > 2 ? arguments[2] : void 0;
+         const Qb = {
+           name: bb,
+           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || Vb.e.LastCreatedEngine,
+           useShaderStore: !0,
+           useAsPostProcess: !0,
+           fragmentShader: Hb.FragmentUrl,
+           ...Lb
+         };
+ ... (2 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L251-L290` → after: `L1979-L2018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L1979-L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/671.js#L1979-L2018) · [Before (L251-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/671.js#L251-L290)

```diff
-   },
-   67723: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       geometryPixelShader: () => Fs
-     });
-     var ks = ts(43442),
-       os = ts(56961),
-       Es = ts(57041);
-     const Ps = "mrtFragmentDeclaration",
-       Os = "#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#ifdef MESH_BLEND_TAG\n#if {X}>0\n#if MESH_BLEND_TAG_INDEX==0\nlayout(location=0) out highp uvec4 meshBlendTagOutput;\n#else\nlayout(location=0) out highp vec4 glFragData0;\n#endif\n#endif\n#if {X}>1\n#if MESH … [truncated]
-     ks.e.IncludesShadersStore[Ps] || (ks.e.IncludesShadersStore[Ps] = Os);
-     const zs = {
-       name: Ps,
-       shader: Os
-     };
-     var hs = ts(57034),
- ... (24 more removed lines; see GitHub link above)
+     Hb.FragmentUrl = "pass";
+     class Sb extends Yb.f {
+       _gatherImports(bb, Lb) {
+         bb ? (this._webGPUReady = !0, Lb.push(Promise.all([Qb.e(733).then((() => Qb(68243)))]))) : Lb.push(Promise.all([Qb.e(734).then((() => Qb(68248)))])), super._gatherImports(bb, Lb)
+       }
+       constructor(bb) {
+         super({
+           ...arguments.length > 2 ? arguments[2] : void 0,
+           name: bb,
+           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || Vb.e.LastCreatedEngine,
+           useShaderStore: !0,
+           useAsPostProcess: !0,
+           fragmentShader: Sb.FragmentUrl,
+           defines: "#define POSITIVEX"
+         }), this._face = 0
+       }
+ ... (24 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/672.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/672.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9)

#### 1. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/672.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/672.js#L4-L6)

```diff
-   56896: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Ps
+   57455: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       _HDRTextureLoader: () => Ab
```

#### 2. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L8-L14` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/672.js#L8-L74) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/672.js#L8-L14)

```diff
-     var ks = ts(43442);
-     const os = "bakedVertexAnimation",
-       Es = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
+     var Yb = Qb(40628);
+     class Vb {
+       static ConvertPanoramaToCubemap(bb, Lb, Qb, Yb) {
+         let Vb, Hb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           Sb = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         if (!bb) throw "ConvertPanoramaToCubemap: input cannot be null";
+         if (bb.length != Lb * Qb * 3) {
+           if (bb.length != Lb * Qb * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
+           Vb = 4
+         } else Vb = 3;
+         return {
+           front: this.CreateCubemapTexture(Yb, this.FACE_FRONT, bb, Lb, Qb, Hb, Sb, Vb),
+           back: this.CreateCubemapTexture(Yb, this.FACE_BACK, bb, Lb, Qb, Hb, Sb, Vb),
+           left: this.CreateCubemapTexture(Yb, this.FACE_LEFT, bb, Lb, Qb, Hb, Sb, Vb),
+           right: this.CreateCubemapTexture(Yb, this.FACE_RIGHT, bb, Lb, Qb, Hb, Sb, Vb),
+           up: this.CreateCubemapTexture(Yb, this.FACE_UP, bb, Lb, Qb, Hb, Sb, Vb),
+ ... (51 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L16-L27` → after: `L76-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/672.js#L76-L80) · [Before (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/672.js#L16-L27)

```diff
-   },
-   56802: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "bakedVertexAnimationDeclaration",
-       Es = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
+ 
+     function Hb(bb, Lb, Qb, Yb, Vb, Hb) {
+       Vb > 0 ? (Vb = function(bb, Lb) {
+         return Lb > 1023 ? bb * Math.pow(2, 1023) * Math.pow(2, Lb - 1023) : Lb < -1074 ? bb * Math.pow(2, -1074) * Math.pow(2, Lb + 1074) : bb * Math.pow(2, Lb)
+       }(1, Vb - 136), bb[Hb + 0] = Lb * Vb, bb[Hb + 1] = Qb * Vb, bb[Hb + 2] = Yb * Vb) : (bb[Hb + 0] = 0, bb[Hb + 1] = 0, bb[Hb + 2] = 0)
```

#### 4. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L29-L40` → after: `L82-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L82-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/672.js#L82-L86) · [Before (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/672.js#L29-L40)

```diff
-   },
-   56795: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "bonesDeclaration",
-       Es = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
+ 
+     function Sb(bb, Lb) {
+       let Qb, Yb = "";
+       for (let Vb = Lb; Vb < bb.length - Lb && (Qb = String.fromCharCode(bb[Vb]), "\n" != Qb); Vb++) Yb += Qb;
+       return Yb
```

#### 5. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L42-L53` → after: `L88-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L88-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/672.js#L88-L109) · [Before (L42-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/672.js#L42-L53)

```diff
-   },
-   56893: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "bonesVertex",
-       Es = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
+ 
+     function rb(bb) {
+       let Lb = Sb(bb, 0);
+       if ("#" != Lb[0] || "?" != Lb[1]) throw "Bad HDR Format.";
+       let Qb = !1,
+         Yb = !1,
+         Vb = 0;
+       do {
+         Vb += Lb.length + 1, Lb = Sb(bb, Vb), "FORMAT=32-bit_rle_rgbe" == Lb ? Yb = !0 : 0 == Lb.length && (Qb = !0)
+       } while (!Qb);
+       if (!Yb) throw "HDR Bad header format, unsupported FORMAT";
+       Vb += Lb.length + 1, Lb = Sb(bb, Vb);
+       const Hb = /^-Y (.*) \+X (.*)$/g.exec(Lb);
+       if (!Hb || Hb.length < 3) throw "HDR Bad header format, no size";
+       const rb = parseInt(Hb[2]),
+         fb = parseInt(Hb[1]);
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L55-L66` → after: `L111-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L111-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/672.js#L111-L137) · [Before (L55-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/672.js#L55-L66)

```diff
-   },
-   56916: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "bumpVertex",
-       Es = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
+ 
+     function fb(bb, Lb) {
+       return function(bb, Lb) {
+         let Qb = Lb.height;
+         const Yb = Lb.width;
+         let Vb, Sb, rb, fb, Ab, Fb, wb, Xb, Gb = Lb.dataPosition;
+         const Tb = new ArrayBuffer(4 * Yb),
+           kb = new Uint8Array(Tb),
+           ib = new ArrayBuffer(Lb.width * Lb.height * 4 * 3),
+           ab = new Float32Array(ib);
+         for (; Qb > 0;) {
+           if (Vb = bb[Gb++], Sb = bb[Gb++], rb = bb[Gb++], fb = bb[Gb++], 2 != Vb || 2 != Sb || 128 & rb || Lb.width < 8 || Lb.width > 32767) return mb(bb, Lb);
+           if ((rb << 8 | fb) != Yb) throw "HDR Bad header format, wrong scan line width";
+           for (Fb = 0, Xb = 0; Xb < 4; Xb++)
+             for (wb = (Xb + 1) * Yb; Fb < wb;)
+               if (Vb = bb[Gb++], Sb = bb[Gb++], Vb > 128) {
+ ... (11 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L68-L79` → after: `L139-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L139-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/672.js#L139-L150) · [Before (L68-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/672.js#L68-L79)

```diff
-   },
-   56922: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "clipPlaneVertex",
-       Es = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
+ 
+     function mb(bb, Lb) {
+       let Qb = Lb.height;
+       const Yb = Lb.width;
+       let Vb, Sb, rb, fb, mb, Ab = Lb.dataPosition;
+       const Fb = new ArrayBuffer(Lb.width * Lb.height * 4 * 3),
+         wb = new Float32Array(Fb);
+       for (; Qb > 0;) {
+         for (mb = 0; mb < Lb.width; mb++) Vb = bb[Ab++], Sb = bb[Ab++], rb = bb[Ab++], fb = bb[Ab++], Hb(wb, Vb, Sb, rb, fb, (Lb.height - Qb) * Yb * 3 + 3 * mb);
+         Qb--
+       }
+       return wb
```

#### 8. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L81-L240` → after: `L152-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L152-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/672.js#L152-L171) · [Before (L81-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/672.js#L81-L240)

```diff
-   },
-   56836: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "clipPlaneVertexDeclaration",
-       Es = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
-   },
-   67420: (ss, Cs, ts) => {
-     ts.d(Cs, {
- ... (144 more removed lines; see GitHub link above)
+     Vb.FACE_LEFT = [new Yb.l(-1, -1, -1), new Yb.l(1, -1, -1), new Yb.l(-1, 1, -1), new Yb.l(1, 1, -1)], Vb.FACE_RIGHT = [new Yb.l(1, -1, 1), new Yb.l(-1, -1, 1), new Yb.l(1, 1, 1), new Yb.l(-1, 1, 1)], Vb.FACE_FRONT = [new Yb.l(1, -1, -1), new Yb.l(1, -1, 1), new Yb.l(1, 1, -1), … [truncated]
+     class Ab {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".hdr not supported in Cube."
+       }
+       loadData(bb, Lb, Qb) {
+         const Yb = new Uint8Array(bb.buffer, bb.byteOffset, bb.byteLength),
+           Vb = rb(Yb),
+           Hb = fb(Yb, Vb),
+           Sb = Vb.width * Vb.height,
+           mb = new Float32Array(4 * Sb);
+         for (let rb = 0; rb < Sb; rb += 1) mb[4 * rb] = Hb[3 * rb], mb[4 * rb + 1] = Hb[3 * rb + 1], mb[4 * rb + 2] = Hb[3 * rb + 2], mb[4 * rb + 3] = 1;
+         Qb(Vb.width, Vb.height, Lb.generateMipMaps, !1, (() => {
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/673.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/673.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470)

#### 1. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L4` → after: `L4-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L4-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/673.js#L4-L394) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/673.js#L4)

```diff
-   56783: (ss, Cs, ts) => {
+   57463: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       _KTXTextureLoader: () => Gb
+     });
+     var Yb = Qb(42366);
+     class Vb {
+       constructor(bb, Lb) {
+         if (this.data = bb, this.isInvalid = !1, !Vb.IsValid(bb)) return this.isInvalid = !0, void Yb.d.Error("texture missing KTX identifier");
+         const Qb = Uint32Array.BYTES_PER_ELEMENT,
+           Hb = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * Qb),
+           Sb = 67305985 === Hb.getUint32(0, !0);
+         return this.glType = Hb.getUint32(1 * Qb, Sb), this.glTypeSize = Hb.getUint32(2 * Qb, Sb), this.glFormat = Hb.getUint32(3 * Qb, Sb), this.glInternalFormat = Hb.getUint32(4 * Qb, Sb), this.glBaseInternalFormat = Hb.getUint32(5 * Qb, Sb), this.pixelWidth = Hb.getUint32(6 *  … [truncated]
+       }
+       uploadLevels(bb, Lb) {
+         switch (this.loadType) {
+           case Vb.COMPRESSED_2D:
+ ... (375 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L6` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/673.js#L396) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/673.js#L6)

```diff
-       e: () => Ps
+       b: () => Vb
```

#### 3. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L8-L90` → after: `L398-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L398-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/673.js#L398-L457) · [Before (L8-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/673.js#L8-L90)

```diff
-     var ks = ts(43442);
-     ts(56770), ts(56777);
-     const os = "defaultUboDeclaration",
-       Es = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
-   },
-   56948: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       defaultPixelShader: () => CC
-     });
-     var ks = ts(43442),
-       os = ts(56955);
- ... (67 more removed lines; see GitHub link above)
+     class Yb {
+       constructor(bb) {
+         this._pendingActions = new Array, this._workerInfos = bb.map((bb => ({
+           workerPromise: Promise.resolve(bb),
+           idle: !0
+         })))
+       }
+       dispose() {
+         for (const bb of this._workerInfos) bb.workerPromise.then((bb => {
+           bb.terminate()
+         }));
+         this._workerInfos.length = 0, this._pendingActions.length = 0
+       }
+       push(bb) {
+         this._executeOnIdleWorker(bb) || this._pendingActions.push(bb)
+       }
+ ... (44 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/674.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/674.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148)

#### 1. `bundles/bloxd.io/chunks/js/674.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/674.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/674.js#L4-L6)

```diff
-   57049: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Ps
+   57472: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       _TGATextureLoader: () => rb
```

#### 2. `bundles/bloxd.io/chunks/js/674.js` (Changed code · before: `L8-L11` → after: `L8-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148) · [After (L8-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/674.js#L8-L86) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/674.js#L8-L11)

```diff
-     var ks = ts(43442);
-     const os = "clipPlaneFragment",
-       Es = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
+     var Yb = Qb(42366);
+ 
+     function Vb(bb) {
+       let Lb = 0;
+       return {
+         id_length: bb[Lb++],
+         colormap_type: bb[Lb++],
+         image_type: bb[Lb++],
+         colormap_index: bb[Lb++] | bb[Lb++] << 8,
+         colormap_length: bb[Lb++] | bb[Lb++] << 8,
+         colormap_size: bb[Lb++],
+         origin: [bb[Lb++] | bb[Lb++] << 8, bb[Lb++] | bb[Lb++] << 8],
+         width: bb[Lb++] | bb[Lb++] << 8,
+         height: bb[Lb++] | bb[Lb++] << 8,
+         pixel_size: bb[Lb++],
+         flags: bb[17]
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/674.js` (Changed code · before: `L13-L145` → after: `L88-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148) · [After (L88-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/674.js#L88-L171) · [Before (L13-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/674.js#L13-L145)

```diff
-       name: os,
-       shader: Es
-     }
-   },
-   57041: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "clipPlaneFragmentDeclaration",
-       Es = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
- ... (117 more removed lines; see GitHub link above)
+       GetTGAHeader: Vb,
+       UploadContent: Hb,
+       _getImageData8bits: function(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
+         const mb = Qb,
+           Ab = Lb,
+           Fb = bb.width,
+           wb = bb.height;
+         let Xb, Gb, Tb, kb = 0;
+         const ib = new Uint8Array(Fb * wb * 4);
+         for (Tb = Yb; Tb !== Hb; Tb += Vb)
+           for (Gb = Sb; Gb !== fb; Gb += rb, kb++) Xb = mb[kb], ib[4 * (Gb + Fb * Tb) + 3] = 255, ib[4 * (Gb + Fb * Tb) + 2] = Ab[3 * Xb + 0], ib[4 * (Gb + Fb * Tb) + 1] = Ab[3 * Xb + 1], ib[4 * (Gb + Fb * Tb) + 0] = Ab[3 * Xb + 2];
+         return ib
+       },
+       _getImageData16bits: function(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
+         const mb = Qb,
+           Ab = bb.width,
+ ... (68 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/675.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/675.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70)

#### 1. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/675.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/675.js#L4-L6)

```diff
-   57049: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Ps
+   57480: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       ReadExrDataAsync: () => FL,
+       _ExrTextureLoader: () => AL
```

#### 2. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L8-L121` → after: `L9-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L9-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/675.js#L9-L771) · [Before (L8-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/675.js#L8-L121)

```diff
-     var ks = ts(43442);
-     const os = "clipPlaneFragment",
-       Es = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
-   },
-   57041: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "clipPlaneFragmentDeclaration",
-       Es = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
- ... (98 more removed lines; see GitHub link above)
+     var Yb = Qb(42366),
+       Vb = Qb(40659),
+       Hb = Qb(44260);
+     const Sb = 4,
+       rb = 4,
+       fb = 1,
+       mb = 2,
+       Ab = 8,
+       Fb = 65536,
+       wb = Fb >> 3,
+       Xb = 14,
+       Gb = 65537,
+       Tb = 1 << Xb,
+       kb = Tb - 1,
+       ib = 59,
+       ab = 63,
+ ... (747 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/676.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/676.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4f)

#### 1. `bundles/bloxd.io/chunks/js/676.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/676.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/676.js#L4)

```diff
-   56787: (ss, Cs, ts) => {
+   57643: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/676.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4f) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/676.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/676.js#L8-L10)

```diff
-     var ks = ts(43442);
-     const os = "helperFunctions",
-       Es = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "bumpVertex",
+       Hb = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
```

#### 3. `bundles/bloxd.io/chunks/js/676.js` (Changed code · before: `L17` → after: `L17-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4fR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4f) · [After (L17-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/676.js#L17-L44) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/676.js#L17)

```diff
-   67309: (ss, Cs, ts) => {
+   57564: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "bumpVertexDeclaration",
+       Hb = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   57506: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Sb
+ ... (12 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/676.js` (Changed code · before: `L19` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4fR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4f) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/676.js#L46) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/676.js#L19)

```diff
-       rgbdDecodePixelShader: () => zs
+       defaultVertexShader: () => Zb
```

#### 5. `bundles/bloxd.io/chunks/js/676.js` (Changed code · before: `L21-L24` → after: `L48-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4fR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4f) · [After (L48-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/676.js#L48-L98) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/676.js#L21-L24)

```diff
-     var ks = ts(43442),
-       os = ts(56787);
-     const Es = "rgbdDecodePixelShader",
-       Ps = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
+     var Yb = Qb(44028),
+       Vb = Qb(57488);
+     const Hb = "defaultVertexDeclaration",
+       Sb = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
+     Yb.e.IncludesShadersStore[Hb] || (Yb.e.IncludesShadersStore[Hb] = Sb);
+     const rb = {
+       name: Hb,
+       shader: Sb
+     };
+     var fb = Qb(57494),
+       mb = Qb(57502),
+       Ab = Qb(57506),
+       Fb = Qb(57515),
+       wb = Qb(57519),
+       Xb = Qb(57526),
+       Gb = Qb(57528),
+ ... (35 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/676.js` (Changed code · before: `L26` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4fR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4f) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/676.js#L100) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/676.js#L26)

```diff
-     const Os = [os.c];
+     const Ub = [Vb.d, rb, fb.d, mb.e, Ab.b, Fb.e, wb.d, Xb.c, Gb.d, Tb.c, kb.e, ib.c, ab.b, lb.b, Nb.d, sb.e, xb.e, zb.e, Pb.c, gb.d, Jb.c, eb.c, Kb.c, pb.b, Mb.e, ob.c, jb.c, Ib.e, Eb.d, Ob.c, Bb.c, hb.c, tb.b, Cb.b, cb, yb.d];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/677.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/677.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f)

#### 1. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L4-L8` → after: `L4-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L4-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/677.js#L4-L125) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/677.js#L4-L8)

```diff
-   56787: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Ps
-     });
-     var ks = ts(43442);
+   57615: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "bakedVertexAnimation",
+       Hb = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   57528: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Sb
+ ... (106 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L17-L27` → after: `L134-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L134-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/677.js#L134-L401) · [Before (L17-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/677.js#L17-L27)

```diff
-   67317: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       rgbdEncodePixelShader: () => zs
-     });
-     var ks = ts(43442),
-       os = ts(56787);
-     const Es = "rgbdEncodePixelShader",
-       Ps = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
-     ks.e.ShadersStore[Es] || (ks.e.ShadersStore[Es] = Ps);
-     const Os = [os.c];
-     for (const hs of Os) ks.e.IncludesShadersStore[hs.name] || (ks.e.IncludesShadersStore[hs.name] = hs.shader);
+   57535: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "instancesDeclaration",
+       Hb = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   57608: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Sb
+ ... (252 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/678.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/678.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f)

#### 1. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/678.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/678.js#L4)

```diff
-   56896: (ss, Cs, ts) => {
+   57686: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/678.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/678.js#L6)

```diff
-       e: () => Ps
+       d: () => Sb
```

#### 3. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/678.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/678.js#L8-L10)

```diff
-     var ks = ts(43442);
-     const os = "bakedVertexAnimation",
-       Es = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "decalFragmentDeclaration",
+       Hb = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
```

#### 4. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/678.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/678.js#L17)

```diff
-   56802: (ss, Cs, ts) => {
+   57805: (bb, Lb, Qb) => {
```

#### 5. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L21-L23` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/678.js#L21-L23) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/678.js#L21-L23)

```diff
-     var ks = ts(43442);
-     const os = "bakedVertexAnimationDeclaration",
-       Es = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "depthPrePass",
+       Hb = "#ifdef DEPTHPREPASS\ngl_FragColor=vec4(0.,0.,0.,1.0);return;\n#endif\n";
```

#### 6. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/678.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/678.js#L30)

```diff
-   56795: (ss, Cs, ts) => {
+   57706: (bb, Lb, Qb) => {
```

#### 7. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/678.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/678.js#L32)

```diff
-       c: () => Ps
+       b: () => Sb
```

#### 8. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L34-L36` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/678.js#L34-L36) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/678.js#L34-L36)

```diff
-     var ks = ts(43442);
-     const os = "bonesDeclaration",
-       Es = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "lightFragmentDeclaration",
+       Hb = "#ifdef LIGHT{X}\nuniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};\n#ifdef SPECULARTERM\nuniform vec4 vLightSpecular{X};\n#else\nvec4 vLightSpecular{X}=vec4(0.);\n#endif\n#ifdef SHADOW{X}\n#ifdef SHADOWCSM{X}\nuniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{ … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/678.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/678.js#L43)

```diff
-   56893: (ss, Cs, ts) => {
+   57714: (bb, Lb, Qb) => {
```

#### 10. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L47-L49` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/678.js#L47-L49) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/678.js#L47-L49)

```diff
-     var ks = ts(43442);
-     const os = "bonesVertex",
-       Es = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "lightUboDeclaration",
+       Hb = "#ifdef LIGHT{X}\nuniform Light{X}\n{vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;\n#ifdef SPOTLIGHT{X}\nvec4 vLightDirection;vec4 vLightFalloff;\n#elif defined(POINTLIGHT{X})\nvec4 vLightFalloff;\n#elif defined(HEMILIGHT{X})\nvec3 vLightGround;\n#elif define … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/678.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/678.js#L56)

```diff
-   56922: (ss, Cs, ts) => {
+   57723: (bb, Lb, Qb) => {
```

#### 12. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/678.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/678.js#L58)

```diff
-       e: () => Ps
+       d: () => Sb
```

#### 13. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L60-L62` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/678.js#L60-L62) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/678.js#L60-L62)

```diff
-     var ks = ts(43442);
-     const os = "clipPlaneVertex",
-       Es = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "ltcHelperFunctions",
+       Hb = "vec2 LTCUv( const in vec3 N,const in vec3 V,const in float roughness ) {const float LUTSIZE=64.0;const float LUTSCALE=( LUTSIZE-1.0 )/LUTSIZE;const float LUTBIAS=0.5/LUTSIZE;float dotNV=saturate( dot( N,V ) );vec2 uv=vec2( roughness,sqrt( 1.0-dotNV ) );uv=uv*LUTSCALE+ … [truncated]
```

#### 14. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/678.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/678.js#L69)

```diff
-   56836: (ss, Cs, ts) => {
+   57550: (bb, Lb, Qb) => {
```

#### 15. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/678.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/678.js#L71)

```diff
-       d: () => Ps
+       c: () => Sb
```

#### 16. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L73-L75` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/678.js#L73-L75) · [Before (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/678.js#L73-L75)

```diff
-     var ks = ts(43442);
-     const os = "clipPlaneVertexDeclaration",
-       Es = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "mainUVVaryingDeclaration",
+       Hb = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
```

#### 17. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/678.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/678.js#L82)

```diff
-   56927: (ss, Cs, ts) => {
+   57502: (bb, Lb, Qb) => {
```

#### 18. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L86-L88` → after: `L86-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/678.js#L86-L88) · [Before (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/678.js#L86-L88)

```diff
-     var ks = ts(43442);
-     const os = "fogVertex",
-       Es = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     var Yb = Qb(44028);
+     const Vb = "meshUboDeclaration",
+       Hb = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
```

#### 19. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/678.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/678.js#L95)

```diff
-   56844: (ss, Cs, ts) => {
+   57702: (bb, Lb, Qb) => {
```

#### 20. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L97` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/678.js#L97) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/678.js#L97)

```diff
-       b: () => Ps
+       c: () => Sb
```

#### 21. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L99-L101` → after: `L99-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/678.js#L99-L101) · [Before (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/678.js#L99-L101)

```diff
-     var ks = ts(43442);
-     const os = "fogVertexDeclaration",
-       Es = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     var Yb = Qb(44028);
+     const Vb = "oitDeclaration",
+       Hb = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\n#extension GL_EXT_draw_buffers : require\nlayout(location=0) out vec2 depth; \nlayout(location=1) out vec4 frontColor;layout(location=2) out vec4 backColor;\n#define MAX_DEPTH 99999.0\nhighp vec4 gl_FragColor;uniform sampler2D oi … [truncated]
```

#### 22. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/678.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/678.js#L108)

```diff
-   56810: (ss, Cs, ts) => {
+   57823: (bb, Lb, Qb) => {
```

#### 23. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/678.js#L110) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/678.js#L110)

```diff
-       b: () => Ps
+       c: () => Sb
```

#### 24. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L112-L114` → after: `L112-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L112-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/678.js#L112-L114) · [Before (L112-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/678.js#L112-L114)

```diff
-     var ks = ts(43442);
-     const os = "instancesDeclaration",
-       Es = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "oitFragment",
+       Hb = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\nfloat fragDepth=gl_FragCoord.z; \n#ifdef ORDER_INDEPENDENT_TRANSPARENCY_16BITS\nuint halfFloat=packHalf2x16(vec2(fragDepth));vec2 full=unpackHalf2x16(halfFloat);fragDepth=full.x;\n#endif\nivec2 fragCoord=ivec2(gl_FragCoord.xy);ve … [truncated]
```

#### 25. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L121` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/678.js#L121) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/678.js#L121)

```diff
-   56886: (ss, Cs, ts) => {
+   57743: (bb, Lb, Qb) => {
```

#### 26. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L125-L127` → after: `L125-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/678.js#L125-L127) · [Before (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/678.js#L125-L127)

```diff
-     var ks = ts(43442);
-     const os = "instancesVertex",
-       Es = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "reflectionFunction",
+       Hb = "vec3 computeFixedEquirectangularCoords(vec4 worldPos,vec3 worldNormal,vec3 direction)\n{float lon=atan(direction.z,direction.x);float lat=acos(direction.y);vec2 sphereCoords=vec2(lon,lat)*RECIPROCAL_PI2*2.0;float s=sphereCoords.x*0.5+0.5;float t=sphereCoords.y;return  … [truncated]
```

#### 27. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L134` → after: `L134-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L134-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/678.js#L134-L160) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/678.js#L134)

```diff
-   56939: (ss, Cs, ts) => {
+   57741: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "samplerFragmentDeclaration",
+       Hb = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   57494: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Sb
+ ... (11 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L138-L140` → after: `L164-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/678.js#L164-L166) · [Before (L138-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/678.js#L138-L140)

```diff
-     var ks = ts(43442);
-     const os = "vertexColorMixing",
-       Es = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvColor=vec4(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvColor*=colorUpdated;\n#else\nvColor.rgb*=colorUpdated.rgb;\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvColor*=instanceColor;\n#endif\n#e … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "shadowsFragmentFunctions",
+       Hb = "#ifdef SHADOWS\n#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#define TEXTUREFUNC(s,c,l) texture2DLodEXT(s,c,l)\n#else\n#define TEXTUREFUNC(s,c,b) texture2D(s,c,b)\n#endif\n#ifndef SHADOWFLOAT\nfloat unpack(vec4 color)\n{const vec4 bit_shift=vec4(1.0/(255 … [truncated]
```

#### 29. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L147-L149` → after: `L173-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L173-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/678.js#L173-L175) · [Before (L147-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/678.js#L147-L149)

```diff
-   57429: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       colorVertexShader: () => ws
+   57758: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Sb
```

#### 30. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L151-L167` → after: `L177-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L177-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/678.js#L177-L180) · [Before (L151-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/678.js#L151-L167)

```diff
-     var ks = ts(43442),
-       os = ts(56795),
-       Es = ts(56802),
-       Ps = ts(56836),
-       Os = ts(56844),
-       zs = ts(56810),
-       hs = ts(56886),
-       ps = ts(56893),
-       xs = ts(56896),
-       Ds = ts(56922),
-       qs = ts(56927),
-       fs = ts(56939);
-     const Hs = "colorVertexShader",
-       Ts = "attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#ifdef FOG\nuniform mat4 view;\n#endif\n#include<i … [truncated]
-     ks.e.ShadersStore[Hs] || (ks.e.ShadersStore[Hs] = Ts);
-     const Ms = [os.c, Es.d, Ps.d, Os.b, zs.b, hs.b, ps.b, xs.e, Ds.e, qs.e, fs.c];
- ... (1 more removed lines; see GitHub link above)
+     var Yb = Qb(44028);
+     const Vb = "textureRepetitionFunctions",
+       Hb = "#if TEXTURE_REPETITION_MODE>0\nvec4 _texRepHash4(vec2 p) {return fract(sin(vec4(\n1.0+dot(p,vec2(37.0,17.0)),\n2.0+dot(p,vec2(11.0,47.0)),\n3.0+dot(p,vec2(41.0,29.0)),\n4.0+dot(p,vec2(23.0,31.0))\n))*103.0);}\n#endif\n#if TEXTURE_REPETITION_MODE==1\nvec4 _texRepSample … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/679.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/679.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72)

#### 1. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L4` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/679.js#L4-L17) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/679.js#L4)

```diff
-   56810: (ss, Cs, ts) => {
+   57788: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "bumpFragment",
+       Hb = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   57763: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L8-L10` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/679.js#L21-L24) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/679.js#L8-L10)

```diff
-     var ks = ts(43442);
-     const os = "instancesDeclaration",
-       Es = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
+     var Yb = Qb(44028);
+     Qb(57741);
+     const Vb = "bumpFragmentFunctions",
+       Hb = "#if defined(BUMP)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)\n#endif\n#if defined(DETAIL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)\n#endif\n#if defined(BUMP … [truncated]
```

#### 3. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L17` → after: `L31-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L31-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/679.js#L31-L44) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/679.js#L17)

```diff
-   56886: (ss, Cs, ts) => {
+   57760: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "bumpFragmentMainFunctions",
+       Hb = "#ifndef TEXRD_DEFINED\n#define TEXRD(s,uv) texture2D(s,uv)\n#define TEXRD_DEFINED\n#endif\n#if defined(BUMP) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(DETAIL)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#ifdef OBJECTSPACE … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   57779: (bb, Lb, Qb) => {
```

#### 4. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L21-L23` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/679.js#L48-L50) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/679.js#L21-L23)

```diff
-     var ks = ts(43442);
-     const os = "instancesVertex",
-       Es = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "clipPlaneFragment",
+       Hb = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L30` → after: `L57-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L57-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/679.js#L57-L252) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/679.js#L30)

```diff
-   67772: (ss, Cs, ts) => {
+   57767: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "clipPlaneFragmentDeclaration",
+       Hb = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   57519: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Sb
+ ... (180 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L32` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/679.js#L254) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/679.js#L32)

```diff
-       greasedLineVertexShader: () => hs
+       geometryPixelShader: () => pb
```

#### 7. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L34-L38` → after: `L256-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L256-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/679.js#L256-L284) · [Before (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/679.js#L34-L38)

```diff
-     var ks = ts(43442),
-       os = ts(56810),
-       Es = ts(56886);
-     const Ps = "greasedLineVertexShader",
-       Os = "precision highp float;\n#include<instancesDeclaration>\nattribute float grl_widths;\n#ifdef GREASED_LINE_USE_OFFSETS\nattribute vec3 grl_offsets;\n#endif\nattribute float grl_colorPointers;attribute vec3 position;uniform mat4 viewProjection;uniform mat4 projection;var … [truncated]
+     var Yb = Qb(44028),
+       Vb = Qb(57694),
+       Hb = Qb(57767);
+     const Sb = "mrtFragmentDeclaration",
+       rb = "#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#ifdef MESH_BLEND_TAG\n#if {X}>0\n#if MESH_BLEND_TAG_INDEX==0\nlayout(location=0) out highp uvec4 meshBlendTagOutput;\n#else\nlayout(location=0) out highp vec4 glFragData0;\n#endif\n#endif\n#if {X}>1\n#if MESH … [truncated]
+     Yb.e.IncludesShadersStore[Sb] || (Yb.e.IncludesShadersStore[Sb] = rb);
+     const fb = {
+       name: Sb,
+       shader: rb
+     };
+     var mb = Qb(57760),
+       Ab = Qb(57741),
+       Fb = Qb(57763),
+       wb = Qb(57519),
+       Xb = Qb(68319),
+       Gb = Qb(68530),
+ ... (13 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L40` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/679.js#L286) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/679.js#L40)

```diff
-     const zs = [os.b, Es.b];
+     const Kb = [Vb.b, Hb.d, fb, mb.e, Ab.d, Fb.b, wb.d, Xb.b, Gb.b, Tb.d, kb.c, ib.e, ab.e, lb.b, Nb.b, sb.c, xb.b, zb.c, Pb.d, gb.e];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/680.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/680.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79)

#### 1. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L4` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/680.js#L4-L17) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/680.js#L4)

```diff
-   56916: (ss, Cs, ts) => {
+   57615: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "bakedVertexAnimation",
+       Hb = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   57528: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L8` → after: `L21-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L21-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/680.js#L21-L60) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/680.js#L8)

```diff
-     var ks = ts(43442);
+     var Yb = Qb(44028);
+     const Vb = "bakedVertexAnimationDeclaration",
+       Hb = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   57526: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "bonesDeclaration",
+       Hb = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
+ ... (24 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L17` → after: `L69-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L69-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/680.js#L69-L82) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/680.js#L17)

```diff
-   56831: (ss, Cs, ts) => {
+   57650: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "clipPlaneVertex",
+       Hb = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   57573: (bb, Lb, Qb) => {
```

#### 4. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L21-L23` → after: `L86-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/680.js#L86-L88) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/680.js#L21-L23)

```diff
-     var ks = ts(43442);
-     const os = "bumpVertexDeclaration",
-       Es = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
+     var Yb = Qb(44028);
+     const Vb = "clipPlaneVertexDeclaration",
+       Hb = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L30` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/680.js#L95) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/680.js#L30)

```diff
-   67420: (ss, Cs, ts) => {
+   68308: (bb, Lb, Qb) => {
```

#### 6. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L32` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/680.js#L97) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/680.js#L32)

```diff
-       c: () => Ps
+       b: () => Sb
```

#### 7. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L34` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/680.js#L99) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/680.js#L34)

```diff
-     var ks = ts(43442);
+     var Yb = Qb(44028);
```

#### 8. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L43` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/680.js#L108) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/680.js#L43)

```diff
-   67418: (ss, Cs, ts) => {
+   57535: (bb, Lb, Qb) => {
```

#### 9. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L45` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/680.js#L110) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/680.js#L45)

```diff
-       e: () => Ps
+       c: () => Sb
```

#### 10. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L47-L49` → after: `L112-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L112-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/680.js#L112-L114) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/680.js#L47-L49)

```diff
-     var ks = ts(43442);
-     const os = "pbrBRDFFunctions",
-       Es = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "instancesDeclaration",
+       Hb = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L56` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/680.js#L121) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/680.js#L56)

```diff
-   67413: (ss, Cs, ts) => {
+   57608: (bb, Lb, Qb) => {
```

#### 12. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L60-L63` → after: `L125-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/680.js#L125-L127) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/680.js#L60-L63)

```diff
-     var ks = ts(43442);
-     ts(56770), ts(56777);
-     const os = "pbrUboDeclaration",
-       Es = "layout(std140,column_major) uniform;uniform Material {vec2 vAlbedoInfos;vec2 vBaseWeightInfos;vec2 vBaseDiffuseRoughnessInfos;vec4 vAmbientInfos;vec2 vOpacityInfos;vec2 vEmissiveInfos;vec2 vLightmapInfos;vec3 vReflectivityInfos;vec2 vMicroSurfaceSamplerInfos;vec3 vBum … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "instancesVertex",
+       Hb = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
```

#### 13. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L70` → after: `L134-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L134-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/680.js#L134-L199) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/680.js#L70)

```diff
-   67404: (ss, Cs, ts) => {
+   57604: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "morphTargetsVertex",
+       Hb = "#ifdef MORPHTARGETS\n#ifdef MORPHTARGETS_TEXTURE\n#if {X}==0\nfor (int i=0; i<NUM_MORPH_INFLUENCERS; i++) {if (float(i)>=morphTargetCount) break;vertexID=float(gl_VertexID)*morphTargetTextureInfo.x;\n#ifdef MORPHTARGETS_POSITION\npositionUpdated+=(readVector3FromRawSa … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   57590: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Sb
+ ... (50 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L72` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/680.js#L201) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/680.js#L72)

```diff
-       pbrVertexShader: () => ds
+       geometryVertexShader: () => Kb
```

#### 15. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L74-L77` → after: `L203-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L203-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/680.js#L203-L218) · [Before (L74-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/680.js#L74-L77)

```diff
-     var ks = ts(43442),
-       os = ts(56767);
-     const Es = "pbrVertexDeclaration",
-       Ps = "uniform mat4 view;uniform mat4 viewProjection;uniform vec4 vEyePosition;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif\n#ifdef ALBEDO\nuniform mat4 albedoMatrix;uniform vec2 vAlbedoInfos;\n#endif\n#ifdef BASE_WEIGHT\nuniform mat4 baseWeightMatrix;uniform vec2 vBase … [truncated]
+     var Yb = Qb(44028),
+       Vb = Qb(57526),
+       Hb = Qb(57528),
+       Sb = Qb(57588),
+       rb = Qb(57590),
+       fb = Qb(57535);
+     const mb = "geometryVertexDeclaration",
+       Ab = "uniform mat4 viewProjection;uniform mat4 view;";
+     Yb.e.IncludesShadersStore[mb] || (Yb.e.IncludesShadersStore[mb] = Ab);
+     const Fb = {
+       name: mb,
+       shader: Ab
+     };
+     var wb = Qb(57494);
+     const Xb = "geometryUboDeclaration",
+       Gb = "#include<sceneUboDeclaration>\n";
```

#### 16. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L83-L119` → after: `L224-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L224-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/680.js#L224-L234) · [Before (L83-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/680.js#L83-L119)

```diff
-     var zs = ts(56770),
-       hs = ts(56777),
-       ps = ts(67413),
-       xs = ts(56785),
-       Ds = ts(56823),
-       qs = ts(56787),
-       fs = ts(67418),
-       Hs = ts(56795),
-       Ts = ts(56802),
-       Ms = ts(56810),
-       ws = ts(56815),
-       Xs = ts(56827),
-       As = ts(67420),
-       Ss = ts(56831),
-       us = ts(56836),
-       ns = ts(56844),
- ... (21 more removed lines; see GitHub link above)
+     var kb = Qb(57573),
+       ib = Qb(68308),
+       ab = Qb(57602),
+       lb = Qb(57604),
+       Nb = Qb(57608),
+       sb = Qb(57611),
+       xb = Qb(57615),
+       zb = Qb(57650),
+       Pb = Qb(57643);
+     const gb = "geometryVertexShader",
+       Jb = "precision highp float;\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<morphTargetsVertexGlobalDeclaration>\n#include<morphTargetsVertexDeclaration>[0..maxSimultaneousMorphTargets]\n#include<instancesDeclaration>\n#include<__decl__geom … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L121` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/680.js#L236) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/680.js#L121)

```diff
-     const Ys = [os.b, Os, zs.d, hs.e, ps.b, xs.e, Ds.c, qs.c, fs.e, Hs.c, Ts.d, Ms.b, ws.b, Xs.e, As.c, Ss.d, us.d, ns.b, vs.e, ls.d, Vs.d, Gs.e, as.c, Fs.e, Bs.d, bs.b, cs.b, Ks.e, Rs.b, Ls.e, gs.e, Us.d, ys.e, Ws.e, is.e, rs.c, Zs.c];
+     const eb = [Vb.c, Hb.d, Sb.c, rb.d, fb.c, Fb, wb.d, Tb, kb.d, ib.b, ab.c, lb.c, Nb.b, sb.e, xb.c, zb.c, Pb.c];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/681.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/681.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5)

#### 1. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/681.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/681.js#L4)

```diff
-   56922: (ss, Cs, ts) => {
+   57506: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/681.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/681.js#L6)

```diff
-       e: () => Ps
+       b: () => Sb
```

#### 3. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L8-L10` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/681.js#L8-L11) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/681.js#L8-L10)

```diff
-     var ks = ts(43442);
-     const os = "clipPlaneVertex",
-       Es = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     var Yb = Qb(44028);
+     Qb(57494), Qb(57502);
+     const Vb = "defaultUboDeclaration",
+       Hb = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L17-L19` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/681.js#L18-L20) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/681.js#L17-L19)

```diff
-   56836: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Ps
+   57681: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       defaultPixelShader: () => db
```

#### 5. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L21-L23` → after: `L22-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/681.js#L22-L25) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/681.js#L21-L23)

```diff
-     var ks = ts(43442);
-     const os = "clipPlaneVertexDeclaration",
-       Es = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     var Yb = Qb(44028),
+       Vb = Qb(57686);
+     const Hb = "defaultFragmentDeclaration",
+       Sb = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L28-L36` → after: `L30-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L30-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/681.js#L30-L44) · [Before (L28-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/681.js#L28-L36)

```diff
-     }
-   },
-   56927: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "fogVertex",
-       Es = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     };
+     var fb = Qb(57494),
+       mb = Qb(57502),
+       Ab = Qb(57506),
+       Fb = Qb(57694),
+       wb = Qb(57696),
+       Xb = Qb(57702),
+       Gb = Qb(57550),
+       Tb = Qb(57519),
+       kb = Qb(57706),
+       ib = Qb(57714),
+       ab = Qb(57723),
+       lb = Qb(57726);
+     const Nb = "lightsFragmentFunctions",
+       sb = "struct lightingInfo\n{vec3 diffuse;\n#ifdef SPECULARTERM\nvec3 specular;\n#endif\n#ifdef NDOTL\nfloat ndl;\n#endif\n};lightingInfo computeLighting(vec3 viewDirectionW,vec3 vNormal,vec4 lightData,vec3 diffuseColor,vec3 specularColor,float range,float glossiness) {light … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L41-L49` → after: `L49-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L49-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/681.js#L49-L53) · [Before (L41-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/681.js#L41-L49)

```diff
-     }
-   },
-   56844: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "fogVertexDeclaration",
-       Es = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     };
+     var zb = Qb(57734),
+       Pb = Qb(57741);
+     const gb = "fresnelFunction",
+       Jb = "#ifdef FRESNEL\nfloat computeFresnelTerm(vec3 viewDirection,vec3 worldNormal,float bias,float power)\n{float fresnelTerm=pow(bias+abs(dot(viewDirection,worldNormal)),power);return clamp(fresnelTerm,0.,1.);}\n#endif\n";
```

#### 8. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L54-L62` → after: `L58-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L58-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/681.js#L58-L72) · [Before (L54-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/681.js#L54-L62)

```diff
-     }
-   },
-   56868: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "logDepthDeclaration",
-       Es = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     };
+     var Kb = Qb(57743),
+       pb = Qb(57748),
+       Mb = Qb(57755),
+       ob = Qb(57758),
+       jb = Qb(57760),
+       Ib = Qb(57763),
+       Eb = Qb(57767),
+       Ob = Qb(57596),
+       Bb = Qb(57772),
+       hb = Qb(57779),
+       tb = Qb(57788),
+       Cb = Qb(57797);
+     const qb = "defaultFragmentAlpha",
+       ub = "#ifdef OPACITY\nvec4 opacityMap=TEXRD(opacitySampler,vOpacityUV+uvOffset);\n#ifdef OPACITYRGB\nopacityMap.rgb=opacityMap.rgb*vec3(0.3,0.59,0.11);alpha*=(opacityMap.x+opacityMap.y+opacityMap.z)* vOpacityInfos.y;\n#else\nalpha*=opacityMap.a*vOpacityInfos.y;\n#endif\n#en … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L67-L94` → after: `L77-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L77-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/681.js#L77-L84) · [Before (L67-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/681.js#L67-L94)

```diff
-     }
-   },
-   56941: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "logDepthVertex",
-       Es = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
-   },
-   67219: (ss, Cs, ts) => {
- ... (12 more removed lines; see GitHub link above)
+     };
+     var yb = Qb(57805),
+       Wb = Qb(57808),
+       Db = Qb(57817),
+       Ub = Qb(57819),
+       Zb = Qb(57823);
+     const nb = "defaultPixelShader",
+       vb = "#define CUSTOM_FRAGMENT_EXTENSION\n#include<__decl__defaultFragment>\n#if defined(BUMP) || !defined(NORMAL)\n#extension GL_OES_standard_derivatives : enable\n#endif\n#include<prePassDeclaration>[SCENE_MRT_COUNT]\n#include<oitDeclaration>\n#define CUSTOM_FRAGMENT_BEGIN … [truncated]
```

#### 10. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L96` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/681.js#L86) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/681.js#L96)

```diff
-     const Ds = [os.d, Es.b, Ps.c, Os.e, zs.e, hs.c];
+     const Rb = [Vb.d, rb, fb.d, mb.e, Ab.b, Fb.b, wb.b, Xb.c, Gb.c, Tb.d, kb.b, ib.b, ab.d, lb.c, xb, zb.c, Pb.d, eb, Kb.b, pb.b, Mb.d, ob.c, jb.e, Ib.b, Eb.d, Ob.c, Bb.b, hb.b, tb.c, Cb.e, cb, yb.d, Wb.b, Db.e, Ub.d, Zb.c];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/682.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/682.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2)

#### 1. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/682.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/682.js#L4)

```diff
-   56922: (ss, Cs, ts) => {
+   57779: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/682.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/682.js#L6)

```diff
-       e: () => Ps
+       b: () => Sb
```

#### 3. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/682.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/682.js#L8-L10)

```diff
-     var ks = ts(43442);
-     const os = "clipPlaneVertex",
-       Es = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "clipPlaneFragment",
+       Hb = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/682.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/682.js#L17)

```diff
-   56836: (ss, Cs, ts) => {
+   57767: (bb, Lb, Qb) => {
```

#### 5. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L21-L23` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/682.js#L21-L23) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/682.js#L21-L23)

```diff
-     var ks = ts(43442);
-     const os = "clipPlaneVertexDeclaration",
-       Es = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "clipPlaneFragmentDeclaration",
+       Hb = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/682.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/682.js#L30)

```diff
-   56927: (ss, Cs, ts) => {
+   57819: (bb, Lb, Qb) => {
```

#### 7. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/682.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/682.js#L32)

```diff
-       e: () => Ps
+       d: () => Sb
```

#### 8. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L34-L36` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/682.js#L34-L36) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/682.js#L34-L36)

```diff
-     var ks = ts(43442);
-     const os = "fogVertex",
-       Es = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     var Yb = Qb(44028);
+     const Vb = "fogFragment",
+       Hb = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
```

#### 9. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/682.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/682.js#L43)

```diff
-   56844: (ss, Cs, ts) => {
+   57772: (bb, Lb, Qb) => {
```

#### 10. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L47-L49` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/682.js#L47-L49) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/682.js#L47-L49)

```diff
-     var ks = ts(43442);
-     const os = "fogVertexDeclaration",
-       Es = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     var Yb = Qb(44028);
+     const Vb = "fogFragmentDeclaration",
+       Hb = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L56` → after: `L56-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L56-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/682.js#L56-L95) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/682.js#L56)

```diff
-   56868: (ss, Cs, ts) => {
+   57519: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "helperFunctions",
+       Hb = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   57748: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Sb
+ ... (24 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L60` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/682.js#L99) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/682.js#L60)

```diff
-     var ks = ts(43442);
+     var Yb = Qb(44028);
```

#### 13. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L69` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/682.js#L108) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/682.js#L69)

```diff
-   56941: (ss, Cs, ts) => {
+   57817: (bb, Lb, Qb) => {
```

#### 14. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L71` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/682.js#L110) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/682.js#L71)

```diff
-       c: () => Ps
+       e: () => Sb
```

#### 15. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L73-L75` → after: `L112-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L112-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/682.js#L112-L114) · [Before (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/682.js#L73-L75)

```diff
-     var ks = ts(43442);
-     const os = "logDepthVertex",
-       Es = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
+     var Yb = Qb(44028);
+     const Vb = "logDepthFragment",
+       Hb = "#ifdef LOGARITHMICDEPTH\ngl_FragDepthEXT=log2(vFragmentDepth)*logarithmicDepthConstant*0.5;\n#endif\n";
```

#### 16. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L82-L84` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/682.js#L121-L123) · [Before (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/682.js#L82-L84)

```diff
-   67227: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       skyVertexShader: () => qs
+   57694: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Sb
```

#### 17. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L86-L97` → after: `L125-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L125-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/682.js#L125-L142) · [Before (L86-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/682.js#L86-L97)

```diff
-     var ks = ts(43442),
-       os = ts(56868),
-       Es = ts(56836),
-       Ps = ts(56844),
-       Os = ts(56922),
-       zs = ts(56941),
-       hs = ts(56927);
-     const ps = "skyVertexShader",
-       xs = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvary … [truncated]
-     ks.e.ShadersStore[ps] || (ks.e.ShadersStore[ps] = xs);
-     const Ds = [os.c, Es.d, Ps.b, Os.e, zs.c, hs.e];
-     for (const fs of Ds) ks.e.IncludesShadersStore[fs.name] || (ks.e.IncludesShadersStore[fs.name] = fs.shader);
+     var Yb = Qb(44028);
+     const Vb = "objectIdFunctions",
+       Hb = "highp vec4 encodeObjectId(highp float objectId) {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4(objectId/255.0,0.0,0.0,1.0);\n#else\nhighp float id=floor(objectId);highp vec3 encodedId=vec3(\nfloor(mod(id,16777216.0)/65536.0),\nfloor(mod(id,65536.0)/256.0),\nmod(id,256.0) … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   57696: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Sb
+     });
+     var Yb = Qb(44028);
+     Qb(57694);
+     const Vb = "prePassDeclaration",
+ ... (2 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/683.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/683.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052)

#### 1. `bundles/bloxd.io/chunks/js/683.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/683.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/683.js#L4)

```diff
-   57051: (ss, Cs, ts) => {
+   57779: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/683.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/683.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/683.js#L6)

```diff
-       e: () => Ps
+       b: () => Sb
```

#### 3. `bundles/bloxd.io/chunks/js/683.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/683.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/683.js#L8-L10)

```diff
-     var ks = ts(43442);
-     const os = "bumpFragment",
-       Es = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "clipPlaneFragment",
+       Hb = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/683.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/683.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/683.js#L17)

```diff
-   57037: (ss, Cs, ts) => {
+   57767: (bb, Lb, Qb) => {
```

#### 5. `bundles/bloxd.io/chunks/js/683.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/683.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/683.js#L19)

```diff
-       b: () => Ps
+       d: () => Sb
```

#### 6. `bundles/bloxd.io/chunks/js/683.js` (Changed code · before: `L21-L24` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/683.js#L21-L23) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/683.js#L21-L24)

```diff
-     var ks = ts(43442);
-     ts(57e3);
-     const os = "bumpFragmentFunctions",
-       Es = "#if defined(BUMP)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)\n#endif\n#if defined(DETAIL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)\n#endif\n#if defined(BUMP … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "clipPlaneFragmentDeclaration",
+       Hb = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/683.js` (Changed code · before: `L31` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/683.js#L30) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/683.js#L31)

```diff
-   57034: (ss, Cs, ts) => {
+   57819: (bb, Lb, Qb) => {
```

#### 8. `bundles/bloxd.io/chunks/js/683.js` (Changed code · before: `L35-L37` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/683.js#L34-L36) · [Before (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/683.js#L35-L37)

```diff
-     var ks = ts(43442);
-     const os = "bumpFragmentMainFunctions",
-       Es = "#ifndef TEXRD_DEFINED\n#define TEXRD(s,uv) texture2D(s,uv)\n#define TEXRD_DEFINED\n#endif\n#if defined(BUMP) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(DETAIL)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#ifdef OBJECTSPACE … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "fogFragment",
+       Hb = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
```

#### 9. `bundles/bloxd.io/chunks/js/683.js` (Changed code · before: `L44` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/683.js#L43) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/683.js#L44)

```diff
-   56988: (ss, Cs, ts) => {
+   57772: (bb, Lb, Qb) => {
```

#### 10. `bundles/bloxd.io/chunks/js/683.js` (Changed code · before: `L48-L50` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/683.js#L47-L49) · [Before (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/683.js#L48-L50)

```diff
-     var ks = ts(43442);
-     const os = "clusteredLightingFunctions",
-       Es = "struct ClusteredLight {vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;vec4 vLightDirection;vec4 vLightFalloff;};\n#define inline\nClusteredLight getClusteredLight(sampler2D lightDataTexture,int index) {return ClusteredLight(\ntexelFetch(lightDataTexture,ivec2( … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "fogFragmentDeclaration",
+       Hb = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/683.js` (Changed code · before: `L57` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/683.js#L56) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/683.js#L57)

```diff
-   57055: (ss, Cs, ts) => {
+   57519: (bb, Lb, Qb) => {
```

#### 12. `bundles/bloxd.io/chunks/js/683.js` (Changed code · before: `L59` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/683.js#L58) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/683.js#L59)

```diff
-       b: () => Ps
+       d: () => Sb
```

#### 13. `bundles/bloxd.io/chunks/js/683.js` (Changed code · before: `L61-L63` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/683.js#L60-L62) · [Before (L61-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/683.js#L61-L63)

```diff
-     var ks = ts(43442);
-     const os = "decalFragment",
-       Es = "#ifdef DECAL\n#ifdef GAMMADECAL\ndecalColor.rgb=toLinearSpace(decalColor.rgb);\n#endif\n#ifdef DECAL_SMOOTHALPHA\ndecalColor.a*=decalColor.a;\n#endif\nsurfaceAlbedo.rgb=mix(surfaceAlbedo.rgb,decalColor.rgb,decalColor.a);\n#endif\n";
+     var Yb = Qb(44028);
+     const Vb = "helperFunctions",
+       Hb = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
```

#### 14. `bundles/bloxd.io/chunks/js/683.js` (Changed code · before: `L70` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/683.js#L69) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/683.js#L70)

```diff
-   57068: (ss, Cs, ts) => {
+   57596: (bb, Lb, Qb) => {
```

#### 15. `bundles/bloxd.io/chunks/js/683.js` (Changed code · before: `L72` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/683.js#L71) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/683.js#L72)

```diff
-       d: () => Ps
+       c: () => Sb
```

#### 16. `bundles/bloxd.io/chunks/js/683.js` (Changed code · before: `L74-L76` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a3b6936b6cec91a881897db99d63e593c7c0815b80995391cd932cce54f3b052) · [After (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/683.js#L73-L75) · [Before (L74-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/683.js#L74-L76)

```diff
-     var ks = ts(43442);
-     const os = "lightFragment",
-       Es = "#ifdef LIGHT{X}\n#if defined(SHADOWONLY) || defined(LIGHTMAP) && defined(LIGHTMAPEXCLUDED{X}) && defined(LIGHTMAPNOSPECULAR{X})\n#else\nvec4 diffuse{X}=light{X}.vLightDiffuse;\n#define CUSTOM_LIGHT{X}_COLOR \n#if defined(PBR) && defined(CLUSTLIGHT{X}) && defined(CLUST … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "logDepthDeclaration",
+       Hb = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/684.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/684.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe)

#### 1. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/684.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/684.js#L4)

```diff
-   57049: (ss, Cs, ts) => {
+   57519: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/684.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/684.js#L8-L10)

```diff
-     var ks = ts(43442);
-     const os = "clipPlaneFragment",
-       Es = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     var Yb = Qb(44028);
+     const Vb = "helperFunctions",
+       Hb = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
```

#### 3. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/684.js#L17-L19) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/684.js#L17-L19)

```diff
-   57041: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Ps
+   68183: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       rgbdDecodePixelShader: () => fb
```

#### 4. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L21-L66` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/684.js#L21-L24) · [Before (L21-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/684.js#L21-L66)

```diff
-     var ks = ts(43442);
-     const os = "clipPlaneFragmentDeclaration",
-       Es = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
-   },
-   57082: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "fogFragment",
-       Es = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
- ... (30 more removed lines; see GitHub link above)
+     var Yb = Qb(44028),
+       Vb = Qb(57519);
+     const Hb = "rgbdDecodePixelShader",
+       Sb = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
```

#### 5. `bundles/bloxd.io/chunks/js/684.js` (Changed code · before: `L68` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552feR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c3bcbf554aa82e62340a9b421671396faee1dd06d4b7be718fd2be7227a552fe) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/684.js#L26) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/684.js#L68)

```diff
-     const ps = [os.e, Es.d, Ps.d, Os.d];
+     const rb = [Vb.d];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/685.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/685.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d)

#### 1. `bundles/bloxd.io/chunks/js/685.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/685.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/685.js#L4)

```diff
-   57225: (ss, Cs, ts) => {
+   57519: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/685.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/685.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/685.js#L6)

```diff
-       b: () => Ps
+       d: () => Sb
```

#### 3. `bundles/bloxd.io/chunks/js/685.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/685.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/685.js#L8-L11)

```diff
-     var ks = ts(43442);
-     const os = "bumpVertex",
-       Es = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvar tbnNormal: vec3f=normalize(normalUpdated);var tbnTangent: vec3f=normalize(tangentUpdated.xyz);var tbnBitangent: vec3f=cross(tbnNorma … [truncated]
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
+     var Yb = Qb(44028);
+     const Vb = "helperFunctions",
+       Hb = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
```

#### 4. `bundles/bloxd.io/chunks/js/685.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040dR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/685.js#L17-L19) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/685.js#L17-L19)

```diff
-   57141: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Ps
+   68197: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       rgbdEncodePixelShader: () => fb
```

#### 5. `bundles/bloxd.io/chunks/js/685.js` (Changed code · before: `L21-L120` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040dR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-54cfb69588620163eb95adc63048b25438b5f807deaed31c1b98c9dc4eb1040d) · [After (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/685.js#L21-L27) · [Before (L21-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/685.js#L21-L120)

```diff
-     var ks = ts(43442);
-     const os = "bumpVertexDeclaration",
-       Es = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying vTBN0: vec3f;varying vTBN1: vec3f;varying vTBN2: vec3f;\n#endif\n#endif\n";
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
-   },
-   57102: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Ps
-     });
-     var ks = ts(43442);
-     ts(57095), ts(57097);
-     const os = "defaultUboDeclaration",
- ... (84 more removed lines; see GitHub link above)
+     var Yb = Qb(44028),
+       Vb = Qb(57519);
+     const Hb = "rgbdEncodePixelShader",
+       Sb = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
+     Yb.e.ShadersStore[Hb] || (Yb.e.ShadersStore[Hb] = Sb);
+     const rb = [Vb.d];
+     for (const mb of rb) Yb.e.IncludesShadersStore[mb.name] || (Yb.e.IncludesShadersStore[mb.name] = mb.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/686.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/686.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4a)

#### 1. `bundles/bloxd.io/chunks/js/686.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/686.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/686.js#L4)

```diff
-   57131: (ss, Cs, ts) => {
+   57615: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/686.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/686.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/686.js#L6)

```diff
-       b: () => Ps
+       c: () => Sb
```

#### 3. `bundles/bloxd.io/chunks/js/686.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4a) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/686.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/686.js#L8-L11)

```diff
-     var ks = ts(43442);
-     const os = "instancesDeclaration",
-       Es = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
+     var Yb = Qb(44028);
+     const Vb = "bakedVertexAnimation",
+       Hb = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
```

#### 4. `bundles/bloxd.io/chunks/js/686.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4aR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4a) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/686.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/686.js#L17)

```diff
-   57197: (ss, Cs, ts) => {
+   57528: (bb, Lb, Qb) => {
```

#### 5. `bundles/bloxd.io/chunks/js/686.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4aR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4a) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/686.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/686.js#L19)

```diff
-       b: () => Ps
+       d: () => Sb
```

#### 6. `bundles/bloxd.io/chunks/js/686.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4a) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/686.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/686.js#L21-L24)

```diff
-     var ks = ts(43442);
-     const os = "instancesVertex",
-       Es = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nvar finalPreviousWorld=m … [truncated]
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
+     var Yb = Qb(44028);
+     const Vb = "bakedVertexAnimationDeclaration",
+       Hb = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
```

#### 7. `bundles/bloxd.io/chunks/js/686.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4aR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4a) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/686.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/686.js#L30)

```diff
-   57097: (ss, Cs, ts) => {
+   57526: (bb, Lb, Qb) => {
```

#### 8. `bundles/bloxd.io/chunks/js/686.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4aR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4a) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/686.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/686.js#L32)

```diff
-       d: () => Ps
+       c: () => Sb
```

#### 9. `bundles/bloxd.io/chunks/js/686.js` (Changed code · before: `L34-L37` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4aR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4a) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/686.js#L34-L37) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/686.js#L34-L37)

```diff
-     var ks = ts(43442);
-     const os = "meshUboDeclaration",
-       Es = "struct Mesh {world : mat4x4<f32>,\nvisibility : f32,};var<uniform> mesh : Mesh;\n#define WORLD_UBO\n";
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
+     var Yb = Qb(44028);
+     const Vb = "bonesDeclaration",
+       Hb = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
```

#### 10. `bundles/bloxd.io/chunks/js/686.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4aR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4a) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/686.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/686.js#L43)

```diff
-   57095: (ss, Cs, ts) => {
+   57611: (bb, Lb, Qb) => {
```

#### 11. `bundles/bloxd.io/chunks/js/686.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4aR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4a) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/686.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/686.js#L45)

```diff
-       c: () => Ps
+       e: () => Sb
```

#### 12. `bundles/bloxd.io/chunks/js/686.js` (Changed code · before: `L47-L50` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4aR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4a) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/686.js#L47-L50) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/686.js#L47-L50)

```diff
-     var ks = ts(43442);
-     const os = "sceneUboDeclaration",
-       Es = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
+     var Yb = Qb(44028);
+     const Vb = "bonesVertex",
+       Hb = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
```

#### 13. `bundles/bloxd.io/chunks/js/686.js` (Changed code · before: `L56` → after: `L56-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4aR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4a) · [After (L56-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/686.js#L56-L147) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/686.js#L56)

```diff
-   67759: (ss, Cs, ts) => {
+   57650: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "clipPlaneVertex",
+       Hb = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   57573: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Sb
+ ... (76 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/686.js` (Changed code · before: `L58` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4aR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4a) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/686.js#L149) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/686.js#L58)

```diff
-       greasedLineVertexShaderWGSL: () => xs
+       colorVertexShader: () => ab
```

#### 15. `bundles/bloxd.io/chunks/js/686.js` (Changed code · before: `L60-L69` → after: `L151-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4aR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-945bae06ee162af4146e298f47fd978f3e4a0c331b10b358e35cd2bbf6e78c4a) · [After (L151-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/686.js#L151-L167) · [Before (L60-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/686.js#L60-L69)

```diff
-     var ks = ts(43442),
-       os = ts(57131),
-       Es = ts(57095),
-       Ps = ts(57097),
-       Os = ts(57197);
-     const zs = "greasedLineVertexShader",
-       hs = "#include<instancesDeclaration>\n#include<sceneUboDeclaration>\n#include<meshUboDeclaration>\nattribute grl_widths: f32;\n#ifdef GREASED_LINE_USE_OFFSETS\nattribute grl_offsets: vec3f; \n#endif\nattribute grl_colorPointers: f32;attribute position: vec3f;varying grlCoun … [truncated]
-     ks.e.ShadersStoreWGSL[zs] || (ks.e.ShadersStoreWGSL[zs] = hs);
-     const ps = [os.b, Es.c, Ps.d, Os.b];
-     for (const Ds of ps) ks.e.IncludesShadersStoreWGSL[Ds.name] || (ks.e.IncludesShadersStoreWGSL[Ds.name] = Ds.shader);
+     var Yb = Qb(44028),
+       Vb = Qb(57526),
+       Hb = Qb(57528),
+       Sb = Qb(57573),
+       rb = Qb(57576),
+       fb = Qb(57535),
+       mb = Qb(57608),
+       Ab = Qb(57611),
+       Fb = Qb(57615),
+       wb = Qb(57650),
+       Xb = Qb(57658),
+       Gb = Qb(57670);
+     const Tb = "colorVertexShader",
+       kb = "attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#ifdef FOG\nuniform mat4 view;\n#endif\n#include<i … [truncated]
+     Yb.e.ShadersStore[Tb] || (Yb.e.ShadersStore[Tb] = kb);
+     const ib = [Vb.c, Hb.d, Sb.d, rb.e, fb.c, mb.b, Ab.e, Fb.c, wb.c, Xb.c, Gb.b];
+ ... (1 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/687.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/687.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e)

#### 1. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/687.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/687.js#L4)

```diff
-   57102: (ss, Cs, ts) => {
+   57535: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/687.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/687.js#L6)

```diff
-       e: () => Ps
+       c: () => Sb
```

#### 3. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L8-L12` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/687.js#L8-L11) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/687.js#L8-L12)

```diff
-     var ks = ts(43442);
-     ts(57095), ts(57097);
-     const os = "defaultUboDeclaration",
-       Es = "uniform diffuseLeftColor: vec4f;uniform diffuseRightColor: vec4f;uniform opacityParts: vec4f;uniform reflectionLeftColor: vec4f;uniform reflectionRightColor: vec4f;uniform refractionLeftColor: vec4f;uniform refractionRightColor: vec4f;uniform emissiveLeftColor: vec4f; … [truncated]
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
+     var Yb = Qb(44028);
+     const Vb = "instancesDeclaration",
+       Hb = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
```

#### 4. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L18` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/687.js#L17) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/687.js#L18)

```diff
-   57115: (ss, Cs, ts) => {
+   57608: (bb, Lb, Qb) => {
```

#### 5. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L20` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/687.js#L19) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/687.js#L20)

```diff
-       d: () => Ps
+       b: () => Sb
```

#### 6. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L22-L25` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/687.js#L21-L24) · [Before (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/687.js#L22-L25)

```diff
-     var ks = ts(43442);
-     const os = "helperFunctions",
-       Es = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
+     var Yb = Qb(44028);
+     const Vb = "instancesVertex",
+       Hb = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
```

#### 7. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L31-L33` → after: `L30-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/687.js#L30-L32) · [Before (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/687.js#L31-L33)

```diff
-   57095: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Ps
+   68673: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       greasedLineVertexShader: () => mb
```

#### 8. `bundles/bloxd.io/chunks/js/687.js` (Changed code · before: `L35-L112` → after: `L34-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52eR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5dabb9a3a2c77e330d497ecfd37cf60a7187ecac3ff5c30e454963d9598bf52e) · [After (L34-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/687.js#L34-L41) · [Before (L35-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/687.js#L35-L112)

```diff
-     var ks = ts(43442);
-     const os = "sceneUboDeclaration",
-       Es = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
-   },
-   57251: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       defaultPixelShaderWGSL: () => sC
-     });
-     var ks = ts(43442),
-       os = ts(57095),
-       Es = ts(57097),
- ... (62 more removed lines; see GitHub link above)
+     var Yb = Qb(44028),
+       Vb = Qb(57535),
+       Hb = Qb(57608);
+     const Sb = "greasedLineVertexShader",
+       rb = "precision highp float;\n#include<instancesDeclaration>\nattribute float grl_widths;\n#ifdef GREASED_LINE_USE_OFFSETS\nattribute vec3 grl_offsets;\n#endif\nattribute float grl_colorPointers;attribute vec3 position;uniform mat4 viewProjection;uniform mat4 projection;var … [truncated]
+     Yb.e.ShadersStore[Sb] || (Yb.e.ShadersStore[Sb] = rb);
+     const fb = [Vb.c, Hb.b];
+     for (const Ab of fb) Yb.e.IncludesShadersStore[Ab.name] || (Yb.e.IncludesShadersStore[Ab.name] = Ab.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/688.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/688.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee)

#### 1. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/688.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/688.js#L4)

```diff
-   57115: (ss, Cs, ts) => {
+   57643: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/688.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/688.js#L6)

```diff
-       d: () => Ps
+       c: () => Sb
```

#### 3. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/688.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/688.js#L8-L11)

```diff
-     var ks = ts(43442);
-     const os = "helperFunctions",
-       Es = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
+     var Yb = Qb(44028);
+     const Vb = "bumpVertex",
+       Hb = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
```

#### 4. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/688.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/688.js#L17)

```diff
-   67516: (ss, Cs, ts) => {
+   57564: (bb, Lb, Qb) => {
```

#### 5. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/688.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/688.js#L19)

```diff
-       d: () => Ps
+       b: () => Sb
```

#### 6. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/688.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/688.js#L21-L24)

```diff
-     var ks = ts(43442);
-     const os = "pbrBRDFFunctions",
-       Es = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
+     var Yb = Qb(44028);
+     const Vb = "bumpVertexDeclaration",
+       Hb = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
```

#### 7. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L30` → after: `L30-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L30-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/688.js#L30-L43) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/688.js#L30)

```diff
-   57095: (ss, Cs, ts) => {
+   68308: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Sb
+     });
+     var Yb = Qb(44028);
+     const Vb = "harmonicsFunctions",
+       Hb = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   68304: (bb, Lb, Qb) => {
```

#### 8. `bundles/bloxd.io/chunks/js/688.js` (Changed code · before: `L34-L37` → after: `L47-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eeeR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2a9b2e032236359931612a0d6ed259e62182440f1a2388d10134639c3c204eee) · [After (L47-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/688.js#L47-L122) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/688.js#L34-L37)

```diff
-     var ks = ts(43442);
-     const os = "sceneUboDeclaration",
-       Es = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
+     var Yb = Qb(44028);
+     const Vb = "pbrBRDFFunctions",
+       Hb = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
+     }
+   },
+   68295: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Sb
+     });
+     var Yb = Qb(44028);
+     Qb(57494), Qb(57502);
+     const Vb = "pbrUboDeclaration",
+ ... (60 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/689.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/689.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a)

#### 1. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/689.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/689.js#L4)

```diff
-   57202: (ss, Cs, ts) => {
+   57650: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/689.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/689.js#L6)

```diff
-       d: () => Ps
+       c: () => Sb
```

#### 3. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/689.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/689.js#L8-L11)

```diff
-     var ks = ts(43442);
-     const os = "bakedVertexAnimation",
-       Es = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
+     var Yb = Qb(44028);
+     const Vb = "clipPlaneVertex",
+       Hb = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
```

#### 4. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/689.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/689.js#L17)

```diff
-   57126: (ss, Cs, ts) => {
+   57573: (bb, Lb, Qb) => {
```

#### 5. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/689.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/689.js#L19)

```diff
-       b: () => Ps
+       d: () => Sb
```

#### 6. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/689.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/689.js#L21-L24)

```diff
-     var ks = ts(43442);
-     const os = "bakedVertexAnimationDeclaration",
-       Es = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
+     var Yb = Qb(44028);
+     const Vb = "clipPlaneVertexDeclaration",
+       Hb = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
```

#### 7. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/689.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/689.js#L30)

```diff
-   57121: (ss, Cs, ts) => {
+   57658: (bb, Lb, Qb) => {
```

#### 8. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/689.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/689.js#L32)

```diff
-       b: () => Ps
+       c: () => Sb
```

#### 9. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L34-L37` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/689.js#L34-L37) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/689.js#L34-L37)

```diff
-     var ks = ts(43442);
-     const os = "bonesDeclaration",
-       Es = "#if NUM_BONE_INFLUENCERS>0\n#ifndef USE_VERTEX_PULLING\nattribute matricesIndices : vec4f;attribute matricesWeights : vec4f;\n#if NUM_BONE_INFLUENCERS>4\nattribute matricesIndicesExtra : vec4f;attribute matricesWeightsExtra : vec4f;\n#endif\n#endif\n#ifndef BAKED_VERT … [truncated]
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
+     var Yb = Qb(44028);
+     const Vb = "fogVertex",
+       Hb = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
```

#### 10. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/689.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/689.js#L43)

```diff
-   57199: (ss, Cs, ts) => {
+   57576: (bb, Lb, Qb) => {
```

#### 11. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/689.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/689.js#L45)

```diff
-       c: () => Ps
+       e: () => Sb
```

#### 12. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L47-L50` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/689.js#L47-L50) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/689.js#L47-L50)

```diff
-     var ks = ts(43442);
-     const os = "bonesVertex",
-       Es = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nvar influence : mat4x4<f32>;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,vertexInputs.matricesIndices[0])*vertexInputs.matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluenc … [truncated]
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
+     var Yb = Qb(44028);
+     const Vb = "fogVertexDeclaration",
+       Hb = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
```

#### 13. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/689.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/689.js#L56)

```diff
-   57225: (ss, Cs, ts) => {
+   57596: (bb, Lb, Qb) => {
```

#### 14. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/689.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/689.js#L58)

```diff
-       b: () => Ps
+       c: () => Sb
```

#### 15. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L60-L63` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/689.js#L60-L63) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/689.js#L60-L63)

```diff
-     var ks = ts(43442);
-     const os = "bumpVertex",
-       Es = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvar tbnNormal: vec3f=normalize(normalUpdated);var tbnTangent: vec3f=normalize(tangentUpdated.xyz);var tbnBitangent: vec3f=cross(tbnNorma … [truncated]
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
+     var Yb = Qb(44028);
+     const Vb = "logDepthDeclaration",
+       Hb = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
```

#### 16. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/689.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/689.js#L69)

```diff
-   57230: (ss, Cs, ts) => {
+   57676: (bb, Lb, Qb) => {
```

#### 17. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/689.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/689.js#L71)

```diff
-       b: () => Ps
+       d: () => Sb
```

#### 18. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L73-L76` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/689.js#L73-L76) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/689.js#L73-L76)

```diff
-     var ks = ts(43442);
-     const os = "clipPlaneVertex",
-       Es = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
+     var Yb = Qb(44028);
+     const Vb = "logDepthVertex",
+       Hb = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
```

#### 19. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L82-L84` → after: `L82-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/689.js#L82-L84) · [Before (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/689.js#L82-L84)

```diff
-   57146: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Ps
+   68112: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       particlesVertexShader: () => Xb
```

#### 20. `bundles/bloxd.io/chunks/js/689.js` (Changed code · before: `L86-L223` → after: `L86-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01aR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9d10ea7bcadb2ecc0a5029f129ab782cf5bf3462e665a5399f5eaaa38d36c01a) · [After (L86-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/689.js#L86-L97) · [Before (L86-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/689.js#L86-L223)

```diff
-     var ks = ts(43442);
-     const os = "clipPlaneVertexDeclaration",
-       Es = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
-   },
-   67525: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "harmonicsFunctions",
-       Es = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nfn computeEnvironmentIrradiance(normal: vec3f)->vec3f {return uniforms.vSphericalL00\n+ uniforms.vSphericalL1_1*(normal.y)\n+ uniforms.vSphericalL10*(normal.z)\n+ uniforms.vSphericalL11*(normal.x)\n+ un … [truncated]
- ... (122 more removed lines; see GitHub link above)
+     var Yb = Qb(44028),
+       Vb = Qb(57573),
+       Hb = Qb(57576),
+       Sb = Qb(57596),
+       rb = Qb(57650),
+       fb = Qb(57658),
+       mb = Qb(57676);
+     const Ab = "particlesVertexShader",
+       Fb = "attribute vec3 position;attribute vec4 color;attribute float angle;attribute vec2 size;\n#ifdef ANIMATESHEET\nattribute float cellIndex;\n#endif\n#ifndef BILLBOARD\nattribute vec3 direction;\n#endif\n#ifdef BILLBOARDSTRETCHED\nattribute vec3 direction;\n#endif\n#ifdef … [truncated]
+     Yb.e.ShadersStore[Ab] || (Yb.e.ShadersStore[Ab] = Fb);
+     const wb = [Vb.d, Hb.e, Sb.c, rb.c, fb.c, mb.d];
+     for (const Gb of wb) Yb.e.IncludesShadersStore[Gb.name] || (Yb.e.IncludesShadersStore[Gb.name] = Gb.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/690.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/690.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421)

#### 1. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/690.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/690.js#L4)

```diff
-   57202: (ss, Cs, ts) => {
+   57650: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/690.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/690.js#L6)

```diff
-       d: () => Ps
+       c: () => Sb
```

#### 3. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/690.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/690.js#L8-L11)

```diff
-     var ks = ts(43442);
-     const os = "bakedVertexAnimation",
-       Es = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
+     var Yb = Qb(44028);
+     const Vb = "clipPlaneVertex",
+       Hb = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
```

#### 4. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/690.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/690.js#L17)

```diff
-   57126: (ss, Cs, ts) => {
+   57573: (bb, Lb, Qb) => {
```

#### 5. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/690.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/690.js#L19)

```diff
-       b: () => Ps
+       d: () => Sb
```

#### 6. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/690.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/690.js#L21-L24)

```diff
-     var ks = ts(43442);
-     const os = "bakedVertexAnimationDeclaration",
-       Es = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
-     ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
+     var Yb = Qb(44028);
+     const Vb = "clipPlaneVertexDeclaration",
+       Hb = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
```

#### 7. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/690.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/690.js#L30)

```diff
-   57121: (ss, Cs, ts) => {
+   57658: (bb, Lb, Qb) => {
```

#### 8. `bundles/bloxd.io/chunks/js/690.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-87542b2f174b36593b2e8ee90c636ff5f066d21887ee5edb430c04a3513ad421) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/690.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/690.js#L32)

```diff
-       b: () => Ps
+       c: () => Sb
```
