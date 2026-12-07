# Changed — Bundle Modifications Report (Part 059 / 165)

- **Updated at**: `2026-12-08T03:49 JST`
- **Part**: `59 / 165` (**426** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 058](part-058.md) · [Part 060 →](part-060.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/276.js` (c6caxy.bad429cd → 0b7cto.2022fe5f · continued)

- **File**: `bundles/bloxd.io/chunks/js/276.js` (784 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6)

#### 248. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L2953` → after: `L2953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R2953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L2953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L2953) · [Before (L2953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L2953)

```diff
-   return Qb ? Number(Qb[1]) / 8 * Number(null !== (Lb = Qb[2]) && void 0 !== Lb ? Lb : 1) : 4
+   return gx ? Number(gx[1]) / 8 * Number(null !== (px = gx[2]) && void 0 !== px ? px : 1) : 4
```

#### 249. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L2991` → after: `L2991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R2991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L2991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L2991) · [Before (L2991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L2991)

```diff
-       if (!mb) return this.warnOnce(`format:${Lb}:${Qb.name}`, `${Lb}'s ${Qb.name} (type ${rb.type}, size ${rb.getSize()}) has no WebGPU vertex format`), null;
+       if (!zx) return this.warnOnce(`format:${px}:${gx.name}`, `${px}'s ${gx.name} (type ${Fx.type}, size ${Fx.getSize()}) has no WebGPU vertex format`), null;
```

#### 250. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3012` → after: `L3012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3012) · [Before (L3012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3012)

```diff
-     if (Vb.length > this.limits.maxVertexBuffers) return this.warnOnce(`slots:${Lb}`, `${Lb} needs ${Vb.length} vertex buffers`), null;
+     if (Px.length > this.limits.maxVertexBuffers) return this.warnOnce(`slots:${px}`, `${px} needs ${Px.length} vertex buffers`), null;
```

#### 251. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3015-L3016` → after: `L3015-L3016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3015-L3016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3015-L3016) · [Before (L3015-L3016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3015-L3016)

```diff
-       rb += `${Ab.stride}${"instance"===Ab.step?"i":"v"}`;
-       for (const bb of Ab.attributes) rb += `,${bb.shaderLocation}:${bb.offset}:${bb.format}`;
+       Fx += `${kx.stride}${"instance"===kx.step?"i":"v"}`;
+       for (const xx of kx.attributes) Fx += `,${xx.shaderLocation}:${xx.offset}:${xx.format}`;
```

#### 252. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3040` → after: `L3040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3040) · [Before (L3040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3040)

```diff
-       sZ: mb,
+       UW: zx,
```

#### 253. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3065-L3067` → after: `L3065-L3067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3065-L3067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3065-L3067) · [Before (L3065-L3067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3065-L3067)

```diff
- var KS = Qb(40620);
- const pS = new KS.jG,
-   MS = new KS.jG,
+ var Bb = gx(40660);
+ const eb = new Bb.rN,
+   Xb = new Bb.rN,
```

#### 254. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3082` → after: `L3082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3082) · [Before (L3082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3082)

```diff
-   const Hb = null !== (Yb = ES.get(Lb)) && void 0 !== Yb ? Yb : 0;
+   const Ux = null !== (Zx = Qb.get(px)) && void 0 !== Zx ? Zx : 0;
```

#### 255. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3089` → after: `L3089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3089) · [Before (L3089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3089)

```diff
-     pS.set(Lb.distance * Math.cos(Qb) * Math.cos(bb), Lb.distance * Math.sin(-bb), Lb.distance * Math.sin(Qb) * Math.cos(bb)), KS.Quaternion.FromUnitVectorsToRef(KS.jG.UpReadOnly, MS.set(Lb.up[0], Lb.up[1], Lb.up[2]), oS), pS.rotateByQuaternionToRef(oS, pS)
+     eb.set(px.distance * Math.cos(gx) * Math.cos(xx), px.distance * Math.sin(-xx), px.distance * Math.sin(gx) * Math.cos(xx)), Bb.Quaternion.FromUnitVectorsToRef(Bb.rN.UpReadOnly, Xb.set(px.up[0], px.up[1], px.up[2]), yb), eb.rotateByQuaternionToRef(yb, eb)
```

#### 256. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3100` → after: `L3100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3100) · [Before (L3100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3100)

```diff
-   const Vb = Lb.HSb;
+   const Px = px.xUx;
```

#### 257. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3140` → after: `L3140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3140) · [Before (L3140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3140)

```diff
-   } = IL.x, Qb = GPUShaderStage.FRAGMENT;
+   } = Dp.w, gx = GPUShaderStage.FRAGMENT;
```

#### 258. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3163` → after: `L3163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3163) · [Before (L3163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3163)

```diff
-   } = IL.x;
+   } = Dp.w;
```

#### 259. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3172` → after: `L3172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3172) · [Before (L3172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3172)

```diff
- const DS = [...new Set((null !== (CS = WH().match(/\bsky\.\w+/g)) && void 0 !== CS ? CS : []).map((bb => bb.slice(4))))].map((bb => sH.slots.get(bb)));
+ const rb = [...new Set((null !== (Vb = iU().match(/\bsky\.\w+/g)) && void 0 !== Vb ? Vb : []).map((xx => xx.slice(4))))].map((xx => hU.slots.get(xx)));
```

#### 260. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3265-L3266` → after: `L3265-L3266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3265-L3266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3265-L3266) · [Before (L3265-L3266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3265-L3266)

```diff
- var ZS = Qb(41078),
-   nS = Qb(40919);
+ var Eb = gx(41129),
+   jb = gx(40989);
```

#### 261. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3368-L3369` → after: `L3368-L3369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3368-L3369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3368-L3369) · [Before (L3368-L3369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3368-L3369)

```diff
-     this.geometry = (0, nS.j)(function() {
-       const bb = (0, ZS.j)({
+     this.geometry = (0, jb.m)(function() {
+       const xx = (0, Eb.k)({
```

#### 262. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3413` → after: `L3413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3413) · [Before (L3413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3413)

```diff
-     return Hb && Vr(this.cone, Qb.projectionMatrix, Qb.worldMatrix, Qb.renderWidth, Qb.renderHeight) ? Hb : null
+     return Ux && UF(this.cone, gx.projectionMatrix, gx.worldMatrix, gx.renderWidth, gx.renderHeight) ? Ux : null
```

#### 263. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3437` → after: `L3437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3437) · [Before (L3437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3437)

```diff
-     for (const rb of bb) rb === Vb ? this.list.push(Hb, Sb) : this.list.push(rb === bb[0] ? Lb : rb === Qb ? Yb : rb);
+     for (const Fx of xx) Fx === Px ? this.list.push(Ux, bx) : this.list.push(Fx === xx[0] ? px : Fx === gx ? Zx : Fx);
```

#### 264. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3456` → after: `L3456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3456) · [Before (L3456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3456)

```diff
-         for (let Yb = 0; Yb < Qb.length; Yb += 4) Qb[Yb + 2] > 0 && Qb[Yb + 3] > 0 && (bb.setScissorRect(Qb[Yb], Qb[Yb + 1], Qb[Yb + 2], Qb[Yb + 3]), Hb[0] = Yb < 16 ? fb : rb, Sb += Lb(Hb));
+         for (let Zx = 0; Zx < gx.length; Zx += 4) gx[Zx + 2] > 0 && gx[Zx + 3] > 0 && (xx.setScissorRect(gx[Zx], gx[Zx + 1], gx[Zx + 2], gx[Zx + 3]), Ux[0] = Zx < 16 ? fx : Fx, bx += px(Ux));
```

#### 265. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3480` → after: `L3480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3480) · [Before (L3480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3480)

```diff
-         return !!bb && LQ.c.some((Lb => {
+         return !!xx && gg.e.some((px => {
```

#### 266. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3489` → after: `L3489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3489) · [Before (L3489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3489)

```diff
-     !Lb && Qb && (rb = this.resources.boundTexture(Qb), rb && (Hb.updateMatrixFloats("cubeMatrix", Qb.matrix), Hb.updateFloat("cubeLevel", Qb.level), Hb.updateFloat("cubeOppositeZ", Qb.invertZ ? 1 : 0), Hb.updateFloat("cubeLuminance", "cube" === Qb.source.kind && Qb.source.lumina … [truncated]
+     !px && gx && (Fx = this.resources.boundTexture(gx), Fx && (Ux.updateMatrixFloats("cubeMatrix", gx.matrix), Ux.updateFloat("cubeLevel", gx.level), Ux.updateFloat("cubeOppositeZ", gx.invertZ ? 1 : 0), Ux.updateFloat("cubeLuminance", "cube" === gx.source.kind && gx.source.lumina … [truncated]
```

#### 267. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3493-L3494` → after: `L3493-L3494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3493-L3494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3493-L3494) · [Before (L3493-L3494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3493-L3494)

```diff
-     const Lb = IL.x,
-       Qb = null !== (bb = this.cube) && void 0 !== bb ? bb : this.standInCube();
+     const px = Dp.w,
+       gx = null !== (xx = this.cube) && void 0 !== xx ? xx : this.standInCube();
```

#### 268. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3540` → after: `L3540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3540) · [Before (L3540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3540)

```diff
- var Tr = Qb(42437);
+ var IF = gx(42490);
```

#### 269. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3553` → after: `L3553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3553) · [Before (L3553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3553)

```diff
-     const Qb = IL.r,
+     const gx = Dp.p,
```

#### 270. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3563` → after: `L3563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3563) · [Before (L3563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3563)

```diff
-     }, (0, IL.Q)(), {
+     }, (0, Dp.L)(), {
```

#### 271. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3589` → after: `L3589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3589) · [Before (L3589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3589)

```diff
-       [Vb, Hb] = "tile" === Lb ? ["sky-cells", "r32float"] : ["sky-cell-reach", Tr.e.reach.format];
+       [Px, Ux] = "tile" === px ? ["sky-cells", "r32float"] : ["sky-cell-reach", IF.i.reach.format];
```

#### 272. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3592` → after: `L3592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3592) · [Before (L3592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3592)

```diff
-       size: [Tr.e.size, Tr.e.size],
+       size: [IF.i.size, IF.i.size],
```

#### 273. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3609` → after: `L3609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3609) · [Before (L3609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3609)

```diff
-   return `${bb.depth?"-depth":""}${bb.sunShadow?"-shadow":""}${bb.shadowMask?"-mask":""}${bb.sky?"-sky":""}${bb.noise?"-noise":""}${bb.cells?"-cells":""}${"reach"===bb.cells?"-reach":""}`
+   return `${xx.depth?"-depth":""}${xx.sunShadow?"-shadow":""}${xx.shadowMask?"-mask":""}${xx.sky?"-sky":""}${xx.noise?"-noise":""}${xx.cells?"-cells":""}${"reach"===xx.cells?"-reach":""}`
```

#### 274. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3614` → after: `L3614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3614) · [Before (L3614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3614)

```diff
-   return `${bb.depth||Lb&&bb.shadowMask?"terrain-":""}shader-pack-inputs${Pr(bb)}`
+   return `${xx.depth||px&&xx.shadowMask?"terrain-":""}shader-pack-inputs${LF(xx)}`
```

#### 275. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3624` → after: `L3624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3624) · [Before (L3624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3624)

```diff
-       binding: IL.d,
+       binding: Dp.c,
```

#### 276. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3628` → after: `L3628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3628) · [Before (L3628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3628)

```diff
-         minBindingSize: IL.i
+         minBindingSize: Dp.f
```

#### 277. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3631` → after: `L3631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3631) · [Before (L3631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3631)

```diff
-       binding: IL.F,
+       binding: Dp.G,
```

#### 278. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3638` → after: `L3638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3638) · [Before (L3638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3638)

```diff
-         binding: IL.v,
+         binding: Dp.s,
```

#### 279. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3645` → after: `L3645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3645) · [Before (L3645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3645)

```diff
-           Lb = IL.y;
+           px = Dp.A;
```

#### 280. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3653` → after: `L3653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3653) · [Before (L3653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3653)

```diff
-           binding: Lb.Uw,
+           binding: px.fw,
```

#### 281. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3691` → after: `L3691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3691) · [Before (L3691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3691)

```diff
-         binding: IL.B,
+         binding: Dp.D,
```

#### 282. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3698` → after: `L3698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3698) · [Before (L3698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3698)

```diff
-           Lb = IL.x;
+           px = Dp.w;
```

#### 283. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3723` → after: `L3723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3723) · [Before (L3723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3723)

```diff
-           binding: IL.q.texture,
+           binding: Dp.n.texture,
```

#### 284. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3729` → after: `L3729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3729) · [Before (L3729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3729)

```diff
-           binding: IL.q.sampler,
+           binding: Dp.n.sampler,
```

#### 285. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3738` → after: `L3738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3738) · [Before (L3738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3738)

```diff
-         binding: Tr.e.texture,
+         binding: IF.i.texture,
```

#### 286. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3744` → after: `L3744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3744) · [Before (L3744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3744)

```diff
-         binding: Tr.e.reach.texture,
+         binding: IF.i.reach.texture,
```

#### 287. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3801` → after: `L3801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3801) · [Before (L3801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3801)

```diff
-     this.device = bb, this.sunShadow = Qb, this.sky = Yb, this.bindGroup = void 0, this.buffer = void 0, this.textures = void 0, this.data = new ArrayBuffer(IL.i), this.partsBindGroups = [], this.depthView = null, this.maskView = null, this.skyVersion = -1, this.buffer = bb.creat … [truncated]
+     this.device = xx, this.sunShadow = gx, this.sky = Zx, this.bindGroup = void 0, this.buffer = void 0, this.textures = void 0, this.data = new ArrayBuffer(Dp.f), this.partsBindGroups = [], this.depthView = null, this.maskView = null, this.skyVersion = -1, this.buffer = xx.creat … [truncated]
```

#### 288. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3803` → after: `L3803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3803) · [Before (L3803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3803)

```diff
-       size: IL.i,
+       size: Dp.f,
```

#### 289. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3806` → after: `L3806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3806) · [Before (L3806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3806)

```diff
-     const Vb = (0, IL.I)(Lb);
+     const Px = (0, Dp.J)(px);
```

#### 290. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3819` → after: `L3819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3819) · [Before (L3819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3819)

```diff
-       binding: IL.d,
+       binding: Dp.c,
```

#### 291. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3824` → after: `L3824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3824) · [Before (L3824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3824)

```diff
-       binding: IL.F,
+       binding: Dp.G,
```

#### 292. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3831` → after: `L3831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3831) · [Before (L3831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3831)

```diff
-     (0, IL.S)(this.data, {
+     (0, Dp.M)(this.data, {
```

#### 293. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3865` → after: `L3865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3865) · [Before (L3865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3865)

```diff
-           binding: IL.v,
+           binding: Dp.s,
```

#### 294. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3868` → after: `L3868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3868) · [Before (L3868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3868)

```diff
-           binding: IL.B,
+           binding: Dp.D,
```

#### 295. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3876` → after: `L3876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3876) · [Before (L3876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3876)

```diff
-           binding: IL.q.texture,
+           binding: Dp.n.texture,
```

#### 296. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3879` → after: `L3879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3879) · [Before (L3879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3879)

```diff
-           binding: IL.q.sampler,
+           binding: Dp.n.sampler,
```

#### 297. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3884` → after: `L3884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3884) · [Before (L3884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3884)

```diff
-         binding: Tr.e.texture,
+         binding: IF.i.texture,
```

#### 298. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3887` → after: `L3887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3887) · [Before (L3887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3887)

```diff
-         binding: Tr.e.reach.texture,
+         binding: IF.i.reach.texture,
```

#### 299. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3909` → after: `L3909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3909) · [Before (L3909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3909)

```diff
-     bb.setBindGroup(IL.h, this.bindGroupFor(Lb, Qb, Yb, Vb, Hb, Sb))
+     xx.setBindGroup(Dp.d, this.bindGroupFor(px, gx, Zx, Px, Ux, bx))
```

#### 300. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3928` → after: `L3928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3928) · [Before (L3928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3928)

```diff
-     return Qb && !Qb.failed ? Qb : this.plainEarthSky(!1)
+     return gx && !gx.failed ? gx : this.plainEarthSky(!1)
```

#### 301. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3956` → after: `L3956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3956) · [Before (L3956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3956)

```diff
-       }(Qb) ? Qb : null;
+       }(gx) ? gx : null;
```

#### 302. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3966` → after: `L3966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3966) · [Before (L3966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3966)

```diff
-         return Vb.reflectionTexture.level * Lb * Vb.alpha * (null !== (Qb = null === (Yb = bb.unit) || void 0 === Yb ? void 0 : Yb.owner.visibility) && void 0 !== Qb ? Qb : 1)
+         return Px.reflectionTexture.level * px * Px.alpha * (null !== (gx = null === (Zx = xx.unit) || void 0 === Zx ? void 0 : Zx.owner.visibility) && void 0 !== gx ? gx : 1)
```

#### 303. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3986` → after: `L3986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3986) · [Before (L3986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3986)

```diff
-     fb && (fb.slotOffset = Sb.slotOffset = rb.slotOffset, fb.whileCompiling = rb, fb.needs = Sb, Sb.whileCompiling = Lb, Sb.needs = fb, this.meshes.lists.skyDraws[0] = Sb), this.meshes.lists.skyDraws.unshift(fb || rb), Vb && this.pushSkyBodyCover(bb, Yb, fb ? Sb : null, Qb)
+     fx && (fx.slotOffset = bx.slotOffset = Fx.slotOffset, fx.whileCompiling = Fx, fx.needs = bx, bx.whileCompiling = px, bx.needs = fx, this.meshes.lists.skyDraws[0] = bx), this.meshes.lists.skyDraws.unshift(fx || Fx), Px && this.pushSkyBodyCover(xx, Zx, fx ? bx : null, gx)
```

#### 304. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3991` → after: `L3991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3991) · [Before (L3991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3991)

```diff
-       Sb = Vb.wX(Hb, this.meshes.meshSlots.data, this.meshes.view),
+       bx = Px.Cw(Ux, this.meshes.meshSlots.data, this.meshes.view),
```

#### 305. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L3998` → after: `L3998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R3998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L3998) · [Before (L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L3998)

```diff
-           Vb.warm(Qb ? Hb : [Hb[0], Hb[2], Hb[3]]), this.warmCoverGate(bb, Lb, Qb)
+           Px.warm(gx ? Ux : [Ux[0], Ux[2], Ux[3]]), this.warmCoverGate(xx, px, gx)
```

#### 306. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4036` → after: `L4036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4036) · [Before (L4036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4036)

```diff
-       const Lb = this.meshes.programOnce(`${bb.key}-cover`, `${bb.key}-cover`, bb.packParts, "the sky's cover of the sun and moon", (() => vH(this.skyPackVariant, {
+       const px = this.meshes.programOnce(`${xx.key}-cover`, `${xx.key}-cover`, xx.packParts, "the sky's cover of the sun and moon", (() => RU(this.skyPackVariant, {
```

#### 307. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4064` → after: `L4064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4064) · [Before (L4064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4064)

```diff
-       Sb = Hb.frame !== this.meshes.frame && this.meshes.modelUniforms.refreshModelUniforms(bb.unit.owner.N_(), Hb, Vb, this.meshes.view),
+       bx = Ux.frame !== this.meshes.frame && this.meshes.modelUniforms.refreshModelUniforms(xx.unit.owner.pG(), Ux, Px, this.meshes.view),
```

#### 308. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4076` → after: `L4076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4076) · [Before (L4076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4076)

```diff
-           key: `${bb.key}|cover-body1`,
+           key: `${xx.key}|cover-body1`,
```

#### 309. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4081` → after: `L4081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4081) · [Before (L4081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4081)

```diff
-           key: `${bb.key}|cover-body2`,
+           key: `${xx.key}|cover-body2`,
```

#### 310. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4087` → after: `L4087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4087) · [Before (L4087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4087)

```diff
-           key: `${bb.key}|cover-night`,
+           key: `${xx.key}|cover-night`,
```

#### 311. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4120` → after: `L4120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4120) · [Before (L4120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4120)

```diff
-         } = bb === this.earthSkyStarsOnly ? dH : wr;
+         } = xx === this.earthSkyStarsOnly ? xb : wF;
```

#### 312. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4123` → after: `L4123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4123) · [Before (L4123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4123)

```diff
-           key: `${fb.key}|stars`,
+           key: `${fx.key}|stars`,
```

#### 313. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4129` → after: `L4129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4129) · [Before (L4129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4129)

```diff
-         key: `${fb.key}|open`,
+         key: `${fx.key}|open`,
```

#### 314. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4172` → after: `L4172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4172) · [Before (L4172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4172)

```diff
-       } = Tr.e.bindings,
+       } = IF.i.bindings,
```

#### 315. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4182` → after: `L4182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4182) · [Before (L4182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4182)

```diff
-         binding: IL.d,
+         binding: Dp.c,
```

#### 316. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4188` → after: `L4188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4188) · [Before (L4188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4188)

```diff
-         binding: IL.q.texture,
+         binding: Dp.n.texture,
```

#### 317. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4194` → after: `L4194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4194) · [Before (L4194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4194)

```diff
-         binding: IL.q.sampler,
+         binding: Dp.n.sampler,
```

#### 318. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4207` → after: `L4207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4207) · [Before (L4207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4207)

```diff
-         size: IL.i,
+         size: Dp.f,
```

#### 319. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4229` → after: `L4229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4229) · [Before (L4229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4229)

```diff
-           binding: IL.d,
+           binding: Dp.c,
```

#### 320. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4234` → after: `L4234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4234) · [Before (L4234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4234)

```diff
-           binding: IL.q.texture,
+           binding: Dp.n.texture,
```

#### 321. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4237` → after: `L4237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4237) · [Before (L4237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4237)

```diff
-           binding: IL.q.sampler,
+           binding: Dp.n.sampler,
```

#### 322. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4245` → after: `L4245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4245) · [Before (L4245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4245)

```diff
-     const Yb = null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.skyCellsCodeId()) && void 0 !== Lb ? Lb : 0;
+     const Zx = null !== (px = null === xx || void 0 === xx ? void 0 : xx.skyCellsCodeId()) && void 0 !== px ? px : 0;
```

#### 323. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4274` → after: `L4274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4274) · [Before (L4274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4274)

```diff
-     bb && (Sb.setPipeline(bb), Sb.setBindGroup(0, Qb), Sb.setBindGroup(1, Yb), Sb.setBindGroup(2, Yb), Sb.setBindGroup(IL.h, Vb), Sb.dispatchWorkgroups(Tr.e.workgroups, Tr.e.workgroups), this.tile = this.codeId);
+     xx && (bx.setPipeline(xx), bx.setBindGroup(0, gx), bx.setBindGroup(1, Zx), bx.setBindGroup(2, Zx), bx.setBindGroup(Dp.d, Px), bx.dispatchWorkgroups(IF.i.workgroups, IF.i.workgroups), this.tile = this.codeId);
```

#### 324. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4276` → after: `L4276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4276) · [Before (L4276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4276)

```diff
-     rb && (Sb.setPipeline(rb), Sb.setBindGroup(0, this.reach.group), Sb.dispatchWorkgroups(Tr.e.reach.workgroups, Tr.e.reach.workgroups), this.reached = this.tile), Sb.end(), this.device.queue.submit([Hb.finish()])
+     Fx && (bx.setPipeline(Fx), bx.setBindGroup(0, this.reach.group), bx.dispatchWorkgroups(IF.i.reach.workgroups, IF.i.reach.workgroups), this.reached = this.tile), bx.end(), this.device.queue.submit([Ux.finish()])
```

#### 325. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4282` → after: `L4282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4282) · [Before (L4282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4282)

```diff
-         code: (0, IL.M)() + Lb + Tr.c
+         code: (0, Dp.K)() + px + IF.c
```

#### 326. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4284` → after: `L4284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4284) · [Before (L4284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4284)

```diff
-       Yb = Tr.e.entries.bake;
+       Zx = IF.i.entries.bake;
```

#### 327. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4286` → after: `L4286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4286) · [Before (L4286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4286)

```diff
-       label: `${Br}-${Yb}`,
+       label: `${WF}-${Zx}`,
```

#### 328. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4302` → after: `L4302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4302) · [Before (L4302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4302)

```diff
-     } = Tr.e.reach, Qb = GPUShaderStage.COMPUTE, Yb = tr(this.device, [{
+     } = IF.i.reach, gx = GPUShaderStage.COMPUTE, Zx = OF(this.device, [{
```

#### 329. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4313` → after: `L4313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4313) · [Before (L4313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4313)

```diff
-         format: Tr.e.reach.format
+         format: IF.i.reach.format
```

#### 330. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4330-L4331` → after: `L4330-L4331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4330-L4331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4330-L4331) · [Before (L4330-L4331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4330-L4331)

```diff
-       label: `${Br}-reach`,
-       code: Tr.d
+       label: `${WF}-reach`,
+       code: IF.g
```

#### 331. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4333` → after: `L4333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4333) · [Before (L4333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4333)

```diff
-       label: `${Br}-reach`,
+       label: `${WF}-reach`,
```

#### 332. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4337` → after: `L4337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4337) · [Before (L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4337)

```diff
-       label: `${Br}-${Lb}`,
+       label: `${WF}-${px}`,
```

#### 333. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4346` → after: `L4346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4346) · [Before (L4346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4346)

```diff
-       Hb.failed = !0, console.error("Lite: the sky cell reach pass failed to build, so the reach holds 0s, which skips nothing", bb), AL(this.device, "mesh", `${Br}-reach`, bb)
+       Ux.failed = !0, console.error("Lite: the sky cell reach pass failed to build, so the reach holds 0s, which skips nothing", xx), kp(this.device, "mesh", `${WF}-reach`, xx)
```

#### 334. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4405` → after: `L4405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4405) · [Before (L4405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4405)

```diff
-   return bb.gpu[eb.g.lite] ??= bb.materials.map(((Lb, Qb) => ({
+   return xx.gpu[Cx.f.lite] ??= xx.materials.map(((px, gx) => ({
```

#### 335. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4414` → after: `L4414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4414) · [Before (L4414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4414)

```diff
-   return null !== (Lb = null !== (Qb = null === (Yb = bb.parts.materials[bb.range]) || void 0 === Yb ? void 0 : Yb.mirror) && void 0 !== Qb ? Qb : bb.owner.material) && void 0 !== Lb ? Lb : null
+   return null !== (px = null !== (gx = null === (Zx = xx.parts.materials[xx.range]) || void 0 === Zx ? void 0 : Zx.mirror) && void 0 !== gx ? gx : xx.owner.material) && void 0 !== px ? px : null
```

#### 336. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4423` → after: `L4423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4423) · [Before (L4423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4423)

```diff
-     this.selectedCount = 0, this.model = null, this.mirror = null, this.groups = new Map, this.batches = new WeakMap, this.rows = new Int32Array(0), this.frame = 0, this.warnOnce = (0, oL.e)("Lite: ")
+     this.selectedCount = 0, this.model = null, this.mirror = null, this.groups = new Map, this.batches = new WeakMap, this.rows = new Int32Array(0), this.frame = 0, this.warnOnce = (0, Xp.b)("Lite: ")
```

#### 337. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4429` → after: `L4429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4429) · [Before (L4429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4429)

```diff
-     return this.model.nodes.IF
+     return this.model.nodes.ys
```

#### 338. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4458` → after: `L4458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4458) · [Before (L4458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4458)

```diff
-       Qb && !Qb.isBlocked && Qb.isEnabled() && !Qb.gF.hasAZeroComponent && Hb.selects(bb, Lb.frustum) && (this.activate(Qb, bb), this.selectedCount++)
+       gx && !gx.isBlocked && gx.isEnabled() && !gx.os.hasAZeroComponent && Ux.selects(xx, px.frustum) && (this.activate(gx, xx), this.selectedCount++)
```

#### 339. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4479` → after: `L4479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4479) · [Before (L4479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4479)

```diff
-     if (!bb.P_) {
+     if (!xx.wG) {
```

#### 340. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4481` → after: `L4481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4481) · [Before (L4481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4481)

```diff
-       if (Qb.SFb) {
+       if (gx.Vzx) {
```

#### 341. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4488-L4489` → after: `L4488-L4489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4488-L4489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4488-L4489) · [Before (L4488-L4489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4488-L4489)

```diff
-       Yb = Qb.rFb;
-     if (Yb._getWorldMatrixDeterminant() >= 0 !== Qb._getWorldMatrixDeterminant() >= 0) return void this.warnOnce(`mirrored:${Yb.name}`, `A mirrored InstancedMesh of ${Yb.name} is not drawn yet`);
+       Zx = gx.Mzx;
+     if (Zx._getWorldMatrixDeterminant() >= 0 !== gx._getWorldMatrixDeterminant() >= 0) return void this.warnOnce(`mirrored:${Zx.name}`, `A mirrored InstancedMesh of ${Zx.name} is not drawn yet`);
```

#### 342. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4547` → after: `L4547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4547) · [Before (L4547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4547)

```diff
-     this.zA = new Map, this.enabled = [], this.groups = new Map, this.SF = [], this.warned = new Set, this.selected = 0, this.drawn = 0
+     this.vk = new Map, this.enabled = [], this.groups = new Map, this.gs = [], this.warned = new Set, this.selected = 0, this.drawn = 0
```

#### 343. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4550` → after: `L4550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4550) · [Before (L4550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4550)

```diff
-     if (this.zA.has(bb)) return;
+     if (this.vk.has(xx)) return;
```

#### 344. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4554` → after: `L4554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4554) · [Before (L4554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4554)

```diff
-         this.NK(Lb, bb)
+         this.pT(px, xx)
```

#### 345. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4559` → after: `L4559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4559) · [Before (L4559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4559)

```diff
-     this.zA.set(bb, Lb), this.NK(Lb, bb.isEnabled())
+     this.vk.set(xx, px), this.pT(px, xx.isEnabled())
```

#### 346. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4562-L4563` → after: `L4562-L4563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4562-L4563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4562-L4563) · [Before (L4562-L4563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4562-L4563)

```diff
-     const Lb = this.zA.get(bb);
-     Lb && (Lb.observer.remove(!0), this.NK(Lb, !1), this.zA.delete(bb))
+     const px = this.vk.get(xx);
+     px && (px.observer.remove(!0), this.pT(px, !1), this.vk.delete(xx))
```

#### 347. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4566` → after: `L4566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4566) · [Before (L4566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4566)

```diff
-     for (const bb of this.zA.values()) bb.steady = null
+     for (const xx of this.vk.values()) xx.steady = null
```

#### 348. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4569` → after: `L4569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4569) · [Before (L4569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4569)

```diff
-     return this.zA.get(bb)
+     return this.vk.get(xx)
```

#### 349. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4575` → after: `L4575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4575) · [Before (L4575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4575)

```diff
-       zA: this.zA.size
+       vk: this.vk.size
```

#### 350. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4583` → after: `L4583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4583) · [Before (L4583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4583)

```diff
-     for (const Lb of this.SF) bb(Lb.mesh, "opaque", 0)
+     for (const px of this.gs) xx(px.mesh, "opaque", 0)
```

#### 351. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4592` → after: `L4592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4592) · [Before (L4592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4592)

```diff
-     if (this.drawn = 0, this.selected = 0, this.SF.length = 0, this.groups.forEach(Zr), !bb) return;
+     if (this.drawn = 0, this.selected = 0, this.gs.length = 0, this.groups.forEach(EF), !xx) return;
```

#### 352. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4597` → after: `L4597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4597) · [Before (L4597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4597)

```diff
-         this.selected++, this.SF.push(Vb);
+         this.selected++, this.gs.push(Px);
```

#### 353. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4601` → after: `L4601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4601) · [Before (L4601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4601)

```diff
-       if (Hb.isBlocked || Hb.gF.hasAZeroComponent) continue;
+       if (Ux.isBlocked || Ux.os.hasAZeroComponent) continue;
```

#### 354. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4603-L4604` → after: `L4603-L4604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4603-L4604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4603-L4604) · [Before (L4603-L4604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4603-L4604)

```diff
-       if (Hb.SFb) {
-         this.warned.has(Hb.name) || (this.warned.add(Hb.name), console.warn(`Lite: thin instance base ${Hb.name} has InstancedMeshes and is not drawn`));
+       if (Ux.Vzx) {
+         this.warned.has(Ux.name) || (this.warned.add(Ux.name), console.warn(`Lite: thin instance base ${Ux.name} has InstancedMeshes and is not drawn`));
```

#### 355. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4637` → after: `L4637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4637) · [Before (L4637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4637)

```diff
- var vr = Qb(43483);
+ var RF = gx(43536);
```

#### 356. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4640` → after: `L4640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4640) · [Before (L4640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4640)

```diff
-     this.bundle = null, this.stale = !0, this.zA = new Set
+     this.bundle = null, this.stale = !0, this.vk = new Set
```

#### 357. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4645-L4646` → after: `L4645-L4646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4645-L4646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4645-L4646) · [Before (L4645-L4646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4645-L4646)

```diff
-     this.device = bb, this.slots = Lb, this.host = Qb, this.records = new Map, this.freeSlots = [], this.slotCount = 0, this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1, this.args = new Uint32Array(320), this.argsBuffer = void 0, this.argsDirty = !1, this.main = new R … [truncated]
-       bb.seen !== this.frame && (bb.draw && (bb.draw = null, this.args[5 * bb.slot + 1] = 0, this.argsDirty = !0, this.fn.stale ||= bb.fn), this.frame - bb.seen > 120 && (this.records.delete(bb.unit), this.freeSlots.push(bb.slot), bb.recorded && (this.bundleOf(bb).stale = !0)))
+     this.device = xx, this.slots = px, this.host = gx, this.records = new Map, this.freeSlots = [], this.slotCount = 0, this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1, this.args = new Uint32Array(320), this.argsBuffer = void 0, this.argsDirty = !1, this.main = new A … [truncated]
+       xx.seen !== this.frame && (xx.draw && (xx.draw = null, this.args[5 * xx.slot + 1] = 0, this.argsDirty = !0, this.cW.stale ||= xx.cW), this.frame - xx.seen > 120 && (this.records.delete(xx.unit), this.freeSlots.push(xx.slot), xx.recorded && (this.bundleOf(xx).stale = !0)))
```

#### 358. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4649` → after: `L4649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4649) · [Before (L4649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4649)

```diff
-       let Yb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (Lb = null === (Qb = globalThis.navigator) || void 0 === Qb ? void 0 : Qb.userAgent) && void 0 !== Lb ? Lb : "";
+       let Zx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (px = null === (gx = globalThis.navigator) || void 0 === gx ? void 0 : gx.userAgent) && void 0 !== px ? px : "";
```

#### 359. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4652` → after: `L4652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4652) · [Before (L4652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4652)

```diff
-     }(bb), (0, vr.y)(this.direct)
+     }(xx), (0, RF.I)(this.direct)
```

#### 360. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4655` → after: `L4655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4655) · [Before (L4655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4655)

```diff
-     this.frame++, this.drawn = 0, this.directThisFrame = this.direct, (0, vr.y)(this.directThisFrame)
+     this.frame++, this.drawn = 0, this.directThisFrame = this.direct, (0, RF.I)(this.directThisFrame)
```

#### 361. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4662` → after: `L4662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4662) · [Before (L4662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4662)

```diff
-     return bb.fn ? this.fn : this.main
+     return xx.cW ? this.cW : this.main
```

#### 362. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4668` → after: `L4668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4668) · [Before (L4668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4668)

```diff
-     bb.seen = this.frame, bb.fn && null === bb.draw && (this.fn.stale = !0), bb.draw = Lb, this.drawn++, Qb && this.slots.write(bb.slot, Qb, Yb) && (this.slotsFrom = Math.min(this.slotsFrom, bb.slot), this.slotsTo = Math.max(this.slotsTo, bb.slot));
+     xx.seen = this.frame, xx.cW && null === xx.draw && (this.cW.stale = !0), xx.draw = px, this.drawn++, gx && this.slots.write(xx.slot, gx, Zx) && (this.slotsFrom = Math.min(this.slotsFrom, xx.slot), this.slotsTo = Math.max(this.slotsTo, xx.slot));
```

#### 363. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4671` → after: `L4671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4671) · [Before (L4671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4671)

```diff
-     Vb[Hb] === Lb.count && Vb[Hb + 1] === Lb.instances && Vb[Hb + 2] === Lb.first || (Vb[Hb] = Lb.count, Vb[Hb + 1] = Lb.instances, Vb[Hb + 2] = Lb.first, this.argsDirty = !0, this.fn.stale ||= bb.fn)
+     Px[Ux] === px.count && Px[Ux + 1] === px.instances && Px[Ux + 2] === px.first || (Px[Ux] = px.count, Px[Ux + 1] = px.instances, Px[Ux + 2] = px.first, this.argsDirty = !0, this.cW.stale ||= xx.cW)
```

#### 364. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4677` → after: `L4677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4677) · [Before (L4677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4677)

```diff
-     for (const Lb of this.records.values()) Lb.draw && Lb.seen === this.frame && !Lb.fn && bb(Lb.draw, this.slots.data, Lb.slot * yV / 4)
+     for (const px of this.records.values()) px.draw && px.seen === this.frame && !px.cW && xx(px.draw, this.slots.data, px.slot * uP / 4)
```

#### 365. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4680` → after: `L4680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4680) · [Before (L4680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4680)

```diff
-     this.main.stale ||= this.main.zA.has(bb), this.fn.stale ||= this.fn.zA.has(bb)
+     this.main.stale ||= this.main.vk.has(xx), this.cW.stale ||= this.cW.vk.has(xx)
```

#### 366. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4683` → after: `L4683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4683) · [Before (L4683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4683)

```diff
-     this.main.stale = !0, this.fn.stale = !0
+     this.main.stale = !0, this.cW.stale = !0
```

#### 367. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4689-L4690` → after: `L4689-L4690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4689-L4690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4689-L4690) · [Before (L4689-L4690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4689-L4690)

```diff
-     if (!Yb) return this.main.bundle = null, this.fn.bundle = null, this.recordedSceneGroup = null, this.encode(bb, Lb, Qb, "direct"), this.drawn;
-     this.recordedTarget === Qb && this.recordedSceneGroup === Yb || (this.recordedTarget = Qb, this.recordedSceneGroup = Yb, this.main.stale = !0, this.fn.stale = !0);
+     if (!Zx) return this.main.bundle = null, this.cW.bundle = null, this.recordedSceneGroup = null, this.encode(xx, px, gx, "direct"), this.drawn;
+     this.recordedTarget === gx && this.recordedSceneGroup === Zx || (this.recordedTarget = gx, this.recordedSceneGroup = Zx, this.main.stale = !0, this.cW.stale = !0);
```

#### 368. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4692` → after: `L4692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4692) · [Before (L4692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4692)

```diff
-       Hb = this.fn;
+       Ux = this.cW;
```

#### 369. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4695-L4696` → after: `L4695-L4696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4695-L4696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4695-L4696) · [Before (L4695-L4696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4695-L4696)

```diff
-     const rb = (0, vr.h)();
-     return (Hb.stale || this.rangedEpoch !== rb) && (this.rangedEpoch = rb, Hb.bundle = this.drawsRanged() ? this.record(Lb, Qb, Yb, "fn") : this.noRangedBundle(), Sb = !0), Sb && (this.bundles = Hb.bundle ? [Vb.bundle, Hb.bundle] : [Vb.bundle]), bb.executeBundles(this.bundles),  … [truncated]
+     const Fx = (0, RF.n)();
+     return (Ux.stale || this.rangedEpoch !== Fx) && (this.rangedEpoch = Fx, Ux.bundle = this.drawsRanged() ? this.record(px, gx, Zx, "cW") : this.noRangedBundle(), bx = !0), bx && (this.bundles = Ux.bundle ? [Px.bundle, Ux.bundle] : [Px.bundle]), xx.executeBundles(this.bundles),  … [truncated]
```

#### 370. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4700` → after: `L4700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4700) · [Before (L4700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4700)

```diff
-       label: "fn" === Yb ? "thin-bases-ranged" : "thin-bases",
+       label: "cW" === Zx ? "thin-bases-ranged" : "thin-bases",
```

#### 371. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4708-L4709` → after: `L4708-L4709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4708-L4709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4708-L4709) · [Before (L4708-L4709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4708-L4709)

```diff
-     for (const bb of this.records.values()) bb.fn && (bb.recorded = !1);
-     return this.fn.zA.clear(), this.fn.stale = !1, null
+     for (const xx of this.records.values()) xx.cW && (xx.recorded = !1);
+     return this.cW.vk.clear(), this.cW.stale = !1, null
```

#### 372. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4713` → after: `L4713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4713) · [Before (L4713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4713)

```diff
-       if (bb.fn && bb.draw) return !0;
+       if (xx.cW && xx.draw) return !0;
```

#### 373. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4718` → after: `L4718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4718) · [Before (L4718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4718)

```diff
-     for (const fb of this.records.values()) "direct" !== Yb && fb.fn !== ("fn" === Yb) || (fb.recorded = !1, fb.draw && Vb.push(fb));
+     for (const fx of this.records.values()) "direct" !== Zx && fx.cW !== ("cW" === Zx) || (fx.recorded = !1, fx.draw && Px.push(fx));
```

#### 374. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4720-L4721` → after: `L4720-L4721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4720-L4721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4720-L4721) · [Before (L4720-L4721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4720-L4721)

```diff
-     const Hb = "direct" === Yb ? null : "fn" === Yb ? this.fn : this.main;
-     null === Hb || void 0 === Hb || Hb.zA.clear(), this.binder.reset();
+     const Ux = "direct" === Zx ? null : "cW" === Zx ? this.cW : this.main;
+     null === Ux || void 0 === Ux || Ux.vk.clear(), this.binder.reset();
```

#### 375. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4728` → after: `L4728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4728) · [Before (L4728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4728)

```diff
-         this.host.pipelineCompiling(Vb, Qb) ? Sb = !0 : Hb && this.keep(fb, Vb, Hb.zA);
+         this.host.pipelineCompiling(Px, gx) ? bx = !0 : Ux && this.keep(fx, Px, Ux.vk);
```

#### 376. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4732` → after: `L4732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4732) · [Before (L4732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4732)

```diff
-       if (fb.fn && "indirect" !== Yb) {
+       if (fx.cW && "indirect" !== Zx) {
```

#### 377. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4734` → after: `L4734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4734) · [Before (L4734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4734)

```diff
-         Ab = "direct" === Yb && (0, vr.m)(bb) || (0, vr.i)(bb) || void 0
+         kx = "direct" === Zx && (0, RF.x)(xx) || (0, RF.o)(xx) || void 0
```

#### 378. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4736` → after: `L4736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4736) · [Before (L4736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4736)

```diff
-       if (Hb && this.keep(fb, Vb, Hb.zA), 0 === (null === (rb = Ab) || void 0 === rb ? void 0 : rb.count)) continue;
+       if (Ux && this.keep(fx, Px, Ux.vk), 0 === (null === (Fx = kx) || void 0 === Fx ? void 0 : Fx.count)) continue;
```

#### 379. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4759` → after: `L4759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4759) · [Before (L4759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4759)

```diff
-       fn: void 0 !== (0, vr.i)(bb.owner),
+       cW: void 0 !== (0, RF.o)(xx.owner),
```

#### 380. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4772` → after: `L4772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4772) · [Before (L4772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4772)

```diff
-     if (this.slots.ensure(this.slotCount) && (this.slotsFrom = 0, this.slotsTo = this.slotCount - 1, this.main.stale = !0, this.fn.stale = !0), 5 * this.slotCount > this.args.length) {
+     if (this.slots.ensure(this.slotCount) && (this.slotsFrom = 0, this.slotsTo = this.slotCount - 1, this.main.stale = !0, this.cW.stale = !0), 5 * this.slotCount > this.args.length) {
```

#### 381. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4824-L4825` → after: `L4824-L4825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4824-L4825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4824-L4825) · [Before (L4824-L4825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4824-L4825)

```diff
-     const fb = bb.sZ[Hb] + (Sb ? Lb.gpuOffset(Sb) : 0);
-     fb !== (null !== (Vb = Yb) && void 0 !== Vb ? Vb : bb.offsets)[Hb] && (Yb ??= bb.offsets.slice(), Yb[Hb] = fb), bb.ends[Hb] = Sb ? Lb.gpuEnd(Sb) : rb.size
+     const fx = xx.UW[Ux] + (bx ? px.gpuOffset(bx) : 0);
+     fx !== (null !== (Px = Zx) && void 0 !== Px ? Px : xx.offsets)[Ux] && (Zx ??= xx.offsets.slice(), Zx[Ux] = fx), xx.ends[Ux] = bx ? px.gpuEnd(bx) : Fx.size
```

#### 382. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4837` → after: `L4837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4837) · [Before (L4837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4837)

```diff
-     sZ: fb
+     UW: fx
```

#### 383. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4853-L4854` → after: `L4853-L4854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4853-L4854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4853-L4854) · [Before (L4853-L4854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4853-L4854)

```diff
- var Sf = Qb(41415),
-   rf = Qb(41442);
+ var Ff = gx(41434),
+   ff = gx(41465);
```

#### 384. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4859` → after: `L4859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4859) · [Before (L4859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4859)

```diff
-   wf = `((vertexInputs.aPackedLightLevels >> 16u) | ${ML.b.placed}u)`,
+   wf = `((vertexInputs.aPackedLightLevels >> 16u) | ${ep.d.placed}u)`,
```

#### 385. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4861` → after: `L4861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4861) · [Before (L4861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4861)

```diff
-   Gf = `${ML.b.lifeform}u`;
+   lf = `${ep.d.lifeform}u`;
```

#### 386. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4901` → after: `L4901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4901) · [Before (L4901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4901)

```diff
- function zf(bb) {
+ function of(xx) {
```

#### 387. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4904` → after: `L4904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4904) · [Before (L4904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4904)

```diff
-       vertexFlags: `(${Xf} & 0xffffu)`,
+       vertexFlags: `(${Nf} & 0xffffu)`,
```

#### 388. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4921` → after: `L4921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4921) · [Before (L4921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4921)

```diff
-   return "lifeform" === bb.kind ? Gf : "0u"
+   return "lifeform" === xx.kind ? lf : "0u"
```

#### 389. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4932` → after: `L4932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4932) · [Before (L4932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4932)

```diff
-   return Qb && gf(Lb.defines) && "lifeform" === Lb.kind && jf(bb, "enchantTier") ? Qb : null
+   return gx && Tf(px.defines) && "lifeform" === px.kind && Df(xx, "enchantTier") ? gx : null
```

#### 390. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4946` → after: `L4946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4946) · [Before (L4946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4946)

```diff
-   return `vec4f(${Lb.colour}.rgb * uniforms.vDiffuseInfos.y${Yb?" * fragmentInputs.vColor.rgb":""}, ${Lb.colour}.a)`
+   return `vec4f(${px.colour}.rgb * uniforms.vDiffuseInfos.y${Zx?" * fragmentInputs.vColor.rgb":""}, ${px.colour}.a)`
```

#### 391. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4965` → after: `L4965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4965) · [Before (L4965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4965)

```diff
-     uv: `fragmentInputs.${1===Qb.DIFFUSEDIRECTUV?"vMainUV1":2===Qb.DIFFUSEDIRECTUV?"vMainUV2":"vDiffuseUV"}`
+     uv: `fragmentInputs.${1===gx.DIFFUSEDIRECTUV?"vMainUV1":2===gx.DIFFUSEDIRECTUV?"vMainUV2":"vDiffuseUV"}`
```

#### 392. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4972-L4974` → after: `L4972-L4974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4972-L4974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4972-L4974) · [Before (L4972-L4974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4972-L4974)

```diff
-   const Hb = xb.d.WGSL,
-     Sb = (0, xb.ub)(Hb, "uAnimStatesNum"),
-     rb = (0, xb._)(Hb, (0, Sf.c)(Hb), Sb),
+   const Ux = hx.e.WGSL,
+     bx = (0, hx.Cb)(Ux, "uAnimStatesNum"),
+     Fx = (0, hx.eb)(Ux, (0, Ff.e)(Ux), bx),
```

#### 393. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4978` → after: `L4978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4978) · [Before (L4978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4978)

```diff
-     cells: `vec2f(1.0, ${Sb})`,
+     cells: `vec2f(1.0, ${bx})`,
```

#### 394. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4980` → after: `L4980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4980) · [Before (L4980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4980)

```diff
-     uv: `vec2f(${fb}.x, ${fb}.y * ${Sb} - ${rb})`,
+     uv: `vec2f(${fx}.x, ${fx}.y * ${bx} - ${Fx})`,
```

#### 395. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4986` → after: `L4986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L4986) · [Before (L4986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L4986)

```diff
- function of(bb, Lb) {
+ function yf(xx, px) {
```

#### 396. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5003` → after: `L5003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5003) · [Before (L5003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5003)

```diff
-   if (1 !== Vb.length) throw new Error(`A model program for shader packs has ${0===Vb.length?"no":"more than one"} ${Yb} code before fog (lite/modelShaderPack.ts)`);
+   if (1 !== Px.length) throw new Error(`A model program for shader packs has ${0===Px.length?"no":"more than one"} ${Zx} code before fog (lite/modelShaderPack.ts)`);
```

#### 397. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5015-L5017` → after: `L5015-L5017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5015-L5017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5015-L5017) · [Before (L5015-L5017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5015-L5017)

```diff
-   Lb.atlas && Vb.surface && rb.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", DY(Ff)]), "item" === Hb && rb.push(["CUSTOM_VERTEX_DEFINITIONS", (0, xb.g)(xb.d.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "\nfn bloxd … [truncated]
-   const mb = zf(Lb);
-   mb && (Vb.surface || Vb.light) && rb.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${mb.varying}: u32;`], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.${mb.varying} = ${mb.value};`]);
+   px.atlas && Px.surface && Fx.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", rZ(af)]), "item" === Ux && Fx.push(["CUSTOM_VERTEX_DEFINITIONS", (0, hx.i)(hx.e.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "\nfn bloxd … [truncated]
+   const zx = of(px);
+   zx && (Px.surface || Px.light) && Fx.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${zx.varying}: u32;`], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.${zx.varying} = ${zx.value};`]);
```

#### 398. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5019` → after: `L5019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5019) · [Before (L5019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5019)

```diff
-   if (lf(bb, Lb, "fragment") && (rb.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackCell: vec3i;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackCell = vec3i(${af});`]), Ab = [...Ab, ["CUSTOM_FRAGMENT_MAIN_BEGIN", "bloxdSpCell = vec3f(fragmentInputs.vPackCell);"]]), jf(bb, "lo … [truncated]
+   if (Yf(xx, px, "fragment") && (Fx.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackCell: vec3i;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackCell = vec3i(${df});`]), kx = [...kx, ["CUSTOM_FRAGMENT_MAIN_BEGIN", "bloxdSpCell = vec3f(fragmentInputs.vPackCell);"]]), Df(xx, "lo … [truncated]
```

#### 399. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5022-L5024` → after: `L5022-L5024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5022-L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5022-L5024) · [Before (L5022-L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5022-L5024)

```diff
-     Qb && rb.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackEnchantTier: u32;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackEnchantTier = u32(${Qb});`]);
-     const Yb = (0, xb.mb)(xb.d.WGSL, "color", "mix(color.xyz, bloxdSpSurface.enchantColour.rgb, bloxdSpSurface.enchantColour.a)");
-     Ab = [...Ef(Ab, (0, rf.k)(xb.d.WGSL), Yb, "enchantment"), ["CUSTOM_FRAGMENT_DEFINITIONS", (0, rf.e)(kf)]]
+     gx && Fx.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackEnchantTier: u32;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackEnchantTier = u32(${gx});`]);
+     const Zx = (0, hx.qb)(hx.e.WGSL, "color", "mix(color.xyz, bloxdSpSurface.enchantColour.rgb, bloxdSpSurface.enchantColour.a)");
+     kx = [...Qf(kx, (0, ff.j)(hx.e.WGSL), Zx, "enchantment"), ["CUSTOM_FRAGMENT_DEFINITIONS", (0, ff.e)(vf)]]
```

#### 400. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5033-L5034` → after: `L5033-L5034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5033-L5034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5033-L5034) · [Before (L5033-L5034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5033-L5034)

```diff
-       engine: (0, gQ.X)(xb.d.WGSL),
-       pack: (0, gQ.ub)(xb.d.WGSL)
+       engine: (0, Tg.db)(hx.e.WGSL),
+       pack: (0, Tg.wb)(hx.e.WGSL)
```

#### 401. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5037-L5038` → after: `L5037-L5038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5037-L5038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5037-L5038) · [Before (L5037-L5038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5037-L5038)

```diff
-       engine: (0, gQ.Q)(xb.d.WGSL),
-       pack: (0, gQ.pb)(xb.d.WGSL)
+       engine: (0, Tg.Z)(hx.e.WGSL),
+       pack: (0, Tg.rb)(hx.e.WGSL)
```

#### 402. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5041-L5043` → after: `L5041-L5043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5041-L5043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5041-L5043) · [Before (L5041-L5043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5041-L5043)

```diff
-   if (wb && (Ab = Ef(Ab, wb.engine, wb.pack, `${wb.name} light`), "placed" !== Hb && If(Sb))) {
-     const bb = Sb.BLOXD_UNIFORM_ENTITY_LIGHT ? (0, xb.ub)(xb.d.WGSL, "uEntityLightLevels") : (0, xb.Ab)(xb.d.WGSL, "aLightLevels");
-     rb.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${gQ.d}: vec4f;`], ["CUSTOM_VERTEX_MAIN_END", (0, gQ.qb)(xb.d.WGSL, bb)])
+   if (ax && (kx = Qf(kx, ax.engine, ax.pack, `${ax.name} light`), "placed" !== Ux && Jf(bx))) {
+     const xx = bx.BLOXD_UNIFORM_ENTITY_LIGHT ? (0, hx.Cb)(hx.e.WGSL, "uEntityLightLevels") : (0, hx.Kb)(hx.e.WGSL, "aLightLevels");
+     Fx.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${Tg.e}: vec4f;`], ["CUSTOM_VERTEX_MAIN_END", (0, Tg.tb)(hx.e.WGSL, xx)])
```

#### 403. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5058` → after: `L5058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5058) · [Before (L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5058)

```diff
-   return `${Qb}${Lb}${bb.slice(Qb.length)}`
+   return `${gx}${px}${xx.slice(gx.length)}`
```

#### 404. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5072` → after: `L5072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5072) · [Before (L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5072)

```diff
-     } = Lb, rb = zf(Lb), fb = !!Sb.FOG, mb = gf(Sb), Ab = null !== (Qb = null === rb || void 0 === rb ? void 0 : rb.enchantTier) && void 0 !== Qb ? Qb : Jf(bb, Lb) ? "fragmentInputs.vPackEnchantTier" : "0u", Fb = "lifeform" === Lb.kind && !Sb.ALPHAFROMDIFFUSE;
+     } = px, Fx = of(px), fx = !!bx.FOG, zx = Tf(bx), kx = null !== (gx = null === Fx || void 0 === Fx ? void 0 : Fx.enchantTier) && void 0 !== gx ? gx : Cf(xx, px) ? "fragmentInputs.vPackEnchantTier" : "0u", sx = "lifeform" === px.kind && !bx.ALPHAFROMDIFFUSE;
```

#### 405. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5074` → after: `L5074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5074) · [Before (L5074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5074)

```diff
-       vertexFlags: null !== (Yb = null === rb || void 0 === rb ? void 0 : rb.vertexFlags) && void 0 !== Yb ? Yb : Pf(Lb),
+       vertexFlags: null !== (Zx = null === Fx || void 0 === Fx ? void 0 : Fx.vertexFlags) && void 0 !== Zx ? Zx : Lf(px),
```

#### 406. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5076` → after: `L5076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5076) · [Before (L5076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5076)

```diff
-       flags: null !== (Vb = null === rb || void 0 === rb ? void 0 : rb.flags) && void 0 !== Vb ? Vb : Pf(Lb),
+       flags: null !== (Px = null === Fx || void 0 === Fx ? void 0 : Fx.flags) && void 0 !== Px ? Px : Lf(px),
```

#### 407. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5087` → after: `L5087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5087) · [Before (L5087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5087)

```diff
-       enchantColour: mb ? `${kf}(fragmentInputs.vEnchantRgbAndRotY, fragmentInputs.vPositionAndAnimTick, baseColor.rgb)` : "vec4f(0.0)",
+       enchantColour: zx ? `${vf}(fragmentInputs.vEnchantRgbAndRotY, fragmentInputs.vPositionAndAnimTick, baseColor.rgb)` : "vec4f(0.0)",
```

#### 408. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5091` → after: `L5091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5091) · [Before (L5091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5091)

```diff
-       glow: null !== (Hb = Lb.glow) && void 0 !== Hb ? Hb : null
+       glow: null !== (Ux = px.glow) && void 0 !== Ux ? Ux : null
```

#### 409. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5101` → after: `L5101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5101) · [Before (L5101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5101)

```diff
-         pF: "frame.animTick",
+         Hs: "frame.animTick",
```

#### 410. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5104` → after: `L5104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5104) · [Before (L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5104)

```diff
-         perTexture: bb => `uniforms.uAnimDataPerTex[${bb}]${Lb}`
+         perTexture: xx => `uniforms.uAnimDataPerTex[${xx}]${px}`
```

#### 411. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5108` → after: `L5108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5108) · [Before (L5108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5108)

```diff
-   } : null, wb = "placed" === Sb ? "var<private> bloxdSpCell: vec3f;\nfn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\tlet bloxdSpBehind = bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0);\n\tlet bloxdSpInside = all(abs(bloxdSpBehind - bloxd … [truncated]
+   } : null, ax = "placed" === bx ? "var<private> bloxdSpCell: vec3f;\nfn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\tlet bloxdSpBehind = bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0);\n\tlet bloxdSpInside = all(abs(bloxdSpBehind - bloxd … [truncated]
```

#### 412. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5110-L5111` → after: `L5110-L5111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5110-L5111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5110-L5111) · [Before (L5110-L5111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5110-L5111)

```diff
-     const Hb = `${CY(Lb,Qb)}${NQ(Lb.sky,Yb,Lb.stars)}${Vb}${ZY(bb,Lb.code)}`;
-     return `${(0,IL.M)()}${Hb}${jY}${wb}${Lb.code}`
+     const Ux = `${VZ(px,gx)}${qg(px.sky,Zx,px.stars)}${Px}${EZ(xx,px.code)}`;
+     return `${(0,Dp.K)()}${Ux}${DZ}${ax}${px.code}`
```

#### 413. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5120-L5121` → after: `L5120-L5121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5120-L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5120-L5121) · [Before (L5120-L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5120-L5121)

```diff
-     const bb = lf(Lb, Qb, "vertex") ? `\tbloxdSpCell = ${af};\n` : "";
-     Tb = Bf(Tb, ff, `${bb}${ib.slice(1)}${ff}`, "vertex")
+     const xx = Yf(px, gx, "vertex") ? `\tbloxdSpCell = ${df};\n` : "";
+     lx = Wf(lx, zf, `${xx}${cx.slice(1)}${zf}`, "vertex")
```

#### 414. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5123-L5124` → after: `L5123-L5124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5123-L5124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5123-L5124) · [Before (L5123-L5124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5123-L5124)

```diff
-   const ab = `${aQ(Lb.sky,"input.position.xy")}${qY(Lb,Hb,function(bb,Lb){return Lb.TWOSIDEDLIGHTING?bb:`select(-(${bb}), ${bb}, fragmentInputs.frontFacing)`}(fb.normal,rb),fb.flags)}${dY(Vb,Lb.strict,Lb.program,Xb,fb)}`;
-   ab && (kb = Bf(kb, mf, `${ab.slice(1)}${mf}`, "surface")), Hb && Lb.sunShadow && !rb.TWOSIDEDLIGHTING && (kb = Bf(kb, hf, `${hf}\t@builtin(front_facing) frontFacing: bool,\n`, "front facing"));
+   const vx = `${dg(px.sky,"input.position.xy")}${MZ(px,Ux,function(xx,px){return px.TWOSIDEDLIGHTING?xx:`select(-(${xx}), ${xx}, fragmentInputs.frontFacing)`}(fx.normal,Fx),fx.flags)}${xP(Px,px.strict,px.program,wx,fx)}`;
+   vx && (Ix = Wf(Ix, kf, `${vx.slice(1)}${kf}`, "surface")), Ux && px.sunShadow && !Fx.TWOSIDEDLIGHTING && (Ix = Wf(Ix, tf, `${tf}\t@builtin(front_facing) frontFacing: bool,\n`, "front facing"));
```

#### 415. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5128` → after: `L5128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5128) · [Before (L5128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5128)

```diff
-     kb = Bf(kb, Af, `${bb}${lb.slice(1)}${Af}`, "light")
+     Ix = Wf(Ix, sf, `${xx}${dx.slice(1)}${sf}`, "light")
```

#### 416. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5130` → after: `L5130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5130) · [Before (L5130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5130)

```diff
-   const Nb = of(Lb, Qb) ? WY : "";
+   const Yx = yf(px, gx) ? iZ : "";
```

#### 417. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5154` → after: `L5154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5154) · [Before (L5154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5154)

```diff
-     this.device = bb, this.resources = Lb, this.skyLastRenderable = void 0, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.frontRenderable = void 0, this.zYb = void 0, this.modelMeshes = void 0, this.thinBundle = void 0, this.binder = new bS, this.scene … [truncated]
+     this.device = xx, this.resources = px, this.skyLastRenderable = void 0, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.frontRenderable = void 0, this.Ygx = void 0, this.modelMeshes = void 0, this.thinBundle = void 0, this.binder = new pb, this.scene … [truncated]
```

#### 418. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5181` → after: `L5181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5181) · [Before (L5181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5181)

```diff
-       pipelineCompiling: (bb, Lb) => !bb.program.failed && !1 !== this.pipelines.get(`${bb.pipelineKey}|${Lb}`),
+       pipelineCompiling: (xx, px) => !xx.program.failed && !1 !== this.pipelines.get(`${xx.pipelineKey}|${px}`),
```

#### 419. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5211-L5213` → after: `L5211-L5213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5211-L5213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5211-L5213) · [Before (L5211-L5213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5211-L5213)

```diff
-     this.frame++, this.view = Lb, this.drawDefines.view = Lb, this.thinBundle.WE(), this.writeFrameUniforms();
-     const rb = null !== (Yb = null === Sb || void 0 === Sb ? void 0 : Sb.defineFor("model")) && void 0 !== Yb ? Yb : 0;
-     this.drawDefines.modelPackVariant = rb, this.earthSkyDraws.skyPackVariant = null !== (Vb = null === Sb || void 0 === Sb ? void 0 : Sb.defineFor("sky")) && void 0 !== Vb ? Vb : 0, !Sb || 0 === rb && 0 === this.earthSkyDraws.skyPackVariant || (this.packInputs ??= new Ir(this.de … [truncated]
+     this.frame++, this.view = px, this.drawDefines.view = px, this.thinBundle.IH(), this.writeFrameUniforms();
+     const Fx = null !== (Zx = null === bx || void 0 === bx ? void 0 : bx.defineFor("model")) && void 0 !== Zx ? Zx : 0;
+     this.drawDefines.modelPackVariant = Fx, this.earthSkyDraws.skyPackVariant = null !== (Px = null === bx || void 0 === bx ? void 0 : bx.defineFor("sky")) && void 0 !== Px ? Px : 0, !bx || 0 === Fx && 0 === this.earthSkyDraws.skyPackVariant || (this.packInputs ??= new JF(this.de … [truncated]
```

#### 420. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5215` → after: `L5215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5215) · [Before (L5215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5215)

```diff
-     this.zYb.select(fb, this.keepSteadyBase), this.modelMeshes.select(fb, Lb), this.lists.collect(bb), Qb && this.earthSkyDraws.pushEarthSky(Qb, bb.iblIntensity), this.thinBundle.PF(), this.uploadMeshSlots()
+     this.Ygx.select(fx, this.keepSteadyBase), this.modelMeshes.select(fx, px), this.lists.collect(xx), gx && this.earthSkyDraws.pushEarthSky(gx, xx.iblIntensity), this.thinBundle.hs(), this.uploadMeshSlots()
```

#### 421. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5246` → after: `L5246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5246) · [Before (L5246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5246)

```diff
-       Vb = this.zYb.base(Yb),
+       Px = this.Ygx.base(Zx),
```

#### 422. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5280-L5282` → after: `L5280-L5282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5280-L5282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5280-L5282) · [Before (L5280-L5282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5280-L5282)

```diff
-       fb = Yb.forcedInstanceCount || Yb.KYb;
-     if (!Yb.isVisible || Yb.SFb || Yb.visibility !== Qb.visibility || 0 === (Yb.layerMask & Lb.layerMask) || Yb.material !== Qb.material || 0 !== Yb.renderingGroupId || Yb.hasVertexAlpha || !this.drawDefines.definesHold(rb, Vb, rb.instancing) || Qb.gpuVersion !== this.resources.g … [truncated]
-     if (Sb.frame !== this.frame && this.bindMaterial(Sb, this.modelUniforms.refreshModelUniforms(Yb.N_(), Sb, Sb.model, this.view)), !Sb.bindable || Sb.bindGroup !== Qb.bindGroup) return !1;
+       fx = Zx.forcedInstanceCount || Zx.Tgx;
+     if (!Zx.isVisible || Zx.Vzx || Zx.visibility !== gx.visibility || 0 === (Zx.layerMask & px.layerMask) || Zx.material !== gx.material || 0 !== Zx.renderingGroupId || Zx.hasVertexAlpha || !this.drawDefines.definesHold(Fx, Px, Fx.instancing) || gx.gpuVersion !== this.resources.g … [truncated]
+     if (bx.frame !== this.frame && this.bindMaterial(bx, this.modelUniforms.refreshModelUniforms(Zx.pG(), bx, bx.model, this.view)), !bx.bindable || bx.bindGroup !== gx.bindGroup) return !1;
```

#### 423. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5285` → after: `L5285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5285) · [Before (L5285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5285)

```diff
-     return Qb.worldFlag = mb.updateFlag, Hb.instances = fb, this.thinBundle.addAgain(Qb.record, Hb, Ab ? mb.m : null, Qb.visibility), Qb.handedFrame = this.frame, this.zYb.drawn++, !0
+     return gx.worldFlag = zx.updateFlag, Ux.instances = fx, this.thinBundle.addAgain(gx.record, Ux, kx ? zx.m : null, gx.visibility), gx.handedFrame = this.frame, this.Ygx.drawn++, !0
```

#### 424. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5343` → after: `L5343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5343) · [Before (L5343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5343)

```diff
-         }(Hb)) return this.warnOnce(`lines:${Sb}`, `A LinesMesh with a ${Sb} is not drawn yet (${Hb.name})`), null;
+         }(Ux)) return this.warnOnce(`lines:${bx}`, `A LinesMesh with a ${bx} is not drawn yet (${Ux.name})`), null;
```

#### 425. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5345` → after: `L5345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5345) · [Before (L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5345)

```diff
-     } else if ("StandardMaterial" !== Sb && "LiteMaterial" !== Sb) return this.warnOnce(`class:${Sb}`, `${Sb} is not drawn yet (${Hb.name})`), null;
+     } else if ("StandardMaterial" !== bx && "LiteMaterial" !== bx) return this.warnOnce(`class:${bx}`, `${bx} is not drawn yet (${Ux.name})`), null;
```

#### 426. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5360` → after: `L5360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5360) · [Before (L5360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5360)

```diff
-     const ib = this.renderStates.renderState(null !== Fb && void 0 !== Fb ? Fb : Hb, Vb, Yb, Gb.state, rb ? "line-list" : "triangle-list"),
+     const cx = this.renderStates.renderState(null !== sx && void 0 !== sx ? sx : Ux, Px, Zx, Nx.state, Fx ? "line-list" : "triangle-list"),
```

#### 427. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5371` → after: `L5371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5371) · [Before (L5371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5371)

```diff
-     bb.unit = Lb, bb.first = Lb.parts.mk[Vb], bb.count = Lb.parts.mk[Vb + 1]
+     xx.unit = px, xx.first = px.parts.hI[Px], xx.count = px.parts.hI[Px + 1]
```

#### 428. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5374` → after: `L5374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5374) · [Before (L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5374)

```diff
-     Lb.state !== Qb && (Lb.state = Qb, Lb.pipelineKey = `${bb.id}|${Lb.layout.key}|${Qb.key}`, Lb.pipeline = null);
+     px.state !== gx && (px.state = gx, px.pipelineKey = `${xx.id}|${px.layout.key}|${gx.key}`, px.pipeline = null);
```

#### 429. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5400` → after: `L5400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5400) · [Before (L5400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5400)

```diff
-         return bb.forcedInstanceCount || bb.KYb;
+         return xx.forcedInstanceCount || xx.Tgx;
```

#### 430. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5413` → after: `L5413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5413) · [Before (L5413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5413)

```diff
-         if (Yb.layout === (null !== (Vb = null === Qb || void 0 === Qb ? void 0 : Qb.interleavedKinds) && void 0 !== Vb ? Vb : null)) return Yb;
+         if (Zx.layout === (null !== (Px = null === gx || void 0 === gx ? void 0 : gx.interleavedKinds) && void 0 !== Px ? Px : null)) return Zx;
```

#### 431. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5425` → after: `L5425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5425) · [Before (L5425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5425)

```diff
-         const Vb = (0, gb.z)(bb, zb.f.name),
+         const Px = (0, Lx.z)(xx, nx.g.name),
```

#### 432. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5434` → after: `L5434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5434) · [Before (L5434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5434)

```diff
-           const bb = Ab ? null === (Sb = (rb = (0, jL.g)(fb)).FG) || void 0 === Sb ? void 0 : Sb.call(rb, mb) : void 0;
+           const xx = kx ? null === (bx = (Fx = (0, yp.h)(fx)).LN) || void 0 === bx ? void 0 : bx.call(Fx, zx) : void 0;
```

#### 433. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5439` → after: `L5439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5439) · [Before (L5439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5439)

```diff
-           atlas: null !== Vb && void 0 !== Vb && Vb.active ? (0, zb.d)(Vb.state) : null,
+           atlas: null !== Px && void 0 !== Px && Px.active ? (0, nx.c)(Px.state) : null,
```

#### 434. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5448` → after: `L5448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5448) · [Before (L5448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5448)

```diff
-       const Qb = this.modelPackProgram(bb, Lb, `${Vb}#${Hb}#sp${this.drawDefines.modelPackVariant}`, Yb, Sb);
+       const gx = this.modelPackProgram(xx, px, `${Px}#${Ux}#sp${this.drawDefines.modelPackVariant}`, Zx, bx);
```

#### 435. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5451` → after: `L5451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5451) · [Before (L5451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5451)

```diff
-     return this.programOnce(Vb, "standard", null, `a program for ${bb.name}`, (() => FH({
+     return this.programOnce(Px, "standard", null, `a program for ${xx.name}`, (() => aU({
```

#### 436. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5460` → after: `L5460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5460) · [Before (L5460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5460)

```diff
-     if (Hb || this.unbuildable.has(bb)) return null !== Hb && void 0 !== Hb ? Hb : null;
+     if (Ux || this.unbuildable.has(xx)) return null !== Ux && void 0 !== Ux ? Ux : null;
```

#### 437. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5465` → after: `L5465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5465) · [Before (L5465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5465)

```diff
-       return this.unbuildable.add(bb), this.warnOnce(`build:${bb}`, `could not build ${Yb}: ${String(rb)}`), null
+       return this.unbuildable.add(xx), this.warnOnce(`build:${xx}`, `could not build ${Zx}: ${String(Fx)}`), null
```

#### 438. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5489` → after: `L5489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5489) · [Before (L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5489)

```diff
-     return this.programOnce(Qb, `standard-sp${Hb}`, Sb, `a shader pack program for ${bb.name}, which draws without the pack`, (() => {
+     return this.programOnce(gx, `standard-sp${Ux}`, bx, `a shader pack program for ${xx.name}, which draws without the pack`, (() => {
```

#### 439. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5491` → after: `L5491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5491) · [Before (L5491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5491)

```diff
-           return (0, EL.d)(bb, "model")
+           return (0, Jp.c)(xx, "model")
```

#### 440. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5505` → after: `L5505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5505) · [Before (L5505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5505)

```diff
-     return Vb || (Vb = this.createProgram(`lines#${Yb}`, (Hb = function(bb) {
+     return Px || (Px = this.createProgram(`lines#${Zx}`, (Ux = function(xx) {
```

#### 441. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5520` → after: `L5520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5520) · [Before (L5520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5520)

```diff
-       Hb = `${Qb}-${Vb}`,
+       Ux = `${gx}-${Px}`,
```

#### 442. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5550` → after: `L5550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5550) · [Before (L5550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5550)

```diff
-           label: `${Hb}-vertex`,
+           label: `${Ux}-vertex`,
```

#### 443. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5554` → after: `L5554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5554) · [Before (L5554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5554)

```diff
-           label: `${Hb}-fragment`,
+           label: `${Ux}-fragment`,
```

#### 444. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5581` → after: `L5581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5581) · [Before (L5581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5581)

```diff
-       bb.x_.addOnce((() => {
+       xx.sG.addOnce((() => {
```

#### 445. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5596-L5597` → after: `L5596-L5597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5596-L5597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5596-L5597) · [Before (L5596-L5597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5596-L5597)

```diff
-     let Qb = bb.gpu[eb.g.lite];
-     return (null === (Lb = Qb) || void 0 === Lb ? void 0 : Lb.epoch) !== this.resources.epoch && (Qb = new qf(this.resources, this.resources.epoch), bb.gpu[eb.g.lite] = Qb), Qb
+     let gx = xx.gpu[Cx.f.lite];
+     return (null === (px = gx) || void 0 === px ? void 0 : px.epoch) !== this.resources.epoch && (gx = new Mf(this.resources, this.resources.epoch), xx.gpu[Cx.f.lite] = gx), gx
```

#### 446. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5610` → after: `L5610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5610) · [Before (L5610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5610)

```diff
-         label: `${bb.name}-uniforms`,
+         label: `${xx.name}-uniforms`,
```

#### 447. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5645` → after: `L5645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5645) · [Before (L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5645)

```diff
-       rb ? Qb[2 * Sb] === rb.view && Qb[2 * Sb + 1] === rb.sampler || (Qb[2 * Sb] = rb.view, Qb[2 * Sb + 1] = rb.sampler, Vb = !0) : (Lb || bb.ubo.expected.has(Yb[Sb].name) || this.warnOnce(`texture:${bb.owner.name}:${Yb[Sb].name}`, `${bb.owner.name} has no ${Yb[Sb].name}`), Hb = … [truncated]
+       Fx ? gx[2 * bx] === Fx.view && gx[2 * bx + 1] === Fx.sampler || (gx[2 * bx] = Fx.view, gx[2 * bx + 1] = Fx.sampler, Px = !0) : (px || xx.ubo.expected.has(Zx[bx].name) || this.warnOnce(`texture:${xx.owner.name}:${Zx[bx].name}`, `${xx.owner.name} has no ${Zx[bx].name}`), Ux = … [truncated]
```

#### 448. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5663` → after: `L5663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5663) · [Before (L5663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5663)

```diff
-         label: `${bb.owner.name}-material`,
+         label: `${xx.owner.name}-material`,
```

#### 449. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5681` → after: `L5681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5681) · [Before (L5681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5681)

```diff
-       if (Hb = null !== (Sb = this.vertexLayouts.resolveInputs(Lb, Qb, Yb, Vb)) && void 0 !== Sb ? Sb : void 0, !Hb) return null;
+       if (Ux = null !== (bx = this.vertexLayouts.resolveInputs(px, gx, Zx, Px)) && void 0 !== bx ? bx : void 0, !Ux) return null;
```

#### 450. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5700` → after: `L5700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5700) · [Before (L5700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5700)

```diff
-     return Yf(bb, this.resources, this.zeroBuffer) ? bb : null
+     return Pf(xx, this.resources, this.zeroBuffer) ? xx : null
```

#### 451. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5705-L5706` → after: `L5705-L5706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5705-L5706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5705-L5706) · [Before (L5705-L5706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5705-L5706)

```diff
-       const Vb = Lb.ends[Yb.index] - Lb.offsets[Yb.index] + Lb.sZ[Yb.index];
-       return this.warnOnce(`overrun:${bb}`, `${bb} draws ${Qb} instances from a ${Vb}-byte buffer (${Yb.needed} needed)`), !1
+       const Px = px.ends[Zx.index] - px.offsets[Zx.index] + px.UW[Zx.index];
+       return this.warnOnce(`overrun:${xx}`, `${xx} draws ${gx} instances from a ${Px}-byte buffer (${Zx.needed} needed)`), !1
```

#### 452. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5711` → after: `L5711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5711) · [Before (L5711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5711)

```diff
-     const Vb = `${Lb._colorFormat}|${Lb._depthStencilFormat}|${Lb._depthCompare}|${Lb._sampleCount}`,
+     const Px = `${px._colorFormat}|${px._depthStencilFormat}|${px._depthCompare}|${px._sampleCount}`,
```

#### 453. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5736` → after: `L5736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5736) · [Before (L5736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5736)

```diff
-       const Qb = (null !== (rb = Lb._depthCompare) && void 0 !== rb ? rb : PL).startsWith("greater") ? 0 : 1;
+       const gx = (null !== (Fx = px._depthCompare) && void 0 !== Fx ? Fx : op).startsWith("greater") ? 0 : 1;
```

#### 454. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5755` → after: `L5755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5755) · [Before (L5755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5755)

```diff
-     return null !== this.pipelineFor(bb, Lb, Qb) || bb.program.failed || !1 === this.pipelines.get(`${bb.pipelineKey}|${Qb}`)
+     return null !== this.pipelineFor(xx, px, gx) || xx.program.failed || !1 === this.pipelines.get(`${xx.pipelineKey}|${gx}`)
```

#### 455. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5777` → after: `L5777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5777) · [Before (L5777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5777)

```diff
-     return bb.warms && this.pipelineFor(bb.warms, Lb, Qb), Vb ? bb : Yb
+     return xx.warms && this.pipelineFor(xx.warms, px, gx), Px ? xx : Zx
```

#### 456. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5785` → after: `L5785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5785) · [Before (L5785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5785)

```diff
-     const rb = `${bb.pipelineKey}|${Qb}`,
+     const Fx = `${xx.pipelineKey}|${gx}`,
```

#### 457. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5802` → after: `L5802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5802) · [Before (L5802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5802)

```diff
-       label: `standard-${mb.id}`,
+       label: `standard-${zx.id}`,
```

#### 458. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5816` → after: `L5816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5816) · [Before (L5816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5816)

```diff
-         depthCompare: null !== (Yb = null !== (Vb = Fb.depthCompare) && void 0 !== Vb ? Vb : Lb._depthCompare) && void 0 !== Yb ? Yb : PL,
+         depthCompare: null !== (Zx = null !== (Px = sx.depthCompare) && void 0 !== Px ? Px : px._depthCompare) && void 0 !== Zx ? Zx : op,
```

#### 459. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5845` → after: `L5845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5845) · [Before (L5845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5845)

```diff
-         switch (Lb.geometry = Hb, Lb.skip = Sb.noSunShadowVertices, Lb.indexed = null !== Qb.indexBuffer, Lb.first = Qb.first, Lb.count = Qb.count, Lb.IF = Yb, Lb.worldAt = Vb, Lb.instances = null, Lb.instanceCount = 1, Lb.thin = !1, SS(Sb)) {
+         switch (px.geometry = Ux, px.skip = bx.noSunShadowVertices, px.indexed = null !== gx.indexBuffer, px.first = gx.first, px.count = gx.count, px.ys = Zx, px.worldAt = Px, px.instances = null, px.instanceCount = 1, px.thin = !1, Fb(bx)) {
```

#### 460. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5883` → after: `L5883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5883) · [Before (L5883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5883)

```diff
-       for (const Lb of bb.messages) Vb &&= "error" !== Lb.type, Yb.push(`${Hb}:${Lb.lineNum}:${Lb.linePos} ${Lb.type}: ${Lb.message}`)
+       for (const px of xx.messages) Px &&= "error" !== px.type, Zx.push(`${Ux}:${px.lineNum}:${px.linePos} ${px.type}: ${px.message}`)
```

#### 461. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5885-L5886` → after: `L5885-L5886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5885-L5886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5885-L5886) · [Before (L5885-L5886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5885-L5886)

```diff
-     if (Vb && !bb.packGroup) return this.pipelines.set(Lb, !1), console.error(`Lite: pipeline ${Lb} failed`, Qb), void AL(this.device, "mesh", bb.kind, Qb);
-     bb.failed || (bb.failed = !0, console.error(`Lite: program ${bb.id} failed`, Qb, Yb.join("\n"), {
+     if (Px && !xx.packGroup) return this.pipelines.set(px, !1), console.error(`Lite: pipeline ${px} failed`, gx), void kp(this.device, "mesh", xx.kind, gx);
+     xx.failed || (xx.failed = !0, console.error(`Lite: program ${xx.id} failed`, gx, Zx.join("\n"), {
```

#### 462. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5895-L5896` → after: `L5895-L5896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5895-L5896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5895-L5896) · [Before (L5895-L5896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5895-L5896)

```diff
-   const Yb = null === (Lb = bb.o9) || void 0 === Lb || null === (Qb = Lb.aShaderPackItem) || void 0 === Qb ? void 0 : Qb.x;
-   return void 0 !== Yb && 0 !== (Yb & ML.g)
+   const Zx = null === (px = xx.Qm) || void 0 === px || null === (gx = px.aShaderPackItem) || void 0 === gx ? void 0 : gx.x;
+   return void 0 !== Zx && 0 !== (Zx & ep.f)
```

#### 463. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5898-L5901` → after: `L5898-L5901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5898-L5901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5898-L5901) · [Before (L5898-L5901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5898-L5901)

```diff
- var Df = Qb(57311),
-   Uf = Qb(57316),
-   Zf = Qb(57325),
-   nf = Qb(57275);
+ var rf = gx(57117),
+   mf = gx(57120),
+   Ef = gx(57125),
+   jf = gx(57080);
```

#### 464. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5909` → after: `L5909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5909) · [Before (L5909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5909)

```diff
-       for (let Vb = 0; Vb < 6; Vb++)(0, nf.e)(bb, Yb, Vb, Lb[vf[Vb]], {
+       for (let Px = 0; Px < 6; Px++)(0, jf.d)(xx, Zx, Px, px[Rf[Px]], {
```

#### 465. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5946` → after: `L5946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5946) · [Before (L5946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5946)

```diff
-   for (const Lb of null !== bb && void 0 !== bb ? bb : []) null === Lb || void 0 === Lb || Lb.close()
+   for (const px of null !== xx && void 0 !== xx ? xx : []) null === px || void 0 === px || px.close()
```

#### 466. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L5987` → after: `L5987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R5987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L5987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L5987) · [Before (L5987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L5987)

```diff
-     if (Vb < 0 || bb + Lb > Qb[Vb] + Yb[Vb]) throw new Error(`RangeAllocator: [${bb}, ${bb+Lb}) is not free`);
+     if (Px < 0 || xx + px > gx[Px] + Zx[Px]) throw new Error(`RangeAllocator: [${xx}, ${xx+px}) is not free`);
```

#### 467. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6017` → after: `L6017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6017) · [Before (L6017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6017)

```diff
-     rb && fb ? (Yb[Sb - 1] += Lb + Yb[Sb], Qb.splice(Sb, 1), Yb.splice(Sb, 1)) : rb ? Yb[Sb - 1] += Lb : fb ? (Qb[Sb] = bb, Yb[Sb] += Lb) : (Qb.splice(Sb, 0, bb), Yb.splice(Sb, 0, Lb))
+     Fx && fx ? (Zx[bx - 1] += px + Zx[bx], gx.splice(bx, 1), Zx.splice(bx, 1)) : Fx ? Zx[bx - 1] += px : fx ? (gx[bx] = xx, Zx[bx] += px) : (gx.splice(bx, 0, xx), Zx.splice(bx, 0, px))
```

#### 468. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6025` → after: `L6025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6025) · [Before (L6025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6025)

```diff
-     this.device = bb, this.onReplaced = Lb, this.mergeGap = Qb, this.gpu = null, this.bytes = void 0, this.words = void 0, this.sourceWords = new WeakMap, this.mk = void 0, this.dirtyStarts = [], this.dirtyEnds = [], this.order = [], this.replaced = [], this.retired = [], this.fr … [truncated]
+     this.device = xx, this.onReplaced = px, this.mergeGap = gx, this.gpu = null, this.bytes = void 0, this.words = void 0, this.sourceWords = new WeakMap, this.hI = void 0, this.dirtyStarts = [], this.dirtyEnds = [], this.order = [], this.replaced = [], this.retired = [], this.fr … [truncated]
```

#### 469. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6027` → after: `L6027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6027) · [Before (L6027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6027)

```diff
-     this.bytes = new Uint8Array(Vb), this.words = new Uint32Array(this.bytes.buffer), this.mk = new Lm(Vb / Qm)
+     this.bytes = new Uint8Array(Px), this.words = new Uint32Array(this.bytes.buffer), this.hI = new gz(Px / Zz)
```

#### 470. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6040-L6041` → after: `L6040-L6041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6040-L6041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6040-L6041) · [Before (L6040-L6041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6040-L6041)

```diff
-     let Hb = this.mk.allocate(Vb);
-     Hb < 0 && (this.grow(this.mk.capacity + Vb), Hb = this.mk.allocate(Vb));
+     let Ux = this.hI.allocate(Px);
+     Ux < 0 && (this.grow(this.hI.capacity + Px), Ux = this.hI.allocate(Px));
```

#### 471. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6047` → after: `L6047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6047) · [Before (L6047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6047)

```diff
-     Lb > this.mk.capacity && this.grow(Lb)
+     px > this.hI.capacity && this.grow(px)
```

#### 472. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6099` → after: `L6099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6099) · [Before (L6099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6099)

```diff
-     for (let Lb = 0; Lb < bb.length; Lb += 2) this.mk.free(bb[Lb] / Qm, bb[Lb + 1] / Qm);
+     for (let px = 0; px < xx.length; px += 2) this.hI.free(xx[px] / Zz, xx[px + 1] / Zz);
```

#### 473. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6113` → after: `L6113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6113) · [Before (L6113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6113)

```diff
-     const Lb = this.mk.capacity,
+     const px = this.hI.capacity,
```

#### 474. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6118` → after: `L6118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6118) · [Before (L6118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6118)

```diff
-     this.gpu = this.createGpu(Yb.byteLength), this.bytes = Yb, this.words = new Uint32Array(Yb.buffer), this.mk.grow(Qb), Vb && (this.replaced.push(Vb), this.onReplaced(Vb)), this.dirtyStarts.length = 0, this.dirtyEnds.length = 0, this.markDirty(0, Lb * Qm)
+     this.gpu = this.createGpu(Zx.byteLength), this.bytes = Zx, this.words = new Uint32Array(Zx.buffer), this.hI.grow(gx), Px && (this.replaced.push(Px), this.onReplaced(Px)), this.dirtyStarts.length = 0, this.dirtyEnds.length = 0, this.markDirty(0, px * Zz)
```

#### 475. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6208` → after: `L6208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6208) · [Before (L6208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6208)

```diff
-     this.engine = bb, this.device = Lb, this.buffers = new WeakMap, this.HYb = new WeakMap, this.batchUploads = new WeakMap, this.textures = new Map, this.samplers = new Map, this.handleBindings = new WeakMap, this.atlasSources = new WeakMap, this.atlasRebuilds = new WeakSet, thi … [truncated]
+     this.engine = xx, this.device = px, this.buffers = new WeakMap, this.Zgx = new WeakMap, this.batchUploads = new WeakMap, this.textures = new Map, this.samplers = new Map, this.handleBindings = new WeakMap, this.atlasSources = new WeakMap, this.atlasRebuilds = new WeakSet, thi … [truncated]
```

#### 476. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6227` → after: `L6227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6227) · [Before (L6227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6227)

```diff
-     null === (bb = this.arena) || void 0 === bb || bb.PF()
+     null === (xx = this.arena) || void 0 === xx || xx.hs()
```

#### 477. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6306` → after: `L6306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6306) · [Before (L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6306)

```diff
-         const Lb = new Uint8Array(Math.max(null !== (Vb = null === Sb || void 0 === Sb ? void 0 : Sb.byteLength) && void 0 !== Vb ? Vb : 0, Qb + Yb));
+         const px = new Uint8Array(Math.max(null !== (Px = null === bx || void 0 === bx ? void 0 : bx.byteLength) && void 0 !== Px ? Px : 0, gx + Zx));
```

#### 478. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6370` → after: `L6370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6370) · [Before (L6370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6370)

```diff
-     const Yb = null !== (Lb = null === (Qb = this.buffers.get(bb)) || void 0 === Qb ? void 0 : Qb.slot) && void 0 !== Lb ? Lb : -1;
+     const Zx = null !== (px = null === (gx = this.buffers.get(xx)) || void 0 === gx ? void 0 : gx.slot) && void 0 !== px ? px : -1;
```

#### 479. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6376` → after: `L6376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6376) · [Before (L6376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6376)

```diff
-     return Yb ? Yb.slot >= 0 ? Yb.slot + Yb.size : null !== (Lb = null === (Qb = Yb.gpu) || void 0 === Qb ? void 0 : Qb.size) && void 0 !== Lb ? Lb : 0 : 0
+     return Zx ? Zx.slot >= 0 ? Zx.slot + Zx.size : null !== (px = null === (gx = Zx.gpu) || void 0 === gx ? void 0 : gx.size) && void 0 !== px ? px : 0 : 0
```

#### 480. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6380` → after: `L6380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6380) · [Before (L6380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6380)

```diff
-     return null !== (Yb = null !== (Vb = Qb && this.modelInput(Qb, Lb)) && void 0 !== Vb ? Vb : null === (Hb = null !== (Sb = this.HYb.get(bb)) && void 0 !== Sb ? Sb : this.batchUploads.get(bb)) || void 0 === Hb ? void 0 : Hb.inputs[Lb]) && void 0 !== Yb ? Yb : null
+     return null !== (Zx = null !== (Px = gx && this.modelInput(gx, px)) && void 0 !== Px ? Px : null === (Ux = null !== (bx = this.Zgx.get(xx)) && void 0 !== bx ? bx : this.batchUploads.get(xx)) || void 0 === Ux ? void 0 : Ux.inputs[px]) && void 0 !== Zx ? Zx : null
```

#### 481. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6396` → after: `L6396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6396) · [Before (L6396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6396)

```diff
-     let Qb = bb.gpu[eb.g.lite];
+     let gx = xx.gpu[Cx.f.lite];
```

#### 482. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6412` → after: `L6412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6412) · [Before (L6412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6412)

```diff
-       }, bb.gpu[eb.g.lite] = Qb
+       }, xx.gpu[Cx.f.lite] = gx
```

#### 483. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6446` → after: `L6446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6446) · [Before (L6446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6446)

```diff
-         if (6 !== bb.length) throw new Error(`${bb.length} files where six faces were expected`);
+         if (6 !== xx.length) throw new Error(`${xx.length} files where six faces were expected`);
```

#### 484. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6507` → after: `L6507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6507) · [Before (L6507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6507)

```diff
-     const Vb = (0, Df.c)(this.engine, {
+     const Px = (0, rf.b)(this.engine, {
```

#### 485. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6536` → after: `L6536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6536) · [Before (L6536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6536)

```diff
-     return rb && rb.view === Hb.view && rb.sampler === Sb ? rb : (Vb.bound = {
+     return Fx && Fx.view === Ux.view && Fx.sampler === bx ? Fx : (Px.bound = {
```

#### 486. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6553` → after: `L6553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6553) · [Before (L6553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6553)

```diff
-       Lb[0].layers === Vb && Lb[Yb] ? Hb === this.epoch && this.handleBindings.set(bb, this.handleBindings.get(Lb[Yb])) : console.error(`Lite: the new device splits the atlas ${Rb(Qb.urls[0])} into other arrays than its materials read`)
+       px[0].layers === Px && px[Zx] ? Ux === this.epoch && this.handleBindings.set(xx, this.handleBindings.get(px[Zx])) : console.error(`Lite: the new device splits the atlas ${Rx(gx.urls[0])} into other arrays than its materials read`)
```

#### 487. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6555` → after: `L6555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6555) · [Before (L6555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6555)

```diff
-       console.error(`Lite: could not build the atlas ${Rb(Qb.urls[0])} again on a new device`, bb)
+       console.error(`Lite: could not build the atlas ${Rx(gx.urls[0])} again on a new device`, xx)
```

#### 488. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6560` → after: `L6560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6560) · [Before (L6560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6560)

```diff
-     return null !== (Lb = null === (Qb = this.heldSlot(bb)) || void 0 === Qb ? void 0 : Qb.state.decoded) && void 0 !== Lb ? Lb : null
+     return null !== (px = null === (gx = this.heldSlot(xx)) || void 0 === gx ? void 0 : gx.state.decoded) && void 0 !== px ? px : null
```

#### 489. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6567-L6568` → after: `L6567-L6568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6567-L6568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6567-L6568) · [Before (L6567-L6568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6567-L6568)

```diff
-     const Lb = bb.gpu[eb.g.lite];
-     return (null === Lb || void 0 === Lb ? void 0 : Lb.epoch) === this.epoch ? Lb : void 0
+     const px = xx.gpu[Cx.f.lite];
+     return (null === px || void 0 === px ? void 0 : px.epoch) === this.epoch ? px : void 0
```

#### 490. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6579` → after: `L6579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6579) · [Before (L6579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6579)

```diff
-       } = eb.k;
+       } = Cx.h;
```

#### 491. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6600` → after: `L6600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6600) · [Before (L6600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6600)

```diff
-     const Qb = bb.gpu[eb.g.lite];
+     const gx = xx.gpu[Cx.f.lite];
```

#### 492. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6607` → after: `L6607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6607) · [Before (L6607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6607)

```diff
-       return "canvas" === Lb.kind ? null : `${Lb.kind}|${mm(Lb)}|${Qb.noMipmap}|${Qb.samplingMode}|${Qb.invertY}`
+       return "canvas" === px.kind ? null : `${px.kind}|${kz(px)}|${gx.noMipmap}|${gx.samplingMode}|${gx.invertY}`
```

#### 493. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6622` → after: `L6622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6622) · [Before (L6622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6622)

```diff
-       dynamicSource: null !== (Hb = null === Qb || void 0 === Qb ? void 0 : Qb.state.dynamicSource) && void 0 !== Hb ? Hb : null
+       dynamicSource: null !== (Ux = null === gx || void 0 === gx ? void 0 : gx.state.dynamicSource) && void 0 !== Ux ? Ux : null
```

#### 494. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6638` → after: `L6638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6638) · [Before (L6638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6638)

```diff
-     return bb.gpu[eb.g.lite] = fb, fb
+     return xx.gpu[Cx.f.lite] = fx, fx
```

#### 495. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6641` → after: `L6641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6641) · [Before (L6641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6641)

```diff
-     const Hb = `${bb}|${Lb}|${Qb}|${Yb}|${Vb}`;
+     const Ux = `${xx}|${px}|${gx}|${Zx}|${Px}`;
```

#### 496. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6649` → after: `L6649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6649) · [Before (L6649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6649)

```diff
-       Sb = (0, Df.c)(this.engine, rb), this.samplers.set(Hb, Sb)
+       bx = (0, rf.b)(this.engine, Fx), this.samplers.set(Ux, bx)
```

#### 497. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6679` → after: `L6679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6679) · [Before (L6679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6679)

```diff
-       Vb === this.epoch && (bb.failed = !0, console.warn(`Lite: could not load texture ${Rb(Lb)}`, Qb), (0, eb.ab)(Lb, Qb))
+       Px === this.epoch && (xx.failed = !0, console.warn(`Lite: could not load texture ${Rx(px)}`, gx), (0, Cx.Y)(px, gx))
```

#### 498. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6687` → after: `L6687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6687) · [Before (L6687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6687)

```diff
-     const Yb = Rf(this.engine, this.device, Qb, (0, eb.E)(Lb), bb.hasMips);
+     const Zx = Af(this.engine, this.device, gx, (0, Cx.w)(px), xx.hasMips);
```

#### 499. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6697` → after: `L6697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6697) · [Before (L6697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6697)

```diff
-     } = bb, Yb = (0, Zf.e)(this.engine, Math.max(1, Qb.width), Math.max(1, Qb.height), {
+     } = xx, Zx = (0, Ef.c)(this.engine, Math.max(1, gx.width), Math.max(1, gx.height), {
```

#### 500. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6711` → after: `L6711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6711) · [Before (L6711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6711)

```diff
-     if (Qb && Yb && 0 !== Vb.width && 0 !== Vb.height) return Vb.width !== Yb.width || Vb.height !== Yb.height ? (this.releaseTexture(Lb), Lb.dynamic = null, Lb.view = null, void this.createDynamic(bb, Lb)) : void(0, Zf.g)(this.engine, Yb, Vb, {
+     if (gx && Zx && 0 !== Px.width && 0 !== Px.height) return Px.width !== Zx.width || Px.height !== Zx.height ? (this.releaseTexture(px), px.dynamic = null, px.view = null, void this.createDynamic(xx, px)) : void(0, Ef.d)(this.engine, Zx, Px, {
```

#### 501. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6722` → after: `L6722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6722) · [Before (L6722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6722)

```diff
- var Fm = Qb(42424);
+ var az = gx(42478);
```

#### 502. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6726` → after: `L6726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6726) · [Before (L6726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6726)

```diff
-   bb._colorAttachment.storeOp = bb._targetSignature._sampleCount > 1 ? Lb : "store";
+   xx._colorAttachment.storeOp = xx._targetSignature._sampleCount > 1 ? px : "store";
```

#### 503. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6730-L6734` → after: `L6730-L6734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6730-L6734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6730-L6734) · [Before (L6730-L6734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6730-L6734)

```diff
- var Xm = Qb(41349),
-   Gm = Qb(40843),
-   Tm = Qb(40877),
-   km = Qb(40907),
-   im = Qb(43488);
+ var Nz = gx(41376),
+   lz = gx(40884),
+   Iz = gx(40933),
+   cz = gx(40976),
+   vz = gx(43541);
```

#### 504. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6743-L6744` → after: `L6743-L6744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6743-L6744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6743-L6744) · [Before (L6743-L6744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6743-L6744)

```diff
-   bb.fov = Lb.fov, bb.near = Lb.near, bb.far = Lb.far, bb.renderWidth = Qb.renderWidth, bb.renderHeight = Qb.renderHeight, (0, km.t)(Lb.holderRotation, 0, Nm, 0), (0, km.e)(am, 0, Nm, 0, Lb.holderPosition, 0, sm);
-   const Yb = Lb.GQb;
+   xx.fov = px.fov, xx.near = px.near, xx.far = px.far, xx.renderWidth = gx.renderWidth, xx.renderHeight = gx.renderHeight, (0, cz.x)(px.holderRotation, 0, qz, 0), (0, cz.e)(dz, 0, qz, 0, px.holderPosition, 0, hz);
+   const Zx = px.fpx;
```

#### 505. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6747` → after: `L6747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6747) · [Before (L6747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6747)

```diff
-   (0, km.l)(Yb, xm, lm, Vb), (0, km.k)(Vb, 0, Vb), (0, km.n)(Vb, sm, 0, Vb), (0, km.k)(Vb, 0, Vb);
+   (0, cz.o)(Zx, nz, Yz, Px), (0, cz.m)(Px, 0, Px), (0, cz.s)(Px, hz, 0, Px), (0, cz.m)(Px, 0, Px);
```

#### 506. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6749` → after: `L6749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6749) · [Before (L6749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6749)

```diff
-   (0, km.k)(Vb, 0, Hb), bb.eye[0] = Hb[12], bb.eye[1] = Hb[13], bb.eye[2] = Hb[14], zm[0] = bb.fov, zm[1] = bb.renderWidth / bb.renderHeight, zm[2] = bb.near, zm[3] = bb.far, (0, km.p)(zm, bb.projectionMatrix), (0, km.n)(Vb, bb.projectionMatrix, 0, bb.viewProjectionMatrix), (0, i … [truncated]
+   (0, cz.m)(Px, 0, Ux), xx.eye[0] = Ux[12], xx.eye[1] = Ux[13], xx.eye[2] = Ux[14], oz[0] = xx.fov, oz[1] = xx.renderWidth / xx.renderHeight, oz[2] = xx.near, oz[3] = xx.far, (0, cz.u)(oz, xx.projectionMatrix), (0, cz.s)(Px, xx.projectionMatrix, 0, xx.viewProjectionMatrix), (0, v … [truncated]
```

#### 507. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6756` → after: `L6756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6756) · [Before (L6756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6756)

```diff
-   }, (() => new Xm.e(0, 0, 0, 0))));
+   }, (() => new Nz.d(0, 0, 0, 0))));
```

#### 508. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6771` → after: `L6771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6771) · [Before (L6771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6771)

```diff
-   (0, Tm.D)(Lb, bb.skyLightColour, 0, bb.ambientLightColour, 0), bb.HSb.set(Lb.HSb)
+   (0, Iz.K)(px, xx.skyLightColour, 0, xx.ambientLightColour, 0), xx.xUx.set(px.xUx)
```

#### 509. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6776` → after: `L6776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6776) · [Before (L6776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6776)

```diff
-   return Lb.animTick = (0, Gm.f)(), Lb.timeMs = performance.now(), Jm(Lb, bb.hT), bb.gw.FG && em(Lb, bb), bb.model.update(Lb.frameId), Lb
+   return px.animTick = (0, lz.g)(), px.timeMs = performance.now(), Cz(px, xx.Rl), xx.Va.LN && Hz(px, xx), xx.model.update(px.frameId), px
```

#### 510. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6780` → after: `L6780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6780) · [Before (L6780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6780)

```diff
-   const Lb = bb.hT,
+   const px = xx.Rl,
```

#### 511. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6783` → after: `L6783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6783) · [Before (L6783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6783)

```diff
-       XQb: Yb
+       Fpx: Zx
```

#### 512. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6785` → after: `L6785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6785) · [Before (L6785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6785)

```diff
-   return Pm(Qb, Yb, Lb.MG()), Lb.onBeforeRenderObservable.notifyObservers(Lb), gm(Lb, Qb.frustum), Lb.onBeforeCameraRenderObservable.notifyObservers(Lb.activeCamera), Km(bb)
+   return Lz(gx, Zx, px.uN()), px.onBeforeRenderObservable.notifyObservers(px), Tz(px, gx.frustum), px.onBeforeCameraRenderObservable.notifyObservers(px.activeCamera), Bz(xx)
```

#### 513. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6787-L6788` → after: `L6787-L6788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6787-L6788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6787-L6788) · [Before (L6787-L6788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6787-L6788)

```diff
- var Mm = Qb(40997),
-   om = Qb(41410);
+ var Xz = gx(41053),
+   yz = gx(41428);
```

#### 514. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6792-L6795` → after: `L6792-L6795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6792-L6795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6792-L6795) · [Before (L6792-L6795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6792-L6795)

```diff
-   const Yb = (0, gb.cb)(bb);
-   if (!Yb || Yb.diffuseTexture && (0, om.h)(bb)) return null;
-   const Vb = null === (Lb = (0, gb.z)(Yb, zb.f.name)) || void 0 === Lb ? void 0 : Lb.state,
-     Hb = null === (Qb = (0, gb.z)(Yb, Sf.b.name)) || void 0 === Qb ? void 0 : Qb.state,
+   const Zx = (0, Lx.db)(xx);
+   if (!Zx || Zx.diffuseTexture && (0, yz.g)(xx)) return null;
+   const Px = null === (px = (0, Lx.z)(Zx, nx.g.name)) || void 0 === px ? void 0 : px.state,
+     Ux = null === (gx = (0, Lx.z)(Zx, Ff.d.name)) || void 0 === gx ? void 0 : gx.state,
```

#### 515. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6800` → after: `L6800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6800) · [Before (L6800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6800)

```diff
-     Vb.set(bb.diffuseColor, rb.diffuse), Vb[rb.diffuse + 3] = bb.alpha, Vb.set(bb.ambientColor, rb.ambientAndCutoff), Vb[rb.ambientAndCutoff + 3] = bb.alphaCutOff, Vb.set(bb.emissiveColor, rb.emissiveAndLevel), Vb[rb.emissiveAndLevel + 3] = null !== (Hb = null === (Sb = bb.diffus … [truncated]
+     Px.set(xx.diffuseColor, Fx.diffuse), Px[Fx.diffuse + 3] = xx.alpha, Px.set(xx.ambientColor, Fx.ambientAndCutoff), Px[Fx.ambientAndCutoff + 3] = xx.alphaCutOff, Px.set(xx.emissiveColor, Fx.emissiveAndLevel), Px[Fx.emissiveAndLevel + 3] = null !== (Ux = null === (bx = xx.diffus … [truncated]
```

#### 516. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6806-L6807` → after: `L6806-L6807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6806-L6807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6806-L6807) · [Before (L6806-L6807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6806-L6807)

```diff
-     liquid: (0, om.j)(bb),
-     customRenderMat: (0, om.h)(bb),
+     liquid: (0, yz.i)(xx),
+     customRenderMat: (0, yz.g)(xx),
```

#### 517. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6811` → after: `L6811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6811) · [Before (L6811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6811)

```diff
- var Im = Qb(4968);
+ var Jz = gx(4984);
```

#### 518. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6826` → after: `L6826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6826) · [Before (L6826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6826)

```diff
-     this.arena = bb, this.mk = void 0, this.buffer = void 0, this.twin = null, this.usable = 0, this.backings = [], this.growable = !0, this.dropped = !1, this.mk = new Lm(Lb);
+     this.arena = xx, this.hI = void 0, this.buffer = void 0, this.twin = null, this.usable = 0, this.backings = [], this.growable = !0, this.dropped = !1, this.hI = new gz(px);
```

#### 519. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6831` → after: `L6831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6831) · [Before (L6831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6831)

```diff
-     return this.mk.capacity
+     return this.hI.capacity
```

#### 520. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6891` → after: `L6891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6891) · [Before (L6891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6891)

```diff
-       label: `${Yb}-grow`
+       label: `${Zx}-grow`
```

#### 521. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6893` → after: `L6893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6893) · [Before (L6893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6893)

```diff
-     Hb.buffer = this.createBuffer(Hb, !1), Sb.copyBufferToBuffer(Vb.buffer, 0, Hb.buffer, 0, Vb.units * Qb), Vb.twin && (Hb.twin = this.createBuffer(Hb, !0), Sb.copyBufferToBuffer(Vb.twin, 0, Hb.twin, 0, Vb.units * this.arena.twinUnitBytes)), Lb.queue.submit([Sb.finish()]), this. … [truncated]
+     Ux.buffer = this.createBuffer(Ux, !1), bx.copyBufferToBuffer(Px.buffer, 0, Ux.buffer, 0, Px.units * gx), Px.twin && (Ux.twin = this.createBuffer(Ux, !0), bx.copyBufferToBuffer(Px.twin, 0, Ux.twin, 0, Px.units * this.arena.twinUnitBytes)), px.queue.submit([bx.finish()]), this. … [truncated]
```

#### 522. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6915-L6916` → after: `L6915-L6916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6915-L6916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6915-L6916) · [Before (L6915-L6916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6915-L6916)

```diff
-       label: Lb ? `${Sb}-light` : Sb,
-       size: bb.units * (Lb ? Vb : Yb),
+       label: px ? `${bx}-light` : bx,
+       size: xx.units * (px ? Px : Zx),
```

#### 523. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6922` → after: `L6922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6922) · [Before (L6922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6922)

```diff
-       this.arena.awaitingVerdict--, this.arena.warnOnce("noVerdict", `no out-of-memory verdict for a ${Sb} buffer, taken as failed: ${String(Qb)}`), this.settle(bb, Lb, !1, !1)
+       this.arena.awaitingVerdict--, this.arena.warnOnce("noVerdict", `no out-of-memory verdict for a ${bx} buffer, taken as failed: ${String(gx)}`), this.settle(xx, px, !1, !1)
```

#### 524. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6931` → after: `L6931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6931) · [Before (L6931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6931)

```diff
-         return this.mk.truncate(this.backings[Vb - 1].units), this.growable = !1, void this.promote()
+         return this.hI.truncate(this.backings[Px - 1].units), this.growable = !1, void this.promote()
```

#### 525. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6956` → after: `L6956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6956) · [Before (L6956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6956)

```diff
-     if (this.device = bb, this.unitBytes = Lb, this.usage = Qb, this.label = Yb, this.pages = [], this.zF = !1, this.awaitingVerdict = 0, this.verticesPerUnit = void 0, this.twinUsage = void 0, this.twinValueBytes = void 0, this.twinUnitBytes = void 0, this.limit = -1, this.ceili … [truncated]
+     if (this.device = xx, this.unitBytes = px, this.usage = gx, this.label = Zx, this.pages = [], this.qs = !1, this.awaitingVerdict = 0, this.verticesPerUnit = void 0, this.twinUsage = void 0, this.twinValueBytes = void 0, this.twinUnitBytes = void 0, this.limit = -1, this.ceili … [truncated]
```

#### 526. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6979` → after: `L6979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6979) · [Before (L6979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6979)

```diff
-       const Lb = Vb.mk.allocate(bb);
+       const px = Px.hI.allocate(xx);
```

#### 527. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6991` → after: `L6991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6991) · [Before (L6991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6991)

```diff
-         start: Lb.mk.allocate(bb),
+         start: px.hI.allocate(xx),
```

#### 528. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6995` → after: `L6995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L6995) · [Before (L6995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L6995)

```diff
-     Lb && Lb !== this.pages[0] && 0 === Lb.mk.used && Lb.drop();
+     px && px !== this.pages[0] && 0 === px.hI.used && px.drop();
```

#### 529. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7000` → after: `L7000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7000) · [Before (L7000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7000)

```diff
-       start: Yb.mk.allocate(bb),
+       start: Zx.hI.allocate(xx),
```

#### 530. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7005` → after: `L7005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7005) · [Before (L7005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7005)

```diff
-     this.assertNotDrawing(), bb.page.mk.free(bb.start, bb.length), this.dropIfEmpty(bb.page)
+     this.assertNotDrawing(), xx.page.hI.free(xx.start, xx.length), this.dropIfEmpty(xx.page)
```

#### 531. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7013` → after: `L7013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7013) · [Before (L7013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7013)

```diff
-         SF: !1
+         gs: !1
```

#### 532. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7016` → after: `L7016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7016) · [Before (L7016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7016)

```diff
-     if (bb.page.mk.free(bb.start, bb.length), Lb <= this.limit)
+     if (xx.page.hI.free(xx.start, xx.length), px <= this.limit)
```

#### 533. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7018` → after: `L7018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7018) · [Before (L7018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7018)

```diff
-         const Yb = Vb.bindable(Qb) ? Vb.mk.allocate(Lb, Vb.usable) : -1;
+         const Zx = Px.bindable(gx) ? Px.hI.allocate(px, Px.usable) : -1;
```

#### 534. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7025` → after: `L7025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7025) · [Before (L7025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7025)

```diff
-           SF: !1
+           gs: !1
```

#### 535. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7028` → after: `L7028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7028) · [Before (L7028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7028)

```diff
-     bb.page.mk.take(bb.start, bb.length);
+     xx.page.hI.take(xx.start, xx.length);
```

#### 536. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7032` → after: `L7032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7032) · [Before (L7032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7032)

```diff
-       SF: !1
+       gs: !1
```

#### 537. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7035` → after: `L7035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7035) · [Before (L7035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7035)

```diff
-       SF: !0
+       gs: !0
```

#### 538. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7039` → after: `L7039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7039) · [Before (L7039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7039)

```diff
-     0 === bb.mk.used && bb !== this.pages[0] && bb !== this.pages[this.pages.length - 1] && bb.drop()
+     0 === xx.hI.used && xx !== this.pages[0] && xx !== this.pages[this.pages.length - 1] && xx.drop()
```

#### 539. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7049` → after: `L7049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7049) · [Before (L7049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7049)

```diff
-     this.warnOnce("outOfMemory", `out of GPU memory for a ${Lb}-byte ${this.label} buffer; its chunks are meshed again`), this.failed = Math.min(this.failed, bb), this.ceiling = Math.max(1, Math.floor(Math.min(this.ceiling, bb) / 2));
+     this.warnOnce("outOfMemory", `out of GPU memory for a ${px}-byte ${this.label} buffer; its chunks are meshed again`), this.failed = Math.min(this.failed, xx), this.ceiling = Math.max(1, Math.floor(Math.min(this.ceiling, xx) / 2));
```

#### 540. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7063` → after: `L7063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7063) · [Before (L7063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7063)

```diff
-     for (const Vb of this.pages) bb += Vb.capacity, Lb += Vb.mk.used, Qb += Vb.hasTwin ? Vb.capacity * this.twinUnitBytes : 0, Yb += Vb.allocatedBytes;
+     for (const Px of this.pages) xx += Px.capacity, px += Px.hI.used, gx += Px.hasTwin ? Px.capacity * this.twinUnitBytes : 0, Zx += Px.allocatedBytes;
```

#### 541. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7092-L7093` → after: `L7092-L7093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7092-L7093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7092-L7093) · [Before (L7092-L7093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7092-L7093)

```diff
-     const Qb = JQ.i.strideWithoutAtlas;
-     this.vertexArena = new Bm(bb, Qb, GPUBufferUsage.VERTEX, `terrain-vertices-${Qb}`), this.quadArena = new Bm(bb, Mm.b, GPUBufferUsage.STORAGE, "terrain-quads", {
+     const gx = Cg.g.strideWithoutAtlas;
+     this.vertexArena = new Wz(xx, gx, GPUBufferUsage.VERTEX, `terrain-vertices-${gx}`), this.quadArena = new Wz(xx, Xz.b, GPUBufferUsage.STORAGE, "terrain-quads", {
```

#### 542. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7097` → after: `L7097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7097) · [Before (L7097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7097)

```diff
-     const Yb = (0, eQ.h)(new Uint16Array(98298), hm);
+     const Zx = (0, Hg.e)(new Uint16Array(98298), tz);
```

#### 543. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7110` → after: `L7110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7110) · [Before (L7110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7110)

```diff
-       rb = Hb ? Qb : Yb,
+       Fx = Ux ? gx : Zx,
```

#### 544. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7119` → after: `L7119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7119) · [Before (L7119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7119)

```diff
-         SF: Lb
+         gs: px
```

#### 545. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7126` → after: `L7126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7126) · [Before (L7126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7126)

```diff
-     return Ab.page.write(Ab, Fb), mb.SF ? Ab : (bb.vertices = Ab, bb.lit = !1, "placed")
+     return kx.page.write(kx, sx), zx.gs ? kx : (xx.vertices = kx, xx.lit = !1, "placed")
```

#### 546. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7132` → after: `L7132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7132) · [Before (L7132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7132)

```diff
-     Qb && 0 !== Lb.length && Qb.page.live && (Lb.length < bb.vertexCount ? Qb.page.arena.warnOnce("shortLight", `a part's ${Lb.length} light values are fewer than its ${bb.vertexCount} vertices, so its light is left as it was`) : (Qb.page.writeLight(Qb, Lb), bb.lit = !0))
+     gx && 0 !== px.length && gx.page.live && (px.length < xx.vertexCount ? gx.page.arena.warnOnce("shortLight", `a part's ${px.length} light values are fewer than its ${xx.vertexCount} vertices, so its light is left as it was`) : (gx.page.writeLight(gx, px), xx.lit = !0))
```

#### 547. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7135` → after: `L7135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7135) · [Before (L7135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7135)

```diff
-     this.fullSky.length < Lb && (this.fullSky = new Uint16Array(Math.max(Lb, 4096)).fill(Im.i));
+     this.fullSky.length < px && (this.fullSky = new Uint16Array(Math.max(px, 4096)).fill(Jz.h));
```

#### 548. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7197` → after: `L7197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7197) · [Before (L7197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7197)

```diff
-       code: (Hb = Qb._targetSignature._sampleCount > 1, `\n@group(0) @binding(0) var depth: ${Hb?"texture_depth_multisampled_2d":"texture_depth_2d"};\n@group(0) @binding(1) var<uniform> unproject: vec2f;\n\n@vertex\nfn copyVertex(@builtin(vertex_index) i: u32) -> @builtin(positio … [truncated]
+       code: (Ux = gx._targetSignature._sampleCount > 1, `\n@group(0) @binding(0) var depth: ${Ux?"texture_depth_multisampled_2d":"texture_depth_2d"};\n@group(0) @binding(1) var<uniform> unproject: vec2f;\n\n@vertex\nfn copyVertex(@builtin(vertex_index) i: u32) -> @builtin(positio … [truncated]
```

#### 549. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7231` → after: `L7231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7231) · [Before (L7231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7231)

```diff
-     return null !== (bb = null === (Lb = this.copy) || void 0 === Lb ? void 0 : Lb.view) && void 0 !== bb ? bb : null
+     return null !== (xx = null === (px = this.copy) || void 0 === px ? void 0 : px.view) && void 0 !== xx ? xx : null
```

#### 550. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7245` → after: `L7245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7245) · [Before (L7245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7245)

```diff
-     if (mb += this.drawList(fb, Lb, bb._directBindings, 0, bb._directBindings.length), mb += this.drawList(fb, Lb, Vb, 0, Hb >= 0 ? Hb : Vb.length), fb.end(), Hb < 0) return mb;
+     if (zx += this.drawList(fx, px, xx._directBindings, 0, xx._directBindings.length), zx += this.drawList(fx, px, Px, 0, Ux >= 0 ? Ux : Px.length), fx.end(), Ux < 0) return zx;
```

#### 551. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7278` → after: `L7278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7278) · [Before (L7278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7278)

```diff
-     const Vb = (null !== (Qb = Lb._config.depth) && void 0 !== Qb ? Qb : Lb._config.rt)._depthTexture,
+     const Px = (null !== (gx = px._config.depth) && void 0 !== gx ? gx : px._config.rt)._depthTexture,
```

#### 552. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7285` → after: `L7285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7285) · [Before (L7285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7285)

```diff
-     this.retired = null !== (Lb = null === (Qb = this.copy) || void 0 === Qb ? void 0 : Qb.texture) && void 0 !== Lb ? Lb : null;
+     this.retired = null !== (px = null === (gx = this.copy) || void 0 === gx ? void 0 : gx.texture) && void 0 !== px ? px : null;
```

#### 553. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7370` → after: `L7370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7370) · [Before (L7370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7370)

```diff
-       code: (Sb = this.edge, `${(0,IL.M)()}${CY({sunShadow:!0,airShadow:!1},!0,"lit")}\n@group(0) @binding(0) var bloxdSmDepth: texture_2d<f32>;\nstruct BloxdSmCamera {\n\teye: vec3f,\n\ttolerance: f32,\n\tright: vec3f,\n\tdepthScale: f32,\n\tup: vec3f,\n\tdepthBias: f32,\n\tforw … [truncated]
+       code: (bx = this.edge, `${(0,Dp.K)()}${VZ({sunShadow:!0,airShadow:!1},!0,"lit")}\n@group(0) @binding(0) var bloxdSmDepth: texture_2d<f32>;\nstruct BloxdSmCamera {\n\teye: vec3f,\n\ttolerance: f32,\n\tright: vec3f,\n\tdepthScale: f32,\n\tup: vec3f,\n\tdepthBias: f32,\n\tforw … [truncated]
```

#### 554. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7412` → after: `L7412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7412) · [Before (L7412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7412)

```diff
-     return null !== (bb = null === (Lb = this.targets) || void 0 === Lb ? void 0 : Lb.maskView) && void 0 !== bb ? bb : null
+     return null !== (xx = null === (px = this.targets) || void 0 === px ? void 0 : px.maskView) && void 0 !== xx ? xx : null
```

#### 555. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7459` → after: `L7459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7459) · [Before (L7459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7459)

```diff
-     const Yb = (null !== (Lb = bb._config.depth) && void 0 !== Lb ? Lb : bb._config.rt)._depthTexture;
+     const Zx = (null !== (px = xx._config.depth) && void 0 !== px ? px : xx._config.rt)._depthTexture;
```

#### 556. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7478` → after: `L7478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7478) · [Before (L7478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7478)

```diff
-       Sb = null !== (Qb = bb._targetSignature._depthStencilFormat) && void 0 !== Qb ? Qb : Lb.format,
+       bx = null !== (gx = xx._targetSignature._depthStencilFormat) && void 0 !== gx ? gx : px.format,
```

#### 557. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7512` → after: `L7512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7512) · [Before (L7512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7512)

```diff
-           resource: (null !== rb && void 0 !== rb ? rb : Lb).createView({
+           resource: (null !== Fx && void 0 !== Fx ? Fx : px).createView({
```

#### 558. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7568` → after: `L7568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7568) · [Before (L7568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7568)

```diff
-     status: "Hb"
+     status: "Fx"
```

#### 559. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7582` → after: `L7582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7582) · [Before (L7582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7582)

```diff
-           FG: bb.runtime
+           LN: xx.runtime
```

#### 560. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7586` → after: `L7586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7586) · [Before (L7586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7586)

```diff
-           return Hb && TV(Lb.programKey(Hb, !1, Vb)) ? (await Hb.ready, bb.isCancelled() ? Um : Hb.bindGroupLayout ? await async function(bb, Lb, Qb, Yb) {
+           return Ux && IP(px.programKey(Ux, !1, Px)) ? (await Ux.ready, xx.isCancelled() ? mz : Ux.bindGroupLayout ? await async function(xx, px, gx, Zx) {
```

#### 561. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7597` → after: `L7597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7597) · [Before (L7597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7597)

```diff
-             const [rb, fb] = await Promise.all([Sb, Hb.built.then((() => null), (bb => null !== bb && void 0 !== bb ? bb : new Error("pipeline failed")))]);
+             const [Fx, fx] = await Promise.all([bx, Ux.built.then((() => null), (xx => null !== xx && void 0 !== xx ? xx : new Error("pipeline failed")))]);
```

#### 562. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7600` → after: `L7600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7600) · [Before (L7600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7600)

```diff
-               Ab = mb.length > 0 ? mb.map((bb => `${Hb.name} ${bb.lineNum}:${bb.linePos}: ${bb.message}`)).join("\n") : `${Hb.name}: ${dm(null!==fb&&void 0!==fb?fb:rb)}`;
+               kx = zx.length > 0 ? zx.map((xx => `${Ux.name} ${xx.lineNum}:${xx.linePos}: ${xx.message}`)).join("\n") : `${Ux.name}: ${Az(null!==fx&&void 0!==fx?fx:Fx)}`;
```

#### 563. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7606` → after: `L7606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7606) · [Before (L7606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7606)

```diff
-           }(Lb, Hb, Lb.programKey(Hb, "none" !== Hb.texture, Vb), Qb): (console.warn(`Shader pack: skipped the compile check for "${Yb.name}", whose textures failed to load`), Zm)) : Um
+           }(px, Ux, px.programKey(Ux, "none" !== Ux.texture, Px), gx): (console.warn(`Shader pack: skipped the compile check for "${Zx.name}", whose textures failed to load`), Ez)) : mz
```

#### 564. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7622-L7623` → after: `L7622-L7623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7622-L7623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7622-L7623) · [Before (L7622-L7623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7622-L7623)

```diff
-         }), null !== (Sb = Lb.timeoutMs) && void 0 !== Sb ? Sb : Dm), Yb = setInterval((() => {
-           Lb.isCancelled() && Hb("Hb")
+         }), null !== (bx = px.timeoutMs) && void 0 !== bx ? bx : rz), Zx = setInterval((() => {
+           px.isCancelled() && Ux("Fx")
```

#### 565. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7642-L7643` → after: `L7642-L7643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7642-L7643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7642-L7643) · [Before (L7642-L7643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7642-L7643)

```diff
-   if ("Hb" === rb || Qb()) return {
-     status: "Hb"
+   if ("Fx" === Fx || gx()) return {
+     status: "Fx"
```

#### 566. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7656` → after: `L7656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7656) · [Before (L7656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7656)

```diff
-   } : "timeout" === rb ? (console.warn(`Shader pack: skipped the compile check, which didn't finish in ${(null!==(mb=bb.timeoutMs)&&void 0!==mb?mb:Dm)/1e3} s`), {
+   } : "timeout" === Fx ? (console.warn(`Shader pack: skipped the compile check, which didn't finish in ${(null!==(zx=xx.timeoutMs)&&void 0!==zx?zx:rz)/1e3} s`), {
```

#### 567. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7676` → after: `L7676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7676) · [Before (L7676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7676)

```diff
-   return null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.message) && void 0 !== Lb ? Lb : String(bb)
+   return null !== (px = null === xx || void 0 === xx ? void 0 : xx.message) && void 0 !== px ? px : String(xx)
```

#### 568. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7682` → after: `L7682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7682) · [Before (L7682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7682)

```diff
-     AL(bb, "terrain", Qb, Vb, Yb ? `${Yb.lineNum}:${Yb.linePos} error: ${Yb.message}` : null)
+     kp(xx, "terrain", gx, Px, Zx ? `${Zx.lineNum}:${Zx.linePos} error: ${Zx.message}` : null)
```

#### 569. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7685-L7688` → after: `L7685-L7688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7685-L7688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7685-L7688) · [Before (L7685-L7688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7685-L7688)

```diff
- var LA = Qb(40999),
-   QA = Qb(41013),
-   YA = Qb(41028),
-   VA = Qb(4962);
+ var pk = gx(41060),
+   gk = gx(41076),
+   Zk = gx(41083),
+   Pk = gx(4980);
```

#### 570. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7700` → after: `L7700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7700) · [Before (L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7700)

```diff
-     aF: Fb
+     Is: sx
```

#### 571. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7702` → after: `L7702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7702) · [Before (L7702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7702)

```diff
-   let wb = bb.ALb(rb[0], rb[1], rb[2]);
+   let ax = xx.Zxx(Fx[0], Fx[1], Fx[2]);
```

#### 572. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7708` → after: `L7708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7708) · [Before (L7708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7708)

```diff
-     const Hb = bb.ALb(rb[0], rb[1], rb[2]),
+     const Ux = xx.Zxx(Fx[0], Fx[1], Fx[2]),
```

#### 573. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7716` → after: `L7716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7716) · [Before (L7716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7716)

```diff
-       !bb.isDrawn(Hb, Sb, fb) && bb.hasParts(Hb, Sb, fb) && Vb.add(`${Hb},${Sb},${fb}`)
+       !xx.isDrawn(Ux, bx, fx) && xx.hasParts(Ux, bx, fx) && Px.add(`${Ux},${bx},${fx}`)
```

#### 574. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7728` → after: `L7728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7728) · [Before (L7728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7728)

```diff
-     this.device = bb, this.xJ = Lb, this.data = new Float32Array(2048), this.words = new Uint32Array(this.data.buffer), this.buffer = void 0, this.free = [], this.next = 0, this.dirtyMin = 1 / 0, this.dirtyMax = -1, this.buffer = this.createBuffer()
+     this.device = xx, this.wq = px, this.data = new Float32Array(2048), this.words = new Uint32Array(this.data.buffer), this.buffer = void 0, this.free = [], this.next = 0, this.dirtyMin = 1 / 0, this.dirtyMax = -1, this.buffer = this.createBuffer()
```

#### 575. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7739` → after: `L7739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7739) · [Before (L7739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7739)

```diff
-     const Lb = null !== (bb = this.free.pop()) && void 0 !== bb ? bb : this.next++;
+     const px = null !== (xx = this.free.pop()) && void 0 !== xx ? xx : this.next++;
```

#### 576. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7742` → after: `L7742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7742) · [Before (L7742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7742)

```diff
-       bb.set(this.data), this.data = bb, this.words = new Uint32Array(bb.buffer), this.buffer.destroy(), this.buffer = this.createBuffer(), this.markDirty(0, this.next - 1), this.xJ()
+       xx.set(this.data), this.data = xx, this.words = new Uint32Array(xx.buffer), this.buffer.destroy(), this.buffer = this.createBuffer(), this.markDirty(0, this.next - 1), this.wq()
```

#### 577. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7786` → after: `L7786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7786) · [Before (L7786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7786)

```diff
-     this.device = bb, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.sceneDepth = null, this.sunShadow = null, this.shadowMask = null, this.shaderPackSky = null, this.chunks = new Map, this.pending = new Map, this.remeshOwed = new Set, this.materials =  … [truncated]
+     this.device = xx, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.sceneDepth = null, this.sunShadow = null, this.shadowMask = null, this.shaderPackSky = null, this.chunks = new Map, this.pending = new Map, this.remeshOwed = new Set, this.materials =  … [truncated]
```

#### 578. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7863` → after: `L7863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7863) · [Before (L7863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7863)

```diff
-           buffer: null !== bb && void 0 !== bb ? bb : this.slots.buffer
+           buffer: null !== xx && void 0 !== xx ? xx : this.slots.buffer
```

#### 579. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7868` → after: `L7868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7868) · [Before (L7868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7868)

```diff
-           buffer: null !== Lb && void 0 !== Lb ? Lb : this.slots.buffer
+           buffer: null !== px && void 0 !== px ? px : this.slots.buffer
```

#### 580. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7874` → after: `L7874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7874) · [Before (L7874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7874)

```diff
-     const Qb = null !== Lb && void 0 !== Lb ? Lb : bb;
+     const gx = null !== px && void 0 !== px ? px : xx;
```

#### 581. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7915` → after: `L7915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7915) · [Before (L7915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7915)

```diff
-     const Hb = (0, Mm.e)(Lb),
+     const Ux = (0, Xz.d)(px),
```

#### 582. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7921` → after: `L7921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7921) · [Before (L7921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7921)

```diff
-         faceGroups: null !== (Yb = Lb.faceGroups) && void 0 !== Yb ? Yb : null
+         faceGroups: null !== (Zx = px.faceGroups) && void 0 !== Zx ? Zx : null
```

#### 583. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7925` → after: `L7925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7925) · [Before (L7925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7925)

```diff
-     if ("tooBig" === rb) return this.setShape(Vb, Sb), void this.warnOnce("tooBig", `Lite terrain: a chunk of ${Vb.vertexCount} vertices is more than a buffer may hold, and is left out.`);
+     if ("tooBig" === Fx) return this.setShape(Px, bx), void this.warnOnce("tooBig", `Lite terrain: a chunk of ${Px.vertexCount} vertices is more than a buffer may hold, and is left out.`);
```

#### 584. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7931` → after: `L7931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7931) · [Before (L7931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7931)

```diff
-     }), Lb.GG && this.setChunkMeshLight(bb, Lb.GG)
+     }), px.HN && this.setChunkMeshLight(xx, px.HN)
```

#### 585. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7936` → after: `L7936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7936) · [Before (L7936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7936)

```diff
-     Qb && this.geometry.setLight(null !== (Yb = this.pending.get(Qb)) && void 0 !== Yb ? Yb : Qb, Lb)
+     gx && this.geometry.setLight(null !== (Zx = this.pending.get(gx)) && void 0 !== Zx ? Zx : gx, px)
```

#### 586. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7944` → after: `L7944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7944) · [Before (L7944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7944)

```diff
-       const Lb = LA.q;
+       const px = pk.n;
```

#### 587. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7992-L7995` → after: `L7992-L7995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7992-L7995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7992-L7995) · [Before (L7992-L7995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7992-L7995)

```diff
-     const Yb = bb.IF,
-       [Vb, Hb, Sb] = Yb.Arb(Lb.origin[0], Lb.origin[1], Lb.origin[2]),
-       rb = Yb.kT.iT(Vb, Hb, Sb);
-     rb && (rb.GT = !0, rb.lT = !0, Yb.TT(rb, !1))
+     const Zx = xx.ys,
+       [Px, Ux, bx] = Zx.jUx(px.origin[0], px.origin[1], px.origin[2]),
+       Fx = Zx.Bl.el(Px, Ux, bx);
+     Fx && (Fx.Cl = !0, Fx.yl = !0, Zx.Hl(Fx, !1))
```

#### 588. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L7999` → after: `L7999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R7999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L7999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L7999) · [Before (L7999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L7999)

```diff
-     bb.faceMask = Qb, bb.rangeCount = (0, QA.m)(Lb, Qb, Yb), bb.first0 = Yb[0], bb.count0 = Yb[1], bb.first1 = Yb[2], bb.count1 = Yb[3]
+     xx.faceMask = gx, xx.rangeCount = (0, gk.p)(px, gx, Zx), xx.first0 = Zx[0], xx.count0 = Zx[1], xx.first1 = Zx[2], xx.count1 = Zx[3]
```

#### 589. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8012` → after: `L8012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8012) · [Before (L8012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8012)

```diff
-     if (!Qb) return this.warnOnce(`material:${bb.name}`, `Lite terrain cannot draw material "${bb.name}"; its chunks are skipped.`), null;
+     if (!gx) return this.warnOnce(`material:${xx.name}`, `Lite terrain cannot draw material "${xx.name}"; its chunks are skipped.`), null;
```

#### 590. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8026` → after: `L8026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8026) · [Before (L8026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8026)

```diff
-         label: `terrain-material-${bb.name}`,
+         label: `terrain-material-${xx.name}`,
```

#### 591. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8033` → after: `L8033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8033) · [Before (L8033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8033)

```diff
-       BQb: 0,
+       Dpx: 0,
```

#### 592. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8041` → after: `L8041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8041) · [Before (L8041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8041)

```diff
-       console.error(`Lite terrain failed to load the textures of material "${bb.name}"`, Lb)
+       console.error(`Lite terrain failed to load the textures of material "${xx.name}"`, px)
```

#### 593. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8058` → after: `L8058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8058) · [Before (L8058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8058)

```diff
-         label: `terrain-material-${Qb}`,
+         label: `terrain-material-${gx}`,
```

#### 594. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8105` → after: `L8105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8105) · [Before (L8105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8105)

```diff
-       bb.atlasCount = Yb.length, bb.BQb = Yb[0].layerWidth, bb.atlasLayers = Yb[0].layers, Lb.animDataPerTex && Qb.push({
+       xx.atlasCount = Zx.length, xx.Dpx = Zx[0].layerWidth, xx.atlasLayers = Zx[0].layers, px.animDataPerTex && gx.push({
```

#### 595. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8119` → after: `L8119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8119) · [Before (L8119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8119)

```diff
-       Qb.push(this.sampler), Qb.push(nb(this.device, Yb, Vb, Hb, 1, `terrain-${Lb}`).createView({
+       gx.push(this.sampler), gx.push(Ex(this.device, Zx, Px, Ux, 1, `terrain-${px}`).createView({
```

#### 596. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8125` → after: `L8125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8125) · [Before (L8125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8125)

```diff
-       label: `terrain-material-${bb.model.name}`,
+       label: `terrain-material-${xx.model.name}`,
```

#### 597. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8136` → after: `L8136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8136) · [Before (L8136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8136)

```diff
-       Vb = Qb ? Qb.FG : this.FG,
+       Px = gx ? gx.LN : this.LN,
```

#### 598. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8140` → after: `L8140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8140) · [Before (L8140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8140)

```diff
-         BQb: bb.BQb,
+         Dpx: xx.Dpx,
```

#### 599. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8143` → after: `L8143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8143) · [Before (L8143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8143)

```diff
-         alphaTest: bb.model.transparencyMode === gb.t.alphaTest,
+         alphaTest: xx.model.transparencyMode === Lx.r.alphaTest,
```

#### 600. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8150` → after: `L8150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8150) · [Before (L8150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8150)

```diff
-       rb = "atlas" === bb.texture && bb.model.transparencyMode === gb.t.opaque && mV(Sb.packVariant);
+       Fx = "atlas" === xx.texture && xx.model.transparencyMode === Lx.r.opaque && kP(bx.packVariant);
```

#### 601. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8159` → after: `L8159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8159) · [Before (L8159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8159)

```diff
-     return void 0 === Qb ? rV : {
+     return void 0 === gx ? fP : {
```

#### 602. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8171` → after: `L8171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8171) · [Before (L8171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8171)

```diff
-     return bb.model.transparencyMode === gb.t.alphaBlend
+     return xx.model.transparencyMode === Lx.r.alphaBlend
```

#### 603. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8196` → after: `L8196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8196) · [Before (L8196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8196)

```diff
-     return void 0 !== Vb ? Vb : (this.startPipeline(Yb, bb, this.programKey(bb, Lb), Qb), null)
+     return void 0 !== Px ? Px : (this.startPipeline(Zx, xx, this.programKey(xx, px), gx), null)
```

#### 604. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8205-L8206` → after: `L8205-L8206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8205-L8206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8205-L8206) · [Before (L8205-L8206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8205-L8206)

```diff
-     } = bb.model, fb = this.packVariant(bb, this.FG), mb = (Lb ? 2 : 0) + (Qb ? 1 : 0), Ab = bb.pipelineIds[mb];
-     if (null !== Ab && Ab.lighting === Vb && Ab.dirLightCount === Hb && Ab.packVariant === fb && Ab.transparencyMode === Sb && Ab.cull === rb && Ab.atlasCount === bb.atlasCount && Ab.BQb === bb.BQb && Ab.atlasLayers === bb.atlasLayers && Ab.colorFormat === Yb._colorFormat && Ab.d … [truncated]
+     } = xx.model, fx = this.packVariant(xx, this.LN), zx = (px ? 2 : 0) + (gx ? 1 : 0), kx = xx.pipelineIds[zx];
+     if (null !== kx && kx.lighting === Px && kx.dirLightCount === Ux && kx.packVariant === fx && kx.transparencyMode === bx && kx.cull === Fx && kx.atlasCount === xx.atlasCount && kx.Dpx === xx.Dpx && kx.atlasLayers === xx.atlasLayers && kx.colorFormat === Zx._colorFormat && kx.d … [truncated]
```

#### 605. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8220` → after: `L8220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8220) · [Before (L8220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8220)

```diff
-       BQb: bb.BQb,
+       Dpx: xx.Dpx,
```

#### 606. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8233` → after: `L8233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8233) · [Before (L8233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8233)

```diff
-     return null !== (Yb = this.builds.get(Vb)) && void 0 !== Yb ? Yb : this.startPipeline(Vb, bb, Lb, Qb)
+     return null !== (Zx = this.builds.get(Px)) && void 0 !== Zx ? Zx : this.startPipeline(Px, xx, px, gx)
```

#### 607. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8257` → after: `L8257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8257) · [Before (L8257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8257)

```diff
-         offset: JQ.i.EL,
+         offset: Cg.g.Gp,
```

#### 608. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8261` → after: `L8261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8261) · [Before (L8261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8261)

```diff
-         offset: JQ.i.normalOffset,
+         offset: Cg.g.normalOffset,
```

#### 609. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8265` → after: `L8265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8265) · [Before (L8265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8265)

```diff
-         offset: JQ.i.colorOffset,
+         offset: Cg.g.colorOffset,
```

#### 610. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8270` → after: `L8270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8270) · [Before (L8270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8270)

```diff
-         offset: JQ.i.uvOffset,
+         offset: Cg.g.uvOffset,
```

#### 611. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8274` → after: `L8274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8274) · [Before (L8274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8274)

```diff
-         offset: JQ.i.normalOffset,
+         offset: Cg.g.normalOffset,
```

#### 612. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8277` → after: `L8277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8277) · [Before (L8277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8277)

```diff
-         arrayStride: JQ.i.strideWithoutAtlas,
+         arrayStride: Cg.g.strideWithoutAtlas,
```

#### 613. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8296` → after: `L8296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8296) · [Before (L8296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8296)

```diff
-         }, Yb, Sb ? FA : null),
+         }, Zx, bx ? sk : null),
```

#### 614. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8299` → after: `L8299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8299) · [Before (L8299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8299)

```diff
-           depthCompare: null !== (Vb = Yb._depthCompare) && void 0 !== Vb ? Vb : PL,
+           depthCompare: null !== (Px = Zx._depthCompare) && void 0 !== Px ? Px : op,
```

#### 615. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8317` → after: `L8317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8317) · [Before (L8317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8317)

```diff
-       this.compiling -= Xb, console.error(`Lite terrain pipeline ${Hb} failed`, bb), bA(this.device, Qb, Hb, mb, bb)
+       this.compiling -= wx, console.error(`Lite terrain pipeline ${Ux} failed`, xx), xk(this.device, gx, Ux, zx, xx)
```

#### 616. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8328` → after: `L8328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8328) · [Before (L8328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8328)

```diff
-       Vb = this.device.createRenderPipelineAsync(Qb ? Lb : {
+       Px = this.device.createRenderPipelineAsync(gx ? px : {
```

#### 617. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8338` → after: `L8338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8338) · [Before (L8338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8338)

```diff
-         label: `${Lb.label}-prepass`,
+         label: `${px.label}-prepass`,
```

#### 618. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8356` → after: `L8356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8356) · [Before (L8356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8356)

```diff
-     console.error(`Lite terrain pipeline ${Qb} failed`, Yb), bA(this.device, Lb, Qb, null, Yb);
+     console.error(`Lite terrain pipeline ${gx} failed`, Zx), xk(this.device, px, gx, null, Zx);
```

#### 619. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8392` → after: `L8392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8392) · [Before (L8392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8392)

```diff
-       gw: Sb
+       Va: bx
```

#### 620. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8394-L8397` → after: `L8394-L8397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8394-L8397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8394-L8397) · [Before (L8394-L8397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8394-L8397)

```diff
-     this.lighting = bb.jT;
-     const rb = (0, Tm.x)(Lb);
-     this.dirLightCount = Math.min(rb, 4), this.FG = null !== (Qb = Sb.FG) && void 0 !== Qb ? Qb : null, rb > 4 && this.warnOnce("dirLights", "Lite terrain lights with the first 4 directional lights only."), this.writeFrameUniforms(bb, Lb), this.animateMaterials(Lb.animTick);
-     const fb = Sb.uw,
+     this.lighting = xx.il;
+     const Fx = (0, Iz.G)(px);
+     this.dirLightCount = Math.min(Fx, 4), this.LN = null !== (gx = bx.LN) && void 0 !== gx ? gx : null, Fx > 4 && this.warnOnce("dirLights", "Lite terrain lights with the first 4 directional lights only."), this.writeFrameUniforms(xx, px), this.animateMaterials(px.animTick);
+     const fx = bx.Pw,
```

#### 621. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8410` → after: `L8410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8410) · [Before (L8410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8410)

```diff
-     const Tb = Sb.IF.lF,
+     const lx = bx.ys.cs,
```

#### 622. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8413` → after: `L8413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8413) · [Before (L8413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8413)

```diff
-     const ab = !!this.FG && fV(this.FG.defineFor("liquid"));
+     const vx = !!this.LN && zP(this.LN.defineFor("liquid"));
```

#### 623. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8415-L8416` → after: `L8415-L8416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8415-L8416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8415-L8416) · [Before (L8415-L8416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8415-L8416)

```diff
-     const Nb = null !== (Yb = null === (Vb = Sb.LO) || void 0 === Vb ? void 0 : Vb.visibility) && void 0 !== Yb ? Yb : null,
-       sb = this.visCull && wb && 0 === this.compiling && null !== Nb && Sb.IF.zAb[0] >= this.visCullMinDistance ? this.target : null,
+     const Yx = null !== (Zx = null === (Px = bx.YH) || void 0 === Px ? void 0 : Px.visibility) && void 0 !== Zx ? Zx : null,
+       qx = this.visCull && ax && 0 === this.compiling && null !== Yx && bx.ys.gzx[0] >= this.visCullMinDistance ? this.target : null,
```

#### 624. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8427` → after: `L8427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8427) · [Before (L8427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8427)

```diff
-         if (0 === Xb && (Xb = (0, QA.e)(Fb, Lb.renderWidth, Lb.renderHeight), Xb !== this.faceFocalPx && (this.faceFocalPx = Xb, Gb = ++this.faceEpoch)), bb.faceEpoch !== Gb) {
+         if (0 === wx && (wx = (0, gk.b)(sx, px.renderWidth, px.renderHeight), wx !== this.faceFocalPx && (this.faceFocalPx = wx, Nx = ++this.faceEpoch)), xx.faceEpoch !== Nx) {
```

#### 625. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8430` → after: `L8430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8430) · [Before (L8430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8430)

```diff
-             Qb = (0, QA.i)(bb.planePX, bb.planeNX, bb.planePY, bb.planeNY, bb.planePZ, bb.planeNZ, this.eye[0] - (bb.origin[0] - this.originOffset[0]), this.eye[1] - (bb.origin[1] - this.originOffset[1]), this.eye[2] - (bb.origin[2] - this.originOffset[2]), (0, QA.g)(Lb, Xb));
+             gx = (0, gk.i)(xx.planePX, xx.planeNX, xx.planePY, xx.planeNY, xx.planePZ, xx.planeNZ, this.eye[0] - (xx.origin[0] - this.originOffset[0]), this.eye[1] - (xx.origin[1] - this.originOffset[1]), this.eye[2] - (xx.origin[2] - this.originOffset[2]), (0, gk.f)(px, wx));
```

#### 626. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8449` → after: `L8449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8449) · [Before (L8449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8449)

```diff
-       if (sb && (Number.isNaN(pb.key) && (pb.ci = Math.floor(pb.origin[0] / Tb), pb.cj = Math.floor(pb.origin[1] / Tb), pb.ck = Math.floor(pb.origin[2] / Tb), pb.key = (0, VA.f)(pb.ci, pb.cj, pb.ck)), (!Yb || bb < 1 || Vb || !this.batchDraws(Qb, pb.packed, sb)) && this.visSeeThro … [truncated]
+       if (qx && (Number.isNaN(Bx.key) && (Bx.ci = Math.floor(Bx.origin[0] / lx), Bx.cj = Math.floor(Bx.origin[1] / lx), Bx.ck = Math.floor(Bx.origin[2] / lx), Bx.key = (0, Pk.m)(Bx.ci, Bx.cj, Bx.ck)), (!Zx || xx < 1 || Px || !this.batchDraws(gx, Bx.packed, qx)) && this.visSeeThro … [truncated]
```

#### 627. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8454` → after: `L8454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8454) · [Before (L8454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8454)

```diff
-       if (!(0, im.b)(Lb.frustum, Hb, rb, fb, Tb)) continue;
+       if (!(0, vz.d)(px.frustum, Ux, Fx, fx, lx)) continue;
```

#### 628. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8463` → after: `L8463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8463) · [Before (L8463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8463)

```diff
-     null === (Hb = (0, vr.p)(Sb)) || void 0 === Hb || Hb.update(Lb.frustum, this.originOffset, Tb, Kb);
+     null === (Ux = (0, RF.A)(bx)) || void 0 === Ux || Ux.update(px.frustum, this.originOffset, lx, Hx);
```

#### 629. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8475-L8476` → after: `L8475-L8476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8475-L8476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8475-L8476) · [Before (L8475-L8476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8475-L8476)

```diff
-       IF: Yb
-     } = bb.gw, Vb = Yb.lF, Hb = this.visPassable, Sb = this.eye[0] + this.originOffset[0], rb = this.eye[1] + this.originOffset[1], fb = this.eye[2] + this.originOffset[2];
+       ys: Zx
+     } = xx.Va, Px = Zx.cs, Ux = this.visPassable, bx = this.eye[0] + this.originOffset[0], Fx = this.eye[1] + this.originOffset[1], fx = this.eye[2] + this.originOffset[2];
```

#### 630. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8478-L8479` → after: `L8478-L8479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8478-L8479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8478-L8479) · [Before (L8478-L8479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8478-L8479)

```diff
-     const [mb, Ab] = Yb.zAb, Fb = Qb.update(Sb, rb, fb, Vb, mb, Ab, Hb);
-     return this.visSweeps = Qb.sweeps, Fb ? Qb : null
+     const [zx, kx] = Zx.gzx, sx = gx.update(bx, Fx, fx, Px, zx, kx, Ux);
+     return this.visSweeps = gx.sweeps, sx ? gx : null
```

#### 631. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8493` → after: `L8493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8493) · [Before (L8493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8493)

```diff
-     let Hb = null !== (Yb = this.visBatchDraws.get(bb)) && void 0 !== Yb ? Yb : 0;
+     let Ux = null !== (Zx = this.visBatchDraws.get(xx)) && void 0 !== Zx ? Zx : 0;
```

#### 632. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8495` → after: `L8495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8495) · [Before (L8495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8495)

```diff
-       Hb |= 1 << Vb | (!!bb.bindGroupLayout && this.canDraw(bb, Lb) && !!this.pipelines.get(this.pipelineIdNow(bb, Lb, !1, Qb)) ? 2 << Vb : 0), this.visBatchDraws.set(bb, Hb)
+       Ux |= 1 << Px | (!!xx.bindGroupLayout && this.canDraw(xx, px) && !!this.pipelines.get(this.pipelineIdNow(xx, px, !1, gx)) ? 2 << Px : 0), this.visBatchDraws.set(xx, Ux)
```

#### 633. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8501` → after: `L8501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8501) · [Before (L8501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8501)

```diff
-       gw: Yb
+       Va: Zx
```

#### 634. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8503-L8504` → after: `L8503-L8504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8503-L8504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8503-L8504) · [Before (L8503-L8504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8503-L8504)

```diff
-       IF: Vb
-     } = Yb, Hb = Vb.lF, Sb = new Set;
+       ys: Px
+     } = Zx, Ux = Px.cs, bx = new Set;
```

#### 635. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8508` → after: `L8508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8508) · [Before (L8508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8508)

```diff
-       Fb = new KS.jG,
+       sx = new Bb.rN,
```

#### 636. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8518` → after: `L8518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8518) · [Before (L8518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8518)

```diff
-         ALb: (bb, Lb, Qb) => Vb.ALb(bb, Lb, Qb),
+         Zxx: (xx, px, gx) => Px.Zxx(xx, px, gx),
```

#### 637. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8521` → after: `L8521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8521) · [Before (L8521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8521)

```diff
-         aF: Hb,
+         Is: Ux,
```

#### 638. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8523-L8524` → after: `L8523-L8524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8523-L8524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8523-L8524) · [Before (L8523-L8524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8523-L8524)

```diff
-         hasParts: (bb, Lb, Qb) => Sb.has((0, VA.f)(bb, Lb, Qb))
-       }, [this.eye[0] + fb, this.eye[1] + mb, this.eye[2] + Ab], ((bb, Lb) => (KS.jG.TransformCoordinatesFromFloatsToRef(bb, Lb, .5, rb, Fb), [Fb.x + fb, Fb.y + mb, Fb.z + Ab])), (Vb.zAb[0] + 1) * Hb);
+         hasParts: (xx, px, gx) => bx.has((0, Pk.m)(xx, px, gx))
+       }, [this.eye[0] + fx, this.eye[1] + zx, this.eye[2] + kx], ((xx, px) => (Bb.rN.TransformCoordinatesFromFloatsToRef(xx, px, .5, Fx, sx), [sx.x + fx, sx.y + zx, sx.z + kx])), (Px.gzx[0] + 1) * Ux);
```

#### 639. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8526` → after: `L8526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8526) · [Before (L8526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8526)

```diff
-     for (const Xb of wb) this.warnOnce(`vis:${Xb}`, `Lite terrain cave culling skipped chunk ${Xb}, which a ray from the eye reaches.`)
+     for (const wx of ax) this.warnOnce(`vis:${wx}`, `Lite terrain cave culling skipped chunk ${wx}, which a ray from the eye reaches.`)
```

#### 640. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8529` → after: `L8529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8529) · [Before (L8529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8529)

```diff
-     const bb = this.FG;
+     const xx = this.LN;
```

#### 641. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8538-L8539` → after: `L8538-L8539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8538-L8539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8538-L8539) · [Before (L8538-L8539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8538-L8539)

```diff
-     const mb = fV(fb) ? null !== (Yb = null === (Vb = this.sceneDepth) || void 0 === Vb ? void 0 : Vb.view) && void 0 !== Yb ? Yb : this.standIn() : null,
-       Ab = rb ? null !== (Hb = null === (Sb = this.shadowMask) || void 0 === Sb ? void 0 : Sb.view) && void 0 !== Hb ? Hb : this.standIn() : null;
+     const zx = zP(fx) ? null !== (Zx = null === (Px = this.sceneDepth) || void 0 === Px ? void 0 : Px.view) && void 0 !== Zx ? Zx : this.standIn() : null,
+       kx = Fx ? null !== (Ux = null === (bx = this.shadowMask) || void 0 === bx ? void 0 : bx.view) && void 0 !== Ux ? Ux : this.standIn() : null;
```

#### 642. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8552` → after: `L8552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8552) · [Before (L8552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8552)

```diff
-     return null !== (bb = null === (Lb = this.shaderPackInputs) || void 0 === Lb ? void 0 : Lb.bindGroupFor(null, !0)) && void 0 !== bb ? bb : null
+     return null !== (xx = null === (px = this.shaderPackInputs) || void 0 === px ? void 0 : px.bindGroupFor(null, !0)) && void 0 !== xx ? xx : null
```

#### 643. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8592` → after: `L8592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8592) · [Before (L8592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8592)

```diff
-     return !(!Lb || !(0, LA.x)(bb.model)) && (!this.FG || ! function(bb) {
+     return !(!px || !(0, pk.s)(xx.model)) && (!this.LN || ! function(xx) {
```

#### 644. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8595` → after: `L8595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8595) · [Before (L8595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8595)

```diff
-     }(this.packVariant(bb, this.FG)))
+     }(this.packVariant(xx, this.LN)))
```

#### 645. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8600-L8601` → after: `L8600-L8601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8600-L8601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8600-L8601) · [Before (L8600-L8601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8600-L8601)

```diff
-     if ((0, Tm.A)(bb, Qb), Qb[Yb.fogInfos] = Lb.fogEnabled ? Lb.fogMode : 0, Qb[Yb.fogInfos + 1] = Lb.fogStart, Qb[Yb.fogInfos + 2] = Lb.fogEnd, Qb[Yb.fogInfos + 3] = Lb.fogDensity, Qb.set(Lb.fogColour, Yb.fogColour), Qb[Yb.outputHeight] = Lb.renderHeight, Qb.set(Lb.ambientColour … [truncated]
-       const Lb = (0, Mm.f)(bb.bT, bb.JG, bb.eG);
+     if ((0, Iz.H)(xx, gx), gx[Zx.fogInfos] = px.fogEnabled ? px.fogMode : 0, gx[Zx.fogInfos + 1] = px.fogStart, gx[Zx.fogInfos + 2] = px.fogEnd, gx[Zx.fogInfos + 3] = px.fogDensity, gx.set(px.fogColour, Zx.fogColour), gx[Zx.outputHeight] = px.renderHeight, gx.set(px.ambientColour … [truncated]
+       const px = (0, Xz.e)(xx.wl, xx.VN, xx.MN);
```

#### 646. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8612` → after: `L8612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8612) · [Before (L8612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8612)

```diff
-     return !("atlas" === bb.texture && !Lb) || (this.warnOnce(`stride:${bb.id}`, `Lite terrain: material "${bb.model.name}" samples the atlas but its mesh has no quad records, which hold its atlas indices.`), !1)
+     return !("atlas" === xx.texture && !px) || (this.warnOnce(`stride:${xx.id}`, `Lite terrain: material "${xx.model.name}" samples the atlas but its mesh has no quad records, which hold its atlas indices.`), !1)
```

#### 647. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8620` → after: `L8620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8620) · [Before (L8620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8620)

```diff
-       Vb && (bb.setPipeline(Vb), bb.setBindGroup(2, Yb.material.bindGroup), this.FG && this.bindShaderPackInputs(bb, Yb.material, this.FG, this.prepassOf.has(Vb)), Qb += this.drawBatch(bb, Yb))
+       Px && (xx.setPipeline(Px), xx.setBindGroup(2, Zx.material.bindGroup), this.LN && this.bindShaderPackInputs(xx, Zx.material, this.LN, this.prepassOf.has(Px)), gx += this.drawBatch(xx, Zx))
```

#### 648. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8629` → after: `L8629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8629) · [Before (L8629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8629)

```diff
-       Vb = this.FG;
+       Px = this.LN;
```

#### 649. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8666` → after: `L8666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8666) · [Before (L8666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8666)

```diff
-       rb && (rb !== Yb && (bb.setPipeline(rb), Yb = rb, this.FG && this.bindShaderPackInputs(bb, Sb, this.FG)), Sb !== Vb && (bb.setBindGroup(2, Sb.bindGroup), Vb = Sb), Qb += this.geometry.draw(bb, Hb, this.lighting))
+       Fx && (Fx !== Zx && (xx.setPipeline(Fx), Zx = Fx, this.LN && this.bindShaderPackInputs(xx, bx, this.LN)), bx !== Px && (xx.setBindGroup(2, bx.bindGroup), Px = bx), gx += this.geometry.draw(xx, Ux, this.lighting))
```

#### 650. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8673` → after: `L8673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8673) · [Before (L8673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8673)

```diff
-   return `${EV(bb)}|${bb.atlasLayers}|${bb.BQb}|${Lb}|${Qb}|${Yb._colorFormat}|${Yb._depthStencilFormat}|${Yb._sampleCount}`
+   return `${QP(xx)}|${xx.atlasLayers}|${xx.Dpx}|${px}|${gx}|${Zx._colorFormat}|${Zx._depthStencilFormat}|${Zx._sampleCount}`
```

#### 651. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8751` → after: `L8751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8751) · [Before (L8751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8751)

```diff
-     return (bb.jbb !== this.builtVersion || this.blockCaster.length !== Lb) && (this.build(bb, Lb), !0)
+     return (xx.x_ !== this.builtVersion || this.blockCaster.length !== px) && (this.build(xx, px), !0)
```

#### 652. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8754` → after: `L8754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8754) · [Before (L8754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8754)

```diff
-     this.builtVersion = bb.jbb;
+     this.builtVersion = xx.x_;
```

#### 653. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8769` → after: `L8769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8769) · [Before (L8769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8769)

```diff
-     const Qb = bb.RQb[Lb];
+     const gx = xx.Epx[px];
```

#### 654. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8774` → after: `L8774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8774) · [Before (L8774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8774)

```diff
-       return this.warnOnce(`Sun shadows: no caster option for block ${Lb}: ${Yb instanceof Error?Yb.message:String(Yb)}`), null
+       return this.warnOnce(`Sun shadows: no caster option for block ${px}: ${Zx instanceof Error?Zx.message:String(Zx)}`), null
```

#### 655. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8784` → after: `L8784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8784) · [Before (L8784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8784)

```diff
-         key: `planes:${JSON.stringify(bb)}`,
+         key: `planes:${JSON.stringify(xx)}`,
```

#### 656. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8788-L8789` → after: `L8788-L8789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8788-L8789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8788-L8789) · [Before (L8788-L8789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8788-L8789)

```diff
-     if (bb.PX[Lb]) return null;
-     const Vb = bb.gX[Lb] ? bb.Ebb(Lb) : null;
+     if (xx.Ow[px]) return null;
+     const Px = xx.Vw[px] ? xx.U_(px) : null;
```

#### 657. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8807` → after: `L8807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8807) · [Before (L8807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8807)

```diff
-       }(bb) ? ZQ : bb.every((bb => 0 === bb)) ? null : {
+       }(xx) ? Eg : xx.every((xx => 0 === xx)) ? null : {
```

#### 658. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8809` → after: `L8809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8809) · [Before (L8809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8809)

```diff
-         key: `shape:${bb.join(",")}`,
+         key: `shape:${xx.join(",")}`,
```

#### 659. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8813` → after: `L8813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8813) · [Before (L8813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8813)

```diff
-     if (bb.Iq[Lb] || !bb.LT[Lb]) return null;
+     if (xx.lD[px] || !xx.Nl[px]) return null;
```

#### 660. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8815` → after: `L8815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8815) · [Before (L8815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8815)

```diff
-       const Vb = bb.QT[6 * Lb + Yb];
+       const Px = xx.ll[6 * px + Zx];
```

#### 661. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8818` → after: `L8818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8818) · [Before (L8818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8818)

```diff
-         if (!bb || bb.wT) return null;
+         if (!xx || xx.Ll) return null;
```

#### 662. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8820-L8822` → after: `L8820-L8822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8820-L8822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8820-L8822) · [Before (L8820-L8822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8820-L8822)

```diff
-           OQb: Lb,
-           BQb: Qb,
-           EQb: Yb
+           Xpx: px,
+           Dpx: gx,
+           epx: Zx
```

#### 663. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8841` → after: `L8841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8841) · [Before (L8841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8841)

```diff
-       }(bb.FT(Vb)), Qb.set(Vb, Hb)), Hb
+       }(xx.ol(Px)), gx.set(Px, Ux)), Ux
```

#### 664. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8846` → after: `L8846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8846) · [Before (L8846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8846)

```diff
-         return null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.width) && void 0 !== Lb ? Lb : 1
+         return null !== (px = null === xx || void 0 === xx ? void 0 : xx.width) && void 0 !== px ? px : 1
```

#### 665. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8849` → after: `L8849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8849) · [Before (L8849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8849)

```diff
-       fb = Hb.map((bb => null === bb ? rb : aA(bb.alpha, bb.width, bb.width, Sb)));
+       fx = Ux.map((xx => null === xx ? Fx : vk(xx.alpha, xx.width, xx.width, bx)));
```

#### 666. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8852` → after: `L8852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8852) · [Before (L8852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8852)

```diff
-       key: `cutout:${Sb}:${fb.map((bb=>bb.join(","))).join("|")}`,
+       key: `cutout:${bx}:${fx.map((xx=>xx.join(","))).join("|")}`,
```

#### 667. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8897` → after: `L8897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8897) · [Before (L8897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8897)

```diff
-     return Lb || (Lb = this.loadTexture(bb).catch((Lb => (this.warn(`Sun shadows: no mask for ${bb}: ${Lb instanceof Error?Lb.message:String(Lb)}`), null))), this.textures.set(bb, Lb)), Lb
+     return px || (px = this.loadTexture(xx).catch((px => (this.warn(`Sun shadows: no mask for ${xx}: ${px instanceof Error?px.message:String(px)}`), null))), this.textures.set(xx, px)), px
```

#### 668. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8911` → after: `L8911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8911) · [Before (L8911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8911)

```diff
- var sA = Qb(4934);
+ var qk = gx(4959);
```

#### 669. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8914` → after: `L8914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8914) · [Before (L8914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8914)

```diff
-   return !bb.GT && !bb.bq && !bb.yG
+   return !xx.Cl && !xx.vy && !xx.Ul
```

#### 670. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8953` → after: `L8953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8953) · [Before (L8953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8953)

```diff
-       bb && (bb.nC || bb.UG !== this.slotVersion[rb]) && this.enqueue(rb)
+       xx && (xx.Iy || xx.fl !== this.slotVersion[Fx]) && this.enqueue(Fx)
```

#### 671. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8983-L8984` → after: `L8983-L8984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8983-L8984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L8983-L8984) · [Before (L8983-L8984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L8983-L8984)

```diff
-           if (Ab && !Ab.nC && Ab.i === Qb && Ab.j === rb && Ab.k === fb) continue;
-           const Fb = null !== (Hb = bb(Qb, rb, fb)) && void 0 !== Hb ? Hb : null;
+           if (kx && !kx.Iy && kx.i === gx && kx.j === Fx && kx.k === fx) continue;
+           const sx = null !== (Ux = xx(gx, Fx, fx)) && void 0 !== Ux ? Ux : null;
```

#### 672. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L9007` → after: `L9007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R9007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L9007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L9007) · [Before (L9007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L9007)

```diff
-       !Lb || Lb.nC || xA(Lb) ? (this.queued[bb] = 0, this.encodeSlot(bb), Qb++) : Yb.push(bb)
+       !px || px.Iy || hk(px) ? (this.queued[xx] = 0, this.encodeSlot(xx), gx++) : Zx.push(xx)
```

#### 673. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L9032` → after: `L9032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R9032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L9032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/276.js#L9032) · [Before (L9032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/276.js#L9032)

```diff
-     const fb = null !== (Lb = null === (Qb = this.slotPool[bb]) || void 0 === Qb ? void 0 : Qb.length) && void 0 !== Lb ? Lb : 0;
+     const fx = null !== (px = null === (gx = this.slotPool[xx]) || void 0 === gx ? void 0 : gx.length) && void 0 !== px ? px : 0;
```
