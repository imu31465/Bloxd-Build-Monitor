# Changed — Bundle Modifications Report (Part 025 / 073)

- **Updated at**: `2026-12-11T01:40 JST`
- **Part**: `25 / 73` (**377** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 024](part-024.md) · [Part 026 →](part-026.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/677.js` (usu52f.2792ba6c → u5xdw.1043d2f9 · continued)

- **File**: `bundles/bloxd.io/chunks/js/677.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f)

#### 1. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L4-L2020` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/677.js#L4-L5) · [Before (L4-L2020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/677.js#L4-L2020)

```diff
-   57712: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       b: () => Ms
-     });
-     var us = Gs(41119),
-       ns = Gs(41092),
-       cs = Gs(44985),
-       Es = Gs(44662),
-       Ks = Gs(44436),
-       bs = Gs(42727),
-       os = Gs(44646),
-       Zs = Gs(44673),
-       Us = Gs(41101),
-       Ps = Gs(44398),
-       xs = Gs(44614),
-       qs = Gs(44713);
- ... (2001 more removed lines; see GitHub link above)
+   66413: rr => {
+     rr.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC8AAAACCAYAAADIFYVEAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAC3SURBVBiVY5w8f8F/STExBi0NTYZNB84yEAOWTHzM8P3DFoY/8VUMmQrvGdbMfMfAxsfD4BfJxuD65QLD47mrGO59+sXgoK3CsCsog0G4vZRBlIOFYV3tZwYfB1+G9ds3M … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/678.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/678.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f)

#### 1. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L4-L172` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/678.js#L4-L5) · [Before (L4-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/678.js#L4-L172)

```diff
-   57733: (ss, ws, Gs) => {
-     Gs.r(ws), Gs.d(ws, {
-       _HDRTextureLoader: () => Zs
-     });
-     var us = Gs(41092);
-     class ns {
-       static ConvertPanoramaToCubemap(ss, ws, Gs, us) {
-         let ns, cs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           Es = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         if (!ss) throw "ConvertPanoramaToCubemap: input cannot be null";
-         if (ss.length != ws * Gs * 3) {
-           if (ss.length != ws * Gs * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
-           ns = 4
-         } else ns = 3;
-         return {
-           front: this.CreateCubemapTexture(us, this.FACE_FRONT, ss, ws, Gs, cs, Es, ns),
- ... (153 more removed lines; see GitHub link above)
+   66419: rr => {
+     rr.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACkSURBVDiNY2RgYGDY3a71nwEKXCuvMaLz/9+Kh/MZGBgYGNUWMv44rIwixmF7l5GJgYqAhYGBgeHVy78oguj8/z9fEWUY9V1G0Ebd7YzoYhy2dzHEiDIMWwRgtZQYw4gFL … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/679.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/679.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72)

#### 1. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L4-L458` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/679.js#L4-L5) · [Before (L4-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/679.js#L4-L458)

```diff
-   57736: (ss, ws, Gs) => {
-     Gs.r(ws), Gs.d(ws, {
-       _KTXTextureLoader: () => qs
-     });
-     var us = Gs(42727);
-     class ns {
-       constructor(ss, ws) {
-         if (this.data = ss, this.isInvalid = !1, !ns.IsValid(ss)) return this.isInvalid = !0, void us.c.Error("texture missing KTX identifier");
-         const Gs = Uint32Array.BYTES_PER_ELEMENT,
-           cs = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * Gs),
-           Es = 67305985 === cs.getUint32(0, !0);
-         return this.glType = cs.getUint32(1 * Gs, Es), this.glTypeSize = cs.getUint32(2 * Gs, Es), this.glFormat = cs.getUint32(3 * Gs, Es), this.glInternalFormat = cs.getUint32(4 * Gs, Es), this.glBaseInternalFormat = cs.getUint32(5 * Gs, Es), this.pixelWidth = cs.getUint32(6 *  … [truncated]
-       }
-       uploadLevels(ss, ws) {
-         switch (this.loadType) {
-           case ns.COMPRESSED_2D:
- ... (439 more removed lines; see GitHub link above)
+   66422: rr => {
+     rr.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGHSURBVGiB7ZgxasNAEEX/yAMRBELKNKlMypQpBTmOL+BT5AI5TsB9mpRBlZuUxhCQC7NuLLMkLiT9L2cIemDkBXs0s39mdlj7/nxJILh+WFqzmlM2yqqW2PDZ1ytjQ0ZZ1 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/680.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/680.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79)

#### 1. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/680.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/680.js#L4)

```diff
-   57753: (ss, ws, Gs) => {
+   66439: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/680.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/680.js#L6)

```diff
-       _TGATextureLoader: () => Ks
+       particlesPixelShader: () => Lr
```

#### 3. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L8-L86` → after: `L8-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/680.js#L8-L22) · [Before (L8-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/680.js#L8-L86)

```diff
-     var us = Gs(42727);
- 
-     function ns(ss) {
-       let ws = 0;
-       return {
-         id_length: ss[ws++],
-         colormap_type: ss[ws++],
-         image_type: ss[ws++],
-         colormap_index: ss[ws++] | ss[ws++] << 8,
-         colormap_length: ss[ws++] | ss[ws++] << 8,
-         colormap_size: ss[ws++],
-         origin: [ss[ws++] | ss[ws++] << 8, ss[ws++] | ss[ws++] << 8],
-         width: ss[ws++] | ss[ws++] << 8,
-         height: ss[ws++] | ss[ws++] << 8,
-         pixel_size: ss[ws++],
-         flags: ss[17]
- ... (63 more removed lines; see GitHub link above)
+     var mr = or(41233),
+       xr = or(53964),
+       Vr = or(53966),
+       Zr = or(53983),
+       dr = or(53968),
+       Rr = or(53911),
+       gr = or(53871),
+       Xr = or(53977),
+       nr = or(53986),
+       Sr = or(53993),
+       Er = or(54002),
+       Br = or(54006);
+     const Nr = "geometryRenderingFragment",
+       Ur = "#ifdef PREPASS\n#if SCENE_MRT_COUNT>0\nfloat geometryCoverage=geometryColor.a>0.4 ? 1.0 : 0.0;\n#ifdef PREPASS_COLOR\nWRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_COLOR_INDEX,geometryColor);\n#endif\n#ifdef PREPASS_POSITION\nWRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_POSITION_I … [truncated]
+     mr.b.IncludesShadersStore[Nr] || (mr.b.IncludesShadersStore[Nr] = Ur);
```

#### 4. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L88-L99` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/680.js#L24-L25) · [Before (L88-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/680.js#L88-L99)

```diff
-       GetTGAHeader: ns,
-       UploadContent: cs,
-       _getImageData8bits: function(ss, ws, Gs, us, ns, cs, Es, Ks, bs) {
-         const os = Gs,
-           Zs = ws,
-           Us = ss.width,
-           Ps = ss.height;
-         let xs, qs, ks, Qs = 0;
-         const Ms = new Uint8Array(Us * Ps * 4);
-         for (ks = us; ks !== cs; ks += ns)
-           for (qs = Es; qs !== bs; qs += Ks, Qs++) xs = os[Qs], Ms[4 * (qs + Us * ks) + 3] = 255, Ms[4 * (qs + Us * ks) + 2] = Zs[3 * xs + 0], Ms[4 * (qs + Us * ks) + 1] = Zs[3 * xs + 1], Ms[4 * (qs + Us * ks) + 0] = Zs[3 * xs + 2];
-         return Ms
+         name: Nr,
+         shader: Ur
```

#### 5. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L101-L171` → after: `L27-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L27-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/680.js#L27-L34) · [Before (L101-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/680.js#L101-L171)

```diff
-       _getImageData16bits: function(ss, ws, Gs, us, ns, cs, Es, Ks, bs) {
-         const os = Gs,
-           Zs = ss.width,
-           Us = ss.height;
-         let Ps, xs, qs, ks = 0;
-         const Qs = new Uint8Array(Zs * Us * 4);
-         for (qs = us; qs !== cs; qs += ns)
-           for (xs = Es; xs !== bs; xs += Ks, ks += 2) {
-             Ps = os[ks + 0] + (os[ks + 1] << 8);
-             const ss = 255 * ((31744 & Ps) >> 10) / 31 | 0,
-               ws = 255 * ((992 & Ps) >> 5) / 31 | 0,
-               Gs = 255 * (31 & Ps) / 31 | 0;
-             Qs[4 * (xs + Zs * qs) + 0] = ss, Qs[4 * (xs + Zs * qs) + 1] = ws, Qs[4 * (xs + Zs * qs) + 2] = Gs, Qs[4 * (xs + Zs * qs) + 3] = 32768 & Ps ? 0 : 255
-           }
-         return Qs
-       },
- ... (55 more removed lines; see GitHub link above)
+       Dr = "particlesPixelShader",
+       pr = "#ifdef LOGARITHMICDEPTH\n#extension GL_EXT_frag_depth : enable\n#endif\nvarying vec2 vUV;varying vec4 vColor;uniform vec4 textureMask;uniform sampler2D diffuseSampler;\n#ifdef PREPASS\nuniform float geometryZeroAlphaDiscard;\n#ifdef PREPASS_POSITION\nvarying vec3 vGeo … [truncated]
+     mr.b.ShadersStore[Dr] || (mr.b.ShadersStore[Dr] = pr);
+     const Kr = [xr.b, Vr.e, Zr.c, dr.d, Rr.b, gr.e, Xr.c, nr.e, Sr.e, Er.b, Br.d, zr];
+     for (const lr of Kr) mr.b.IncludesShadersStore[lr.name] || (mr.b.IncludesShadersStore[lr.name] = lr.shader);
+     const Lr = {
+       name: Dr,
+       shader: pr
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/97.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/97.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8)

#### 1. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L4` → after: `L4-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/97.js#L4-L19) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/97.js#L4)

```diff
-   41044: (ss, ws, Gs) => {
+   11849: (rr, Wr) => {
+     Wr.c = function(rr) {
+       for (var Wr = [], or = 0; or < rr.length; or++) {
+         var mr = rr[or];
+         if (2 !== mr.length || 3 !== mr[0].length || 3 !== mr[1].length) throw new Error("Subvoxel boxes must contain two three-dimensional bounds");
+         for (var xr = 0; xr < 3; xr++) {
+           var Vr = mr[0][xr],
+             Zr = mr[1][xr];
+           if (!Number.isInteger(Vr) || !Number.isInteger(Zr) || Vr < 0 || Zr > 8 || Vr >= Zr) throw new Error("Subvoxel bounds must be integers satisfying 0 <= start < end <= 8");
+           Wr[6 * or + xr] = Vr / 8, Wr[6 * or + xr + 3] = Zr / 8
+         }
+       }
+       return Wr
+     }
+   },
+   11920: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L7` → after: `L27-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L27-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/97.js#L27-L33) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/97.js#L7)

```diff
-       h: () => ns
+       i: () => xr,
+       k: () => Ur,
+       o: () => Rr,
+       s: () => zr,
+       u: () => dr,
+       w: () => Zr,
+       z: () => Vr
```

#### 3. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L9-L10` → after: `L35-L16554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L35-L16554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/97.js#L35-L16554) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/97.js#L9-L10)

```diff
-     const us = ["Boat", "Obsidian Boat", "Hovercraft", "Yellow Kart", "White Kart", "Red Kart", "Purple Kart", "Pink Kart", "Orange Kart", "Magenta Kart", "Lime Kart", "Light Gray Kart", "Light Blue Kart", "Green Kart", "Gray Kart", "Cyan Kart", "Brown Kart", "Blue Kart", "Black  … [truncated]
-       ns = 51 == Gs.j ? ["canAutoStep", "speedMultiplier"] : null
+     const mr = 52 == or.j ? ["Conveyor Belt", "Splitter", "Sorting Gate", "Belt Loader", "Fast Belt", "Belt Lift", "Belt Drop", "Belt Tunnel", "Express Belt", "Fast Loader"] : null,
+       xr = .002,
+       Vr = 2,
+       Zr = 3,
+       dr = .5,
+       Rr = 200;
+ 
+     function gr(rr, Wr, or) {
+       let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xr;
+       return Math.max(0, Math.min((or - rr) * mr, Wr))
+     }
+ 
+     function Xr(rr, Wr, or) {
+       let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xr;
+       const Vr = [];
+       let Zr = Wr;
+ ... (16504 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/98.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/98.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1)

#### 1. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4-L253` → after: `L4-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/98.js#L4-L524) · [Before (L4-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/98.js#L4-L253)

```diff
-   41049: (ss, ws, Gs) => {
-     if (Gs.d(ws, {
-         d: () => bs,
-         g: () => ns,
-         i: () => Es,
-         m: () => cs,
-         n: () => gs,
-         p: () => Ms
-       }), 51 == Gs.j) var us = Gs(41055);
-     const ns = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
-       cs = ["Blade", "Guard", "Handle"],
-       Es = {
-         Wood: {
-           material: "Wood",
-           baseSword: "Wood Sword",
-           value: 1,
- ... (234 more removed lines; see GitHub link above)
+   37418: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => mr
+     });
+     const mr = {
+       "AK-47": {
+         gunType: "semi_automatic",
+         scopeType: "none",
+         muzzleFlashOffsetFromGun: [-5.5, -.25, 0],
+         muzzleFlashScale: 1.5,
+         autoFireWithMouse: !0,
+         fireRate: 600,
+         cadenceMs: 75,
+         equipDelay: 24,
+         damage: 20,
+         reloadTime: 2300,
+ ... (505 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L255-L340` → after: `L526-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L526-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/98.js#L526-L527) · [Before (L255-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/98.js#L255-L340)

```diff
-     }
-     const ms = new Map;
- 
-     function gs(ss) {
-       var ws;
-       let Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ks;
-       const us = "string" === typeof ss ? Cs(ss) : ss;
-       if (null === us) return null;
-       const ns = ls(us),
-         bs = Gs === ks ? ms.get(ns) : void 0;
-       if (void 0 !== bs) return bs;
-       const Qs = function(ss, ws) {
-         var Gs, us, ns, bs, ks, Qs, Ms, Cs, ms;
-         const {
-           blade: gs,
-           guard: zs,
- ... (70 more removed lines; see GitHub link above)
+     };
+     for (const xr of Object.values(mr)) xr.msPerRound = 60 / xr.fireRate * 1e3, xr.msPerRoundTouchScreen = void 0 !== xr.fireRateWithHeldTouch ? 60 / xr.fireRateWithHeldTouch * 1e3 : xr.msPerRound, xr.cadenceMs ??= xr.msPerRound, xr.altYVelocityInaccuracy ??= xr.yVelocityInaccura … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/99.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/99.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae)

#### 1. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L4` → after: `L4-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L4-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/99.js#L4-L27) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/99.js#L4)

```diff
-   41067: (ss, ws, Gs) => {
+   41133: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => xr
+     });
+     var mr = or(41141);
+ 
+     function xr() {
+       const rr = {},
+         Wr = (Wr, or) => {
+           rr[Wr] = {
+             type: "Item",
+             textureInfo: "off_roader",
+             heldItemGlb: or,
+             weight: 1,
+             heldItemScale: 1,
+             stackable: !1
+ ... (8 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L7-L8` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/99.js#L30-L31) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/99.js#L7-L8)

```diff
-       e: () => ns,
-       i: () => us,
+       g: () => Rr,
+       j: () => gr,
```

#### 3. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L10-L12` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/99.js#L33-L34) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/99.js#L10-L12)

```diff
-       n: () => Zs,
-       p: () => cs,
-       r: () => Es
+       o: () => dr,
+       s: () => Ur
```

#### 4. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L14-L15` → after: `L36-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/99.js#L36-L39) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/99.js#L14-L15)

```diff
-     const us = 51 == Gs.j ? [0, -.55, .15] : null,
-       ns = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];
+     var mr = or(423),
+       xr = or(691),
+       Vr = or(431);
+     const Zr = ["", "|meta|charging2", "|meta|charging3", "|meta|charging4"];
```

#### 5. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L17-L18` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/99.js#L41-L42) · [Before (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/99.js#L17-L18)

```diff
-     function cs(ss) {
-       return `Car Dash ${ss} Silhouette`
+     function dr(rr, Wr) {
+       return "" === Wr ? rr : `${rr} ${Wr}`
```

#### 6. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L21-L22` → after: `L45-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L45-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/99.js#L45-L50) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/99.js#L21-L22)

```diff
-     function Es(ss) {
-       return Ks(cs(ss))
+     function Rr(rr, Wr, or, xr) {
+       const Vr = rr.replace((0, mr.Xd)(Wr.material), (0, mr.Xd)(or));
+       if (Wr.kind === xr || "" === Wr.kind) return Vr;
+       const Zr = (0, mr.Xd)(Wr.kind);
+       if (!Vr.includes(Zr)) throw new Error(`Cannot name assets for "${dr(or,xr)}": "${Vr}" has no "${Zr}" to replace`);
+       return Vr.replace(Zr, (0, mr.Xd)(xr))
```

#### 7. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L26` → after: `L54-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L54-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/99.js#L54-L61) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/99.js#L26)

```diff
-       return `INTERNAL_MESH_Dash ${ss.replace(/^Car Dash /,"")}`
+       return rr.creativeKinds ? rr.creativeKinds.flatMap((Wr => rr.materials.map((rr => dr(rr, Wr))))) : rr.materials.flatMap((Wr => rr.kinds.filter((Wr => {
+         var or;
+         return !(null !== (or = rr.hiddenKinds) && void 0 !== or && or.includes(Wr))
+       })).map((rr => dr(Wr, rr)))))
+     }
+ 
+     function Xr(rr, Wr) {
+       return rr.flatMap((rr => rr.kinds.includes(Wr) ? rr.materials.map((rr => dr(rr, Wr))) : []))
```

#### 8. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28` → after: `L63-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L63-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/99.js#L63-L78) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/99.js#L28)

```diff
-     const bs = 5;
+     const nr = {
+       name: "diamondVariants",
+       materials: Vr.i,
+       kinds: Vr.f.map((rr => rr.trimStart())),
+       inheritsFrom: rr => ({
+         material: "Diamond",
+         kind: rr
+       }),
+       hiddenKinds: ["Crossbow Charged"],
+       creativeKinds: ["", "Fragment", "Pickaxe", "Axe", "Spade", "Hoe", "Sword", "Bow", "Crossbow", "Spear", "Dagger", "Club", "Mace", "Whip", "Boomerang", "Helmet", "Chestplate", "Gauntlets", "Leggings", "Boots"],
+       description: (rr, Wr) => {
+         if ("Fragment" === Wr) return {
+           translationKey: "Magmasteel" === rr ? "item:forgeFragmentDescription" : "item:elementalShardDescription"
+         }
+       }
+     };
```

#### 9. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31` → after: `L81-L9390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L81-L9390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/99.js#L81-L9390) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/99.js#L31)

```diff
-       return `Car Dash Driver ${ss}`
+       return {
+         translationKey: `item:${(0,mr.Td)(rr)}`
+       }
+     }
+     const Er = {
+         name: "decorativeArmour",
+         materials: Vr.c,
+         kinds: xr.c,
+         inheritsFrom: rr => ({
+           material: "Diamond",
+           kind: rr
+         }),
+         displayName: Sr
+       },
+       Br = {
+         name: "keys",
+ ... (9294 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35` → after: `L9394-L9665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR9394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L9394-L9665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/99.js#L9394-L9665) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/99.js#L35)

```diff
-       return Ks(os(ss))
+       return rr.split(" ")[0]
+     }
+     const lr = .0018;
+     let Qr = Object.values(Zr.g).reduce(((rr, Wr) => Math.max(rr, Wr.id)), 0) + 1;
+     for (const wr in Nr) Nr[wr].id = Qr, Nr[wr].name = wr, Nr[Qr] = Nr[wr], (0, xr.g)(Nr, Nr[wr]), ++Qr;
+     const Fr = {};
+     for (const wr in Nr) {
+       var ar;
+       const rr = Nr[wr];
+       Fr[wr] = null !== (ar = Fr[rr.id]) && void 0 !== ar ? ar : new Vr.h(rr)
+     }
+     const Cr = {},
+       Ar = [Zr.g, Fr].flatMap(Object.entries);
+     for (const [wr, Or] of Ar) Cr[wr] = Or, Cr[Or.id] = Or;
+     for (const wr of Xr.c) {
+       const rr = wr;
+ ... (256 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/babylon-backend.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/babylon-backend.js` (82 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d)

#### 1. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L4-L43` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L4) · [Before (L4-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L4-L43)

```diff
-   45563: (ss, ws, Gs) => {
-     Gs.r(ws), Gs.d(ws, {
-       CapeMaterialPlugin: () => ms,
-       HueTintMaterialPlugin: () => gs,
-       LifeformMaterialPlugin: () => rs,
-       OverlayMaterialPlugin: () => Ds
-     });
-     var us = Gs(45570),
-       ns = Gs(41991);
-     class cs extends((0, us.d)(ns.c)) {}(0, us.f)(ns.c, cs);
-     var Es = Gs(41297);
-     class Ks extends((0, us.d)(Es.e)) {}(0, us.f)(Es.e, Ks);
-     var bs = Gs(41839);
-     class os extends((0, us.d)(bs.e)) {}(0, us.f)(bs.e, os);
-     var Zs = Gs(41312),
-       Us = Gs(44775),
- ... (24 more removed lines; see GitHub link above)
+   63793: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L49-L62` → after: `L10-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L10-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L10-L67) · [Before (L49-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L49-L62)

```diff
-     var us = Gs(57436),
-       ns = (Gs(44488), Gs(45560), Gs(44991), Gs(57446)),
-       cs = Gs(41189),
-       Es = Gs(41090),
-       Ks = Gs(57459),
-       bs = Gs(57467),
-       os = Gs(41242),
-       Zs = (Gs(45570), Gs(57476)),
-       Us = Gs(57473),
-       Ps = Gs(42771),
-       xs = Gs(57485),
-       qs = Gs(44377),
-       ks = Gs(42757);
-     const Qs = "gpuParticles",
+     var mr = or(63797),
+       xr = (or(41361), or(43359), or(41844), or(63810)),
+       Vr = or(41782),
+       Zr = or(41790),
+       dr = or(63817),
+       Rr = or(63821),
+       gr = or(42596),
+       Xr = (or(43370), or(63841)),
+       nr = or(63831),
+       Sr = or(42545);
+     const Er = new Map([
+       [0, Sr.b.ALPHA_ONEONE],
+       [1, Sr.b.ALPHA_COMBINE],
+       [2, Sr.b.ALPHA_ADD],
+       [3, Sr.b.ALPHA_MULTIPLY],
+       [-1, Sr.b.ALPHA_SUBTRACT]
+ ... (42 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L64` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L69) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L64)

```diff
-       ls = ks.p,
+       Ar = Qr,
```

#### 4. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L68-L73` → after: `L73-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L73-L78) · [Before (L68-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L68-L73)

```diff
-       }, ((ns, cs) => `(${((ss,ws,Gs)=>0===ws?`${ss} < 1`:ws===Gs-1?`${ss} >= ${ws}`:`${ss} == ${ws}`)(ss,cs,ws)} ? ${Gs(cs)} : ${us})`)).join("\n\t\t+ "),
-       gs = (ss, ws, Gs) => `vec4 ${ss}(int i) {\n\treturn ${ms("i",Gs,(ss=>`gpuParticleSystem[${ws+ss}]`),"vec4(0.0)")};\n}\n`,
-       rs = `\n${gs("colorPositionsAt",Cs(ls.colorPositions),ks.e/4)}\n${gs("color1At",Cs(ls.color1),ks.e)}\n${gs("color2At",Cs(ls.color2),ks.e)}\n${gs("velocityAt",Cs(ls.Vq),ks.e)}\n${gs("remapStopAt",Cs(ls.remap),ks.e)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${ms("j",4,(s … [truncated]
-       Ds = (ss, ws, Gs, us) => ss ? `${Gs}(${us})` : `gpuParticleSystem[${ws} + ${us}]`,
-       ys = ss => `gpuParticleSystem[${ss>>2}].${"xyzw"[3&ss]}`,
-       Fs = ss => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${ks.e}\n#define COLOR_POSITIONS ${Cs(ls.colorPositions)}\n#define COLOR1 ${Cs(ls.color1)}\n#define COLOR2 ${Cs(ls.color2)}\n#define VELOCITY ${Cs(ls.Vq)}\n#define R … [truncated]
+       }, ((xr, Vr) => `(${((rr,Wr,or)=>0===Wr?`${rr} < 1`:Wr===or-1?`${rr} >= ${Wr}`:`${rr} == ${Wr}`)(rr,Vr,Wr)} ? ${or(Vr)} : ${mr})`)).join("\n\t\t+ "),
+       Or = (rr, Wr, or) => `vec4 ${rr}(int i) {\n\treturn ${wr("i",or,(rr=>`gpuParticleSystem[${Wr+rr}]`),"vec4(0.0)")};\n}\n`,
+       kr = `\n${Or("colorPositionsAt",fr(Ar.colorPositions),4)}\n${Or("color1At",fr(Ar.color1),pr)}\n${Or("color2At",fr(Ar.color2),pr)}\n${Or("velocityAt",fr(Ar.nU),pr)}\n${Or("remapStopAt",fr(Ar.remap),pr)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${wr("j",4,(rr=>`v[${rr}]` … [truncated]
+       hr = (rr, Wr, or, mr) => rr ? `${or}(${mr})` : `gpuParticleSystem[${Wr} + ${mr}]`,
+       cr = rr => `gpuParticleSystem[${rr>>2}].${"xyzw"[3&rr]}`,
+       br = rr => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS 16\n#define COLOR_POSITIONS ${fr(Ar.colorPositions)}\n#define COLOR1 ${fr(Ar.color1)}\n#define COLOR2 ${fr(Ar.color2)}\n#define VELOCITY ${fr(Ar.nU)}\n#define REMAP  … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L75` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L80) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L75)

```diff
-     qs.e.ShadersStore[`${Qs}VertexShader`] = Fs(!1), qs.e.ShadersStore[`${Qs}PixelShader`] = zs, qs.e.ShadersStore[`${Ms}VertexShader`] = Fs(!0), qs.e.ShadersStore[`${Ms}PixelShader`] = zs;
+     Dr.b.ShadersStore[`${ar}VertexShader`] = br(!1), Dr.b.ShadersStore[`${ar}PixelShader`] = Gr, Dr.b.ShadersStore[`${Cr}VertexShader`] = br(!0), Dr.b.ShadersStore[`${Cr}PixelShader`] = Gr;
```

#### 6. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L78-L99` → after: `L83-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L83-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L83-L88) · [Before (L78-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L78-L99)

```diff
-     var es = Gs(42752),
-       Bs = Gs(57488);
-     class Hs extends es.b {
-       constructor(ss, ws, Gs, us) {
-         super(ss, ws, Gs), this.renderer = Gs, this.Zq = us, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(ks.j), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.ra … [truncated]
-           const {
-             engine: Gs
-           } = this, us = Gs._gl;
-           Gs._bindTextureDirectly(us.TEXTURE_2D, this.records, !0), Gs._unpackFlipY(!1);
-           const ns = this.ring.recordBits;
-           for (let cs = ss; cs < ws;) {
-             const ss = Math.floor(cs / ks.i),
-               Gs = Math.min(ws, (ss + 1) * ks.i);
-             us.texSubImage2D(us.TEXTURE_2D, 0, cs % ks.i * 4, ss, 4 * (Gs - cs), 1, us.RGBA_INTEGER, us.UNSIGNED_INT, ns, cs * ks.f), cs = Gs
-           }
-           Gs._bindTextureDirectly(us.TEXTURE_2D, null)
- ... (6 more removed lines; see GitHub link above)
+     var Ir = or(41396);
+     class vr {
+       constructor(rr) {
+         this.capacity = rr, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
+         const Wr = Math.max(1, rr);
+         this.records = new Float32Array(16 * Wr), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(Wr).fill(-1 / 0)
```

#### 7. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L101-L106` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L90-L91) · [Before (L101-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L101-L106)

```diff
-       animate() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.Zq.getAnimationRatio() || 1;
-         const ws = this.Zq.getFrameId();
-         if (ws === this.animatedFrame) return !1;
-         const Gs = super.animate(ss);
-         return Gs && (this.animatedFrame = ws, this.ring.takeUploads(this.uploadSlots)), Gs
+       restart() {
+         this.cursor = 0, this.highWater = 0
```

#### 8. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L108-L109` → after: `L93-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L93-L94) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L108-L109)

```diff
-       render() {
-         return this.renderer.render(this)
+       clear() {
+         this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
```

#### 9. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L111-L113` → after: `L96-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L96-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L96-L102) · [Before (L111-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L111-L113)

```diff
-       rebuild() {}
-       clone() {
-         return null
+       freeSlot(rr) {
+         const Wr = this.capacity;
+         for (let or = 0; or < Wr; or++) {
+           const or = this.cursor;
+           if (this.cursor = or + 1 === Wr ? 0 : or + 1, this.deaths[or] <= rr) return or
+         }
+         return -1
```

#### 10. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L115-L119` → after: `L104-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L104-L105) · [Before (L115-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L115-L119)

```diff
-       prepareDraw(ss) {
-         (0, Bs.g)(this, this.uniforms, this.uniformBits, ss);
-         for (const Gs of ks.n) this.uniforms[Gs] = this.uniformBits[Gs];
-         var ws;
-         (0, Bs.h)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (ws = this.ramp) || void 0 === ws || ws.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = Us.d.CreateRGBATexture(this.rampTexels.texels, ks.h, … [truncated]
+       written(rr, Wr) {
+         this.deaths[rr] = Wr, rr >= this.highWater && (this.highWater = rr + 1), this.uploadFrom < 0 ? (this.uploadFrom = rr, this.uploadTo = rr + 1) : rr >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, rr + 1) : this.wrapTo = Math.max(this.wrapT … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L121-L123` → after: `L107-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L107-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L107-L125) · [Before (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L121-L123)

```diff
-       releaseGl() {
-         var ss;
-         this.records.dispose(), null === (ss = this.ramp) || void 0 === ss || ss.dispose(), this.ramp = null
+       shiftTimes(rr) {
+         const Wr = this.records,
+           or = 16 * this.highWater;
+         for (let mr = Lr.time; mr < or; mr += 16) Wr[mr] -= rr;
+         this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
+       }
+       takeUploads(rr) {
+         this.uploadFrom >= 0 && (rr(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && rr(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
+       }
+       liveCount(rr) {
+         let Wr = 0;
+         for (let or = 0; or < this.highWater; or++) this.deaths[or] > rr && Wr++;
+         return Wr
+       }
+       drawCount() {
+         return this.highWater
+ ... (3 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L126` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L128-L129) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L126)

```diff
-     const Ts = "the context was lost before the programs linked";
+     var Mr = or(63828),
+       Jr = or(63838);
```

#### 13. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L128-L132` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L131-L132) · [Before (L128-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L128-L132)

```diff
-       constructor(ss, ws) {
-         this.Zq = ss, this.reportFailure = ws, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = Qs, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32A … [truncated]
-         const Gs = this.linkPair(Qs),
-           us = null !== Gs && Gs !== Ts ? this.linkPair(Ms) : Gs;
-         null === us && null !== Gs ? (console.warn(`GPU particles link their fallback here: ${Gs}`), this.reportFailure(Gs, !0)) : null !== us && this.fail(us === Ts ? Ts : null !== Gs && void 0 !== Gs ? Gs : us)
+       constructor() {
+         this.particleEmitterType = new Jr.d, this.texture = null, this.blendMode = 0, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .0 … [truncated]
```

#### 14. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L134-L138` → after: `L134-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L134-L136) · [Before (L134-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L134-L138)

```diff
-       j_(ss, ws) {
-         const Gs = ks.i * this.engine.getCaps().maxTextureSize;
-         ws > Gs && this.warnOnce(`capacity:${ss}`, `particle system ${ss} holds ${Gs} particles, not ${ws}: its records texture's limit`);
-         const us = new Hs(ss, Math.min(ws, Gs), this, this.Zq);
-         return this.Zq.addParticleSystem(us), us
+       get direction1() {
+         var rr;
+         return null !== (rr = Hr(this).direction1) && void 0 !== rr ? rr : Zr.l.Zero()
```

#### 15. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L140-L145` → after: `L138-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L138-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L138-L140) · [Before (L140-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L140-L145)

```diff
-       canDraw(ss) {
-         var ws, Gs;
-         if (this.failed || null === (ws = ss.texture) || void 0 === ws || null === (Gs = ws.mirror) || void 0 === Gs || !Gs.isReady()) return !1;
-         for (const us of (0, Ps.j)(ss.blendMode))
-           if (!this.effectFor(us).isReady()) return !1;
-         return !0
+       set direction1(rr) {
+         const Wr = Hr(this);
+         Wr.direction1 && (Wr.direction1 = rr)
```

#### 16. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L147-L148` → after: `L142-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L142-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L142-L144) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L147-L148)

```diff
-       disposeStopped(ss) {
-         this.Zq._toBeDisposed.push(ss)
+       get direction2() {
+         var rr;
+         return null !== (rr = Hr(this).direction2) && void 0 !== rr ? rr : Zr.l.Zero()
```

#### 17. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L150-L151` → after: `L146-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L146-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L146-L148) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L150-L151)

```diff
-       remove(ss) {
-         this.Zq.removeParticleSystem(ss), ss.releaseGl()
+       set direction2(rr) {
+         const Wr = Hr(this);
+         Wr.direction2 && (Wr.direction2 = rr)
```

#### 18. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L153` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L150) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L153)

```diff
-       render(ss) {
+       get minEmitBox() {
```

#### 19. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L155-L170` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L152) · [Before (L155-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L155-L170)

```diff
-         if (!ss.isReady() || !ss.hasLiveParticles()) return 0;
-         const {
-           engine: Gs,
-           Zq: us,
-           frame: ns
-         } = this;
-         ss.prepareDraw(this.warnOnce), ss.drawOffset(ns, 0), ns[3] = ss.drawTime();
-         const cs = ss.ring.drawStart(),
-           Es = ss.ring.drawCount(),
-           Ks = null !== (ws = ss.ramp) && void 0 !== ws ? ws : this.whiteRamp;
-         Gs.setState(!1);
-         for (const bs of (0, Ps.j)(ss.blendMode)) {
-           const ws = this.effectFor(bs);
-           Gs.enableEffect(ws), ws.setTexture("gpuParticleTexture", ss.texture.mirror), ws.setTexture("gpuParticleRampTexture", Ks), ws._bindTexture("gpuParticleRecords", ss.records), ws.setMatrix("gpuParticleView", us.getViewMatrix()), ws.setMatrix("gpuParticleProjection", us.get … [truncated]
-         }
-         return Gs.setAlphaMode(Zs.d.ALPHA_DISABLE), Es
+         return null !== (rr = Hr(this).minEmitBox) && void 0 !== rr ? rr : Zr.l.Zero()
```

#### 20. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L172-L178` → after: `L154-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L154-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L154-L156) · [Before (L172-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L172-L178)

```diff
-       linkPair(ss) {
-         this.shader = ss, this.pairFailure = null, this.linkingPair = !0;
-         try {
-           return this.effect = this.createEffect(ss, ""), this.multiplyEffect = this.createEffect(ss, "#define MULTIPLY_PASS"), this.awaitLink(this.effect), this.awaitLink(this.multiplyEffect), this.pairFailure
-         } finally {
-           this.linkingPair = !1
-         }
+       set minEmitBox(rr) {
+         const Wr = Hr(this);
+         Wr.minEmitBox && (Wr.minEmitBox = rr)
```

#### 21. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L180-L193` → after: `L158-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L158-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L158-L160) · [Before (L180-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L180-L193)

```diff
-       awaitLink(ss) {
-         const ws = ss.getPipelineContext(),
-           Gs = this.gl();
-         Gs && null === this.pairFailure && (!ws || ws.isParallelCompiled && !ws.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : ws.isParallelCompiled && ws.pro … [truncated]
-           if (ss.isContextLost()) return Ts;
-           for (const [us, ns] of [
-               ["VERTEX SHADER", ws.vertexShader],
-               ["FRAGMENT SHADER", ws.fragmentShader]
-             ]) {
-             const ws = ns && !ss.getShaderParameter(ns, ss.COMPILE_STATUS) ? ss.getShaderInfoLog(ns) : null;
-             if (ws) return `${us} ${ws}`
-           }
-           return ss.getProgramInfoLog(Gs) || "a program did not link"
-         }(Gs, ws, ws.program))))
+       get maxEmitBox() {
+         var rr;
+         return null !== (rr = Hr(this).maxEmitBox) && void 0 !== rr ? rr : Zr.l.Zero()
```

#### 22. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L195-L196` → after: `L162-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L162-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L162-L164) · [Before (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L195-L196)

```diff
-       gl() {
-         return this.engine._gl
+       set maxEmitBox(rr) {
+         const Wr = Hr(this);
+         Wr.maxEmitBox && (Wr.maxEmitBox = rr)
```

#### 23. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L198-L199` → after: `L166-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L166-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L166-L168) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L198-L199)

```diff
-       effectFor(ss) {
-         return ss === Ps.c ? this.multiplyEffect : this.effect
+       createBoxEmitter(rr, Wr, or, mr) {
+         const xr = new Jr.d;
+         return this.particleEmitterType = xr, xr.direction1 = rr, xr.direction2 = Wr, xr.minEmitBox = or, xr.maxEmitBox = mr, xr
```

#### 24. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L201-L208` → after: `L170-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L170-L171) · [Before (L201-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L201-L208)

```diff
-       createEffect(ss, ws) {
-         return this.engine.createEffect(ss, [], Os, Is, ws, void 0, void 0, ((ws, Gs) => {
-           var us;
-           ss === this.shader && this.programFailed(null !== (us = this.gl()) && void 0 !== us && us.isContextLost() ? Ts : function(ss) {
-             const ws = ss.split("\n    at ")[0];
-             return /^\S*@\S*:\d+:\d+/.test(ws) ? "a program failed, its log not in this browser's stack" : ws.replace(/^Error: /, "")
-           }(Gs))
-         }))
+       addColorGradient(rr, Wr, or) {
+         return this.colorGradients ??= [], this.colorGradients.push(new Mr.d(rr, Wr, or)), this.colorGradients.sort(ur), this
```

#### 25. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L210-L211` → after: `L173-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L173-L174) · [Before (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L210-L211)

```diff
-       programFailed(ss) {
-         this.linkingPair ? this.pairFailure ??= ss : this.fail(ss)
+       removeColorGradient(rr) {
+         return Tr(this.colorGradients, rr), this
```

#### 26. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L213-L217` → after: `L176-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L176-L177) · [Before (L213-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L213-L217)

```diff
-       fail(ss) {
-         if (!this.failed) {
-           this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${ss}`), this.reportFailure(ss, !1);
-           for (const ss of this.Zq.xI.slice()) ss instanceof Hs && ss.disposeOnStop && ss.dispose()
-         }
+       getColorGradients() {
+         return this.colorGradients
```

#### 27. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L219-L226` → after: `L179-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L179-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L179-L198) · [Before (L219-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L219-L226)

```diff
-     }
-     var Ss = Gs(44346);
-     class ts extends Ss.d {
-       createEffect() {
-         const ss = super.createEffect(...arguments);
-         return Ws(ss), Rs.has(ss) || (Rs.add(ss), ss.onCompileObservable.add((() => {
-           Ws(ss)
-         }))), ss
+       addVelocityGradient(rr, Wr, or) {
+         return this.velocityGradients ??= [], this.velocityGradients.push(new Mr.i(rr, Wr, or)), this.velocityGradients.sort(ur), this
+       }
+       getVelocityGradients() {
+         return this.velocityGradients
+       }
+       addColorRemapGradient(rr, Wr, or) {
+         return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new Mr.i(rr, Wr, or)), this.colorRemapGradients.sort(ur), this
+       }
+       getColorRemapGradients() {
+         return this.colorRemapGradients
+       }
+       addRampGradient(rr, Wr) {
+         return this.rampGradients ??= [], this.rampGradients.push(new Mr.g(rr, Wr)), this.rampGradients.sort(ur), this
+       }
+       removeRampGradient(rr) {
+ ... (4 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L232` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L203) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L232)

```diff
-       ss._vertexSourceCodeBeforeMigration = "", ss._fragmentSourceCodeBeforeMigration = ""
+       return rr.particleEmitterType
```

#### 29. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L252-L261` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L206-L207) · [Before (L252-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L252-L261)

```diff
-     function Ew(ss) {
-       if (ss.visibility < 1 || !ss.isVisible || !ss.isEnabled() || ss.metadata[nw.f] || !ss.isReady()) return !0;
-       const ws = ss.JI;
-       if (!ws || 0 === ws.length) return !0;
-       for (let Gs = 0; Gs < ws.length; Gs++) {
-         const us = ws[Gs],
-           ns = us.sx();
-         if (!ns || !ns.isReadyForSubMesh(ss, us, !1)) return !0
-       }
-       return !1
+     function ur(rr, Wr) {
+       return rr.gradient < Wr.gradient ? -1 : rr.gradient > Wr.gradient ? 1 : 0
```

#### 30. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L263-L267` → after: `L209-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L209-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L209-L219) · [Before (L263-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L263-L267)

```diff
-     class Jw {
-       constructor(ss, ws) {
-         this.YZ = ss, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, ws.onBeforeActiveMeshesEvaluationObservable.add((() => {
-           this.armed = !0
-         }))
+ 
+     function Tr(rr, Wr) {
+       const or = rr ? rr.findIndex((rr => rr.gradient === Wr)) : -1;
+       or >= 0 && rr.splice(or, 1)
+     }
+     class Yr extends qr {
+       constructor(rr, Wr, or) {
+         super(), this.name = rr, this.host = or, this.onDispose = sr, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = Zr.l.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1  … [truncated]
+           position: new Zr.l,
+           direction: new Zr.l
+         }, this.ring = new vr(Wr)
```

#### 31. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L269-L284` → after: `L221-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L221-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L221-L222) · [Before (L269-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L269-L284)

```diff
-       Io(ss) {
-         var ws;
-         const Gs = this.armed;
-         if (this.armed = !1, this.vis = null, !Gs) return !1;
-         this.culled = 0;
-         const {
-           YZ: us
-         } = this, ns = null === (ws = us.mF) || void 0 === ws ? void 0 : ws.visibility;
-         if (!ns || !ss || us.Vo.Mx) return !1;
-         if (!(us.Xo.Kbs[0] >= uw.d)) return !1;
-         const cs = ss.getProjectionMatrix().m;
-         if (0 !== cs[15]) return !1;
-         const Es = us.KU,
-           Ks = ss.globalPosition,
-           bs = this.eye;
-         return bs[0] = Ks.x + Es[0], bs[1] = Ks.y + Es[1], bs[2] = Ks.z + Es[2], !!ns.eyeClear(bs[0], bs[1], bs[2], ss.minZ, cs, us.Xo) && (this.vis = ns, this.passable.clear(), this.count = 0, !0)
+       get emitter() {
+         return this.emitterValue
```

#### 32. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L286-L292` → after: `L224-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L224-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L224-L228) · [Before (L286-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L286-L292)

```diff
-       see(ss, ws) {
-         const Gs = this.count++;
-         if (Gs === this.cellSlots.length) {
-           const ss = new Int32Array(2 * Gs);
-           ss.set(this.cellSlots), this.cellSlots = ss
-         }
-         this.cellSlots[Gs] = ws, this.meshes[Gs] = ss
+       set emitter(rr) {
+         var Wr;
+         null === (Wr = this.emitterDisposed) || void 0 === Wr || Wr.remove(), this.emitterDisposed = null, this.emitterValue = rr, rr && yr(rr) && (this.emitterDisposed = rr.k_.add((() => {
+           this.emitterDisposed = null, this.dispose()
+         })))
```

#### 33. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L294-L295` → after: `L230-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L230-L231) · [Before (L294-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L294-L295)

```diff
-       seeThrough(ss) {
-         this.passable.add(ss)
+       start() {
+         this.started = !0, this.stopped = !1
```

#### 34. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L297` → after: `L233-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L233-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L233-L293) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L297)

```diff
-       finish(ss, ws) {
+       stop() {
+         this.stopped = !0, this.endIfSpent()
+       }
+       isStarted() {
+         return this.started
+       }
+       isStopping() {
+         return this.stopped && this.alive
+       }
+       isEmitting() {
+         return this.started && !this.stopped
+       }
+       isReady() {
+         return !this.wE && null !== this.emitterValue && this.host.canDraw(this)
+       }
+       dispose() {
+ ... (45 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L299-L307` → after: `L295-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L295-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L295-L302) · [Before (L299-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L299-L307)

```diff
-           vis: Gs,
-           eye: us,
-           meshes: ns,
-           count: cs,
-           cellSlots: Es
-         } = this, {
-           Xo: Ks
-         } = this.YZ, [bs, os] = Ks.Kbs, Zs = null !== Gs && Gs.update(us[0], us[1], us[2], Ks.Oo, bs, os, this.passable);
-         let Us = 0;
+           position: Vr,
+           direction: dr
+         } = this.spawned, Rr = this.spawned, gr = this.ring, Xr = this.liveUntil <= this.time;
+         Xr && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, gr.restart());
+         const {
+           records: nr,
+           recordBits: Sr
+         } = gr, Er = Lr, Br = null === (Wr = this.getColorGradients()) || void 0 === Wr ? void 0 : Wr[0], Nr = Br ? Br.color1 : this.color1, Ur = Br ? null !== (or = Br.color2) && void 0 !== or ? or : Br.color1 : this.color2;
```

#### 36. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L309-L317` → after: `L304-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L304-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L304-L316) · [Before (L309-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L309-L317)

```diff
-           const us = ns[Ps];
-           if (Zs) {
-             const ss = 3 * Es[Ps];
-             if (ss >= 0 && !Gs.isDrawn(ws[ss], ws[ss + 1], ws[ss + 2])) {
-               Us++;
-               continue
-             }
-           }
-           is.e.prototype.push.call(ss, us)
+           const rr = gr.freeSlot(this.time);
+           if (rr < 0) break;
+           const Wr = (0, Ir.q)(this.minLifeTime, this.maxLifeTime),
+             or = (0, Ir.q)(this.minEmitPower, this.maxEmitPower);
+           this.particleEmitterType.startPositionFunction(xr, Vr, Rr, !1), this.particleEmitterType.startDirectionFunction(xr, dr, Rr, !1, this.inverseEmitterMatrix), 0 === or ? dr.set(0, 0, 0) : dr.scaleInPlace(or);
+           const mr = (0, Ir.q)(this.minSize, this.maxSize);
+           Xr && 0 === Zr && (this.anchor[0] = Vr.x, this.anchor[1] = Vr.y, this.anchor[2] = Vr.z);
+           const Br = 16 * rr;
+           nr[Br + Er.position] = Vr.x - this.anchor[0] - this.shift[0], nr[Br + Er.position + 1] = Vr.y - this.anchor[1] - this.shift[1], nr[Br + Er.position + 2] = Vr.z - this.anchor[2] - this.shift[2], nr[Br + Er.time] = this.time - this.epoch, nr[Br + Er.direction] = dr.x, nr[ … [truncated]
+           const zr = Math.random();
+           nr[Br + Er.colour] = Nr.r + (Ur.r - Nr.r) * zr, nr[Br + Er.colour + 1] = Nr.g + (Ur.g - Nr.g) * zr, nr[Br + Er.colour + 2] = Nr.b + (Ur.b - Nr.b) * zr, nr[Br + Er.colour + 3] = Nr.a + (Ur.a - Nr.a) * zr;
+           const Dr = this.time + Wr;
+           Dr > this.liveUntil && (this.liveUntil = Dr), gr.written(rr, Dr)
```

#### 37. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L331-L332` → after: `L321-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L321-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L321-L324) · [Before (L331-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L331-L332)

```diff
-     function qw() {
-       return Pw
+     function sr() {}
+ 
+     function yr(rr) {
+       return void 0 !== rr.position
```

#### 38. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L335-L336` → after: `L327-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L327-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L327-L345) · [Before (L335-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L335-L336)

```diff
-     function kw() {
-       Pw = Pw >= 1073741823 ? 1 : Pw + 1
+     function ir(rr, Wr, or, mr) {
+       const xr = Qr;
+       Wr.fill(0), rr.gravity.toArray(Wr, xr.gravity), rr.colorDead.toArray(Wr, xr.colorDead), or[xr.ramp] = rr.useRampGradients ? 1 : 0;
+       const Vr = rr.getColorGradients(),
+         Zr = oW(rr, Vr, "colour", mr);
+       or[xr.colorCount] = Zr;
+       for (let Sr = 0; Sr < Zr; Sr++) {
+         var dr;
+         const rr = Vr[mW(Vr, Sr)];
+         Wr[xr.colorPositions + Sr] = rr.gradient, rr.color1.toArray(Wr, xr.color1 + 4 * Sr), (null !== (dr = rr.color2) && void 0 !== dr ? dr : rr.color1).toArray(Wr, xr.color2 + 4 * Sr)
+       }
+       const Rr = rr.getVelocityGradients(),
+         gr = oW(rr, Rr, "nU", mr);
+       or[xr.velocityCount] = gr;
+       for (let Sr = 0; Sr < gr; Sr++) ZW(Wr, xr.nU + 4 * Sr, Rr[mW(Rr, Sr)]);
+       const Xr = rr.useRampGradients ? rr.getColorRemapGradients() : null,
+ ... (3 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L339-L346` → after: `L349-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L349-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L349-L354) · [Before (L339-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L339-L346)

```diff
-     function Qw(ss) {
-       const ws = ss.metadata;
-       if (!ws || !0 !== ws[ww.t]) return;
-       const Gs = ws[ww.y],
-         us = null === Gs || void 0 === Gs ? void 0 : Gs._noaStamps;
-       if (!Gs || !us) return;
-       const ns = Gs.entries.indexOf(ss);
-       ns >= 0 && (us[ns] = 0)
+     function jr(rr, Wr) {
+       return rW(rr, Pr), !VW(Pr, Wr.key) && (Wr.key.length = 0, Wr.key.push(...Pr), Wr.key.length > 0 && function(rr, Wr) {
+         for (let or = 0; or < Kr; or++) Mr.j.GetCurrentGradient(or / Kr, rr, ((rr, Wr, or) => {
+           Vr.d.LerpToRef(rr.color, Wr.color, or, WW)
+         })), Wr[4 * or] = 255 * WW.r, Wr[4 * or + 1] = 255 * WW.g, Wr[4 * or + 2] = 255 * WW.b, Wr[4 * or + 3] = 255
+       }(rr.getRampGradients(), Wr.texels), !0)
```

#### 40. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L349-L357` → after: `L357-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L357-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L357-L362) · [Before (L349-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L349-L357)

```diff
-     function Mw(ss) {
-       const ws = ss.JI;
-       for (let Gs = 0; Gs < ws.length; Gs++) {
-         const ss = ws[Gs].sx();
-         if (ss && !ss.isFrozen) return !1
-       }
-       for (let Gs = 0; Gs < ws.length; Gs++) {
-         const ss = ws[Gs].sx();
-         ss && xw.add(ss)
+     function rW(rr, Wr) {
+       Wr.length = 0;
+       const or = rr.useRampGradients ? rr.getRampGradients() : null;
+       if (null !== or && void 0 !== or && or.length) {
+         Wr.push(or.length);
+         for (const rr of or) Wr.push(rr.gradient, rr.color.r, rr.color.g, rr.color.b)
```

#### 41. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L361-L362` → after: `L365-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L365-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L365-L369) · [Before (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L361-L362)

```diff
-     let lw = !1;
-     const Cw = new WeakSet;
+     const WW = new Vr.d;
+ 
+     function oW(rr, Wr, or, mr) {
+       return Wr ? Wr.length > pr ? (mr(`particleStops:${or}`, `GPU particles use the first 2 and last 14 of more than 16 ${or} gradient stops (${rr.name})`), pr) : Wr.length : 0
+     }
```

#### 42. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L365-L367` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L372) · [Before (L365-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L365-L367)

```diff
-       const Gs = ss[ws];
-       if ("function" !== typeof Gs) throw new Error(`terrainDrawState: Babylon has no ${ws} to hook`);
-       return Gs
+       return Wr < 2 || rr.length <= pr ? Wr : rr.length - pr + Wr
```

#### 43. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L370-L404` → after: `L377-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L377-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L377-L402) · [Before (L370-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L370-L404)

```diff
-     function gw(ss, ws, Gs, us, ns) {
-       const cs = Gs.Xo.Oo,
-         Es = new Map;
-       let Ks = 0;
-       const bs = new Jw(Gs, ss),
-         os = new Kw.c(cs, ss.NP());
-       ! function(ss) {
-         if (Cw.has(ss) || (Cw.add(ss), ss.onContextLostObservable.add(kw), ss.fP.add(kw)), lw) return;
-         lw = !0;
-         const ws = ow.e.prototype,
-           Gs = mw(ws, "_markSubMeshesAsDirty");
-         Object.assign(ws, {
-           _markSubMeshesAsDirty(ss) {
-             Gs.call(this, ss), Qw(this)
-           }
-         });
- ... (19 more removed lines; see GitHub link above)
+     function VW(rr, Wr) {
+       if (rr.length !== Wr.length) return !1;
+       for (let or = 0; or < rr.length; or++)
+         if (rr[or] !== Wr[or]) return !1;
+       return !0
+     }
+ 
+     function ZW(rr, Wr, or) {
+       var mr;
+       rr[Wr] = or.gradient, rr[Wr + 1] = or.factor1, rr[Wr + 2] = null !== (mr = or.factor2) && void 0 !== mr ? mr : or.factor1
+     }
+     class dW extends Yr {
+       constructor(rr, Wr, or, mr) {
+         super(rr, Wr, or), this.renderer = or, this.xx = mr, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(284), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.ram … [truncated]
+           key: [],
+           texels: new Uint8Array(1024)
+ ... (10 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L406-L443` → after: `L404-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L404-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L404-L444) · [Before (L406-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L406-L443)

```diff
-         })
-       }(ss.NP());
-       let Zs = new Float64Array(384),
-         Us = new Int32Array(64),
-         Ps = new Uint8Array(64),
-         xs = new Float64Array(64),
-         qs = new Int32Array(192),
-         ks = 0;
-       const Qs = [],
-         Ms = new Float64Array(24),
-         ls = () => {
-           const ss = Qs.pop();
-           return void 0 !== ss ? (Us[ss] = 0, ss) : (ks === Us.length && (Zs = rw(Zs, new Float64Array(2 * Zs.length)), Us = rw(Us, new Int32Array(2 * Us.length)), Ps = rw(Ps, new Uint8Array(2 * Ps.length)), xs = rw(xs, new Float64Array(2 * xs.length)), qs = rw(qs, new Int32Array … [truncated]
-         },
-         Cs = ss => {
-           const ws = 6 * ss._noaSlot,
- ... (22 more removed lines; see GitHub link above)
+           or._bindTextureDirectly(mr.TEXTURE_2D, null)
+         }, this.id = rr;
+         const xr = mr.pD();
+         this.engine = xr;
+         const Vr = Math.max(1, Wr),
+           Zr = Math.min(Vr, lr);
+         this.records = xr.createRawTexture(null, 4 * Zr, Math.ceil(Vr / Zr), Xr.e.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, Xr.e.TEXTURE_NEAREST_SAMPLINGMODE, null, Xr.e.TEXTURETYPE_UNSIGNED_INTEGER)
+       }
+       animate() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.xx.getAnimationRatio() || 1;
+         const Wr = this.xx.getFrameId();
+         if (Wr === this.animatedFrame) return !1;
+         const or = super.animate(rr);
+         return or && (this.animatedFrame = Wr, this.ring.takeUploads(this.uploadSlots)), or
+       }
+       render() {
+ ... (25 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L445-L486` → after: `L446-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L446-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L446-L485) · [Before (L445-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L445-L486)

```diff
-           const os = qw(),
-             xs = Es && !1;
-           ns.length > 0 && function(ss, ws) {
-             for (let Gs = 0; Gs < 6; Gs++) {
-               const us = ss[Gs],
-                 ns = us.normal;
-               ws[4 * Gs] = ns.x, ws[4 * Gs + 1] = ns.y, ws[4 * Gs + 2] = ns.z, ws[4 * Gs + 3] = us.d
-             }
-           }(us, Ms);
-           const ks = Zs,
-             Qs = Us,
-             ls = Ps;
-           for (let ss = 0; ss < ns.length; ss++) {
-             const ws = ns[ss];
-             if (!Gw.e.IsInFrustum(ws.kbs, us)) continue;
-             const Zs = ws.entries;
- ... (26 more removed lines; see GitHub link above)
+         }(), this.engine = rr.pD(), this.whiteRamp = nr.d.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, rr, !1, !1, Xr.e.TEXTURE_NEAREST_SAMPLINGMODE);
+         const or = this.linkPair(ar),
+           mr = null !== or && or !== RW ? this.linkPair(Cr) : or;
+         null === mr && null !== or ? (console.warn(`GPU particles link their fallback here: ${or}`), this.reportFailure(or, !0)) : null !== mr && this.fail(mr === RW ? RW : null !== or && void 0 !== or ? or : mr)
+       }
+       E1(rr, Wr) {
+         const or = lr * this.engine.getCaps().maxTextureSize;
+         Wr > or && this.warnOnce(`capacity:${rr}`, `particle system ${rr} holds ${or} particles, not ${Wr}: its records texture's limit`);
+         const mr = new dW(rr, Math.min(Wr, or), this, this.xx);
+         return this.xx.addParticleSystem(mr), mr
+       }
+       canDraw(rr) {
+         var Wr, or;
+         if (this.failed || null === (Wr = rr.texture) || void 0 === Wr || null === (or = Wr.mirror) || void 0 === or || !or.isReady()) return !1;
+         for (const mr of zr(rr.blendMode))
+           if (!this.effectFor(mr).isReady()) return !1;
+ ... (24 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L488-L533` → after: `L487-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L487-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L487-L507) · [Before (L488-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L488-L533)

```diff
-         return ns(us, Gs), us
-       }, {
-         Qbs: () => bs.culled,
-         xJs: (ss, ws) => {
-           const ns = Math.floor(ws[0] / cs),
-             Ks = Math.floor(ws[1] / cs),
-             bs = Math.floor(ws[2] / cs),
-             os = `${ns}|${Ks}|${bs}`;
-           let Zs = Es.get(os);
-           if (!Zs) {
-             const ss = [0, 0, 0];
-             Gs.ccs([ns * cs - 1, Ks * cs - 1, bs * cs - 1], null, ss), Zs = Object.assign(us(ss, cs + 2), {
-               Mbs: os,
-               lbs: 0,
-               _selectionId: 0,
-               _inFrustum: !1,
- ... (30 more removed lines; see GitHub link above)
+         return or.setAlphaMode(Xr.e.ALPHA_DISABLE), Zr
+       }
+       linkPair(rr) {
+         this.shader = rr, this.pairFailure = null, this.linkingPair = !0;
+         try {
+           return this.effect = this.createEffect(rr, ""), this.multiplyEffect = this.createEffect(rr, "#define MULTIPLY_PASS"), this.awaitLink(this.effect), this.awaitLink(this.multiplyEffect), this.pairFailure
+         } finally {
+           this.linkingPair = !1
+         }
+       }
+       awaitLink(rr) {
+         const Wr = rr.getPipelineContext(),
+           or = this.gl();
+         or && null === this.pairFailure && (!Wr || Wr.isParallelCompiled && !Wr.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : Wr.isParallelCompiled && Wr.pro … [truncated]
+           if (rr.isContextLost()) return RW;
+           for (const [mr, xr] of [
+ ... (5 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L539-L540` → after: `L548-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L548-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L548-L549) · [Before (L539-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L539-L540)

```diff
-     function rw(ss, ws) {
-       return ws.set(ss), ws
+     function EW(rr) {
+       rr._vertexSourceCodeBeforeMigration = "", rr._fragmentSourceCodeBeforeMigration = ""
```

#### 48. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L543-L550` → after: `L571-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L571-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L571-L575) · [Before (L543-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L543-L550)

```diff
-     function Dw(ss, ws, Gs) {
-       const us = ss[ws],
-         ns = ss[ws + 1],
-         cs = ss[ws + 2],
-         Es = ss[ws + 3],
-         Ks = ss[ws + 4],
-         bs = ss[ws + 5];
-       for (let os = 0; os < 24; os += 4) {
+     function OW(rr) {
+       if (rr.visibility < 1 || !rr.isVisible || !rr.isEnabled() || rr.metadata[wW] || !rr.isReady()) return !0;
+       const Wr = rr.Xw;
+       if (!Wr || 0 === Wr.length) return !0;
+       for (let or = 0; or < Wr.length; or++) {
```

#### 49. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L552-L554` → after: `L577-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L577-L578) · [Before (L552-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L552-L554)

```diff
-           ws = Gs[os + 1],
-           Zs = Gs[os + 2];
-         if (!(ss * (ss >= 0 ? Es : us) + ws * (ws >= 0 ? Ks : ns) + Zs * (Zs >= 0 ? bs : cs) + Gs[os + 3] >= 0)) return !1
+           xr = mr.Dmr();
+         if (!xr || !xr.isReadyForSubMesh(rr, mr, !1)) return !0
```

#### 50. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L556` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L580) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L556)

```diff
-       return !0
+       return !1
```

#### 51. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L561-L589` → after: `L584-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L584-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L584-L633) · [Before (L561-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L561-L589)

```diff
-         var Gs = ss.Zq;
-         Gs.YEs(new ds.c(Gs));
-         var us = new Xs.b(bs);
-         Gs.gbs = us, us.blocks = [];
-         var ns, cs = {},
-           Ks = [];
-         this.textPlanes = Ks, this.Qbs = () => ns.Qbs(), this.Bus = ss => {
-           Zs(us, ss), ns.Bus(ss)
-         }, this.xJs = (ws, Gs, Es) => {
-           if (!ws.metadata) throw new Error("Mesh should have mesh.metadata property");
-           if (!ws.metadata[ww.y] && !ws.metadata[ww.p]) {
-             if (!Gs) {
-               var bs = us.qbs;
-               if (ws.metadata[ww.H] && !ws.parent) {
-                 bs = Ks;
-                 var Zs = ws.P_().ybs;
- ... (13 more removed lines; see GitHub link above)
+         this.oE = rr, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, Wr.onBeforeActiveMeshesEvaluationObservable.add((() => {
+           this.armed = !0
+         }))
+       }
+       vn(rr) {
+         var Wr;
+         const or = this.armed;
+         if (this.armed = !1, this.vis = null, !or) return !1;
+         this.culled = 0;
+         const {
+           oE: mr
+         } = this, xr = null === (Wr = mr.Nk) || void 0 === Wr ? void 0 : Wr.visibility;
+         if (!xr || !rr || mr.Yn.WG) return !1;
+         if (!(mr.WS.Kmr[0] >= 4)) return !1;
+         const Vr = rr.getProjectionMatrix().m;
+         if (0 !== Vr[15]) return !1;
+ ... (34 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L628` → after: `L636-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L636-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L636-L638) · [Before (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L628)

```diff
-         }))
+           aW.f.prototype.push.call(rr, mr)
+         }
+         xr.fill(null, 0, Vr), this.count = 0, this.vis = null, this.culled = nr
```

#### 53. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L632-L643` → after: `L651-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L651-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L651-L652) · [Before (L632-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L632-L643)

```diff
-     function zw(ss) {
-       const {
-         holderPosition: ws,
-         holderRotation: Gs,
-         Lws: us,
-         fov: ns,
-         near: cs,
-         far: Es
-       } = ss.model.Vws, Ks = ss.Tbs;
-       Ks.position.Hus(ws[0], ws[1], ws[2]), Ks.rotation.Hus(Gs[0], Gs[1], Gs[2]);
-       const bs = ss.camera;
-       bs.position.Hus(us[0], us[1], us[2]), bs.fov = ns, bs.minZ = cs, bs.maxZ = Es
+     function GW(rr, Wr) {
+       return .0625 + .015625 * rr * rr / Wr
```

#### 54. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L646-L812` → after: `L655-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L655-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L655-L670) · [Before (L646-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L646-L812)

```diff
-     function Ow(ss) {
-       const ws = ss.NP(),
-         Gs = ws,
-         us = Gs._gl;
-       if (!us || Gs.Fx < 2 || ws.qJs || us.getParameter(us.DEPTH_BITS) < 24) return !1;
-       const ns = ss._renderingManager,
-         cs = ns.getRenderingGroup(-1),
-         Es = ns.getRenderingGroup(0),
-         Ks = vs.d.prototype.render;
-       return cs.render = function(ss, ws, Gs, us, ns, cs, bs, os, Zs) {
-         (ss || Es._empty) && Ks.call(this, ss, ws, Gs, us, ns, cs, bs, os, Zs)
-       }, Es.render = function(ss, Gs, ns, Es) {
-         let bs = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
-           os = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-           Us = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
-           Ps = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
- ... (151 more removed lines; see GitHub link above)
+     function tW(rr, Wr, or, mr, xr) {
+       const Vr = bW;
+       return function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr, gr) {
+         return (Zr <= rr - gr ? 0 : 1) | (Zr >= Wr + gr ? 0 : 2) | (dr <= or - gr ? 0 : 4) | (dr >= mr + gr ? 0 : 8) | (Rr <= xr - gr ? 0 : 16) | (Rr >= Vr + gr ? 0 : 32)
+       }(rr[Vr], rr[Vr + 1], rr[Vr + 2], rr[Vr + 3], rr[Vr + 4], rr[Vr + 5], Wr, or, mr, xr)
+     }(() => {
+       const rr = [];
+       for (let Wr = 0; Wr < hW.length; Wr++) {
+         let or = 0;
+         for (let mr = Wr + 1; mr <= hW.length; mr++) {
+           const xr = 1 << hW[mr - 1];
+           if (or & xr) break;
+           or |= xr, rr.push({
+             start: Wr,
+             end: mr,
+             Tm: or
```

#### 55. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L816-L821` → after: `L674-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L674-L675) · [Before (L816-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L816-L821)

```diff
-       return ws
-     }
-     class ms extends(Cs(Ks.c)) {}
-     var gs = Gs(44346),
-       rs = Gs(45585),
-       Ds = Gs(45590);
+     })();
+     let eW = 0;
```

#### 56. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L824-L924` → after: `L678-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L678-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L678-L683) · [Before (L824-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L824-L924)

```diff
-       return (0, Ds.h)(Gs, ws.urls, (() => async function(ss, ws, Gs) {
-         const {
-           width: us
-         } = ss[0].getSize(), ns = ss.map(((ss, Gs) => {
-           var ns;
-           const cs = Math.round(ss.getSize().height / us),
-             Es = null === ws || void 0 === ws ? void 0 : ws[Gs];
-           return {
-             pixels: Es && Es.byteLength === us * us * cs * 4 ? Es : null !== (ns = Fs.get(ss.getInternalTexture())) && void 0 !== ns ? ns : ss._readPixelsSync(),
-             layers: cs
-           }
-         })), cs = Math.min(Gs.NP().getCaps().texture2DArrayMaxLayerCount, 256), Ks = (0, Ds.d)(ns, us, cs).map((ss => {
-           let {
-             pixels: ws,
-             layers: ns
-           } = ss;
- ... (85 more removed lines; see GitHub link above)
+       let mr = -1,
+         xr = 0;
+       for (let Vr = 0; Vr < 6; Vr++) {
+         const or = rr[Vr],
+           Zr = rr[Vr + 1];
+         Zr > or && Wr & 1 << cW[Vr] && (mr < 0 && (mr = or), xr = Zr)
```

#### 57. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L927-L942` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L687) · [Before (L927-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L927-L942)

```diff
- 
-     function vs(ss, ws) {
-       if (!(ws instanceof us.StandardMaterial) || ws.specularTexture) return;
-       const {
-         r: Gs,
-         g: ns,
-         b: cs
-       } = ws.specularColor;
-       0 === Gs && 0 === ns && 0 === cs && (ss.SPECULARTERM = !1)
-     }(0, Zs.h)({
-       disableUnusedSpecularTerm: vs
-     });
-     var Ys = Gs(41250),
-       as = Gs(41491);
-     const fs = new RegExp(`^#define ${os.c}\\s*$`, "m");
-     class Ns extends(Cs(os.g)) {
+     class vW {
```

#### 58. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L944-L959` → after: `L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L689) · [Before (L944-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L944-L959)

```diff
-         super(ss, ws), this.SP = !1, ws.ditherOnlyWhileFading && (as.f.add(ss), this.prewarmDitherTwins(ss))
-       }
-       prewarmDitherTwins(ss) {
-         const ws = new WeakSet;
-         ss.onEffectCreatedObservable.add((Gs => {
-           let {
-             effect: us,
-             subMesh: ns
-           } = Gs;
-           if (this.featureState.prewarmingDither || ws.has(us)) return;
-           ws.add(us);
-           const cs = null === ns || void 0 === ns ? void 0 : ns.getMesh();
-           cs && !fs.test(us.defines) && ss.RY().onAfterRenderObservable.addOnce((() => {
-             this.prewarmDither(cs) || ws.delete(us)
-           }))
-         }))
+         this.Gn = rr, this.engine = Wr, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
```

#### 59. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L961-L1015` → after: `L691-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L691-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L691-L695) · [Before (L961-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L961-L1015)

```diff
-       prewarmDither(ss) {
-         if (this.SP || ss.IH()) return !1;
-         const ws = new hs.d(0, 0, 0, 0, 0, ss, void 0, !1, !1);
-         this.featureState.prewarmingDither = !0;
-         try {
-           this._material.isReadyForSubMesh(ss, ws)
-         } finally {
-           this.featureState.prewarmingDither = !1
-         }
-         return null !== ws.effect
-       }
-       dispose(ss) {
-         this.SP = !0, super.dispose(ss)
-       }
-     }
-     class Xs extends(Cs(Us.e)) {}
- ... (39 more removed lines; see GitHub link above)
+       apply(rr, Wr) {
+         if (!Wr) return;
+         const or = Wr.getProjectionMatrix().m,
+           mr = 0 === eW && 0 === or[15],
+           xr = Wr.globalPosition,
```

#### 60. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1017-L1041` → after: `L697-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L697-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L697-L702) · [Before (L1017-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L1017-L1041)

```diff
-             mimeType: Ps,
-             bytes: qs,
-             label: ks
-           } = bs,
-           Qs = {
-             noMipmap: ns,
-             invertY: !1,
-             samplingMode: Ks,
-             ...Zs,
-             mimeType: Ps,
-             loaderOptions: void 0,
-             useSRGBBuffer: !1
-           },
-           Ms = new Es.b(null, ws, Qs);
-         Ys.p.set(Ms, Us), Object.assign(Ms, os), Ms.updateURL(us, qs);
-         const ls = Ms.getInternalTexture();
- ... (9 more removed lines; see GitHub link above)
+             engine: Vr
+           } = this,
+           Zr = mr ? function(rr, Wr, or) {
+             return Math.min(Math.abs(rr[0] * Wr), Math.abs(rr[5] * or)) / 2
+           }(or, Vr.getRenderWidth(), Vr.getRenderHeight()) : 0;
+         xr.x === this.eyeX && xr.y === this.eyeY && xr.z === this.eyeZ && Zr === this.focalPx && mr === this.culling || (this.epoch++, this.eyeX = xr.x, this.eyeY = xr.y, this.eyeZ = xr.z, this.focalPx = Zr, this.culling = mr);
```

#### 61. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1043-L1157` → after: `L704-L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L704-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L704-L732) · [Before (L1043-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L1043-L1157)

```diff
-           samplingMode: os
-         } = ss.sampler, Zs = os === (0, xs.z)(Ks) ? null : () => {
-           (0, Ys.E)(Us, os)
-         }, Us = new ns.d(us, ws, null, Ks, cs, Zs, null, (0, xs.v)(bs));
-         Us.coordinatesMode = Es.b.SKYBOX_MODE, (0, xs.L)(ss, Us)
-       },
-       canvas: (ss, ws, Gs) => {
-         let {
-           width: us,
-           height: ns,
-           mipmaps: Ks,
-           samplingMode: bs,
-           hasAlpha: os = !1,
-           wrap: Zs = Es.b.CLAMP_ADDRESSMODE
-         } = Gs;
-         const Us = new cs.e(ws, {
- ... (99 more removed lines; see GitHub link above)
+           epoch: dr,
+           range: Rr
+         } = this, gr = this.Gn / 2, Xr = gr * Math.sqrt(3), nr = rr.data, Sr = rr.length;
+         let Er = 0;
+         for (let Nr = 0; Nr < Sr; Nr++) {
+           const rr = nr[Nr],
+             Wr = rr._noaFaceGroups;
+           if (Wr && (rr._noaFaceEpoch !== dr || rr._noaFaceMaterial !== rr.material)) {
+             rr._noaFaceEpoch = dr, rr._noaFaceMaterial = rr.material;
+             const or = rr.Xw,
+               Vr = or && 1 === or.length ? or[0] : null;
+             let nr = -1;
+             if (mr && Vr && ((Br = rr.material) && Br.backFaceCulling && (0 === Br.transparencyMode || 1 === Br.transparencyMode))) {
+               const or = rr.position,
+                 mr = xr.x - or.x,
+                 Vr = xr.y - or.y,
+ ... (13 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1169-L1172` → after: `L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L735) · [Before (L1169-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L1169-L1172)

```diff
-         ss && null !== (ws = this.getVertexBuffer(ss)) && void 0 !== ws && ws.getIsInstanced() || this.release()
-       }
-       release() {
-         this.model && ((0, os.r)(this.model), this.model = null)
+         rr.length = Er
```

#### 63. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1176-L1194` → after: `L746-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L746-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L746-L747) · [Before (L1176-L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L1176-L1194)

```diff
-     function Us(ss, ws, Gs) {
-       let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ks.b(ss, Gs);
-       const ns = (0, os.l)(ws),
-         {
-           positions: cs,
-           normals: Us,
-           uvs: Ps,
-           indices: xs,
-           named: qs = {}
-         } = ws,
-         ks = new bs.e;
-       ks.positions = cs, ks.normals = null !== Us && void 0 !== Us ? Us : null, ks.uvs = null !== Ps && void 0 !== Ps ? Ps : null, ks.indices = xs;
-       const Qs = new Zs(Es.c.RandomId(), Gs, ks, !1, us);
-       for (const {
-           kind: Es,
-           components: Ks
- ... (3 more removed lines; see GitHub link above)
+     function sW() {
+       return TW
```

#### 64. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1197-L1380` → after: `L750-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L750-L751) · [Before (L1197-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L1197-L1380)

```diff
-     function Ps(ss, ws, Gs) {
-       let us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const ns = new Ks.b(ss, Gs),
-         {
-           positions: cs,
-           normals: Es,
-           uvs: os,
-           indices: Zs
-         } = ws;
-       return Object.assign(new bs.e, {
-         positions: cs,
-         normals: Es,
-         uvs: os,
-         indices: Zs
-       }).applyToMesh(ns, us), ns
-     }
- ... (168 more removed lines; see GitHub link above)
+     function yW() {
+       TW = TW >= 1073741823 ? 1 : TW + 1
```

#### 65. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1384` → after: `L755-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L755-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L755-L761) · [Before (L1384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L1384)

```diff
-       return ss.particleEmitterType
+       const Wr = rr.metadata;
+       if (!Wr || !0 !== Wr[AW.i]) return;
+       const or = Wr[AW.l],
+         mr = null === or || void 0 === or ? void 0 : or._noaStamps;
+       if (!or || !mr) return;
+       const xr = or.entries.indexOf(rr);
+       xr >= 0 && (mr[xr] = 0)
```

#### 66. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1387-L1388` → after: `L764-L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L764-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L764-L774) · [Before (L1387-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L1387-L1388)

```diff
-     function qs(ss, ws) {
-       return ss.gradient < ws.gradient ? -1 : ss.gradient > ws.gradient ? 1 : 0
+     function PW(rr) {
+       const Wr = rr.Xw;
+       for (let or = 0; or < Wr.length; or++) {
+         const rr = Wr[or].Dmr();
+         if (rr && !rr.isFrozen) return !1
+       }
+       for (let or = 0; or < Wr.length; or++) {
+         const rr = Wr[or].Dmr();
+         rr && YW.add(rr)
+       }
+       return !0
```

#### 67. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1392-L1393` → after: `L780-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L780-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L780-L782) · [Before (L1392-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L1392-L1393)

```diff
-       const Gs = ss ? ss.findIndex((ss => ss.gradient === ws)) : -1;
-       Gs >= 0 && ss.splice(Gs, 1)
+       const or = rr[Wr];
+       if ("function" !== typeof or) throw new Error(`terrainDrawState: Babylon has no ${Wr} to hook`);
+       return or
```

#### 68. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1395-L1497` → after: `L784-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L784-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L784-L949) · [Before (L1395-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L1395-L1497)

```diff
-     class Qs extends Ps {
-       constructor(ss, ws, Gs) {
-         super(), this.name = ss, this.host = Gs, this.onDispose = Ms, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = ns.AP.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 … [truncated]
-           position: new ns.AP,
-           direction: new ns.AP
-         }, this.ring = new Ks(ws)
-       }
-       get emitter() {
-         return this.emitterValue
-       }
-       set emitter(ss) {
-         var ws;
-         null === (ws = this.emitterDisposed) || void 0 === ws || ws.remove(), this.emitterDisposed = null, this.emitterValue = ss, ss && ms(ss) && (this.emitterDisposed = ss.VY.add((() => {
-           this.emitterDisposed = null, this.dispose()
-         })))
-       }
- ... (87 more removed lines; see GitHub link above)
+ 
+     function oo(rr, Wr, or, mr, xr) {
+       const Vr = or.WS.tn,
+         Zr = new Map;
+       let dr = 0;
+       const Rr = new kW(or, rr),
+         gr = new vW(Vr, rr.pD());
+       ! function(rr) {
+         if (ro.has(rr) || (ro.add(rr), rr.onContextLostObservable.add(yW), rr.xmr.add(yW)), jW) return;
+         jW = !0;
+         const Wr = qW.e.prototype,
+           or = Wo(Wr, "_markSubMeshesAsDirty");
+         Object.assign(Wr, {
+           _markSubMeshesAsDirty(rr) {
+             or.call(this, rr), iW(this)
+           }
+ ... (150 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1506-L1545` → after: `L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L955) · [Before (L1506-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L1506-L1545)

```diff
-       const Gs = [];
-       let us = 0;
-       for (const ns of ss) ns.isReady() || (us++, Gs.length < ls && Gs.push(`${ws} particle system ${ns.name}`));
-       return us > Gs.length && Gs.push(`${us-Gs.length} more ${ws} particle systems`), Gs
-     }
- 
-     function ms(ss) {
-       return void 0 !== ss.position
-     }
-   },
-   57488: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       b: () => Qs,
-       c: () => Ks,
-       g: () => Es,
-       h: () => os
- ... (24 more removed lines; see GitHub link above)
+       return Wr.set(rr), Wr
```

#### 70. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1548-L1551` → after: `L958-L969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L958-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L958-L969) · [Before (L1548-L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L1548-L1551)

```diff
-     function Ks() {
-       return {
-         key: [],
-         texels: new Uint8Array(4 * cs.h)
+     function xo(rr, Wr, or) {
+       const mr = rr[Wr],
+         xr = rr[Wr + 1],
+         Vr = rr[Wr + 2],
+         Zr = rr[Wr + 3],
+         dr = rr[Wr + 4],
+         Rr = rr[Wr + 5];
+       for (let gr = 0; gr < 24; gr += 4) {
+         const rr = or[gr],
+           Wr = or[gr + 1],
+           Xr = or[gr + 2];
+         if (!(rr * (rr >= 0 ? Zr : mr) + Wr * (Wr >= 0 ? dr : xr) + Xr * (Xr >= 0 ? Rr : Vr) + or[gr + 3] >= 0)) return !1
```

#### 71. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1553-L1561` → after: `L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L971) · [Before (L1553-L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L1553-L1561)

```diff
-     }
-     const bs = [];
- 
-     function os(ss, ws) {
-       return Zs(ss, bs), !Ms(bs, ws.key) && (ws.key.length = 0, ws.key.push(...bs), ws.key.length > 0 && function(ss, ws) {
-         for (let Gs = 0; Gs < cs.h; Gs++) ns.n.GetCurrentGradient(Gs / cs.h, ss, ((ss, ws, Gs) => {
-           us.Color3.LerpToRef(ss.color, ws.color, Gs, Us)
-         })), ws[4 * Gs] = 255 * Us.r, ws[4 * Gs + 1] = 255 * Us.g, ws[4 * Gs + 2] = 255 * Us.b, ws[4 * Gs + 3] = 255
-       }(ss.getRampGradients(), ws.texels), !0)
+       return !0
```

#### 72. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1565-L1569` → after: `L975-L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L975-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L975-L981) · [Before (L1565-L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L1565-L1569)

```diff
-       ws.length = 0;
-       const Gs = ss.useRampGradients ? ss.getRampGradients() : null;
-       if (null !== Gs && void 0 !== Gs && Gs.length) {
-         ws.push(Gs.length);
-         for (const ss of Gs) ws.push(ss.gradient, ss.color.r, ss.color.g, ss.color.b)
+       const or = rr.un,
+         mr = rr.metadata[AW.w] * Math.max(Math.abs(or.x), Math.abs(or.y), Math.abs(or.z)),
+         xr = rr.position;
+       for (let Vr = 0; Vr < 6; Vr++) {
+         const rr = Wr[Vr],
+           or = rr.normal;
+         if (or.x * xr.x + or.y * xr.y + or.z * xr.z + rr.d <= -mr) return !1
```

#### 73. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1572-L1575` → after: `L985-L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L985-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L985-L1055) · [Before (L1572-L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L1572-L1575)

```diff
-     const Us = new us.Color3;
- 
-     function Ps(ss, ws, Gs, us) {
-       return ws ? ws.length > cs.e ? (us(`particleStops:${Gs}`, `GPU particles use the first 2 and last ${cs.e-2} of more than ${cs.e} ${Gs} gradient stops (${ss.name})`), cs.e) : ws.length : 0
+     class Zo {
+       constructor(rr, Wr) {
+         var or = rr.xx;
+         or.ZY(new FW.c(or));
+         var mr = new lW.b(Rr);
+         or.Jmr = mr, mr.blocks = [];
+         var xr, Vr = {},
+           dr = [];
+         this.textPlanes = dr, this.Omr = () => xr.Omr(), this.Xmr = rr => {
+           Xr(mr, rr), xr.Xmr(rr)
+         }, this.Rmr = (Wr, or, Zr) => {
+           if (!Wr.metadata) throw new Error("Mesh should have mesh.metadata property");
+           if (!Wr.metadata[AW.l] && !Wr.metadata[AW.g]) {
+             if (!or) {
+               var Rr = mr.Amr;
+               if (Wr.metadata[AW.s] && !Wr.parent) {
+ ... (55 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1578-L1579` → after: `L1058-L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1058-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L1058-L1069) · [Before (L1578-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L1578-L1579)

```diff
-     function xs(ss, ws) {
-       return ws < 2 || ss.length <= cs.e ? ws : ss.length - cs.e + ws
+     function Ro(rr) {
+       const {
+         holderPosition: Wr,
+         holderRotation: or,
+         E_: mr,
+         fov: xr,
+         near: Vr,
+         far: Zr
+       } = rr.model.S_, dr = rr.Pmr;
+       dr.position.ior(Wr[0], Wr[1], Wr[2]), dr.rotation.ior(or[0], or[1], or[2]);
+       const Rr = rr.camera;
+       Rr.position.ior(mr[0], mr[1], mr[2]), Rr.fov = xr, Rr.minZ = Vr, Rr.maxZ = Zr
```

#### 75. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1584-L1585` → after: `L1072-L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1072-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L1072-L1090) · [Before (L1584-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L1584-L1585)

```diff
-     function Qs(ss, ws, Gs) {
-       return Es(ss, qs, ks, Gs), ws && Ms(ks, ws) ? null : ks.slice()
+     function go(rr) {
+       const Wr = rr.pD(),
+         or = Wr,
+         mr = or._gl;
+       if (!mr || or.Wk < 2 || Wr.K4 || mr.getParameter(mr.DEPTH_BITS) < 24) return !1;
+       const xr = rr._renderingManager,
+         Vr = xr.getRenderingGroup(-1),
+         Zr = xr.getRenderingGroup(0),
+         dr = zW.d.prototype.render;
+       return Vr.render = function(rr, Wr, or, mr, xr, Vr, Rr, gr, Xr) {
+         (rr || Zr._empty) && dr.call(this, rr, Wr, or, mr, xr, Vr, Rr, gr, Xr)
+       }, Zr.render = function(rr, or, xr, Zr) {
+         let Rr = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
+           gr = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+           nr = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
+           Sr = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
+ ... (3 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1589-L1597` → after: `L1094-L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1094-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L1094-L1097) · [Before (L1589-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L1589-L1597)

```diff
-       if (ss.length !== ws.length) return !1;
-       for (let Gs = 0; Gs < ss.length; Gs++)
-         if (ss[Gs] !== ws[Gs]) return !1;
-       return !0
-     }
- 
-     function ls(ss, ws, Gs) {
-       var us;
-       ss[ws] = Gs.gradient, ss[ws + 1] = Gs.factor1, ss[ws + 2] = null !== (us = Gs.factor2) && void 0 !== us ? us : Gs.factor1
+       return [Wr, LW.e].map(((Wr, or) => {
+         const mr = new xr.d("light", Zr.l.FromArray(Wr), rr);
+         return mr.diffuse = Vr.d.FromArray([1, 1, 1]), mr.specular = Vr.d.FromArray([1, 1, 1]), mr.intensity = LW.b[or], mr
+       }))
```

#### 77. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1599-L1621` → after: `L1099-L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1099-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L1099-L1117) · [Before (L1599-L1621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L1599-L1621)

```diff
-   },
-   45590: (ss, ws, Gs) => {
-     function us(ss, ws, Gs) {
-       const us = ws * ws * 4,
-         ns = ss[0].layers,
-         cs = ns * (ss.length - 1) + ss[ss.length - 1].layers,
-         Es = new Uint8Array(cs * us);
-       ss.forEach(((ws, Gs) => {
-         const cs = Gs + 1 < ss.length ? Math.min(ws.layers, ns) : ws.layers;
-         Es.set(new Uint8Array(ws.pixels.buffer, ws.pixels.byteOffset, cs * us), Gs * ns * us)
-       }));
-       const Ks = Math.max(1, Math.min(cs, Gs || cs));
-       if (Ks === cs) return [{
-         pixels: Es,
-         layers: cs
-       }];
- ... (7 more removed lines; see GitHub link above)
+     class no extends Rr.e {
+       constructor() {
+         super(...arguments), this.heldTexture = null
+       }
+       get texture() {
+         return this.heldTexture
+       }
+       set texture(rr) {
+         var Wr;
+         this.heldTexture = rr, this.particleTexture = null !== (Wr = null === rr || void 0 === rr ? void 0 : rr.mirror) && void 0 !== Wr ? Wr : null
+       }
+       isEmitting() {
+         return this.isStarted() && !this._stopped
+       }
+       dispose() {
+         let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+ ... (3 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1631-L1645` → after: `L1121-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1121-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L1121-L1122) · [Before (L1631-L1645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L1631-L1645)

```diff
-     function cs(ss, ws, Gs) {
-       var us, cs;
-       const Es = null !== (us = ns.get(ss)) && void 0 !== us ? us : new Map;
-       ns.set(ss, Es);
-       const Ks = null !== (cs = Es.get(ws[0])) && void 0 !== cs ? cs : [];
-       Es.set(ws[0], Ks);
-       const bs = Ks.find((ss => ss.urls.length === ws.length && ss.urls.every(((ss, Gs) => ss === ws[Gs]))));
-       if (bs) return bs.built;
-       const os = {
-         urls: [...ws],
-         built: Gs()
-       };
-       return Ks.push(os), os.built.catch((() => {
-         Ks.splice(Ks.indexOf(os), 1)
-       })), os.built
+     function So(rr, Wr, or, mr) {
+       return Wr && !Wr.failed ? Wr.E1(or, mr) : new no(or, mr, rr)
```

#### 79. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1647-L1665` → after: `L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L1124) · [Before (L1647-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L1647-L1665)

```diff
-   },
-   42771: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => cs,
-       d: () => ns,
-       f: () => bs,
-       j: () => Us
-     });
-     var us = Gs(41183);
-     const ns = 0,
-       cs = 3,
-       Es = 4,
-       Ks = new Map([
-         [ns, us.b.ALPHA_ONEONE],
-         [1, us.b.ALPHA_COMBINE],
-         [2, us.b.ALPHA_ADD],
- ... (3 more removed lines; see GitHub link above)
+     const Eo = new WeakMap;
```

#### 80. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1667` → after: `L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L1126) · [Before (L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L1667)

```diff
-     function bs(ss) {
+     function Bo(rr, Wr, or) {
```

#### 81. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1669-L1677` → after: `L1128-L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1128-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L1128-L1131) · [Before (L1669-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L1669-L1677)

```diff
-       return null !== (ws = Ks.get(ss)) && void 0 !== ws ? ws : ss
-     }
-     const os = [cs, 2],
-       Zs = new Map;
- 
-     function Us(ss) {
-       if (ss === Es) return os;
-       let ws = Zs.get(ss);
-       return ws || (ws = [ss], Zs.set(ss, ws)), ws
+       let xr = null !== (mr = Eo.get(rr)) && void 0 !== mr ? mr : null;
+       return !xr && rr.pD().Wk >= 2 && (xr = new gW(rr, (Wr => {
+         console.error(`Particle programs failed in scene ${rr.uid}: ${Wr}`)
+       })), Eo.set(rr, xr)), So(rr, xr, Wr, or)
```

#### 82. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1679-L1685` → after: `L1133-L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1133-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/babylon-backend.js#L1133-L1181) · [Before (L1679-L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/babylon-backend.js#L1679-L1685)

```diff
-   },
-   57485: (ss, ws, Gs) => {
-     function us() {
-       let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
-       const ws = new Set;
-       return (Gs, us) => {
-         ws.has(Gs) || (ws.add(Gs), console.warn(ss + us))
+     const No = mr.c.Zero();
+     const Uo = {
+       xxr: function(rr, Wr) {
+         return new nW(rr, Wr.oq, {
+           preserveDrawingBuffer: Wr.preserveDrawingBuffer,
+           powerPreference: "high-performance",
+           alpha: !1,
+           stencil: !1
+         })
+       },
+       oxr: function(rr, Wr) {
+         ! function(rr, Wr, or) {
+           const mr = new pW.e(rr.engine);
+           rr.xx = mr, mr.detachControl(), mr.autoClear = !1, DW.b.MIN_RENDERINGGROUPS = -1;
+           for (let Vr = DW.b.MIN_RENDERINGGROUPS; Vr <= 1; Vr++) mr.setRenderingOrder(Vr, zW.d.PainterSortCompare, zW.d.PainterSortCompare, zW.d.PainterSortCompare);
+           mr.setRenderingAutoClearDepthStencil(0, !1), UW.d.Enabled = !1, rr.smr = new Zo(rr, Math.round(Wr.ymr)), rr.Pmr = new NW.b("camHolder", mr), rr.camera = new BW.c("camera", new Zr.l(0, 0, 0), mr), rr.camera.parent = rr.Pmr, Ro(rr), (0, LW.h)(rr, ((rr, Wr, or) => (0, KW.i … [truncated]
+ ... (33 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/blockFaceTable.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/blockFaceTable.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b8d2cff165f2f6c9ab69fd9b5a3062b7590431fc863af19dafe1f2caf4651fcd)

#### 1. `bundles/bloxd.io/chunks/js/blockFaceTable.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b8d2cff165f2f6c9ab69fd9b5a3062b7590431fc863af19dafe1f2caf4651fcdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b8d2cff165f2f6c9ab69fd9b5a3062b7590431fc863af19dafe1f2caf4651fcd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/blockFaceTable.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/blockFaceTable.js#L4)

```diff
-   68194: (ss, ws, Gs) => {
+   63751: (rr, Wr, or) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d)

#### 1. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L4)

```diff
-   40255: (ss, ws, Gs) => {
+   63758: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L11)

```diff
-     var us = Gs(40263);
+     var mr = or(53628);
```

#### 3. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L72-L73` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L72-L73) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L72-L73)

```diff
-     var os = Gs(40270),
-       Zs = Gs(37123);
+     var gr = or(42266),
+       Xr = or(37190);
```

#### 4. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L84)

```diff
-       return `${ws}|${Gs}|${ss}`
+       return `${Wr}|${or}|${rr}`
```

#### 5. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L113` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L113) · [Before (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L113)

```diff
-         return (0, Zs.p)("encodeMs", (() => Es.toDataURL()))
+         return (0, Xr.x)("encodeMs", (() => Zr.toDataURL()))
```

#### 6. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L124` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L124) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L124)

```diff
-       return (0, Zs.m)(!1), (0, Zs.p)("rasterMs", (() => {
+       return (0, Xr.q)(!1), (0, Xr.x)("rasterMs", (() => {
```

#### 7. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L126-L129` → after: `L126-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L126-L129) · [Before (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L126-L129)

```diff
-             const cs = (0, us.g)(Gs, ns),
-               Es = cs * us.b.across,
-               Ks = cs * us.b.down,
-               os = cs * us.b.up,
+             const Vr = (0, mr.i)(or, xr),
+               Zr = Vr * mr.c.across,
+               dr = Vr * mr.c.down,
+               gr = Vr * mr.c.up,
```

#### 8. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L148) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L148)

```diff
-                 rect: ws.cropFaces ? cs : [0, 0, 1, 1],
+                 rect: Wr.cropFaces ? Vr : [0, 0, 1, 1],
```

#### 9. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L153)

```diff
-               Ms = us.f;
+               zr = mr.e;
```

#### 10. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L160` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L160) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L160)

```diff
-             return (0, us.i)(ks, Gs, ns, (ss => 1 === Qs[ss])), ks
+             return (0, mr.k)(Nr, or, xr, (rr => 1 === Ur[rr])), Nr
```

#### 11. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L166` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L166) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L166)

```diff
-             return "SlabBlock" === ss ? cs : "StairsBlock" === ss ? Es : ns
+             return "SlabBlock" === rr ? Vr : "StairsBlock" === rr ? Zr : xr
```

#### 12. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L180-L181` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L180-L181) · [Before (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L180-L181)

```diff
-         const ws = await (0, os.j)(ss);
-         return (0, Zs.p)("textureMs", (() => {
+         const Wr = await (0, gr.n)(rr);
+         return (0, Xr.x)("textureMs", (() => {
```

#### 13. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L197` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L197) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L197)

```diff
-   37123: (ss, ws, Gs) => {
+   53628: (rr, Wr, or) => {
```

#### 14. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L200-L201` → after: `L200-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L200-L201) · [Before (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L200-L201)

```diff
-       g: () => xs,
-       j: () => Zs,
+       e: () => Rr,
+       i: () => Zr,
```

#### 15. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L203-L455` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L203) · [Before (L203-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L203-L455)

```diff
-       m: () => bs,
-       o: () => os,
-       p: () => Ks
-     });
-     var us = Gs(2745),
-       ns = Gs(25);
-     const cs = {
-       pageDraws: 0,
-       modelPageDraws: 0,
-       textureMs: 0,
-       rasterMs: 0,
-       encodeMs: 0,
-       modelMs: 0,
-       maxMs: 0,
-       workerDraws: 0,
-       workerAskedMs: -1,
- ... (237 more removed lines; see GitHub link above)
+       n: () => gr
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/blockIconWorker.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/blockIconWorker.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d)

#### 1. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/blockIconWorker.js#L199) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/blockIconWorker.js#L199)

```diff
-     if (void 0 === us) throw new Error(`no ${Gs} was sent for ${ws.slice(0,100)}`);
+     if (void 0 === mr) throw new Error(`no ${or} was sent for ${Wr.slice(0,100)}`);
```

#### 2. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L225` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/blockIconWorker.js#L225) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/blockIconWorker.js#L225)

```diff
-             ws(null !== (ss = Gs.error) && void 0 !== ss ? ss : new Error("the icon did not encode"))
+             Wr(null !== (rr = or.error) && void 0 !== rr ? rr : new Error("the icon did not encode"))
```

#### 3. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L292` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/blockIconWorker.js#L292) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/blockIconWorker.js#L292)

```diff
-               rect: ns.cropFaces ? cs : [0, 0, 1, 1],
+               rect: xr.cropFaces ? Vr : [0, 0, 1, 1],
```

#### 4. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L310` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/blockIconWorker.js#L310) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/blockIconWorker.js#L310)

```diff
-           return "SlabBlock" === ss ? xs : "StairsBlock" === ss ? qs : Ps
+           return "SlabBlock" === rr ? Er : "StairsBlock" === rr ? Br : Sr
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/blockModelIcons.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/blockModelIcons.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035)

#### 1. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/blockModelIcons.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/blockModelIcons.js#L4)

```diff
-   40277: (ss, ws, Gs) => {
+   63766: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L6-L307` → after: `L6-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L6-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/blockModelIcons.js#L6-L307) · [Before (L6-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/blockModelIcons.js#L6-L307)

```diff
-       "./67 Statue.json": [55324, 356],
-       "./A Doe Through The Green.json": [55328, 357],
-       "./Artisan Bench.json": [55335, 358],
-       "./Aspen Door.json": [55344, 359],
-       "./Aspen Item Pedestal.json": [55347, 360],
-       "./Aspen Ladder.json": [55353, 361],
-       "./Aspen Trapdoor.json": [55357, 362],
-       "./Auto Miner.json": [55359, 363],
-       "./Bebek Bebek Bebek Statue.json": [55367, 364],
-       "./Bin.json": [55374, 365],
-       "./Black Banner.json": [55378, 366],
-       "./Black Bed.json": [55387, 367],
-       "./Black Carpet.json": [55393, 368],
-       "./Black Directional Arrow.json": [55397, 369],
-       "./Black Strongbed.json": [55406, 370],
-       "./Black Torch.json": [55413, 371],
- ... (286 more removed lines; see GitHub link above)
+       "./67 Statue.json": [64785, 378],
+       "./A Doe Through The Green.json": [64791, 379],
+       "./Artisan Bench.json": [64794, 380],
+       "./Aspen Door.json": [64796, 381],
+       "./Aspen Item Pedestal.json": [64803, 382],
+       "./Aspen Ladder.json": [64809, 383],
+       "./Aspen Trapdoor.json": [64817, 384],
+       "./Auto Miner.json": [64822, 385],
+       "./Bebek Bebek Bebek Statue.json": [64828, 386],
+       "./Bin.json": [64837, 387],
+       "./Black Banner.json": [64841, 388],
+       "./Black Bed.json": [64843, 389],
+       "./Black Carpet.json": [64851, 390],
+       "./Black Directional Arrow.json": [64858, 391],
+       "./Black Strongbed.json": [64860, 392],
+       "./Black Torch.json": [64866, 393],
+ ... (286 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L319` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/blockModelIcons.js#L319) · [Before (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/blockModelIcons.js#L319)

```diff
-     ns.keys = () => Object.keys(us), ns.id = 40277, ss.exports = ns
+     xr.keys = () => Object.keys(mr), xr.id = 63766, rr.exports = xr
```

#### 4. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L321-L573` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/blockModelIcons.js#L321) · [Before (L321-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/blockModelIcons.js#L321-L573)

```diff
-   37123: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => qs,
-       g: () => xs,
-       j: () => Zs,
-       k: () => Us,
-       m: () => bs,
-       o: () => os,
-       p: () => Ks
-     });
-     var us = Gs(2745),
-       ns = Gs(25);
-     const cs = {
-       pageDraws: 0,
-       modelPageDraws: 0,
-       textureMs: 0,
- ... (237 more removed lines; see GitHub link above)
+   63760: (rr, Wr, or) => {
```

#### 5. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L580-L582` → after: `L328-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L328-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/blockModelIcons.js#L328-L330) · [Before (L580-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/blockModelIcons.js#L580-L582)

```diff
-     var us = Gs(40270),
-       ns = Gs(37123),
-       cs = Gs(40263);
+     var mr = or(42266),
+       xr = or(37190),
+       Vr = or(53628);
```

#### 6. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L584` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/blockModelIcons.js#L332) · [Before (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/blockModelIcons.js#L584)

```diff
-       Ks = Gs(40277),
+       dr = or(63766),
```

#### 7. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L596` → after: `L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/blockModelIcons.js#L344) · [Before (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/blockModelIcons.js#L596)

```diff
-       return null !== (ws = Es[ss]) && void 0 !== ws ? ws : [ss]
+       return null !== (Wr = Zr[rr]) && void 0 !== Wr ? Wr : [rr]
```

#### 8. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L611` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/blockModelIcons.js#L359) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/blockModelIcons.js#L611)

```diff
-           return ws.src = ss.texture, await ws.decode(), (0, ns.p)("modelMs", (() => {
+           return Wr.src = rr.texture, await Wr.decode(), (0, xr.x)("modelMs", (() => {
```

#### 9. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L630` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/blockModelIcons.js#L378) · [Before (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/blockModelIcons.js#L630)

```diff
-       return (0, ns.m)(!0), (0, ns.p)("modelMs", (() => {
+       return (0, xr.q)(!0), (0, xr.x)("modelMs", (() => {
```

#### 10. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L634` → after: `L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/blockModelIcons.js#L382) · [Before (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/blockModelIcons.js#L634)

```diff
-         }).putImageData(new ImageData((0, cs.m)(us, Es, ws, Gs), ws, ws), 0, 0), ss.toDataURL()
+         }).putImageData(new ImageData((0, Vr.n)(mr, Zr, Wr, or), Wr, Wr), 0, 0), rr.toDataURL()
```

#### 11. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L639` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/blockModelIcons.js#L387) · [Before (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/blockModelIcons.js#L639)

```diff
-       const ns = `${ws}|${Gs}|${ss}`;
+       const xr = `${Wr}|${or}|${rr}`;
```

#### 12. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L641` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/blockModelIcons.js#L389) · [Before (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/blockModelIcons.js#L641)

```diff
-       return cs || (cs = (0, us.g)(ss, (() => qs(ss)), ws, Gs).then((us => null !== us && void 0 !== us ? us : ks(ss, ws, Gs))), cs.then((Gs => {
+       return Vr || (Vr = (0, mr.g)(rr, (() => Br(rr)), Wr, or).then((mr => null !== mr && void 0 !== mr ? mr : Nr(rr, Wr, or))), Vr.then((or => {
```

#### 13. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L654` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/blockModelIcons.js#L402) · [Before (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/blockModelIcons.js#L654)

```diff
-       return null !== (ws = null === (Gs = Us.get(ss)) || void 0 === Gs ? void 0 : Gs.url) && void 0 !== ws ? ws : null
+       return null !== (Wr = null === (or = nr.get(rr)) || void 0 === or ? void 0 : or.url) && void 0 !== Wr ? Wr : null
```

#### 14. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L657` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/blockModelIcons.js#L405) · [Before (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/blockModelIcons.js#L657)

```diff
-   40263: (ss, ws, Gs) => {
+   53628: (rr, Wr, or) => {
```

#### 15. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L659-L661` → after: `L407-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L407-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/blockModelIcons.js#L407-L408) · [Before (L659-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/blockModelIcons.js#L659-L661)

```diff
-       b: () => us,
-       f: () => bs,
-       g: () => Es,
+       c: () => mr,
+       e: () => Rr,
```

#### 16. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L663` → after: `L410-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L410-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/blockModelIcons.js#L410-L411) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/blockModelIcons.js#L663)

```diff
-       m: () => os
+       k: () => Sr,
+       n: () => gr
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99)

#### 1. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L4-L5)

```diff
-   46314: (ss, ws, Gs) => {
-     ss.exports = Gs.p + "static/media/bloxd_wasm_anim_bg.d3fc4e7b152986d310c1.wasm"
+   44165: (rr, Wr, or) => {
+     rr.exports = or.p + "static/media/bloxd_wasm_anim_bg.67c39e448b0868a1ed20.wasm"
```

#### 2. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L7)

```diff
-   46308: (ss, ws, Gs) => {
+   44163: (rr, Wr, or) => {
```

#### 3. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L15-L23` → after: `L15-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L15-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L15-L23) · [Before (L15-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L15-L23)

```diff
-       const Es = ls(ss, Os.lVsv),
-         Ks = Is,
-         bs = ls(ws, Os.lVsv),
-         os = Is,
-         Zs = ls(Gs, Os.lVsv),
-         Us = Is,
-         Ps = ls(us, Os.lVsv),
-         qs = Is,
-         ks = ls(ns, Os.lVsv),
+       const Zr = Dr(rr, Ar.oYQq),
+         dr = fr,
+         Rr = Dr(Wr, Ar.oYQq),
+         gr = fr,
+         Xr = Dr(or, Ar.oYQq),
+         nr = fr,
+         Sr = Dr(mr, Ar.oYQq),
+         Br = fr,
+         Nr = Dr(xr, Ar.oYQq),
```

#### 4. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L28)

```diff
-         }(cs, Os.lVsv),
+         }(Vr, Ar.oYQq),
```

#### 5. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L30)

```diff
-       const rs = Os.zi0x(Es, Ks, bs, os, Zs, Us, Ps, qs, ks, Qs, Cs, gs);
+       const lr = Ar.ELyD(Zr, dr, Rr, gr, Xr, nr, Sr, Br, Nr, Ur, pr, Lr);
```

#### 6. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L33-L39` → after: `L33-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L33-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L33-L39) · [Before (L33-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L33-L39)

```diff
-       return Os.FpzT(rs[0], 1 * rs[1], 1), Fs
-     }
- 
-     function cs(ss, ws) {
-       const Gs = Cs(ss, Os.lVsv, Os.tNSU),
-         us = Is,
-         ns = Os.oG7i(Gs, us, ws);
+       return Ar.TgLF(lr[0], 1 * lr[1], 1), ar
+     }
+ 
+     function Vr(rr, Wr) {
+       const or = pr(rr, Ar.oYQq, Ar.Qzjh),
+         mr = fr,
+         xr = Ar.cVme(or, mr, Wr);
```

#### 7. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L44)

```diff
-       Os.d5Ll()
+       Ar.YAzk()
```

#### 8. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L50)

```diff
-         URe7: {
+         asAx: {
```

#### 9. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L52) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L52)

```diff
-           F873: function(ss, ws) {
+           GNXg: function(rr, Wr) {
```

#### 10. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L55` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L55) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L55)

```diff
-           sZnU: function(ss, ws) {
+           sI66: function(rr, Wr) {
```

#### 11. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L57-L58` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L57-L58) · [Before (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L57-L58)

```diff
-               us = "string" === typeof Gs ? Gs : void 0;
-             var ns = Ms(us) ? 0 : Cs(us, Os.lVsv, Os.tNSU),
+               mr = "string" === typeof or ? or : void 0;
+             var xr = zr(mr) ? 0 : pr(mr, Ar.oYQq, Ar.Qzjh),
```

#### 12. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L62)

```diff
-           esEm: function(ss, ws) {
+           DdHF: function(rr, Wr) {
```

#### 13. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L65)

```diff
-           HgrV: function(ss, ws) {
+           DhgP: function(rr, Wr) {
```

#### 14. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L68) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L68)

```diff
-           P6oE: function(ss) {
+           hwTo: function(rr) {
```

#### 15. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L81-L82` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L81-L82) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L81-L82)

```diff
-       zjs: () => ns,
-       HE: () => cs,
+       iWr: () => xr,
+       do: () => Vr,
```

#### 16. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L85` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L85) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L85)

```diff
-       Do: () => Es
+       So: () => Zr
```

#### 17. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L173` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L173) · [Before (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L173)

```diff
-       return zs = ss, Os = ss.exports, Fs = ws, os = null, Ps = null, Os.X8Fb(), Os
+       return Cr = rr, Ar = rr.exports, ar = Wr, gr = null, Sr = null, Ar.Mkj4(), Ar
```

#### 18. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L197` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L197) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L197)

```diff
-           if (!ss.ok) throw new Error(`failed to fetch Wasm: ${ss.status} ${ss.statusText} fetching '${ss.url}'`);
+           if (!rr.ok) throw new Error(`failed to fetch Wasm: ${rr.status} ${rr.statusText} fetching '${rr.url}'`);
```

#### 19. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L224-L225` → after: `L224-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L224-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L224-L225) · [Before (L224-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L224-L225)

```diff
-     var Ts = Gs(3021),
-       hs = Gs(8883);
+     var hr = or(3050),
+       cr = or(8829);
```

#### 20. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L229` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L229) · [Before (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L229)

```diff
-         super((0, Ts.v)(ss, ws), {
+         super((0, hr.D)(rr, Wr), {
```

#### 21. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L245) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L245)

```diff
-           ss = await (0, Ts.z)(new Gs.U(Gs(46314)), (0, hs.e)("bloxd_wasm_anim", "optional"))
+           rr = await (0, hr.F)(new or.U(or(44165)), (0, cr.b)("bloxd_wasm_anim", "optional"))
```

#### 22. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L247` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L247) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L247)

```diff
-           throw new Ss((0, Ts.H)(ws), ws)
+           throw new br((0, hr.K)(Wr), Wr)
```

#### 23. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L262` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L262) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L262)

```diff
-         return cs.zjs(Object.entries(ss).flat(), [...ws.mobTypes], [...ws.vehicleTypes], [...ws.mobAiStates], [...ws.playerPoses], "builtIns" in ns ? ns.builtIns : void 0)
+         return Vr.iWr(Object.entries(rr).flat(), [...Wr.mobTypes], [...Wr.vehicleTypes], [...Wr.mobAiStates], [...Wr.playerPoses], "builtIns" in xr ? xr.builtIns : void 0)
```

#### 24. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L269` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L269) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L269)

```diff
-   8883: (ss, ws, Gs) => {
+   8829: (rr, Wr, or) => {
```

#### 25. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L271-L278` → after: `L271-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L271-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L271-L291) · [Before (L271-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L271-L278)

```diff
-       e: () => Es
-     });
-     var us = Gs(3021),
-       ns = Gs(6909),
-       cs = Gs(6900);
- 
-     function Es(ss, ws) {
-       const Gs = Object.prototype.hasOwnProperty.call(ns.b, ss) ? ns.b[ss]() : void 0;
+       b: () => Zr
+     });
+     var mr = or(3050);
+     const xr = {
+       bloxd_wasm: () => "a4c8704d29adfe0267e0d96530255885e198ec98940fa77e2aada430fbeacac3",
+       bloxd_wasm_client: () => "f830db2978ff6e58442eac4451b738b397013b41d2ea31cf3e49b66e2805757c",
+       bloxd_wasm_workers: () => "d1c52f34cc3f61aa7fae0ff5a866b0c43048422278f6387b9b910ac365b42b1f",
+       bloxd_wasm_models: () => "cc7a643c5649f6b29d2909e5d466e4576ce85365d3a693d25aa54e80e84a7952",
+       bloxd_wasm_webgpu: () => "a9b512bc8af0c995dd60b7c6475234bc72ddbdb19cc863e7885f074154aa799a",
+       bloxd_wasm_webgl: () => "aab589f7da56b5d09194fde2394bf9858eba8dac450560cf446b6d334cb0810e",
+       bloxd_wasm_webgl1: () => "f7df82f92f47441651e1e9df846117eeaa872aff64e72190b8506ebc7607de77",
+       bloxd_wasm_replay: () => "028e21db483a3e4bfa47cb07774b46a3d09b4b99f6c9e1b29031c305fa11559f",
+       bloxd_wasm_recorder: () => "0654b66492573bbd40e15fa85c311ff64969f0a131b872f1cc27e83d5230e88a",
+       bloxd_wasm_anim: () => "80ed336a09d71f06d680fd19a0c6f42a14c9ed7b4654129372c3ceaebe1db57f",
+       bloxd_wasm_textures: () => "e9d2e6ace2397773fbc010d29109d3ca1412086e83e6ce04ae5995578b106c18",
+       bloxd_wasm_shader_pack: () => "7257f78d4d2bf723e254e12433c400b4416fc4b2570ce0ed7847c6a27629180c"
+ ... (5 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L282` → after: `L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L295) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L282)

```diff
-           (0, cs.I)(ss, ws)
+           (0, Vr.n)(rr, Wr)
```

#### 27. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L285` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L298) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L285)

```diff
-           (0, cs.I)(ss, "reload")
+           (0, Vr.n)(rr, "reload")
```

#### 28. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L288` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L301) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L288)

```diff
-       throw new us.f(`${ss} has no release digest, so this build refuses it`)
+       throw new mr.i(`${rr} has no release digest, so this build refuses it`)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (550 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc)

#### 1. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L4-L5)

```diff
-   46293: (ss, ws, Gs) => {
-     ss.exports = Gs.p + "static/media/bloxd_wasm_webgl_bg.c549e6cc01250ac8b8d2.wasm"
+   44139: (rr, Wr, or) => {
+     rr.exports = or.p + "static/media/bloxd_wasm_webgl_bg.001496cea29840dfa03a.wasm"
```

#### 2. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L7)

```diff
-   46290: (ss, ws, Gs) => {
+   44131: (rr, Wr, or) => {
```

#### 3. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L13-L14` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L13-L14) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L13-L14)

```diff
-       Qk: () => ns,
-       CJs: () => cs,
+       WE: () => xr,
+       b_: () => Vr,
```

#### 4. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L16` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L16-L17) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L16)

```diff
-       HE: () => Ks,
+       qS: () => MW,
+       do: () => dr,
```

#### 5. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L19-L44` → after: `L20-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L20-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L20-L45) · [Before (L19-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L19-L44)

```diff
-       Do: () => bs,
-       cV: () => os,
-       uJs: () => Zs,
-       Lo: () => Us,
-       Ao: () => Ps,
-       sZ: () => xs,
-       wZ: () => qs,
-       GZ: () => ks,
-       uZ: () => Qs,
-       cZ: () => Ms,
-       mJs: () => ls,
-       zk: () => Cs,
-       jZ: () => ms,
-       gJs: () => gs,
-       rJs: () => rs,
-       DJs: () => Ds,
- ... (10 more removed lines; see GitHub link above)
+       So: () => Rr,
+       JG: () => gr,
+       Qy: () => Xr,
+       CS: () => nr,
+       fS: () => Sr,
+       wS: () => Er,
+       OS: () => Br,
+       kS: () => Nr,
+       hS: () => Ur,
+       cS: () => zr,
+       e_: () => Dr,
+       pE: () => pr,
+       bS: () => Kr,
+       v_: () => Lr,
+       M_: () => lr,
+       J_: () => Qr,
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L53` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L56) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L53)

```diff
-         hw.UWPz(ss, 0)
+         GW.f9EJ(rr, 0)
```

#### 7. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L55-L56` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L58-L59) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L55-L56)

```diff
-       static sJs() {
-         return hw.J1uR() >>> 0
+       static Sy() {
+         return GW.p7GT() >>> 0
```

#### 8. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L58-L59` → after: `L61-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L61-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L61-L63) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L58-L59)

```diff
-       eJs() {
-         return hw.niHW(this.__wbg_ptr)
+       B3() {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.dBqc(this.__wbg_ptr)
```

#### 9. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L61-L62` → after: `L65-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L65-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L65-L67) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L61-L62)

```diff
-       BJs() {
-         return hw.ZNmT(this.__wbg_ptr) >>> 0
+       K3() {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.p8br(this.__wbg_ptr) >>> 0
```

#### 10. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L64-L65` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L69-L71) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L64-L65)

```diff
-       NEs(ss, ws, Gs) {
-         return hw.Ep6L(this.__wbg_ptr, ss, ws, Gs) >>> 0
+       fY(rr, Wr, or) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.mj7T(this.__wbg_ptr, rr, Wr, or) >>> 0
```

#### 11. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L68` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L74-L75) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L68)

```diff
-         return hw.vX0V(this.__wbg_ptr, ss, ws, Gs) >>> 0
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.y1LV(this.__wbg_ptr, rr, Wr, or) >>> 0
```

#### 12. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L70-L71` → after: `L77-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L77-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L77-L79) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L70-L71)

```diff
-       TJs() {
-         return hw.ZUeD(this.__wbg_ptr) >>> 0
+       I3() {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.wIPG(this.__wbg_ptr) >>> 0
```

#### 13. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L73-L74` → after: `L81-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L81-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L81-L83) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L73-L74)

```diff
-       hJs(ss, ws, Gs, us, ns, cs, Es) {
-         return hw.xG9X(this.__wbg_ptr, ss, ws, Gs, us, ns, cs, Es)
+       Wrr(rr, Wr, or, mr, xr, Vr, Zr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.imn8(this.__wbg_ptr, rr, Wr, or, mr, xr, Vr, Zr)
```

#### 14. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L76-L77` → after: `L85-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L85-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L85-L87) · [Before (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L76-L77)

```diff
-       SJs(ss, ws, Gs) {
-         return hw.gO68(this.__wbg_ptr, ss, ws, Gs) >>> 0
+       orr(rr, Wr, or) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.rezh(this.__wbg_ptr, rr, Wr, or) >>> 0
```

#### 15. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L79-L80` → after: `L89-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L89-L91) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L79-L80)

```diff
-       tJs() {
-         return hw.vmY2(this.__wbg_ptr) >>> 0
+       mrr() {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.F2OA(this.__wbg_ptr) >>> 0
```

#### 16. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L82-L83` → after: `L93-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L93-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L93-L95) · [Before (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L82-L83)

```diff
-       RJs() {
-         return hw.pHn6(this.__wbg_ptr) >>> 0
+       xrr() {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.OmZY(this.__wbg_ptr) >>> 0
```

#### 17. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L85-L86` → after: `L97-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L97-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L97-L99) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L85-L86)

```diff
-       VJs() {
-         return hw.xj9I(this.__wbg_ptr) >>> 0
+       Zrr() {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.U0z8(this.__wbg_ptr) >>> 0
```

#### 18. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L89` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L102-L103) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L89)

```diff
-         return hw.KVw4(this.__wbg_ptr, ss, ws, Gs) >>> 0
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.cJSB(this.__wbg_ptr, rr, Wr, or) >>> 0
```

#### 19. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L91-L92` → after: `L105-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L105-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L105-L107) · [Before (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L91-L92)

```diff
-       LJs(ss, ws, Gs) {
-         return hw.qH3k(this.__wbg_ptr, ss, ws, Gs) >>> 0
+       drr(rr, Wr, or) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.OMGZ(this.__wbg_ptr, rr, Wr, or) >>> 0
```

#### 20. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L94-L95` → after: `L109-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L109-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L109-L111) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L94-L95)

```diff
-       pJs() {
-         return hw.W7FY(this.__wbg_ptr) >>> 0
+       Rrr() {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.ZI7D(this.__wbg_ptr) >>> 0
```

#### 21. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L97-L98` → after: `L113-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L113-L115) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L97-L98)

```diff
-       vJs(ss) {
-         return hw.HNoY(this.__wbg_ptr, ss) >>> 0
+       grr(rr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.iQh9(this.__wbg_ptr, rr) >>> 0
```

#### 22. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L100-L101` → after: `L117-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L117-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L117-L119) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L100-L101)

```diff
-       YJs(ss, ws, Gs, us, ns, cs) {
-         return hw.C8qr(this.__wbg_ptr, ss, ws, Gs, us, ns, cs) >>> 0
+       Xrr(rr, Wr, or, mr, xr, Vr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.rsBq(this.__wbg_ptr, rr, Wr, or, mr, xr, Vr) >>> 0
```

#### 23. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L103-L104` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L121-L123) · [Before (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L103-L104)

```diff
-       aJs() {
-         return hw.YhJ7(this.__wbg_ptr) >>> 0
+       nrr() {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.tLaw(this.__wbg_ptr) >>> 0
```

#### 24. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L106-L107` → after: `L125-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L125-L127) · [Before (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L106-L107)

```diff
-       fJs() {
-         return hw.Iesj(this.__wbg_ptr) >>> 0
+       Srr() {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.KnAU(this.__wbg_ptr) >>> 0
```

#### 25. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L109-L110` → after: `L129-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L129-L131) · [Before (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L109-L110)

```diff
-       NJs(ss) {
-         return hw.ENA6(this.__wbg_ptr, ss) >>> 0
+       Brr(rr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.NscO(this.__wbg_ptr, rr) >>> 0
```

#### 26. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L112-L113` → after: `L133-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L133-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L133-L135) · [Before (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L112-L113)

```diff
-       XJs(ss) {
-         return hw.fUiJ(this.__wbg_ptr, ss) >>> 0
+       Nrr(rr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.k33C(this.__wbg_ptr, rr) >>> 0
```

#### 27. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L115-L116` → after: `L137-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L137-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L137-L139) · [Before (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L115-L116)

```diff
-       AJs(ss) {
-         return hw.PXVz(this.__wbg_ptr, ss) >>> 0
+       Urr(rr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.Te0L(this.__wbg_ptr, rr) >>> 0
```

#### 28. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L118-L119` → after: `L141-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L141-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L141-L143) · [Before (L118-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L118-L119)

```diff
-       dJs(ss) {
-         return hw.MLSm(this.__wbg_ptr, ss) >>> 0
+       zrr(rr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.cmDW(this.__wbg_ptr, rr) >>> 0
```

#### 29. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L121-L122` → after: `L145-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L145-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L145-L147) · [Before (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L121-L122)

```diff
-       aEs(ss) {
-         return hw.Xyp6(this.__wbg_ptr, ss) >>> 0
+       FY(rr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.MnCz(this.__wbg_ptr, rr) >>> 0
```

#### 30. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L124-L125` → after: `L149-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L149-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L149-L151) · [Before (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L124-L125)

```diff
-       sKs() {
-         const ss = hw.aB3N(this.__wbg_ptr);
+       prr() {
+         this.__wbg_generation !== vr && Jr("WE");
+         const rr = GW.vgBf(this.__wbg_ptr);
```

#### 31. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L127` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L153) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L127)

```diff
-         return hw.ZbE2(ss[0], 4 * ss[1], 4), ws
+         return GW.fPGc(rr[0], 4 * rr[1], 4), Wr
```

#### 32. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L130` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L156-L157) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L130)

```diff
-         return hw.B1ki(this.__wbg_ptr, ss, ws, Gs, us, ns, cs) >>> 0
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.G1KN(this.__wbg_ptr, rr, Wr, or, mr, xr, Vr) >>> 0
```

#### 33. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L132-L133` → after: `L159-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L159-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L159-L161) · [Before (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L132-L133)

```diff
-       GKs(ss) {
-         return 0 !== hw.lxYY(this.__wbg_ptr, ss)
+       Lrr(rr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return 0 !== GW.bEnQ(this.__wbg_ptr, rr)
```

#### 34. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L136` → after: `L164-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L164-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L164-L165) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L136)

```diff
-         return hw.Znsj(this.__wbg_ptr) >>> 0
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.qqhJ(this.__wbg_ptr) >>> 0
```

#### 35. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L138-L139` → after: `L167-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L167-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L167-L169) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L138-L139)

```diff
-       fEs(ss, ws) {
-         return hw.Dmxv(this.__wbg_ptr, ss, ws) >>> 0
+       aY(rr, Wr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.c0ie(this.__wbg_ptr, rr, Wr) >>> 0
```

#### 36. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L141-L142` → after: `L171-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L171-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L171-L173) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L141-L142)

```diff
-       uKs(ss) {
-         return hw.Fqmg(this.__wbg_ptr, ss) >>> 0
+       lrr(rr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.a5cx(this.__wbg_ptr, rr) >>> 0
```

#### 37. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L145` → after: `L176-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L176-L177) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L145)

```diff
-         return hw.G7WR(this.__wbg_ptr) >>> 0
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.lMzr(this.__wbg_ptr) >>> 0
```

#### 38. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L147-L148` → after: `L179-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L179-L181) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L147-L148)

```diff
-       nKs() {
-         return hw.z2jW(this.__wbg_ptr) >>> 0
+       Qrr() {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.bV8Q(this.__wbg_ptr) >>> 0
```

#### 39. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L151` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L184-L185) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L151)

```diff
-         return hw.sM8M(this.__wbg_ptr) >>> 0
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.xz9e(this.__wbg_ptr) >>> 0
```

#### 40. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L153-L154` → after: `L187-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L187-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L187-L189) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L153-L154)

```diff
-       cKs(ss, ws, Gs, us, ns) {
-         return hw.uNW6(this.__wbg_ptr, ss, ws, Gs, us, ns) >>> 0
+       Frr(rr, Wr, or, mr, xr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.etBc(this.__wbg_ptr, rr, Wr, or, mr, xr) >>> 0
```

#### 41. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L156-L157` → after: `L191-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L191-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L191-L193) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L156-L157)

```diff
-       EKs(ss, ws, Gs) {
-         return hw.vCaO(this.__wbg_ptr, ss, ws, Gs) >>> 0
+       arr(rr, Wr, or) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.Z0ih(this.__wbg_ptr, rr, Wr, or) >>> 0
```

#### 42. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L159-L160` → after: `L195-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L195-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L195-L197) · [Before (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L159-L160)

```diff
-       KKs(ss, ws, Gs, us) {
-         return hw.E58p(this.__wbg_ptr, ss, ws, Gs, us) >>> 0
+       Crr(rr, Wr, or, mr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.Fagy(this.__wbg_ptr, rr, Wr, or, mr) >>> 0
```

#### 43. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L162-L163` → after: `L199-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L199-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L199-L201) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L162-L163)

```diff
-       jKs(ss, ws, Gs) {
-         return hw.FgQw(this.__wbg_ptr, ss, ws, Gs) >>> 0
+       frr(rr, Wr, or) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.WLNx(this.__wbg_ptr, rr, Wr, or) >>> 0
```

#### 44. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L165-L166` → after: `L203-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L203-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L203-L205) · [Before (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L165-L166)

```diff
-       bKs(ss, ws) {
-         return hw.A6nE(this.__wbg_ptr, ss, ws) >>> 0
+       wrr(rr, Wr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.aQ6R(this.__wbg_ptr, rr, Wr) >>> 0
```

#### 45. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L168-L169` → after: `L207-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L207-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L207-L209) · [Before (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L168-L169)

```diff
-       oKs(ss) {
-         return hw.iL1C(this.__wbg_ptr, ss) >>> 0
+       Orr(rr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.AEgj(this.__wbg_ptr, rr) >>> 0
```

#### 46. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L172` → after: `L212-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L212-L213) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L172)

```diff
-         return hw.QyU3(this.__wbg_ptr) >>> 0
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.cY3U(this.__wbg_ptr) >>> 0
```

#### 47. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L174-L175` → after: `L215-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L215-L217) · [Before (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L174-L175)

```diff
-       ZKs() {
-         return hw.JtUo(this.__wbg_ptr) >>> 0
+       krr() {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.Jy9d(this.__wbg_ptr) >>> 0
```

#### 48. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L178` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L220-L221) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L178)

```diff
-         return hw.bmbO(this.__wbg_ptr) >>> 0
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.cmqE(this.__wbg_ptr) >>> 0
```

#### 49. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L180-L181` → after: `L223-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L223-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L223-L225) · [Before (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L180-L181)

```diff
-       UKs(ss) {
-         return hw.w2lU(this.__wbg_ptr, ss) >>> 0
+       hrr(rr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.c2cN(this.__wbg_ptr, rr) >>> 0
```

#### 50. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L183-L184` → after: `L227-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L227-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L227-L229) · [Before (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L183-L184)

```diff
-       PKs() {
-         return hw.NFSu(this.__wbg_ptr) >>> 0
+       Grr() {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.aX4j(this.__wbg_ptr) >>> 0
```

#### 51. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L186-L187` → after: `L231-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L231-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L231-L233) · [Before (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L186-L187)

```diff
-       xKs() {
-         return hw.qPWK(this.__wbg_ptr) >>> 0
+       trr() {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.IMya(this.__wbg_ptr) >>> 0
```

#### 52. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L190-L191` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L236-L237) · [Before (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L190-L191)

```diff
-         const Gs = hw.tuCu(ss, ws);
-         return this.__wbg_ptr = Gs, Ls.register(this, this.__wbg_ptr, this), this
+         const or = GW.GyMP(rr, Wr);
+         return this.__wbg_ptr = or, this.__wbg_generation = vr, qr.register(this, this.__wbg_ptr, this), this
```

#### 53. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L193-L194` → after: `L239-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L239-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L239-L241) · [Before (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L193-L194)

```diff
-       qKs(ss) {
-         return hw.Jlhy(this.__wbg_ptr, ss) >>> 0
+       Irr(rr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.IWWa(this.__wbg_ptr, rr) >>> 0
```

#### 54. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L197` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L244-L245) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L197)

```diff
-         return hw.n050(this.__wbg_ptr) >>> 0
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.xssO(this.__wbg_ptr) >>> 0
```

#### 55. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L199-L200` → after: `L247-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L247-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L247-L249) · [Before (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L199-L200)

```diff
-       kKs(ss, ws) {
-         return hw.Tn8n(this.__wbg_ptr, ss, ws) >>> 0
+       vrr(rr, Wr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.cZl3(this.__wbg_ptr, rr, Wr) >>> 0
```

#### 56. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L202-L203` → after: `L251-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L251-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L251-L253) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L202-L203)

```diff
-       MKs(ss) {
-         return hw.qb1T(this.__wbg_ptr, ss) >>> 0
+       Jrr(rr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.lAV2(this.__wbg_ptr, rr) >>> 0
```

#### 57. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L205-L206` → after: `L255-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L255-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L255-L257) · [Before (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L205-L206)

```diff
-       lKs(ss, ws, Gs, us) {
-         return hw.DULC(this.__wbg_ptr, ss, ws, Gs, us) >>> 0
+       qrr(rr, Wr, or, mr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.OEpc(this.__wbg_ptr, rr, Wr, or, mr) >>> 0
```

#### 58. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L208-L209` → after: `L259-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L259-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L259-L261) · [Before (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L208-L209)

```diff
-       QKs(ss) {
-         return hw.NVTV(this.__wbg_ptr, ss) >>> 0
+       Mrr(rr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.oTiW(this.__wbg_ptr, rr) >>> 0
```

#### 59. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L211-L212` → after: `L263-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L263-L264) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L211-L212)

```diff
-       CKs() {
-         hw.mASg(this.__wbg_ptr)
+       Hrr() {
+         this.__wbg_generation !== vr && Jr("WE"), GW.C5m8(this.__wbg_ptr)
```

#### 60. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L214-L215` → after: `L266-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L266-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L266-L267) · [Before (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L214-L215)

```diff
-       mKs() {
-         hw.Pxep(this.__wbg_ptr)
+       urr() {
+         this.__wbg_generation !== vr && Jr("WE"), GW.mYq4(this.__wbg_ptr)
```

#### 61. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L218` → after: `L270-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L270-L271) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L218)

```diff
-         return hw.K3yU(this.__wbg_ptr, ss, ws) >>> 0
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.WlUD(this.__wbg_ptr, rr, Wr) >>> 0
```

#### 62. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L220-L221` → after: `L273-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L273-L274) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L220-L221)

```diff
-       gKs(ss) {
-         hw.VuYy(this.__wbg_ptr, ss)
+       Trr(rr) {
+         this.__wbg_generation !== vr && Jr("WE"), GW.TrTg(this.__wbg_ptr, rr)
```

#### 63. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L223-L224` → after: `L276-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L276-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L276-L278) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L223-L224)

```diff
-       rKs(ss) {
-         return hw.fT7m(this.__wbg_ptr, ss)
+       Yrr(rr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.Gg2V(this.__wbg_ptr, rr)
```

#### 64. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L226-L227` → after: `L280-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L280-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L280-L282) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L226-L227)

```diff
-       DKs() {
-         return hw.WpAO(this.__wbg_ptr) >>> 0
+       srr() {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.OnOk(this.__wbg_ptr) >>> 0
```

#### 65. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L230` → after: `L285-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L285-L286) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L230)

```diff
-         return hw.HVkw(this.__wbg_ptr) >>> 0
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.rnJy(this.__wbg_ptr) >>> 0
```

#### 66. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L232-L233` → after: `L288-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L288-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L288-L290) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L232-L233)

```diff
-       FKs() {
-         return hw.KeY4(this.__wbg_ptr) >>> 0
+       Prr() {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.aUt6(this.__wbg_ptr) >>> 0
```

#### 67. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L235-L236` → after: `L292-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L292-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L292-L294) · [Before (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L235-L236)

```diff
-       WJs(ss) {
-         return hw.BPch(this.__wbg_ptr, ss) >>> 0
+       Vrr(rr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.jxdZ(this.__wbg_ptr, rr) >>> 0
```

#### 68. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L238-L239` → after: `L296-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L296-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L296-L298) · [Before (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L238-L239)

```diff
-       zKs(ss) {
-         return hw.x4hG(this.__wbg_ptr, ss) >>> 0
+       jrr(rr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.jrnr(this.__wbg_ptr, rr) >>> 0
```

#### 69. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L241-L242` → after: `L300-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L300-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L300-L302) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L241-L242)

```diff
-       IKs(ss) {
-         return hw.zSnS(this.__wbg_ptr, ss) >>> 0
+       rWr(rr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.Cn0O(this.__wbg_ptr, rr) >>> 0
```

#### 70. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L244-L245` → after: `L304-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L304-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L304-L306) · [Before (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L244-L245)

```diff
-       eKs(ss) {
-         return hw.WwmS(this.__wbg_ptr, ss) >>> 0
+       WWr(rr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.yKUm(this.__wbg_ptr, rr) >>> 0
```

#### 71. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L248` → after: `L309-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L309-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L309-L310) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L248)

```diff
-         return hw.QdHA(this.__wbg_ptr, ss, ws, Gs) >>> 0
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.f7JM(this.__wbg_ptr, rr, Wr, or) >>> 0
```

#### 72. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L250-L251` → after: `L312-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L312-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L312-L314) · [Before (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L250-L251)

```diff
-       BKs(ss) {
-         return hw.raHt(this.__wbg_ptr, ss) >>> 0
+       oWr(rr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.xqpb(this.__wbg_ptr, rr) >>> 0
```

#### 73. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L253-L254` → after: `L316-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L316-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L316-L318) · [Before (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L253-L254)

```diff
-       HKs() {
-         return hw.RjYF(this.__wbg_ptr) >>> 0
+       mWr() {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.ZzfH(this.__wbg_ptr) >>> 0
```

#### 74. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L256-L257` → after: `L320-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L320-L322) · [Before (L256-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L256-L257)

```diff
-       TKs(ss) {
-         return hw.FTR8(this.__wbg_ptr, ss) >>> 0
+       xWr(rr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.HTL3(this.__wbg_ptr, rr) >>> 0
```

#### 75. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L259-L260` → after: `L324-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L324-L325) · [Before (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L259-L260)

```diff
-       hKs(ss) {
-         hw.r6VS(this.__wbg_ptr, ss)
+       ZWr(rr) {
+         this.__wbg_generation !== vr && Jr("WE"), GW.TZVK(this.__wbg_ptr, rr)
```

#### 76. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L262-L263` → after: `L327-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L327-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L327-L329) · [Before (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L262-L263)

```diff
-       SKs(ss) {
-         return 0 !== hw.La2u(this.__wbg_ptr, Ys(ss))
+       dWr(rr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return 0 !== GW.gHA5(this.__wbg_ptr, Tr(rr))
```

#### 77. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L266` → after: `L332-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L332-L333) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L266)

```diff
-         return hw.LeIG(this.__wbg_ptr, ss, ws, Gs, us) >>> 0
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.wdtp(this.__wbg_ptr, rr, Wr, or, mr) >>> 0
```

#### 78. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L268-L269` → after: `L335-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L335-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L335-L337) · [Before (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L268-L269)

```diff
-       dEs(ss, ws, Gs) {
-         const us = Fw(ss, hw.JX5Q, hw.YDWg),
+       bY(rr, Wr, or) {
+         this.__wbg_generation !== vr && Jr("WE");
+         const mr = AW(rr, GW.RtB7, GW.Scib),
```

#### 79. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L271` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L339) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L271)

```diff
-           cs = gw(ws, hw.JX5Q),
+           Vr = QW(Wr, GW.RtB7),
```

#### 80. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L273` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L341) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L273)

```diff
-           Ks = Dw(Gs, hw.JX5Q),
+           dr = aW(or, GW.RtB7),
```

#### 81. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L275` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L343) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L275)

```diff
-         return 0 !== hw.XIqF(this.__wbg_ptr, us, ns, cs, Es, Ks, bs)
+         return 0 !== GW.aX5A(this.__wbg_ptr, mr, xr, Vr, Zr, dr, Rr)
```

#### 82. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L277-L278` → after: `L345-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L345-L346) · [Before (L277-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L277-L278)

```diff
-       tKs(ss) {
-         hw.xwLW(this.__wbg_ptr, ss)
+       RWr(rr) {
+         this.__wbg_generation !== vr && Jr("WE"), GW.fDMi(this.__wbg_ptr, rr)
```

#### 83. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L280-L281` → after: `L348-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L348-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L348-L350) · [Before (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L280-L281)

```diff
-       RKs(ss, ws) {
-         return 0 !== hw.FqhV(this.__wbg_ptr, ss, ws)
+       gWr(rr, Wr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return 0 !== GW.YCGo(this.__wbg_ptr, rr, Wr)
```

#### 84. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L283-L284` → after: `L352-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L352-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L352-L354) · [Before (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L283-L284)

```diff
-       WKs(ss) {
-         return hw.fuYa(this.__wbg_ptr, ss) >>> 0
+       XWr(rr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.xkGt(this.__wbg_ptr, rr) >>> 0
```

#### 85. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L287` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L357) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L287)

```diff
-         hw.OtyT(this.__wbg_ptr, ss, ws)
+         this.__wbg_generation !== vr && Jr("WE"), GW.i1XT(this.__wbg_ptr, rr, Wr)
```

#### 86. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L289-L290` → after: `L359-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L359-L360) · [Before (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L289-L290)

```diff
-       wKs(ss) {
-         hw.ENXA(this.__wbg_ptr, Ys(ss))
+       Krr(rr) {
+         this.__wbg_generation !== vr && Jr("WE"), GW.AFsb(this.__wbg_ptr, Tr(rr))
```

#### 87. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L292-L293` → after: `L362-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L362-L363) · [Before (L292-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L292-L293)

```diff
-       VKs(ss) {
-         hw.rtST(this.__wbg_ptr, ss)
+       nWr(rr) {
+         this.__wbg_generation !== vr && Jr("WE"), GW.L4XW(this.__wbg_ptr, rr)
```

#### 88. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L295-L296` → after: `L365-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L365-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L365-L367) · [Before (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L295-L296)

```diff
-       LKs(ss, ws, Gs) {
-         return hw.y6XK(this.__wbg_ptr, ss, ws, Gs) >>> 0
+       SWr(rr, Wr, or) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.VAwf(this.__wbg_ptr, rr, Wr, or) >>> 0
```

#### 89. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L298-L299` → after: `L369-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L369-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L369-L371) · [Before (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L298-L299)

```diff
-       pKs(ss) {
-         return hw.zEuy(this.__wbg_ptr, ss) >>> 0
+       EWr(rr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.ijCN(this.__wbg_ptr, rr) >>> 0
```

#### 90. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L301-L302` → after: `L373-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L373-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L373-L374) · [Before (L301-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L301-L302)

```diff
-       vKs(ss) {
-         hw.WKRv(this.__wbg_ptr, ss)
+       BWr(rr) {
+         this.__wbg_generation !== vr && Jr("WE"), GW.ZLWE(this.__wbg_ptr, rr)
```

#### 91. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L304-L305` → after: `L376-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L376-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L376-L380) · [Before (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L304-L305)

```diff
-       YKs(ss) {
-         as(ss, Es);
+       Wy(rr) {
+         this.__wbg_generation !== vr && Jr("WE"), GW.iwJu(this.__wbg_ptr, rr)
+       }
+       NWr(rr) {
+         this.__wbg_generation !== vr && Jr("WE"), Yr(rr, Zr), rr.__wbg_generation !== vr && Jr("Renderer");
```

#### 92. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L307` → after: `L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L382) · [Before (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L307)

```diff
-         hw.VCOQ(this.__wbg_ptr, ws)
+         GW.Mc4S(this.__wbg_ptr, Wr)
```

#### 93. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L309-L310` → after: `L384-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L384-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L384-L386) · [Before (L309-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L309-L310)

```diff
-       aKs(ss, ws, Gs, us, ns, cs) {
-         var Es = lw(ss) ? 0 : mw(ss, hw.JX5Q),
+       UWr(rr, Wr, or, mr, xr, Vr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         var Zr = KW(rr) ? 0 : lW(rr, GW.RtB7),
```

#### 94. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L312` → after: `L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L388) · [Before (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L312)

```diff
-         const bs = rw(ws, hw.JX5Q),
+         const Rr = FW(Wr, GW.RtB7),
```

#### 95. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L314` → after: `L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L390) · [Before (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L314)

```diff
-           Zs = yw(Gs, hw.JX5Q),
+           Xr = CW(or, GW.RtB7),
```

#### 96. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L316` → after: `L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L392) · [Before (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L316)

```diff
-           Ps = gw(us, hw.JX5Q),
+           Sr = QW(mr, GW.RtB7),
```

#### 97. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L318` → after: `L394-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L394-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L394-L398) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L318)

```diff
-         return 0 !== hw.sGPI(this.__wbg_ptr, Es, Ks, bs, os, Zs, Us, Ps, xs, ns, cs)
+         return 0 !== GW.g4UW(this.__wbg_ptr, Zr, dr, Rr, gr, Xr, nr, Sr, Er, xr, Vr)
+       }
+       zWr(rr, Wr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return 0 !== GW.qe68(this.__wbg_ptr, rr, Wr)
```

#### 98. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L320-L321` → after: `L400-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L400-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L400-L402) · [Before (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L320-L321)

```diff
-       fKs(ss, ws, Gs, us, ns) {
-         var cs = lw(ns) ? 0 : rw(ns, hw.JX5Q),
+       DWr(rr, Wr, or, mr, xr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         var Vr = KW(xr) ? 0 : FW(xr, GW.RtB7),
```

#### 99. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L323` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L404) · [Before (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L323)

```diff
-         hw.fsyL(this.__wbg_ptr, ss, ws, Gs, us, cs, Es)
+         GW.Cnoq(this.__wbg_ptr, rr, Wr, or, mr, Vr, Zr)
```

#### 100. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L325-L326` → after: `L406-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L406-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L406-L408) · [Before (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L325-L326)

```diff
-       NKs(ss, ws, Gs, us) {
-         const ns = yw(ss, hw.JX5Q),
+       pWr(rr, Wr, or, mr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         const xr = CW(rr, GW.RtB7),
```

#### 101. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L328` → after: `L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L410) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L328)

```diff
-           Es = gw(ws, hw.JX5Q),
+           Zr = QW(Wr, GW.RtB7),
```

#### 102. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L330` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L412) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L330)

```diff
-           bs = yw(Gs, hw.JX5Q),
+           Rr = CW(or, GW.RtB7),
```

#### 103. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L332` → after: `L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L414) · [Before (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L332)

```diff
-         return 0 !== hw.ENil(this.__wbg_ptr, ns, cs, Es, Ks, bs, os, lw(us) ? 0 : Ys(us))
+         return 0 !== GW.XoQy(this.__wbg_ptr, xr, Vr, Zr, dr, Rr, gr, KW(mr) ? 0 : Tr(mr))
```

#### 104. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L334-L335` → after: `L416-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L416-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L416-L418) · [Before (L334-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L334-L335)

```diff
-       XKs(ss) {
-         const ws = Fw(ss, hw.JX5Q, hw.YDWg),
+       KWr(rr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         const Wr = AW(rr, GW.RtB7, GW.Scib),
```

#### 105. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L337` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L420) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L337)

```diff
-         return 0 !== hw.yaZp(this.__wbg_ptr, ws, Gs)
+         return 0 !== GW.awPV(this.__wbg_ptr, Wr, or)
```

#### 106. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L339-L340` → after: `L422-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L422-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L422-L424) · [Before (L339-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L339-L340)

```diff
-       AKs(ss) {
-         return hw.FQsT(this.__wbg_ptr, ss) >>> 0
+       LWr(rr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.gU5c(this.__wbg_ptr, rr) >>> 0
```

#### 107. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L342-L343` → after: `L426-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L426-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L426-L428) · [Before (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L342-L343)

```diff
-       GJs() {
-         return hw.EGXS(this.__wbg_ptr) >>> 0
+       Uy() {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.Stk7(this.__wbg_ptr) >>> 0
```

#### 108. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L345-L346` → after: `L430-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L430-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L430-L432) · [Before (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L345-L346)

```diff
-       dKs() {
-         const ss = hw.dP13(this.__wbg_ptr);
+       lWr() {
+         this.__wbg_generation !== vr && Jr("WE");
+         const rr = GW.B2Oa(this.__wbg_ptr);
```

#### 109. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L348` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L434) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L348)

```diff
-         return hw.ZbE2(ss[0], 4 * ss[1], 4), ws
+         return GW.fPGc(rr[0], 4 * rr[1], 4), Wr
```

#### 110. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L350-L351` → after: `L436-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L436-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L436-L438) · [Before (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L350-L351)

```diff
-       iKs() {
-         const ss = hw.CpYR(this.__wbg_ptr);
+       QWr() {
+         this.__wbg_generation !== vr && Jr("WE");
+         const rr = GW.z0QO(this.__wbg_ptr);
```

#### 111. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L355` → after: `L442-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L442-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L442-L443) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L355)

```diff
-         const ws = hw.obPW(this.__wbg_ptr, ss);
+         this.__wbg_generation !== vr && Jr("WE");
+         const Wr = GW.I54b(this.__wbg_ptr, rr);
```

#### 112. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L357` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L445) · [Before (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L357)

```diff
-         return hw.ZbE2(ws[0], 8 * ws[1], 8), Gs
+         return GW.fPGc(Wr[0], 8 * Wr[1], 8), or
```

#### 113. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L359-L360` → after: `L447-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L447-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L447-L449) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L359-L360)

```diff
-       sjs() {
-         const ss = hw.v8lB(this.__wbg_ptr);
+       FWr() {
+         this.__wbg_generation !== vr && Jr("WE");
+         const rr = GW.jiWe(this.__wbg_ptr);
```

#### 114. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L362` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L451) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L362)

```diff
-         return hw.ZbE2(ss[0], 4 * ss[1], 4), ws
+         return GW.fPGc(rr[0], 4 * rr[1], 4), Wr
```

#### 115. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L364-L365` → after: `L453-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L453-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L453-L455) · [Before (L364-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L364-L365)

```diff
-       wjs(ss, ws, Gs, us, ns) {
-         return hw.yXAe(this.__wbg_ptr, ss, ws, Gs, us, ns) >>> 0
+       aWr(rr, Wr, or, mr, xr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.Hpuu(this.__wbg_ptr, rr, Wr, or, mr, xr) >>> 0
```

#### 116. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L367-L368` → after: `L457-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L457-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L457-L459) · [Before (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L367-L368)

```diff
-       Gjs() {
-         const ss = hw.GLes(this.__wbg_ptr);
+       CWr() {
+         this.__wbg_generation !== vr && Jr("WE");
+         const rr = GW.ERJN(this.__wbg_ptr);
```

#### 117. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L370` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L461) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L370)

```diff
-         return hw.ZbE2(ss[0], 4 * ss[1], 4), ws
+         return GW.fPGc(rr[0], 4 * rr[1], 4), Wr
```

#### 118. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L372-L373` → after: `L463-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L463-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L463-L465) · [Before (L372-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L372-L373)

```diff
-       iJs(ss, ws) {
-         const Gs = gw(ss, hw.JX5Q),
+       Drr(rr, Wr) {
+         this.__wbg_generation !== vr && Jr("WE");
+         const or = QW(rr, GW.RtB7),
```

#### 119. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L375` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L467) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L375)

```diff
-         hw.Y05f(this.__wbg_ptr, Gs, us, ws)
+         GW.jMdN(this.__wbg_ptr, or, mr, Wr)
```

#### 120. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L377-L378` → after: `L469-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L469-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L469-L471) · [Before (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L377-L378)

```diff
-       ujs() {
-         return hw.TIWc(this.__wbg_ptr) >>> 0
+       AWr() {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.fE2T(this.__wbg_ptr) >>> 0
```

#### 121. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L380-L381` → after: `L473-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L473-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L473-L475) · [Before (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L380-L381)

```diff
-       njs() {
-         return hw.UwqB(this.__wbg_ptr) >>> 0
+       fWr() {
+         this.__wbg_generation !== vr && Jr("WE");
+         return GW.hMlR(this.__wbg_ptr) >>> 0
```

#### 122. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L392` → after: `L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L488) · [Before (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L392)

```diff
-         hw.aNYW(ss, 0)
+         GW.llX9(rr, 0)
```

#### 123. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L395-L396` → after: `L491-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L491-L492) · [Before (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L395-L396)

```diff
-         as(ss, ns);
-         return 0 !== hw.U2ZY(this.__wbg_ptr, ss.__wbg_ptr)
+         this.__wbg_generation !== vr && Jr("b_"), Yr(rr, xr), rr.__wbg_generation !== vr && Jr("WE");
+         return 0 !== GW.y3h6(this.__wbg_ptr, rr.__wbg_ptr)
```

#### 124. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L399` → after: `L495-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L495-L496) · [Before (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L399)

```diff
-         return 0 !== hw.lhm1(this.__wbg_ptr)
+         this.__wbg_generation !== vr && Jr("b_");
+         return 0 !== GW.cSyN(this.__wbg_ptr)
```

#### 125. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L402` → after: `L499-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L499-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L499-L500) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L402)

```diff
-         const ws = hw.Ewd4(this.__wbg_ptr, ss);
+         this.__wbg_generation !== vr && Jr("b_");
+         const Wr = GW.xGt1(this.__wbg_ptr, rr);
```

#### 126. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L404` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L502) · [Before (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L404)

```diff
-         return hw.ZbE2(ws[0], 1 * ws[1], 1), Gs
+         return GW.fPGc(Wr[0], 1 * Wr[1], 1), or
```

#### 127. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L407` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L505) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L407)

```diff
-         hw.hUKq(this.__wbg_ptr)
+         this.__wbg_generation !== vr && Jr("b_"), GW.YVBO(this.__wbg_ptr)
```

#### 128. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L409-L410` → after: `L507-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L507-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L507-L509) · [Before (L409-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L409-L410)

```diff
-       Ejs() {
-         return hw.B07Q(this.__wbg_ptr) >>> 0
+       wWr() {
+         this.__wbg_generation !== vr && Jr("b_");
+         return GW.p0Mt(this.__wbg_ptr) >>> 0
```

#### 129. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L412-L413` → after: `L511-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L511-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L511-L513) · [Before (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L412-L413)

```diff
-       Jjs() {
-         return hw.vIWX(this.__wbg_ptr) >>> 0
+       OWr() {
+         this.__wbg_generation !== vr && Jr("b_");
+         return GW.LCcX(this.__wbg_ptr) >>> 0
```

#### 130. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L416` → after: `L516-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L516-L517) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L416)

```diff
-         return hw.MYpc(this.__wbg_ptr, ss) >>> 0
+         this.__wbg_generation !== vr && Jr("b_");
+         return GW.Wb2c(this.__wbg_ptr, rr) >>> 0
```

#### 131. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L418-L419` → after: `L519-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L519-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L519-L521) · [Before (L418-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L418-L419)

```diff
-       jjs(ss, ws, Gs, us) {
-         const ns = rw(us, hw.JX5Q),
+       cWr(rr, Wr, or, mr) {
+         this.__wbg_generation !== vr && Jr("b_");
+         const xr = FW(mr, GW.RtB7),
```

#### 132. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L421` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L523) · [Before (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L421)

```diff
-         return hw.LR6q(this.__wbg_ptr, ss, ws, Gs, ns, cs)
+         return GW.d2NI(this.__wbg_ptr, rr, Wr, or, xr, Vr)
```

#### 133. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L423-L424` → after: `L525-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L525-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L525-L527) · [Before (L423-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L423-L424)

```diff
-       bjs() {
-         return 0 !== hw.XNRd(this.__wbg_ptr)
+       bWr() {
+         this.__wbg_generation !== vr && Jr("b_");
+         return 0 !== GW.Xwcy(this.__wbg_ptr)
```

#### 134. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L426-L427` → after: `L529-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L529-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L529-L531) · [Before (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L426-L427)

```diff
-       ojs(ss, ws) {
-         const Gs = rw(ws, hw.JX5Q),
+       GWr(rr, Wr) {
+         this.__wbg_generation !== vr && Jr("b_");
+         const or = FW(Wr, GW.RtB7),
```

#### 135. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L429` → after: `L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L533) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L429)

```diff
-         hw.W9Dg(this.__wbg_ptr, ss, Gs, us)
+         GW.GltV(this.__wbg_ptr, rr, or, mr)
```

#### 136. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L432-L433` → after: `L536-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L536-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L536-L537) · [Before (L432-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L432-L433)

```diff
-         const ss = hw.Ssj5();
-         return this.__wbg_ptr = ss, ps.register(this, this.__wbg_ptr, this), this
+         const rr = GW.EidI();
+         return this.__wbg_ptr = rr, this.__wbg_generation = vr, Hr.register(this, this.__wbg_ptr, this), this
```

#### 137. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L436` → after: `L540-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L540-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L540-L541) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L436)

```diff
-         return 0 !== hw.iy7j(this.__wbg_ptr, ss, ws, Gs, us)
+         this.__wbg_generation !== vr && Jr("b_");
+         return 0 !== GW.Kexe(this.__wbg_ptr, rr, Wr, or, mr)
```

#### 138. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L439` → after: `L544-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L544-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L544-L545) · [Before (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L439)

```diff
-         const ws = hw.Oobx(this.__wbg_ptr, ss);
+         this.__wbg_generation !== vr && Jr("b_");
+         const Wr = GW.cxdN(this.__wbg_ptr, rr);
```

#### 139. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L441` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L547) · [Before (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L441)

```diff
-         return hw.ZbE2(ws[0], 8 * ws[1], 8), Gs
+         return GW.fPGc(Wr[0], 8 * Wr[1], 8), or
```

#### 140. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L443-L444` → after: `L549-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L549-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L549-L551) · [Before (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L443-L444)

```diff
-       Kjs() {
-         const ss = hw.Dm2U(this.__wbg_ptr);
+       hWr() {
+         this.__wbg_generation !== vr && Jr("b_");
+         const rr = GW.TbDO(this.__wbg_ptr);
```

#### 141. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L446` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L553) · [Before (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L446)

```diff
-         return hw.ZbE2(ss[0], 4 * ss[1], 4), ws
+         return GW.fPGc(rr[0], 4 * rr[1], 4), Wr
```

#### 142. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L449` → after: `L556-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L556-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L556-L557) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L449)

```diff
-         return hw.G1dr(this.__wbg_ptr, ss) >>> 0
+         this.__wbg_generation !== vr && Jr("b_");
+         return GW.TUnO(this.__wbg_ptr, rr) >>> 0
```

#### 143. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L452` → after: `L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L560) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L452)

```diff
-         hw.JEvk(this.__wbg_ptr, ss, ws, Gs)
+         this.__wbg_generation !== vr && Jr("b_"), GW.tpOh(this.__wbg_ptr, rr, Wr, or)
```

#### 144. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L454-L455` → after: `L562-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L562-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L562-L564) · [Before (L454-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L454-L455)

```diff
-       Zjs(ss) {
-         const ws = rw(ss, hw.JX5Q),
+       tWr(rr) {
+         this.__wbg_generation !== vr && Jr("b_");
+         const Wr = FW(rr, GW.RtB7),
```

#### 145. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L457` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L566) · [Before (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L457)

```diff
-         return 0 !== hw.mYAI(this.__wbg_ptr, ws, Gs)
+         return 0 !== GW.DNbU(this.__wbg_ptr, Wr, or)
```

#### 146. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L459-L460` → after: `L568-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L568-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L568-L570) · [Before (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L459-L460)

```diff
-       Ujs(ss, ws, Gs, us, ns, cs) {
-         const Es = Dw(Gs, hw.JX5Q),
+       eWr(rr, Wr, or, mr, xr, Vr) {
+         this.__wbg_generation !== vr && Jr("b_");
+         const Zr = aW(or, GW.RtB7),
```

#### 147. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L462` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L572) · [Before (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L462)

```diff
-           bs = Fw(us, hw.JX5Q, hw.YDWg),
+           Rr = AW(mr, GW.RtB7, GW.Scib),
```

#### 148. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L464` → after: `L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L574) · [Before (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L464)

```diff
-           Zs = Fw(ns, hw.JX5Q, hw.YDWg),
+           Xr = AW(xr, GW.RtB7, GW.Scib),
```

#### 149. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L466` → after: `L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L576) · [Before (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L466)

```diff
-           Ps = Dw(cs, hw.JX5Q),
+           Sr = aW(Vr, GW.RtB7),
```

#### 150. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L468` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L578) · [Before (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L468)

```diff
-         hw.kglI(this.__wbg_ptr, ss, ws, Es, Ks, bs, os, Zs, Us, Ps, xs)
+         GW.TqtE(this.__wbg_ptr, rr, Wr, Zr, dr, Rr, gr, Xr, nr, Sr, Er)
```

#### 151. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L470-L471` → after: `L580-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L580-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L580-L582) · [Before (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L470-L471)

```diff
-       xjs(ss, ws, Gs, us, ns) {
-         const cs = Fw(ws, hw.JX5Q, hw.YDWg),
+       vWr(rr, Wr, or, mr, xr) {
+         this.__wbg_generation !== vr && Jr("b_");
+         const Vr = AW(Wr, GW.RtB7, GW.Scib),
```

#### 152. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L473` → after: `L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L584) · [Before (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L473)

```diff
-         return hw.MBNA(this.__wbg_ptr, ss, cs, Es, Gs, us, ns) >>> 0
+         return GW.i7JI(this.__wbg_ptr, rr, Vr, Zr, or, mr, xr) >>> 0
```

#### 153. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L475-L476` → after: `L586-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L586-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L586-L587) · [Before (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L475-L476)

```diff
-       qjs(ss) {
-         hw.vADL(this.__wbg_ptr, ss)
+       MWr(rr) {
+         this.__wbg_generation !== vr && Jr("b_"), GW.xSp3(this.__wbg_ptr, rr)
```

#### 154. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L478-L479` → after: `L589-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L589-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L589-L591) · [Before (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L478-L479)

```diff
-       kjs(ss, ws, Gs, us, ns) {
-         const cs = Fw(Gs, hw.JX5Q, hw.YDWg),
+       qWr(rr, Wr, or, mr, xr) {
+         this.__wbg_generation !== vr && Jr("b_");
+         const Vr = AW(or, GW.RtB7, GW.Scib),
```

#### 155. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L481` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L593) · [Before (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L481)

```diff
-         return hw.XTUC(this.__wbg_ptr, ss, ws, cs, Es, us, ns) >>> 0
+         return GW.mZpx(this.__wbg_ptr, rr, Wr, Vr, Zr, mr, xr) >>> 0
```

#### 156. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L483-L484` → after: `L595-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L595-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L595-L597) · [Before (L483-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L483-L484)

```diff
-       ljs(ss, ws, Gs, us) {
-         const ns = Fw(ws, hw.JX5Q, hw.YDWg),
+       HWr(rr, Wr, or, mr) {
+         this.__wbg_generation !== vr && Jr("b_");
+         const xr = AW(Wr, GW.RtB7, GW.Scib),
```

#### 157. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L486` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L599) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L486)

```diff
-           Es = Fw(Gs, hw.JX5Q, hw.YDWg),
+           Zr = AW(or, GW.RtB7, GW.Scib),
```

#### 158. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L488` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L601) · [Before (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L488)

```diff
-           bs = Fw(us, hw.JX5Q, hw.YDWg),
+           Rr = AW(mr, GW.RtB7, GW.Scib),
```

#### 159. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L490` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L603) · [Before (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L490)

```diff
-         hw.KWQL(this.__wbg_ptr, ss, ns, cs, Es, Ks, bs, os)
+         GW.Bzeb(this.__wbg_ptr, rr, xr, Vr, Zr, dr, Rr, gr)
```

#### 160. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L492-L493` → after: `L605-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L605-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L605-L606) · [Before (L492-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L492-L493)

```diff
-       gjs(ss, ws, Gs, us) {
-         hw.xihA(this.__wbg_ptr, ss, ws, Gs, us)
+       uWr(rr, Wr, or, mr) {
+         this.__wbg_generation !== vr && Jr("b_"), GW.avNb(this.__wbg_ptr, rr, Wr, or, mr)
```

#### 161. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L495-L496` → after: `L608-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L608-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L608-L610) · [Before (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L495-L496)

```diff
-       rjs(ss, ws, Gs, us, ns) {
-         const cs = Fw(Gs, hw.JX5Q, hw.YDWg),
+       TWr(rr, Wr, or, mr, xr) {
+         this.__wbg_generation !== vr && Jr("b_");
+         const Vr = AW(or, GW.RtB7, GW.Scib),
```

#### 162. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L498` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L612) · [Before (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L498)

```diff
-           Ks = Fw(us, hw.JX5Q, hw.YDWg),
+           dr = AW(mr, GW.RtB7, GW.Scib),
```

#### 163. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L500` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L614) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L500)

```diff
-         return hw.xDWo(this.__wbg_ptr, ss, ws, cs, Es, Ks, bs, ns) >>> 0
+         return GW.RbSB(this.__wbg_ptr, rr, Wr, Vr, Zr, dr, Rr, xr) >>> 0
```

#### 164. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L502-L503` → after: `L616-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L616-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L616-L618) · [Before (L502-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L502-L503)

```diff
-       Pjs(ss, ws, Gs, us) {
-         const ns = Fw(ws, hw.JX5Q, hw.YDWg),
+       IWr(rr, Wr, or, mr) {
+         this.__wbg_generation !== vr && Jr("b_");
+         const xr = AW(Wr, GW.RtB7, GW.Scib),
```

#### 165. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L505` → after: `L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L620) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L505)

```diff
-           Es = gw(Gs, hw.JX5Q),
+           Zr = QW(or, GW.RtB7),
```

#### 166. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L507` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L622) · [Before (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L507)

```diff
-         return hw.Cwqx(this.__wbg_ptr, ss, ns, cs, Es, Ks, us) >>> 0
+         return GW.Y6HS(this.__wbg_ptr, rr, xr, Vr, Zr, dr, mr) >>> 0
```

#### 167. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L509-L510` → after: `L624-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L624-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L624-L625) · [Before (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L509-L510)

```diff
-       YKs(ss) {
-         as(ss, Es);
+       NWr(rr) {
+         this.__wbg_generation !== vr && Jr("b_"), Yr(rr, Zr), rr.__wbg_generation !== vr && Jr("Renderer");
```

#### 168. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L512` → after: `L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L627) · [Before (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L512)

```diff
-         return 0 !== hw.gXqA(this.__wbg_ptr, ws)
+         return 0 !== GW.mRFF(this.__wbg_ptr, Wr)
```

#### 169. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L514-L515` → after: `L629-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L629-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L629-L631) · [Before (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L514-L515)

```diff
-       aKs(ss, ws, Gs, us, ns) {
-         var cs = lw(ss) ? 0 : mw(ss, hw.JX5Q),
+       UWr(rr, Wr, or, mr, xr) {
+         this.__wbg_generation !== vr && Jr("b_");
+         var Vr = KW(rr) ? 0 : lW(rr, GW.RtB7),
```

#### 170. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L517` → after: `L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L633) · [Before (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L517)

```diff
-         const Ks = rw(ws, hw.JX5Q),
+         const dr = FW(Wr, GW.RtB7),
```

#### 171. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L519` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L635) · [Before (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L519)

```diff
-           os = yw(Gs, hw.JX5Q),
+           gr = CW(or, GW.RtB7),
```

#### 172. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L521` → after: `L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L637) · [Before (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L521)

```diff
-           Us = gw(us, hw.JX5Q),
+           nr = QW(mr, GW.RtB7),
```

#### 173. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L523` → after: `L639-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L639-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L639-L643) · [Before (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L523)

```diff
-         return 0 !== hw.k1NR(this.__wbg_ptr, cs, Es, Ks, bs, os, Zs, Us, Ps, ns)
+         return 0 !== GW.H16j(this.__wbg_ptr, Vr, Zr, dr, Rr, gr, Xr, nr, Sr, xr)
+       }
+       zWr(rr, Wr) {
+         this.__wbg_generation !== vr && Jr("b_");
+         return 0 !== GW.LDPF(this.__wbg_ptr, rr, Wr)
```

#### 174. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L525-L526` → after: `L645-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L645-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L645-L647) · [Before (L525-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L525-L526)

```diff
-       Djs() {
-         const ss = hw.tPgQ(this.__wbg_ptr);
+       YWr() {
+         this.__wbg_generation !== vr && Jr("b_");
+         const rr = GW.utdX(this.__wbg_ptr);
```

#### 175. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L528` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L649) · [Before (L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L528)

```diff
-         return hw.ZbE2(ss[0], 4 * ss[1], 4), ws
+         return GW.fPGc(rr[0], 4 * rr[1], 4), Wr
```

#### 176. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L530-L531` → after: `L651-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L651-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L651-L653) · [Before (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L530-L531)

```diff
-       yjs(ss) {
-         const ws = hw.HuvL(this.__wbg_ptr, ss);
+       sWr(rr) {
+         this.__wbg_generation !== vr && Jr("b_");
+         const Wr = GW.HBHp(this.__wbg_ptr, rr);
```

#### 177. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L533` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L655) · [Before (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L533)

```diff
-         return hw.ZbE2(ws[0], 1 * ws[1], 1), Gs
+         return GW.fPGc(Wr[0], 1 * Wr[1], 1), or
```

#### 178. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L535-L536` → after: `L657-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L657-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L657-L659) · [Before (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L535-L536)

```diff
-       Fjs(ss) {
-         const ws = hw.cr3s(this.__wbg_ptr, ss);
+       yWr(rr) {
+         this.__wbg_generation !== vr && Jr("b_");
+         const Wr = GW.UUQX(this.__wbg_ptr, rr);
```

#### 179. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L538` → after: `L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L661) · [Before (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L538)

```diff
-         return hw.ZbE2(ws[0], 4 * ws[1], 4), Gs
+         return GW.fPGc(Wr[0], 4 * Wr[1], 4), or
```

#### 180. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L545` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L668) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L545)

```diff
-         return ws.__wbg_ptr = ss, vs.register(ws, ws.__wbg_ptr, ws), ws
+         return Wr.__wbg_ptr = rr, Wr.__wbg_generation = vr, ur.register(Wr, Wr.__wbg_ptr, Wr), Wr
```

#### 181. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L553` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L678) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L553)

```diff
-         hw.DeBO(ss, 0)
+         GW.apeh(rr, 0)
```

#### 182. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L558` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L683) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L558)

```diff
-       const Gs = Fw(ss, hw.JX5Q, hw.YDWg),
+       const or = AW(rr, GW.RtB7, GW.Scib),
```

#### 183. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L560` → after: `L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L685) · [Before (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L560)

```diff
-         ns = hw.JH68(Gs, us, ws);
+         xr = GW.FglH(or, mr, Wr);
```

#### 184. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L565` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L690) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L565)

```diff
-       hw.X2lo()
+       GW.Npx1()
```

#### 185. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L569` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L694) · [Before (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L569)

```diff
-       return hw.XmMa(ss)
+       return GW.KIu0(rr)
```

#### 186. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L573` → after: `L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L698) · [Before (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L573)

```diff
-       return hw.kk9P()
+       return GW.QGK3()
```

#### 187. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L577` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L702) · [Before (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L577)

```diff
-       return hw.CK5I() >>> 0
+       return GW.eR7N() >>> 0
```

#### 188. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L581` → after: `L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L706) · [Before (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L581)

```diff
-       return 0 !== hw.CQo4(ss)
+       return 0 !== GW.X9PJ(rr)
```

#### 189. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L585` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L710) · [Before (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L585)

```diff
-       return 0 !== hw.T6YW(ss)
+       return 0 !== GW.aJ3D(rr)
```

#### 190. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L589` → after: `L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L714) · [Before (L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L589)

```diff
-       hw.qXAq(ss)
+       GW.P3bh(rr)
```

#### 191. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L593` → after: `L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L718) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L593)

```diff
-       return hw.f1pW() >>> 0
+       return GW.T1JM() >>> 0
```

#### 192. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L597` → after: `L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L722) · [Before (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L597)

```diff
-       return hw.EgbP() >>> 0
+       return GW.lbtS() >>> 0
```

#### 193. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L601` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L726) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L601)

```diff
-       return 0 !== hw.XLv2()
+       return 0 !== GW.plNP()
```

#### 194. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L605` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L730) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L605)

```diff
-       hw.VA4v(lw(ss) ? 0 : Ys(ss))
+       GW.nFaT(KW(rr) ? 0 : Tr(rr))
```

#### 195. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L609` → after: `L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L734) · [Before (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L609)

```diff
-       return zw(hw.Jnrz(Ys(ss), ws, Ys(Gs), us, ns, cs, Es, lw(Ks) ? 16777215 : Ks ? 1 : 0, bs, lw(os) ? Number.MAX_SAFE_INTEGER : os >>> 0, Zs, Us, lw(Ps) ? Number.MAX_SAFE_INTEGER : Ps >>> 0, lw(xs) ? Number.MAX_SAFE_INTEGER : xs >>> 0, lw(qs) ? 16777215 : qs ? 1 : 0, lw(ks) ?  … [truncated]
+       return fW(GW.goFw(Tr(rr), Wr, Tr(or), mr, xr, Vr, Zr, KW(dr) ? 16777215 : dr ? 1 : 0, Rr, KW(gr) ? Number.MAX_SAFE_INTEGER : gr >>> 0, Xr, nr, KW(Sr) ? Number.MAX_SAFE_INTEGER : Sr >>> 0, KW(Er) ? Number.MAX_SAFE_INTEGER : Er >>> 0, KW(Br) ? 16777215 : Br ? 1 : 0, KW(Nr) ?  … [truncated]
```

#### 196. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L613` → after: `L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L738) · [Before (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L613)

```diff
-       return hw.JN0P() >>> 0
+       return GW.srk1() >>> 0
```

#### 197. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L617` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L742) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L617)

```diff
-       hw.KKzH(ss, Ys(ws))
+       GW.n5pZ(rr, Tr(Wr))
```

#### 198. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L621` → after: `L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L746) · [Before (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L621)

```diff
-       hw.Ebmy(ss, Ys(ws))
+       GW.VkgK(rr, Tr(Wr))
```

#### 199. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L625` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L750) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L625)

```diff
-       hw.JWqy(ss, Ys(ws))
+       GW.f6zC(rr, Tr(Wr))
```

#### 200. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L629` → after: `L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L754) · [Before (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L629)

```diff
-       hw.lxoU(ss)
+       GW.eh2Q(rr)
```

#### 201. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L633` → after: `L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L758) · [Before (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L633)

```diff
-       hw.jQQg(ss)
+       GW.MvHF(rr)
```

#### 202. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L637` → after: `L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L762) · [Before (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L637)

```diff
-       const ws = rw(ss, hw.JX5Q),
+       const Wr = FW(rr, GW.RtB7),
```

#### 203. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L639` → after: `L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L764) · [Before (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L639)

```diff
-       return 0 !== hw.vvwn(ws, Gs)
+       return 0 !== GW.yfDT(Wr, or)
```

#### 204. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L643` → after: `L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L768) · [Before (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L643)

```diff
-       hw.SrvB(ss)
+       GW.WrRO(rr)
```

#### 205. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L647` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L772) · [Before (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L647)

```diff
-       var ws = lw(ss) ? 0 : rw(ss, hw.JX5Q),
+       var Wr = KW(rr) ? 0 : FW(rr, GW.RtB7),
```

#### 206. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L649` → after: `L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L774) · [Before (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L649)

```diff
-       const us = hw.PqmG(ws, Gs);
+       const mr = GW.nZdX(Wr, or);
```

#### 207. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L651` → after: `L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L776) · [Before (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L651)

```diff
-       return 0 !== us[0] && (ns = ds(us[0], us[1]), hw.ZbE2(us[0], 4 * us[1], 4)), ns
+       return 0 !== mr[0] && (xr = jr(mr[0], mr[1]), GW.fPGc(mr[0], 4 * mr[1], 4)), xr
```

#### 208. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L655` → after: `L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L780) · [Before (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L655)

```diff
-       const ss = hw.fNcX();
+       const rr = GW.M2fd();
```
