# Changed — Bundle Modifications Report (Part 113 / 165)

- **Updated at**: `2026-12-08T03:49 JST`
- **Part**: `113 / 165` (**419** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 112](part-112.md) · [Part 114 →](part-114.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/99.js` (c6caxy.bad429cd → 0b7cto.2022fe5f · continued)

- **File**: `bundles/bloxd.io/chunks/js/99.js` (4977 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae)

#### 4097. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31713-L31714` → after: `L30700-L30701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30700-L30701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30700-L30701) · [Before (L31713-L31714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31713-L31714)

```diff
-         Yb = [`dot(${(0,Sb.Ab)(bb,"aAtlasIdxFaces012")}, ${Qb("0.0","1.0","2.0")})`, `dot(${(0,Sb.Ab)(bb,"aAtlasIdxFaces345")}, ${Qb("3.0","4.0","5.0")})`].join(" + ");
-       return `\n                    #ifdef BLOXD_PER_FACE_ATLAS_IDX\n                        ${(0,Sb.A)(bb,"float","atlasIdxIn",Yb,"highp")}\n                    #else\n                        ${(0,Sb.A)(bb,"float","atlasIdxIn",(0,Sb.Ab)(bb,"texAtlasIndices"),"highp")}\n          … [truncated]
+         Zx = [`dot(${(0,bx.Kb)(xx,"aAtlasIdxFaces012")}, ${gx("0.0","1.0","2.0")})`, `dot(${(0,bx.Kb)(xx,"aAtlasIdxFaces345")}, ${gx("3.0","4.0","5.0")})`].join(" + ");
+       return `\n                    #ifdef BLOXD_PER_FACE_ATLAS_IDX\n                        ${(0,bx.A)(xx,"float","atlasIdxIn",Zx,"highp")}\n                    #else\n                        ${(0,bx.A)(xx,"float","atlasIdxIn",(0,bx.Kb)(xx,"texAtlasIndices"),"highp")}\n          … [truncated]
```

#### 4098. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31720-L31721` → after: `L30707-L30708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30707-L30708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30707-L30708) · [Before (L31720-L31721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31720-L31721)

```diff
-         layers: null !== (Lb = bb.imagesPerAtlas[0]) && void 0 !== Lb ? Lb : Ab,
-         width: null !== (Qb = bb.atlasTexelWidth) && void 0 !== Qb ? Qb : mb
+         layers: null !== (px = xx.imagesPerAtlas[0]) && void 0 !== px ? px : kx,
+         width: null !== (gx = xx.atlasTexelWidth) && void 0 !== gx ? gx : zx
```

#### 4099. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31730` → after: `L30717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30717) · [Before (L31730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31730)

```diff
-       return bb.useWebGL2 && Lb > 1 && (0, Sb.V)(Qb)
+       return xx.useWebGL2 && px > 1 && (0, bx.bb)(gx)
```

#### 4100. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31736-L31738` → after: `L30723-L30725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30723-L30725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30723-L30725) · [Before (L31736-L31738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31736-L31738)

```diff
-       const Vb = (0, Yb.zb)(null !== (Qb = bb.atlasTexelWidth) && void 0 !== Qb ? Qb : mb),
-         Hb = (0, Sb.L)(Lb, "vDiffuseUV");
-       return `\n                        ${(0,Sb.A)(Lb,"vec2","atlasTexelUV",`${Hb} * ${Vb}`)}\n                        ${(0,Sb.A)(Lb,"vec2","atlasDdx",(0,Sb.s)(Lb,"atlasTexelUV"))}\n                        ${(0,Sb.A)(Lb,"vec2","atlasDdy",(0,Sb.t)(Lb,"atlasTexelUV"))}\n            … [truncated]
+       const Px = (0, Zx.Cb)(null !== (gx = xx.atlasTexelWidth) && void 0 !== gx ? gx : zx),
+         Ux = (0, bx.W)(px, "vDiffuseUV");
+       return `\n                        ${(0,bx.A)(px,"vec2","atlasTexelUV",`${Ux} * ${Px}`)}\n                        ${(0,bx.A)(px,"vec2","atlasDdx",(0,bx.q)(px,"atlasTexelUV"))}\n                        ${(0,bx.A)(px,"vec2","atlasDdy",(0,bx.s)(px,"atlasTexelUV"))}\n            … [truncated]
```

#### 4101. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31742-L31743` → after: `L30729-L30730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30729-L30730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30729-L30730) · [Before (L31742-L31743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31742-L31743)

```diff
-       const rb = `textureAtlas${Qb}`,
-         fb = (0, Sb.L)(Lb, "vDiffuseUV"),
+       const Fx = `textureAtlas${gx}`,
+         fx = (0, bx.W)(px, "vDiffuseUV"),
```

#### 4102. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31745-L31748` → after: `L30732-L30735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30732-L30735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30732-L30735) · [Before (L31745-L31748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31745-L31748)

```diff
-         Ab = Qb > 0 ? `${Hb} - ${Yb[0].toFixed(1)} * ${Qb.toFixed(1)}` : Hb;
-       if (bb.useWebGL2) return (0, Sb.eb)(Lb, rb, fb, Ab, mb);
-       const Fb = bb.greedyMeshed ? `vec2(${fb}.x, (fract(${fb}.y) + floor(${Ab} + 0.5)) / ${Yb[Qb].toFixed(1)})` : Vb > 1 ? `${fb} - vec2(0.0, ${Qb.toFixed(1)})` : fb;
-       return (0, Sb.hb)(Lb, rb, Fb)
+         kx = gx > 0 ? `${Ux} - ${Zx[0].toFixed(1)} * ${gx.toFixed(1)}` : Ux;
+       if (xx.useWebGL2) return (0, bx.ib)(px, Fx, fx, kx, zx);
+       const sx = xx.greedyMeshed ? `vec2(${fx}.x, (fract(${fx}.y) + floor(${kx} + 0.5)) / ${Zx[gx].toFixed(1)})` : Px > 1 ? `${fx} - vec2(0.0, ${gx.toFixed(1)})` : fx;
+       return (0, bx.lb)(px, Fx, sx)
```

#### 4103. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31753` → after: `L30740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30740) · [Before (L31753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31753)

```diff
-       return 1 === Vb ? `baseColor = ${kb(bb,Lb,0,Yb,1,Qb)};` : Yb.map(((Hb, Sb) => `\n                        if (${Qb} < ${Yb[0]*(Sb+1)-.5}) {\n                            baseColor = ${kb(bb,Lb,Sb,Yb,Vb,Qb)};\n                        }${Sb+1<Vb?" else ":""}`)).join("")
+       return 1 === Px ? `baseColor = ${Ix(xx,px,0,Zx,1,gx)};` : Zx.map(((Ux, bx) => `\n                        if (${gx} < ${Zx[0]*(bx+1)-.5}) {\n                            baseColor = ${Ix(xx,px,bx,Zx,Px,gx)};\n                        }${bx+1<Px?" else ":""}`)).join("")
```

#### 4104. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31757` → after: `L30744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30744) · [Before (L31757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31757)

```diff
-       return `\n                    ${(0,Sb.A)(bb,"float","animParamIndex","3.0 * min(numAnimTextures, floor(atlasIdxIn))")}\n                    ${(0,Sb.A)(bb,"float","animStateMask",Lb((0,Sb.qb)(bb,"animParamIndex")))}\n                    ${(0,Sb.A)(bb,"float","animTexIndexSta … [truncated]
+       return `\n                    ${(0,bx.A)(xx,"float","animParamIndex","3.0 * min(numAnimTextures, floor(atlasIdxIn))")}\n                    ${(0,bx.A)(xx,"float","animStateMask",px((0,bx.xb)(xx,"animParamIndex")))}\n                    ${(0,bx.A)(xx,"float","animTexIndexSta … [truncated]
```

#### 4105. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31764` → after: `L30751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30751) · [Before (L31764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31764)

```diff
-         ...(0, Vb.d)("ATLAS_TEXTURE"),
+         ...(0, Px.b)("ATLAS_TEXTURE"),
```

#### 4106. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31772` → after: `L30759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30759) · [Before (L31772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31772)

```diff
-         for (let Lb = 0; Lb < this.textureAtlases.length; Lb++) bb.push(`textureAtlas${Lb}`)
+         for (let px = 0; px < this.textureAtlases.length; px++) xx.push(`textureAtlas${px}`)
```

#### 4107. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31778` → after: `L30765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30765) · [Before (L31778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31778)

```diff
-         return this.animDataPerTex ? (0, Hb.b)([{
+         return this.animDataPerTex ? (0, Ux.c)([{
```

#### 4108. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31794-L31795` → after: `L30781-L30782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30781-L30782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30781-L30782) · [Before (L31794-L31795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31794-L31795)

```diff
-           if (this.textureAtlases[Yb]) bb.setTexture(`textureAtlas${Yb}`, this.textureAtlases[Yb]);
-           else null === (Qb = bb.expectTexture) || void 0 === Qb || Qb.call(bb, `textureAtlas${Yb}`)
+           if (this.textureAtlases[Zx]) xx.setTexture(`textureAtlas${Zx}`, this.textureAtlases[Zx]);
+           else null === (gx = xx.expectTexture) || void 0 === gx || gx.call(xx, `textureAtlas${Zx}`)
```

#### 4109. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31797` → after: `L30784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30784) · [Before (L31797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31797)

```diff
-         this.animDataPerTex && (this.animData.x = (0, rb.i)(Lb), bb.updateVector3("uAnimData", this.animData))
+         this.animDataPerTex && (this.animData.x = (0, Fx.j)(px), xx.updateVector3("uAnimData", this.animData))
```

#### 4110. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31806` → after: `L30793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30793) · [Before (L31806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31806)

```diff
-             return null !== (Qb = this.imagesPerAtlas[Lb]) && void 0 !== Qb ? Qb : Ab
+             return null !== (gx = this.imagesPerAtlas[px]) && void 0 !== gx ? gx : kx
```

#### 4111. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31808-L31811` → after: `L30795-L30798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30795-L30798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30795-L30798) · [Before (L31808-L31811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31808-L31811)

```diff
-           Vb = Qb.map(((bb, Qb) => (0, Sb.pb)(Lb, `textureAtlas${Qb}`, this.useWebGL2 ? "2dArray" : "2d"))).join("\n"),
-           Hb = (0, Sb.ub)(Lb, "uAnimData"),
-           rb = (0, Sb.ub)(Lb, "uAnimDataPerTex"),
-           fb = (0, Sb.h)(Lb),
+           Px = gx.map(((xx, gx) => (0, bx.wb)(px, `textureAtlas${gx}`, this.useWebGL2 ? "2dArray" : "2d"))).join("\n"),
+           Ux = (0, bx.Cb)(px, "uAnimData"),
+           Fx = (0, bx.Cb)(px, "uAnimDataPerTex"),
+           fx = (0, bx.j)(px),
```

#### 4112. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31813-L31814` → after: `L30800-L30801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30800-L30801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30800-L30801) · [Before (L31813-L31814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31813-L31814)

```diff
-             const Lb = (0, Sb.xb)(bb, "texAtlasIndex", "float", "mediump");
-             return (0, Sb.V)(bb) ? Lb : `#ifdef WEBGL2\nflat ${(0,Sb.xb)(bb,"texAtlasIndex","float","highp")}\n#else\n${Lb}\n#endif`
+             const px = (0, bx.Gb)(xx, "texAtlasIndex", "float", "mediump");
+             return (0, bx.bb)(xx) ? px : `#ifdef WEBGL2\nflat ${(0,bx.Gb)(xx,"texAtlasIndex","float","highp")}\n#else\n${px}\n#endif`
```

#### 4113. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31816` → after: `L30803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30803) · [Before (L31816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31816)

```diff
-           wb = (0, Sb.L)(Lb, "texAtlasIndex");
+           ax = (0, bx.W)(px, "texAtlasIndex");
```

#### 4114. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31819-L31820` → after: `L30806-L30807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30806-L30807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30806-L30807) · [Before (L31819-L31820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31819-L31820)

```diff
-           CUSTOM_VERTEX_MAIN_BEGIN: Fb(Lb) + (this.animDataPerTex ? `\n                    ${(0,Sb.A)(Lb,"float","animTick",(0,Sb.N)(Lb,"animTick",`${Hb}.x`))}\n                    ${(0,Sb.A)(Lb,"float","animTickStride",`${Hb}.y`)}\n                    ${(0,Sb.A)(Lb,"float","numA … [truncated]
-           CUSTOM_VERTEX_DEFINITIONS: `\n                ${(0,Sb.V)(Lb)?"":Vb}\n                ${(0,Sb.g)(Lb,"texAtlasIndices","float","mediump")}\n                #ifdef BLOXD_PER_FACE_ATLAS_IDX\n                    ${(0,Sb.g)(Lb,"aAtlasIdxFaces012","vec3","highp")}\n            … [truncated]
+           CUSTOM_VERTEX_MAIN_BEGIN: sx(px) + (this.animDataPerTex ? `\n                    ${(0,bx.A)(px,"float","animTick",(0,bx._)(px,"animTick",`${Ux}.x`))}\n                    ${(0,bx.A)(px,"float","animTickStride",`${Ux}.y`)}\n                    ${(0,bx.A)(px,"float","numA … [truncated]
+           CUSTOM_VERTEX_DEFINITIONS: `\n                ${(0,bx.bb)(px)?"":Px}\n                ${(0,bx.i)(px,"texAtlasIndices","float","mediump")}\n                #ifdef BLOXD_PER_FACE_ATLAS_IDX\n                    ${(0,bx.i)(px,"aAtlasIdxFaces012","vec3","highp")}\n           … [truncated]
```

#### 4115. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31823-L31824` → after: `L30810-L30811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30810-L30811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30810-L30811) · [Before (L31823-L31824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31823-L31824)

```diff
-           [(0, Sb.B)(Lb)]: `${Tb(this,Lb)}${ib(this,Lb,wb,Yb)}`,
-           CUSTOM_FRAGMENT_DEFINITIONS: `\n                ${Vb}\n                ${mb}\n            `
+           [(0, bx.E)(px)]: `${lx(this,px)}${cx(this,px,ax,Zx)}`,
+           CUSTOM_FRAGMENT_DEFINITIONS: `\n                ${Px}\n                ${zx}\n            `
```

#### 4116. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31828` → after: `L30815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30815) · [Before (L31828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31828)

```diff
-     (0, fb.n)(lb)
+     (0, fx.k)(dx)
```

#### 4117. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31830` → after: `L30817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30817) · [Before (L31830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31830)

```diff
-   41442: (bb, Lb, Qb) => {
+   41465: (xx, px, gx) => {
```

#### 4118. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31833-L31835` → after: `L30820-L30822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30820-L30822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30820-L30822) · [Before (L31833-L31835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31833-L31835)

```diff
-       g: () => ib,
-       k: () => Tb,
-       m: () => Fb
+       f: () => cx,
+       j: () => lx,
+       k: () => sx
```

#### 4119. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31837-L31842` → after: `L30824-L30829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30824-L30829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30824-L30829) · [Before (L31837-L31842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31837-L31842)

```diff
-     var Yb = Qb(40863),
-       Vb = Qb(40758),
-       Hb = Qb(40848),
-       Sb = Qb(40765),
-       rb = Qb(40775),
-       fb = Qb(40771);
+     var Zx = gx(40908),
+       Px = gx(40787),
+       Ux = gx(40887),
+       bx = gx(40791),
+       Fx = gx(40803),
+       fx = gx(40797);
```

#### 4120. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31858` → after: `L30845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30845) · [Before (L31858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31858)

```diff
-       return `${bb}.r > 0.0 || ${bb}.g > 0.0 || ${bb}.b > 0.0`
+       return `${xx}.r > 0.0 || ${xx}.g > 0.0 || ${xx}.b > 0.0`
```

#### 4121. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31864` → after: `L30851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30851) · [Before (L31864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31864)

```diff
-       return `\n\t\t${Hb("localPos",`rotationY(${Lb}.w) * ${Qb}.xyz`)}\n\t\t${Vb("tickVal",`${Qb}.w / 1000.0`)}\n\t\t${Vb("mix1","addLine(localPos, tickVal, 1.1)")}\n\t\t${Vb("mix2","addLine(localPos / GOLDEN_RATIO, tickVal / GOLDEN_RATIO, 2.4)")}\n\t\t${Vb("totalMix","mix1 * 0.7 … [truncated]
+       return `\n\t\t${Ux("localPos",`rotationY(${px}.w) * ${gx}.xyz`)}\n\t\t${Px("tickVal",`${gx}.w / 1000.0`)}\n\t\t${Px("mix1","addLine(localPos, tickVal, 1.1)")}\n\t\t${Px("mix2","addLine(localPos / GOLDEN_RATIO, tickVal / GOLDEN_RATIO, 2.4)")}\n\t\t${Px("totalMix","mix1 * 0.7 … [truncated]
```

#### 4122. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31868-L31870` → after: `L30855-L30857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30855-L30857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30855-L30857) · [Before (L31868-L31870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31868-L31870)

```diff
-       const Lb = (0, Sb.L)(bb, "vEnchantRgbAndRotY"),
-         Qb = (0, Sb.L)(bb, "vPositionAndAnimTick");
-       return `\n\t\t\n\t\tif (${Xb(Lb)}) {\n\t\t\t${Gb(bb,Lb,Qb,"baseColor.xyz")}\n\t\t\t${(0,Sb.mb)(bb,"color","mix(color.xyz, newColor, totalMix)")}\n\t\t}\n\t`
+       const px = (0, bx.W)(xx, "vEnchantRgbAndRotY"),
+         gx = (0, bx.W)(xx, "vPositionAndAnimTick");
+       return `\n\t\t\n\t\tif (${wx(px)}) {\n\t\t\t${Nx(xx,px,gx,"baseColor.xyz")}\n\t\t\t${(0,bx.qb)(xx,"color","mix(color.xyz, newColor, totalMix)")}\n\t\t}\n\t`
```

#### 4123. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31874` → after: `L30861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30861) · [Before (L31874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31874)

```diff
-       return `fn ${bb}(rgbAndRotY: vec4f, posAndTick: vec4f, albedo: vec3f) -> vec4f {\n\tif (!(${Xb("rgbAndRotY")})) {\n\t\treturn vec4f(0.0);\n\t}\n\t${Gb(Sb.d.WGSL,"rgbAndRotY","posAndTick","albedo")}\n\treturn vec4f(newColor, totalMix);\n}\n`
+       return `fn ${xx}(rgbAndRotY: vec4f, posAndTick: vec4f, albedo: vec3f) -> vec4f {\n\tif (!(${wx("rgbAndRotY")})) {\n\t\treturn vec4f(0.0);\n\t}\n\t${Nx(bx.e.WGSL,"rgbAndRotY","posAndTick","albedo")}\n\treturn vec4f(newColor, totalMix);\n}\n`
```

#### 4124. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31881` → after: `L30868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30868) · [Before (L31881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31881)

```diff
-         ...(0, Vb.d)("ENCHANTMENT"),
+         ...(0, Px.b)("ENCHANTMENT"),
```

#### 4125. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31892` → after: `L30879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30879) · [Before (L31892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31892)

```diff
-         if (!Ab.HT()) {
+         if (!kx.vl()) {
```

#### 4126. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31899` → after: `L30886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30886) · [Before (L31899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31899)

```diff
-       getUniforms: bb => (0, Sb.V)(bb) ? {} : (0, Hb.b)(mb, "vertex", bb),
+       getUniforms: xx => (0, bx.bb)(xx) ? {} : (0, Ux.c)(zx, "vertex", xx),
```

#### 4127. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31902-L31906` → after: `L30889-L30893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30889-L30893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30889-L30893) · [Before (L31902-L31906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31902-L31906)

```diff
-           const bb = (0, Sb.N)(Lb, "timeMs", "uAnimTick"),
-             Qb = (0, Sb.Ab)(Lb, "aEnchantmentSpeed"),
-             Yb = (0, Sb.Ab)(Lb, "aEnchantmentColour"),
-             Vb = (0, Sb.Bb)(Lb, "vEnchantRgbAndRotY"),
-             Hb = (0, Sb.Bb)(Lb, "vPositionAndAnimTick");
+           const xx = (0, bx._)(px, "timeMs", "uAnimTick"),
+             gx = (0, bx.Kb)(px, "aEnchantmentSpeed"),
+             Zx = (0, bx.Kb)(px, "aEnchantmentColour"),
+             Px = (0, bx.Ob)(px, "vEnchantRgbAndRotY"),
+             Ux = (0, bx.Ob)(px, "vPositionAndAnimTick");
```

#### 4128. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31908-L31909` → after: `L30895-L30896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30895-L30896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30895-L30896) · [Before (L31908-L31909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31908-L31909)

```diff
-             CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,Sb.g)(Lb,"aEnchantmentColour","vec3","lowp")}\n\t\t\t\t\t${(0,Sb.g)(Lb,"aEnchantmentSpeed","float","lowp")}\n\t\t\t\t\t#ifdef BLOXD_NODE_TRANSFORM\n\t\t\t\t\t\t${(0,Sb.g)(Lb,"aPosition","vec3","lowp")}\n\t\t\t\t\t\t${(0,Sb. … [truncated]
-             CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t#ifdef BLOXD_NODE_TRANSFORM\n\t\t\t\t\t\t${Vb} = ${(0,Sb.p)(Lb,"vec4",Yb,`${(0,Sb.Ab)(Lb,"aRotation")}.y`)};\n\n\t\t\t\t\t\t\n\t\t\t\t\t\t${(0,Sb.mb)(Lb,Hb,`worldPos.xyz - ${(0,Sb.Ab)(Lb,"aPosition")} + ${(0,Sb.Ab)(Lb,"aOffset")}`) … [truncated]
+             CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,bx.i)(px,"aEnchantmentColour","vec3","lowp")}\n\t\t\t\t\t${(0,bx.i)(px,"aEnchantmentSpeed","float","lowp")}\n\t\t\t\t\t#ifdef BLOXD_NODE_TRANSFORM\n\t\t\t\t\t\t${(0,bx.i)(px,"aPosition","vec3","lowp")}\n\t\t\t\t\t\t${(0,bx. … [truncated]
+             CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t#ifdef BLOXD_NODE_TRANSFORM\n\t\t\t\t\t\t${Px} = ${(0,bx.n)(px,"vec4",Zx,`${(0,bx.Kb)(px,"aRotation")}.y`)};\n\n\t\t\t\t\t\t\n\t\t\t\t\t\t${(0,bx.qb)(px,Ux,`worldPos.xyz - ${(0,bx.Kb)(px,"aPosition")} + ${(0,bx.Kb)(px,"aOffset")}`) … [truncated]
```

#### 4129. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31917` → after: `L30904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30904) · [Before (L31917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31917)

```diff
-             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,Sb.xb)(Lb,"vEnchantRgbAndRotY","vec4","lowp")}\n\t\t\t\t\t${(0,Sb.xb)(Lb,"vPositionAndAnimTick","vec4","highp")}\n\n\t\t\t\t\t${(0,Sb.w)(Lb,"float","GOLDEN_RATIO",(0,Yb.zb)((1+Math.sqrt(5))/2))}\n\t\t\t\t\t${(0,Sb.w)(Lb," … [truncated]
+             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,bx.Gb)(px,"vEnchantRgbAndRotY","vec4","lowp")}\n\t\t\t\t\t${(0,bx.Gb)(px,"vPositionAndAnimTick","vec4","highp")}\n\n\t\t\t\t\t${(0,bx.t)(px,"float","GOLDEN_RATIO",(0,Zx.Cb)((1+Math.sqrt(5))/2))}\n\t\t\t\t\t${(0,bx.t)(px," … [truncated]
```

#### 4130. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31922` → after: `L30909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30909) · [Before (L31922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31922)

```diff
-               (0, Sb.nb)(Lb, "P.x == 0.0 && P.y == 0.0 && P.z == 0.0", "0.00001", "P.x")
+               (0, bx.tb)(px, "P.x == 0.0 && P.y == 0.0 && P.z == 0.0", "0.00001", "P.x")
```

#### 4131. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31924` → after: `L30911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30911) · [Before (L31924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31924)

```diff
-               Qb("Pi", `floor(P + dot(P, ${(0,Sb.p)(Lb,"vec3","SKEWFACTOR")}))`)
+               gx("Pi", `floor(P + dot(P, ${(0,bx.n)(px,"vec3","SKEWFACTOR")}))`)
```

#### 4132. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31927` → after: `L30914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30914) · [Before (L31927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31927)

```diff
-               Qb("x0", `P - Pi + dot(Pi, ${(0,Sb.p)(Lb,"vec3","UNSKEWFACTOR")})`)
+               gx("x0", `P - Pi + dot(Pi, ${(0,bx.n)(px,"vec3","UNSKEWFACTOR")})`)
```

#### 4133. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31951` → after: `L30938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30938) · [Before (L31951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31951)

```diff
-               Vb("v1234_x", (0, Sb.p)(Lb, "vec4", "x0.x", "x1.x", "x2.x", "x3.x"))
+               Px("v1234_x", (0, bx.n)(px, "vec4", "x0.x", "x1.x", "x2.x", "x3.x"))
```

#### 4134. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31954` → after: `L30941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30941) · [Before (L31954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31954)

```diff
-               Vb("v1234_y", (0, Sb.p)(Lb, "vec4", "x0.y", "x1.y", "x2.y", "x3.y"))
+               Px("v1234_y", (0, bx.n)(px, "vec4", "x0.y", "x1.y", "x2.y", "x3.y"))
```

#### 4135. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31957` → after: `L30944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30944) · [Before (L31957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31957)

```diff
-               Vb("v1234_z", (0, Sb.p)(Lb, "vec4", "x0.z", "x1.z", "x2.z", "x3.z"))
+               Px("v1234_z", (0, bx.n)(px, "vec4", "x0.z", "x1.z", "x2.z", "x3.z"))
```

#### 4136. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31960` → after: `L30947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30947) · [Before (L31960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31960)

```diff
-               Qb("Pi_inc1", `step(Pi, ${(0,Sb.p)(Lb,"vec3","69.0 - 1.5")}) * (Pi + 1.0)`)
+               gx("Pi_inc1", `step(Pi, ${(0,bx.n)(px,"vec3","69.0 - 1.5")}) * (Pi + 1.0)`)
```

#### 4137. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31963` → after: `L30950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30950) · [Before (L31963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31963)

```diff
-               Vb("Pt", `${(0,Sb.p)(Lb,"vec4","Pi.xy","Pi_inc1.xy")} + ${(0,Sb.p)(Lb,"vec2","50.0","161.0")}.xyxy`)
+               Px("Pt", `${(0,bx.n)(px,"vec4","Pi.xy","Pi_inc1.xy")} + ${(0,bx.n)(px,"vec2","50.0","161.0")}.xyxy`)
```

#### 4138. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31966` → after: `L30953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30953) · [Before (L31966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31966)

```diff
-               Vb("V1xy_V2xy", `mix(Pt.xyxy, Pt.zwzw, ${(0,Sb.p)(Lb,"vec4","Pi_1.xy","Pi_2.xy")})`)
+               Px("V1xy_V2xy", `mix(Pt.xyxy, Pt.zwzw, ${(0,bx.n)(px,"vec4","Pi_1.xy","Pi_2.xy")})`)
```

#### 4139. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31969` → after: `L30956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30956) · [Before (L31969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31969)

```diff
-               (0, Sb.p)(Lb, "vec4", "Pt.x", "V1xy_V2xy.xz", "Pt.z")
+               (0, bx.n)(px, "vec4", "Pt.x", "V1xy_V2xy.xz", "Pt.z")
```

#### 4140. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31971` → after: `L30958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30958) · [Before (L31971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31971)

```diff
-               (0, Sb.p)(Lb, "vec4", "Pt.y", "V1xy_V2xy.yw", "Pt.w")
+               (0, bx.n)(px, "vec4", "Pt.y", "V1xy_V2xy.yw", "Pt.w")
```

#### 4141. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31973` → after: `L30960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30960) · [Before (L31973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31973)

```diff
-               (0, Sb.w)(Lb, "vec3", "SOMELARGEFLOATS", (0, Sb.p)(Lb, "vec3", "635.298681", "682.357502", "668.926525"))
+               (0, bx.t)(px, "vec3", "SOMELARGEFLOATS", (0, bx.n)(px, "vec3", "635.298681", "682.357502", "668.926525"))
```

#### 4142. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31976` → after: `L30963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30963) · [Before (L31976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31976)

```diff
-               (0, Sb.w)(Lb, "vec3", "ZINC", (0, Sb.p)(Lb, "vec3", "48.500388", "65.294118", "63.934599"))
+               (0, bx.t)(px, "vec3", "ZINC", (0, bx.n)(px, "vec3", "48.500388", "65.294118", "63.934599"))
```

#### 4143. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31985` → after: `L30972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30972) · [Before (L31985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31985)

```diff
-               (0, Sb.nb)(Lb, "Pi_1.z < 0.5", "lowz_mods", "highz_mods")
+               (0, bx.tb)(px, "Pi_1.z < 0.5", "lowz_mods", "highz_mods")
```

#### 4144. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31987` → after: `L30974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30974) · [Before (L31987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31987)

```diff
-               (0, Sb.nb)(Lb, "Pi_2.z < 0.5", "lowz_mods", "highz_mods")
+               (0, bx.tb)(px, "Pi_2.z < 0.5", "lowz_mods", "highz_mods")
```

#### 4145. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31989` → after: `L30976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30976) · [Before (L31989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31989)

```diff
-               Vb("hash_0", `fract( Pt * ${(0,Sb.p)(Lb,"vec4","lowz_mods.x","Pi_1.x","Pi_2.x","highz_mods.x")} ) - 0.49999`)
+               Px("hash_0", `fract( Pt * ${(0,bx.n)(px,"vec4","lowz_mods.x","Pi_1.x","Pi_2.x","highz_mods.x")} ) - 0.49999`)
```

#### 4146. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31992` → after: `L30979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30979) · [Before (L31992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31992)

```diff
-               Vb("hash_1", `fract( Pt * ${(0,Sb.p)(Lb,"vec4","lowz_mods.y","Pi_1.y","Pi_2.y","highz_mods.y")} ) - 0.49999`)
+               Px("hash_1", `fract( Pt * ${(0,bx.n)(px,"vec4","lowz_mods.y","Pi_1.y","Pi_2.y","highz_mods.y")} ) - 0.49999`)
```

#### 4147. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31995` → after: `L30982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30982) · [Before (L31995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31995)

```diff
-               Vb("hash_2", `fract( Pt * ${(0,Sb.p)(Lb,"vec4","lowz_mods.z","Pi_1.z","Pi_2.z","highz_mods.z")} ) - 0.49999`)
+               Px("hash_2", `fract( Pt * ${(0,bx.n)(px,"vec4","lowz_mods.z","Pi_1.z","Pi_2.z","highz_mods.z")} ) - 0.49999`)
```

#### 4148. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31998` → after: `L30985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30985) · [Before (L31998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31998)

```diff
-               Vb("grad_results", `${(0,Sb.R)(Lb,"hash_0 * hash_0 + hash_1 * hash_1 + hash_2 * hash_2")} * ( hash_0 * v1234_x + hash_1 * v1234_y + hash_2 * v1234_z )`)
+               Px("grad_results", `${(0,bx.$)(px,"hash_0 * hash_0 + hash_1 * hash_1 + hash_2 * hash_2")} * ( hash_0 * v1234_x + hash_1 * v1234_y + hash_2 * v1234_z )`)
```

#### 4149. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32001` → after: `L30988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30988) · [Before (L32001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32001)

```diff
-               (0, Sb.w)(Lb, "float", "FINAL_NORMALIZATION", "37.837227241611314102871574478976")
+               (0, bx.t)(px, "float", "FINAL_NORMALIZATION", "37.837227241611314102871574478976")
```

#### 4150. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32007-L32008` → after: `L30994-L30995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30994-L30995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30994-L30995) · [Before (L32007-L32008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32007-L32008)

```diff
-               (0, Sb.p)(Lb, "vec4", "0.0")
-             });\n\ t\ t\ t\ t\ t\ tkernel_weights = kernel_weights * kernel_weights * kernel_weights;\n\ t\ t\ t\ t\ t\ treturn dot(kernel_weights, grad_results) * FINAL_NORMALIZATION;\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t\n\t\t\t\t\t${(0,Sb.y)(Lb,"mat3","rotationY",[{name:"y",type:" … [truncated]
+               (0, bx.n)(px, "vec4", "0.0")
+             });\n\ t\ t\ t\ t\ t\ tkernel_weights = kernel_weights * kernel_weights * kernel_weights;\n\ t\ t\ t\ t\ t\ treturn dot(kernel_weights, grad_results) * FINAL_NORMALIZATION;\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t\n\t\t\t\t\t${(0,bx.v)(px,"mat3","rotationY",[{name:"y",type:" … [truncated]
```

#### 4151. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32010-L32011` → after: `L30997-L30998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30997-L30998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30997-L30998) · [Before (L32010-L32011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32010-L32011)

```diff
-               (0, Sb.p)(Lb, "mat3", "-cos(y)", "0.0", "-sin(y)", "0.0", "1.0", "0.0", "sin(y)", "0.0", "-cos(y)")
-             };\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t\n\t\t\t\t\t\n\t\t\t\t\t${(0,Sb.y)(Lb,"float","pcurve",[{name:"x",type:"float"},{name:"a",type:"float"},{name:"b",type:"float"}],`\
+               (0, bx.n)(px, "mat3", "-cos(y)", "0.0", "-sin(y)", "0.0", "1.0", "0.0", "sin(y)", "0.0", "-cos(y)")
+             };\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t\n\t\t\t\t\t\n\t\t\t\t\t${(0,bx.v)(px,"float","pcurve",[{name:"x",type:"float"},{name:"a",type:"float"},{name:"b",type:"float"}],`\
```

#### 4152. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32015` → after: `L31002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31002) · [Before (L32015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32015)

```diff
-             n\ t\ t\ t\ t\ t\ treturn k * pow(x, a) * pow(1.0 - x, b);\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t${(0,Sb.y)(Lb,"float","addLine",[{name:"localPos",type:"vec3"},{name:"tickVal",type:"float"},{name:"tiltScale",type:"float"}],`\
+             n\ t\ t\ t\ t\ t\ treturn k * pow(x, a) * pow(1.0 - x, b);\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t${(0,bx.v)(px,"float","addLine",[{name:"localPos",type:"vec3"},{name:"tickVal",type:"float"},{name:"tiltScale",type:"float"}],`\
```

#### 4153. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32023` → after: `L31010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31010) · [Before (L32023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32023)

```diff
-               bb("intersection", `dot(\n\t\t\t\t\t\t\tlocalPos * ${(0,Sb.p)(Lb,"vec3","tiltScale","1.0","tiltScale")},\n\t\t\t\t\t\t\tnormalize(${(0,Sb.p)(Lb,"vec3","sin(planeAnim) * PLANE_TILT_AMOUNT","1.0","cos(planeAnim) * PLANE_TILT_AMOUNT")})\n\t\t\t\t\t\t)`)
+               xx("intersection", `dot(\n\t\t\t\t\t\t\tlocalPos * ${(0,bx.n)(px,"vec3","tiltScale","1.0","tiltScale")},\n\t\t\t\t\t\t\tnormalize(${(0,bx.n)(px,"vec3","sin(planeAnim) * PLANE_TILT_AMOUNT","1.0","cos(planeAnim) * PLANE_TILT_AMOUNT")})\n\t\t\t\t\t\t)`)
```

#### 4154. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32026` → after: `L31013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31013) · [Before (L32026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32026)

```diff
-               bb("sawtooth", (0, Sb._)(Lb, "intersection - loopedTickVal", "1.0"))
+               xx("sawtooth", (0, bx.eb)(px, "intersection - loopedTickVal", "1.0"))
```

#### 4155. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32029` → after: `L31016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31016) · [Before (L32029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32029)

```diff
-               Qb("noisePos", `localPos * 4.0 - ${(0,Sb.p)(Lb,"vec3","0.0","tickVal * GOLDEN_RATIO * GOLDEN_RATIO","0.0")}`)
+               gx("noisePos", `localPos * 4.0 - ${(0,bx.n)(px,"vec3","0.0","tickVal * GOLDEN_RATIO * GOLDEN_RATIO","0.0")}`)
```

#### 4156. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32040` → after: `L31027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31027) · [Before (L32040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32040)

```diff
-             n\ n\ t\ t\ t\ t\ t\ treturn ramp;\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t${(0,fb.c)(Lb,"enchantment")}\n\t\t\t\t`,
+             n\ n\ t\ t\ t\ t\ t\ treturn ramp;\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t${(0,fx.e)(px,"enchantment")}\n\t\t\t\t`,
```

#### 4157. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32047` → after: `L31034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31034) · [Before (L32047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32047)

```diff
-     (0, rb.n)(ib)
+     (0, Fx.k)(cx)
```

#### 4158. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32049` → after: `L31036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31036) · [Before (L32049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32049)

```diff
-   40868: (bb, Lb, Qb) => {
+   40919: (xx, px, gx) => {
```

#### 4159. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32051` → after: `L31038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31038) · [Before (L32051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32051)

```diff
-       d: () => Fb,
+       b: () => sx,
```

#### 4160. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32053` → after: `L31040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31040) · [Before (L32053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32053)

```diff
-       h: () => Gb,
+       g: () => Nx,
```

#### 4161. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32056-L32063` → after: `L31043-L31050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31043-L31050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31043-L31050) · [Before (L32056-L32063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32056-L32063)

```diff
-     var Yb = Qb(40863),
-       Vb = Qb(40872),
-       Hb = Qb(40877),
-       Sb = Qb(40758),
-       rb = Qb(40848),
-       fb = Qb(40765),
-       mb = Qb(40792),
-       Ab = Qb(40775);
+     var Zx = gx(40908),
+       Px = gx(40926),
+       Ux = gx(40933),
+       bx = gx(40787),
+       Fx = gx(40887),
+       fx = gx(40791),
+       zx = gx(40822),
+       kx = gx(40803);
```

#### 4162. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32068-L32069` → after: `L31055-L31056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31055-L31056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31055-L31056) · [Before (L32068-L32069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32068-L32069)

```diff
-           eF: bb,
-           uniformWriter: new Hb.i(bb),
+           Ts: xx,
+           uniformWriter: new Ux.k(xx),
```

#### 4163. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32082` → after: `L31069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31069) · [Before (L32082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32082)

```diff
-       (0, Yb.db)(Qb.x, Qb.y, Qb.z, Qb.w, Lb) && (Qb.x = Lb[0], Qb.y = Lb[1], Qb.z = Lb[2], Qb.w = Lb[3], bb.uniformLightVersion++)
+       (0, Zx.hb)(gx.x, gx.y, gx.z, gx.w, px) && (gx.x = px[0], gx.y = px[1], gx.z = px[2], gx.w = px[3], xx.uniformLightVersion++)
```

#### 4164. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32094` → after: `L31081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31081) · [Before (L32094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32094)

```diff
-         ...(0, Sb.d)("ENTITY_LIGHT"),
+         ...(0, bx.b)("ENTITY_LIGHT"),
```

#### 4165. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32101` → after: `L31088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31088) · [Before (L32101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32101)

```diff
-         (0, Vb.e)(bb, this.eF.jT);
+         (0, Px.c)(xx, this.Ts.il);
```

#### 4166. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32103` → after: `L31090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31090) · [Before (L32103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32103)

```diff
-         Yb ? (0, Ab.f)(bb, Yb) : Xb.disableUnusedSpecularTerm(bb, Hb);
+         Zx ? (0, kx.e)(xx, Zx) : wx.disableUnusedSpecularTerm(xx, Ux);
```

#### 4167. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32108` → after: `L31095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31095) · [Before (L32108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32108)

```diff
-         return (0, rb.b)(this.uniformLevels ? [...Hb.f, {
+         return (0, Fx.c)(this.uniformLevels ? [...Ux.g, {
```

#### 4168. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32111` → after: `L31098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31098) · [Before (L32111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32111)

```diff
-         }] : Hb.f, "both", bb)
+         }] : Ux.g, "both", xx)
```

#### 4169. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32117` → after: `L31104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31104) · [Before (L32117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32117)

```diff
-         return (0, Hb.q)(this.eF) + this.uniformLightVersion
+         return (0, Ux.y)(this.Ts) + this.uniformLightVersion
```

#### 4170. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32120` → after: `L31107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31107) · [Before (L32120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32120)

```diff
-         this.eF.jT && !this.uniformLevels && bb.push("aLightLevels")
+         this.Ts.il && !this.uniformLevels && xx.push("aLightLevels")
```

#### 4171. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32124` → after: `L31111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31111) · [Before (L32124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32124)

```diff
-           const bb = this.uniformLevels ? (0, fb.ub)(Lb, "uEntityLightLevels") : (0, fb.Ab)(Lb, "aLightLevels");
+           const xx = this.uniformLevels ? (0, fx.Cb)(px, "uEntityLightLevels") : (0, fx.Kb)(px, "aLightLevels");
```

#### 4172. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32126-L32127` → after: `L31113-L31114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31113-L31114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31113-L31114) · [Before (L32126-L32127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32126-L32127)

```diff
-             CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t#ifdef BLOXD_LIGHTING\n\t\t\t\t\t\t${this.uniformLevels?"":(0,fb.g)(Lb,"aLightLevels","vec4","mediump")}\n\t\t\t\t\t\t${(0,Yb.U)(Lb)}\n\t\t\t\t\t#endif\n\t\t\t\t`,
-             CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t#ifdef BLOXD_LIGHTING\n\t\t\t\t\t{\n\t\t\t\t\t\t${(0,Yb.S)(Lb,bb)}\n\t\t\t\t\t\t${(0,fb.A)(Lb,"vec3","blockLightContrib",(0,Yb.p)(Lb,"lightLevels.rgb"))}\n\t\t\t\t\t\t${(0,fb.A)(Lb,"vec3","skyContrib",`mix(${(0,fb.ub)(Lb,"uAmbientL … [truncated]
+             CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t#ifdef BLOXD_LIGHTING\n\t\t\t\t\t\t${this.uniformLevels?"":(0,fx.i)(px,"aLightLevels","vec4","mediump")}\n\t\t\t\t\t\t${(0,Zx.cb)(px)}\n\t\t\t\t\t#endif\n\t\t\t\t`,
+             CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t#ifdef BLOXD_LIGHTING\n\t\t\t\t\t{\n\t\t\t\t\t\t${(0,Zx.ab)(px,xx)}\n\t\t\t\t\t\t${(0,fx.A)(px,"vec3","blockLightContrib",(0,Zx.r)(px,"lightLevels.rgb"))}\n\t\t\t\t\t\t${(0,fx.A)(px,"vec3","skyContrib",`mix(${(0,fx.Cb)(px,"uAmbient … [truncated]
```

#### 4173. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32131-L32132` → after: `L31118-L31119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31118-L31119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31118-L31119) · [Before (L32131-L32132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32131-L32132)

```diff
-           CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t#ifdef BLOXD_LIGHTING\n\t\t\t\t\t\t${(0,Yb.U)(Lb)}\n\t\t\t\t\t#endif\n\t\t\t\t`,
-           CUSTOM_FRAGMENT_BEFORE_FOG: (0, Yb.Q)(Lb)
+           CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t#ifdef BLOXD_LIGHTING\n\t\t\t\t\t\t${(0,Zx.cb)(px)}\n\t\t\t\t\t#endif\n\t\t\t\t`,
+           CUSTOM_FRAGMENT_BEFORE_FOG: (0, Zx.Z)(px)
```

#### 4174. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32136` → after: `L31123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31123) · [Before (L32136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32136)

```diff
-     (0, Ab.n)(Tb)
+     (0, kx.k)(lx)
```

#### 4175. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32138` → after: `L31125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31125) · [Before (L32138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32138)

```diff
-   40775: (bb, Lb, Qb) => {
+   40803: (xx, px, gx) => {
```

#### 4176. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32144-L32148` → after: `L31131-L31135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31131-L31135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31131-L31135) · [Before (L32144-L32148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32144-L32148)

```diff
-       b: () => Sb,
-       f: () => Yb,
-       g: () => Hb,
-       k: () => mb,
-       n: () => fb
+       c: () => bx,
+       e: () => Zx,
+       h: () => Ux,
+       j: () => zx,
+       k: () => fx
```

#### 4177. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32181` → after: `L31168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31168) · [Before (L32181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32181)

```diff
-   40771: (bb, Lb, Qb) => {
+   40797: (xx, px, gx) => {
```

#### 4178. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32183` → after: `L31170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31170) · [Before (L32183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32183)

```diff
-       c: () => Vb
+       e: () => Px
```

#### 4179. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32185` → after: `L31172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31172) · [Before (L32185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32185)

```diff
-     var Yb = Qb(40765);
+     var Zx = gx(40791);
```

#### 4180. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32188` → after: `L31175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31175) · [Before (L32188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32188)

```diff
-       return `\n\t\t${(0,Yb.y)(bb,"vec3",`${Lb}Rgb2hsv`,[{name:"c",type:"vec3"}],`\
+       return `\n\t\t${(0,Zx.v)(xx,"vec3",`${px}Rgb2hsv`,[{name:"c",type:"vec3"}],`\
```

#### 4181. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32190` → after: `L31177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31177) · [Before (L32190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32190)

```diff
-         (0, Yb.A)(bb, "vec4", "K", (0, Yb.p)(bb, "vec4", "0.0", "-1.0 / 3.0", "2.0 / 3.0", "-1.0"))
+         (0, Zx.A)(xx, "vec4", "K", (0, Zx.n)(xx, "vec4", "0.0", "-1.0 / 3.0", "2.0 / 3.0", "-1.0"))
```

#### 4182. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32193` → after: `L31180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31180) · [Before (L32193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32193)

```diff
-         (0, Yb.A)(bb, "vec4", "p", `mix(${(0,Yb.p)(bb,"vec4","c.bg","K.wz")}, ${(0,Yb.p)(bb,"vec4","c.gb","K.xy")}, step(c.b, c.g))`)
+         (0, Zx.A)(xx, "vec4", "p", `mix(${(0,Zx.n)(xx,"vec4","c.bg","K.wz")}, ${(0,Zx.n)(xx,"vec4","c.gb","K.xy")}, step(c.b, c.g))`)
```

#### 4183. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32196` → after: `L31183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31183) · [Before (L32196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32196)

```diff
-         (0, Yb.A)(bb, "vec4", "q", `mix(${(0,Yb.p)(bb,"vec4","p.xyw","c.r")}, ${(0,Yb.p)(bb,"vec4","c.r","p.yzx")}, step(p.x, c.r))`)
+         (0, Zx.A)(xx, "vec4", "q", `mix(${(0,Zx.n)(xx,"vec4","p.xyw","c.r")}, ${(0,Zx.n)(xx,"vec4","c.r","p.yzx")}, step(p.x, c.r))`)
```

#### 4184. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32205` → after: `L31192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31192) · [Before (L32205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32205)

```diff
-         (0, Yb.p)(bb, "vec3", "abs(q.z + (q.w - q.y) / (6.0 * d + e))", "d / (q.x + e)", "q.x")
+         (0, Zx.n)(xx, "vec3", "abs(q.z + (q.w - q.y) / (6.0 * d + e))", "d / (q.x + e)", "q.x")
```

#### 4185. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32207` → after: `L31194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31194) · [Before (L32207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32207)

```diff
-       n\ t\ t`)}\n\n\t\t${(0,Yb.y)(bb,"vec3",`${Lb}Hsv2rgb`,[{name:"c",type:"vec3"}],`\
+       n\ t\ t`)}\n\n\t\t${(0,Zx.v)(xx,"vec3",`${px}Hsv2rgb`,[{name:"c",type:"vec3"}],`\
```

#### 4186. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32209` → after: `L31196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31196) · [Before (L32209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32209)

```diff
-         (0, Yb.A)(bb, "vec4", "K", (0, Yb.p)(bb, "vec4", "1.0", "2.0 / 3.0", "1.0 / 3.0", "3.0"))
+         (0, Zx.A)(xx, "vec4", "K", (0, Zx.n)(xx, "vec4", "1.0", "2.0 / 3.0", "1.0 / 3.0", "3.0"))
```

#### 4187. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32215` → after: `L31202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31202) · [Before (L32215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32215)

```diff
-         (0, Yb.p)(bb, "vec3", "0.0")
+         (0, Zx.n)(xx, "vec3", "0.0")
```

#### 4188. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32217` → after: `L31204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31204) · [Before (L32217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32217)

```diff
-         (0, Yb.p)(bb, "vec3", "1.0")
+         (0, Zx.n)(xx, "vec3", "1.0")
```

#### 4189. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32222` → after: `L31209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31209) · [Before (L32222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32222)

```diff
-   41424: (bb, Lb, Qb) => {
+   41447: (xx, px, gx) => {
```

#### 4190. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32225-L32226` → after: `L31213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31213) · [Before (L32225-L32226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32225-L32226)

```diff
-       d: () => Ab,
-       e: () => mb
+       g: () => zx
```

#### 4191. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32228-L32232` → after: `L31215-L31219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31215-L31219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31215-L31219) · [Before (L32228-L32232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32228-L32232)

```diff
-     var Yb = Qb(40863),
-       Vb = Qb(40758),
-       Hb = Qb(40765),
-       Sb = Qb(40792),
-       rb = Qb(40775);
+     var Zx = gx(40908),
+       Px = gx(40787),
+       Ux = gx(40791),
+       bx = gx(40822),
+       Fx = gx(40803);
```

#### 4192. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32239` → after: `L31226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31226) · [Before (L32239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32239)

```diff
-           ...(0, Vb.d)("TERRAIN_FADE"),
+           ...(0, Px.b)("TERRAIN_FADE"),
```

#### 4193. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32247` → after: `L31234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31234) · [Before (L32247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32247)

```diff
-           const Qb = (0, Hb.X)(Lb);
+           const gx = (0, Ux.cb)(px);
```

#### 4194. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32249-L32250` → after: `L31236-L31237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31236-L31237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31236-L31237) · [Before (L32249-L32250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32249-L32250)

```diff
-             CUSTOM_FRAGMENT_DEFINITIONS: `\n                ${(0,Yb.s)(Lb)}\n            `,
-             CUSTOM_FRAGMENT_MAIN_BEGIN: `\n                #ifdef ${fb}\n                if (${Qb} < 255.0 / 256.0 && ${Qb} < bayerDither(${(0,Hb.J)(Lb)}.xy)) {\n                    discard;\n                }\n                #endif\n            `,
+             CUSTOM_FRAGMENT_DEFINITIONS: `\n                ${(0,Zx.y)(px)}\n            `,
+             CUSTOM_FRAGMENT_MAIN_BEGIN: `\n                #ifdef ${fx}\n                if (${gx} < 255.0 / 256.0 && ${gx} < bayerDither(${(0,Ux.R)(px)}.xy)) {\n                    discard;\n                }\n                #endif\n            `,
```

#### 4195. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32259-L32261` → after: `L31246-L31248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31246-L31248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31246-L31248) · [Before (L32259-L32261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32259-L32261)

```diff
-           Qb = (0, Sb.Z)(bb, 1, !1);
-         (0, Sb.ob)(bb, {
-           transparencyMode: Lb ? Sb.t.alphaBlend : Qb ? Sb.t.alphaTest : Sb.t.opaque
+           gx = (0, bx.Y)(xx, 1, !1);
+         (0, bx.kb)(xx, {
+           transparencyMode: px ? bx.r.alphaBlend : gx ? bx.r.alphaTest : bx.r.opaque
```

#### 4196. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32267` → after: `L31254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31254) · [Before (L32267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32267)

```diff
-     }(0, rb.n)(mb)
+     }(0, Fx.k)(zx)
```

#### 4197. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32269` → after: `L31256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31256) · [Before (L32269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32269)

```diff
-   41432: (bb, Lb, Qb) => {
+   41455: (xx, px, gx) => {
```

#### 4198. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32271-L32273` → after: `L31258-L31259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31258-L31259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31258-L31259) · [Before (L32271-L32273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32271-L32273)

```diff
-       c: () => ib,
-       f: () => wb,
-       g: () => Tb,
+       e: () => cx,
+       h: () => ax,
```

#### 4199. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32277-L32284` → after: `L31264-L31271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31264-L31271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31264-L31271) · [Before (L32277-L32284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32277-L32284)

```diff
-     var Yb = Qb(40863),
-       Vb = Qb(40872),
-       Hb = Qb(40877),
-       Sb = Qb(40758),
-       rb = Qb(40848),
-       fb = Qb(40765),
-       mb = Qb(40792),
-       Ab = Qb(40775);
+     var Zx = gx(40908),
+       Px = gx(40926),
+       Ux = gx(40933),
+       bx = gx(40787),
+       Fx = gx(40887),
+       fx = gx(40791),
+       zx = gx(40822),
+       kx = gx(40803);
```

#### 4200. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32300` → after: `L31287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31287) · [Before (L32300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32300)

```diff
-         ...(0, Sb.d)("TERRAIN_LIGHT"),
+         ...(0, bx.b)("TERRAIN_LIGHT"),
```

#### 4201. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32311` → after: `L31298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31298) · [Before (L32311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32311)

```diff
-         (0, Vb.e)(bb, this.eF.jT), bb.BLOXD_LIGHT_WORD = Xb.has(Qb);
+         (0, Px.c)(xx, this.Ts.il), xx.BLOXD_LIGHT_WORD = wx.has(gx);
```

#### 4202. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32313` → after: `L31300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31300) · [Before (L32313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32313)

```diff
-         Hb || this.warnedMissingNormals || (this.warnedMissingNormals = !0, console.error(`Material "${this.material.name}" has the terrain directional light but a mesh with no normals; it will render without a directional term. Give the mesh normals.`)), bb.BLOXD_TERRAIN_DIRECTI … [truncated]
+         Ux || this.warnedMissingNormals || (this.warnedMissingNormals = !0, console.error(`Material "${this.material.name}" has the terrain directional light but a mesh with no normals; it will render without a directional term. Give the mesh normals.`)), xx.BLOXD_TERRAIN_DIRECTI … [truncated]
```

#### 4203. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32316` → after: `L31303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31303) · [Before (L32316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32316)

```diff
-         this.eF.jT && bb.push("aPackedLightLevels")
+         this.Ts.il && xx.push("aPackedLightLevels")
```

#### 4204. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32319` → after: `L31306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31306) · [Before (L32319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32319)

```diff
-         const Lb = (0, rb.b)(Hb.f, "both", bb);
+         const px = (0, Fx.c)(Ux.g, "both", xx);
```

#### 4205. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32321-L32322` → after: `L31308-L31309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31308-L31309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31308-L31309) · [Before (L32321-L32322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32321-L32322)

```diff
-         const Qb = (0, rb.b)([...(0, Yb.H)(this.dirLightCount), Yb.l], "vertex", bb);
-         return (0, fb.V)(bb) ? {
+         const gx = (0, Fx.c)([...(0, Zx.L)(this.dirLightCount), Zx.n], "vertex", xx);
+         return (0, fx.bb)(xx) ? {
```

#### 4206. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32326` → after: `L31313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31313) · [Before (L32326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32326)

```diff
-           vertex: `${Lb.vertex}\n${Qb.vertex}`,
+           vertex: `${px.vertex}\n${gx.vertex}`,
```

#### 4207. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32335` → after: `L31322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31322) · [Before (L32335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32335)

```diff
-         return (0, Hb.q)(this.eF) + (0, Hb.u)(this.eF).version
+         return (0, Ux.y)(this.Ts) + (0, Ux.F)(this.Ts).version
```

#### 4208. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32339-L32340` → after: `L31326-L31327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31326-L31327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31326-L31327) · [Before (L32339-L32340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32339-L32340)

```diff
-           CUSTOM_VERTEX_DEFINITIONS: `\n                    ${(0,Yb.gb)(Lb)}\n                    ${(0,Yb.K)(Lb)}\n                `,
-           CUSTOM_VERTEX_MAIN_END: `\n                    ${(0,Yb.jb)(Lb)}\n                    ${(0,Yb.M)(Lb,this.dirLightCount)}\n                    ${(0,Yb.J)(Lb)}\n                `
+           CUSTOM_VERTEX_DEFINITIONS: `\n                    ${(0,Zx.ib)(px)}\n                    ${(0,Zx.S)(px)}\n                `,
+           CUSTOM_VERTEX_MAIN_END: `\n                    ${(0,Zx.jb)(px)}\n                    ${(0,Zx.V)(px,this.dirLightCount)}\n                    ${(0,Zx.P)(px)}\n                `
```

#### 4209. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32342-L32344` → after: `L31329-L31331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31329-L31331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31329-L31331) · [Before (L32342-L32344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32342-L32344)

```diff
-           CUSTOM_FRAGMENT_DEFINITIONS: `\n                    ${(0,Yb.$)(Lb)}\n                    ${(0,Yb.K)(Lb)}\n                `,
-           CUSTOM_FRAGMENT_BEFORE_FOG: (0, Yb.X)(Lb),
-           [(0, Yb.A)(Lb)]: `\n                    ${(0,Yb.E)(Lb)}\n                    ${(0,Yb.w)(Lb)}\n                `
+           CUSTOM_FRAGMENT_DEFINITIONS: `\n                    ${(0,Zx.gb)(px)}\n                    ${(0,Zx.S)(px)}\n                `,
+           CUSTOM_FRAGMENT_BEFORE_FOG: (0, Zx.db)(px),
+           [(0, Zx.G)(px)]: `\n                    ${(0,Zx.I)(px)}\n                    ${(0,Zx.C)(px)}\n                `
```

#### 4210. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32351` → after: `L31338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31338) · [Before (L32351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32351)

```diff
-       const Yb = (0, Hb.x)(bb.model.view);
+       const Zx = (0, Ux.G)(xx.model.view);
```

#### 4211. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32353-L32356` → after: `L31340-L31343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31340-L31343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31340-L31343) · [Before (L32353-L32356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32353-L32356)

```diff
-         eF: bb,
-         uniformWriter: new Hb.i(bb),
-         dirLightWriter: Yb > 0 ? new Hb.d(bb.model.view, Yb) : null,
-         unshadedLayersWriter: Yb > 0 ? new Hb.k((0, Hb.u)(bb)) : null,
+         Ts: xx,
+         uniformWriter: new Ux.k(xx),
+         dirLightWriter: Zx > 0 ? new Ux.e(xx.model.view, Zx) : null,
+         unshadedLayersWriter: Zx > 0 ? new Ux.o((0, Ux.F)(xx)) : null,
```

#### 4212. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32358` → after: `L31345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31345) · [Before (L32358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32358)

```diff
-         IQb: Qb,
+         Bpx: gx,
```

#### 4213. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32365-L32367` → after: `L31352-L31354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31352-L31354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31352-L31354) · [Before (L32365-L32367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32365-L32367)

```diff
-       const Qb = (0, mb.cb)(bb);
-       (0, mb.z)(Qb, Tb.name) || (0, mb.v)(Qb, Tb, kb(Lb, bb)), bb.checkReadyOnlyOnce = !0, (0, mb.gb)(bb, !0)
-     }(0, Ab.n)(Tb)
+       const gx = (0, zx.db)(xx);
+       (0, zx.z)(gx, lx.name) || (0, zx.v)(gx, lx, Ix(px, xx)), xx.checkReadyOnlyOnce = !0, (0, zx.fb)(xx, !0)
+     }(0, kx.k)(lx)
```

#### 4214. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32369` → after: `L31356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31356) · [Before (L32369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32369)

```diff
-   40841: (bb, Lb, Qb) => {
+   40881: (xx, px, gx) => {
```

#### 4215. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32374-L32378` → after: `L31361-L31365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31361-L31365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31361-L31365) · [Before (L32374-L32378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32374-L32378)

```diff
-     var Yb = Qb(40843),
-       Vb = Qb(40758),
-       Hb = Qb(40848),
-       Sb = Qb(40765),
-       rb = Qb(40775);
+     var Zx = gx(40884),
+       Px = gx(40787),
+       Ux = gx(40887),
+       bx = gx(40791),
+       Fx = gx(40803);
```

#### 4216. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32414` → after: `L31401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31401) · [Before (L32414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32414)

```diff
-       return bb > 0 ? bb / Yb.c : 1
+       return xx > 0 ? xx / Zx.d : 1
```

#### 4217. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32418-L32421` → after: `L31405-L31408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31405-L31408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31405-L31408) · [Before (L32418-L32421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32418-L32421)

```diff
-       const Lb = `floor(${(0,Sb.N)(bb,"animTick","uStripTick")} / ${(0,Sb.ub)(bb,"uStripTicksPerFrame")})`,
-         Qb = (0, Sb.ub)(bb, "uStripFrames"),
-         Yb = `(${Lb} - ${Qb} * floor(${Lb} / ${Qb}))`;
-       return `clamp(${Yb} - ${Qb} * step(${Qb}, ${Yb}) + ${Qb} * step(${Yb}, -0.5), 0.0, ${Qb} - 1.0)`
+       const px = `floor(${(0,bx._)(xx,"animTick","uStripTick")} / ${(0,bx.Cb)(xx,"uStripTicksPerFrame")})`,
+         gx = (0, bx.Cb)(xx, "uStripFrames"),
+         Zx = `(${px} - ${gx} * floor(${px} / ${gx}))`;
+       return `clamp(${Zx} - ${gx} * step(${gx}, ${Zx}) + ${gx} * step(${Zx}, -0.5), 0.0, ${gx} - 1.0)`
```

#### 4218. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32425` → after: `L31412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31412) · [Before (L32425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32425)

```diff
-       return `clamp(${Lb}, ${(0,Sb.p)(bb,"vec2","0.0")}, ${(0,Sb.p)(bb,"vec2","1.0 - 1.0 / 2048.0")})`
+       return `clamp(${px}, ${(0,bx.n)(xx,"vec2","0.0")}, ${(0,bx.n)(xx,"vec2","1.0 - 1.0 / 2048.0")})`
```

#### 4219. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32429` → after: `L31416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31416) · [Before (L32429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32429)

```diff
-       return (0, Sb.p)(bb, "vec2", `${Lb}.x / ${(0,Sb.ub)(bb,"uStripColumns")}`, `(${Lb}.y + ${Qb}) / ${(0,Sb.ub)(bb,"uStripRows")}`)
+       return (0, bx.n)(xx, "vec2", `${px}.x / ${(0,bx.Cb)(xx,"uStripColumns")}`, `(${px}.y + ${gx}) / ${(0,bx.Cb)(xx,"uStripRows")}`)
```

#### 4220. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32436-L32437` → after: `L31423-L31424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31423-L31424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31423-L31424) · [Before (L32436-L32437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32436-L32437)

```diff
-         defines: () => (0, Vb.d)("TEXTURE_STRIP"),
-         getUniforms: bb => (0, Hb.b)((0, Sb.V)(bb) ? mb : fb, "fragment", bb),
+         defines: () => (0, Px.b)("TEXTURE_STRIP"),
+         getUniforms: xx => (0, Ux.c)((0, bx.bb)(xx) ? zx : fx, "fragment", xx),
```

#### 4221. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32439` → after: `L31426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31426) · [Before (L32439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32439)

```diff
-           bb.updateFloat("uStripTick", (0, Yb.i)(Lb) % (this.frames * this.ticksPerFrame)), bb.updateFloat("uStripFrames", this.frames), bb.updateFloat("uStripRows", this.rows), bb.updateFloat("uStripColumns", this.columns), bb.updateFloat("uStripTicksPerFrame", this.ticksPerFram … [truncated]
+           xx.updateFloat("uStripTick", (0, Zx.j)(px) % (this.frames * this.ticksPerFrame)), xx.updateFloat("uStripFrames", this.frames), xx.updateFloat("uStripRows", this.rows), xx.updateFloat("uStripColumns", this.columns), xx.updateFloat("uStripTicksPerFrame", this.ticksPerFram … [truncated]
```

#### 4222. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32446-L32448` → after: `L31433-L31435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31433-L31435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31433-L31435) · [Before (L32446-L32448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32446-L32448)

```diff
-           const Qb = (0, Sb.ub)(Lb, "uStripColumns"),
-             Yb = Gb(Lb, Xb(Lb, (0, Sb.L)(Lb, "vMainUV1")), "stripFrame"),
-             Vb = `(${Qb} - 1.0) * ${(0,Sb.hb)(Lb,"diffuseSampler",`stripUv + ${(0,Sb.p)(Lb,"vec2",`1.0 / ${Qb}`,"0.0")}`)}.r`;
+           const gx = (0, bx.Cb)(px, "uStripColumns"),
+             Zx = Nx(px, wx(px, (0, bx.W)(px, "vMainUV1")), "stripFrame"),
+             Px = `(${gx} - 1.0) * ${(0,bx.lb)(px,"diffuseSampler",`stripUv + ${(0,bx.n)(px,"vec2",`1.0 / ${gx}`,"0.0")}`)}.r`;
```

#### 4223. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32450-L32451` → after: `L31437-L31438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31437-L31438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31437-L31438) · [Before (L32450-L32451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32450-L32451)

```diff
-             [(0, Sb.B)(Lb)]: `\n                ${(0,Sb.A)(Lb,"float","stripFrame",wb(Lb))}\n                ${(0,Sb.A)(Lb,"vec2","stripUv",Yb)}\n                baseColor = ${(0,Sb.hb)(Lb,"diffuseSampler","stripUv")};\n                ${(0,Sb.A)(Lb,"float",Tb,Vb)}\n            ` … [truncated]
-             CUSTOM_FRAGMENT_BEFORE_FOG: `\n                ${(0,Sb.lb)(Lb,"color",`mix(color.rgb, baseColor.rgb, ${Tb})`)}\n            `
+             [(0, bx.E)(px)]: `\n                ${(0,bx.A)(px,"float","stripFrame",ax(px))}\n                ${(0,bx.A)(px,"vec2","stripUv",Zx)}\n                baseColor = ${(0,bx.lb)(px,"diffuseSampler","stripUv")};\n                ${(0,bx.A)(px,"float",lx,Px)}\n            ` … [truncated]
+             CUSTOM_FRAGMENT_BEFORE_FOG: `\n                ${(0,bx.pb)(px,"color",`mix(color.rgb, baseColor.rgb, ${lx})`)}\n            `
```

#### 4224. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32454-L32456` → after: `L31441-L31443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31441-L31443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31441-L31443) · [Before (L32454-L32456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32454-L32456)

```diff
-         FG() {
-           const bb = Sb.d.WGSL,
-             Lb = (0, Sb.ub)(bb, "uStripColumns"),
+         LN() {
+           const xx = bx.e.WGSL,
+             px = (0, bx.Cb)(xx, "uStripColumns"),
```

#### 4225. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32458` → after: `L31445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31445) · [Before (L32458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32458)

```diff
-             Yb = (0, Sb.L)(bb, "vMainUV1");
+             Zx = (0, bx.W)(xx, "vMainUV1");
```

#### 4226. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32461-L32462` → after: `L31448-L31449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31448-L31449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31448-L31449) · [Before (L32461-L32462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32461-L32462)

```diff
-               cells: `vec2f(${Lb}, ${(0,Sb.ub)(bb,"uStripRows")})`,
-               layers: [`${Qb} * ${Lb}`],
+               cells: `vec2f(${px}, ${(0,bx.Cb)(xx,"uStripRows")})`,
+               layers: [`${gx} * ${px}`],
```

#### 4227. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32464` → after: `L31451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31451) · [Before (L32464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32464)

```diff
-               levelUv: Gb(bb, Yb, `(${Qb})`)
+               levelUv: Nx(xx, Zx, `(${gx})`)
```

#### 4228. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32470` → after: `L31457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31457) · [Before (L32470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32470)

```diff
-     (0, rb.n)(kb)
+     (0, Fx.k)(Ix)
```

#### 4229. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32472` → after: `L31459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31459) · [Before (L32472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32472)

```diff
-   40879: (bb, Lb, Qb) => {
+   40938: (xx, px, gx) => {
```

#### 4230. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32474-L32477` → after: `L31461-L31464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31461-L31464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31461-L31464) · [Before (L32474-L32477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32474-L32477)

```diff
-       d: () => Hb,
-       g: () => Yb,
-       h: () => Vb,
-       j: () => Sb
+       e: () => Ux,
+       f: () => Zx,
+       j: () => Px,
+       n: () => bx
```

#### 4231. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32493` → after: `L31480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31480) · [Before (L32493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32493)

```diff
-         this.matrices = new Float32Array(64), this.worldMatrix = this.matrices.subarray(0, 16), this.viewMatrix = this.matrices.subarray(16, 32), this.projectionMatrix = this.matrices.subarray(32, 48), this.viewProjectionMatrix = this.matrices.subarray(48, 64), this.eye = new Flo … [truncated]
+         this.matrices = new Float32Array(64), this.worldMatrix = this.matrices.subarray(0, 16), this.viewMatrix = this.matrices.subarray(16, 32), this.projectionMatrix = this.matrices.subarray(32, 48), this.viewProjectionMatrix = this.matrices.subarray(48, 64), this.eye = new Flo … [truncated]
```

#### 4232. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32497` → after: `L31484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31484) · [Before (L32497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32497)

```diff
-   41500: (bb, Lb, Qb) => {
+   41525: (xx, px, gx) => {
```

#### 4233. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32501` → after: `L31487-L31488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31487-L31488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31487-L31488) · [Before (L32501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32501)

```diff
-       f: () => wb
+       g: () => wx,
+       h: () => ax
```

#### 4234. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32503` → after: `L31490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31490) · [Before (L32503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32503)

```diff
-     var Yb = Qb(40907);
+     var Zx = gx(40976);
```

#### 4235. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32508` → after: `L31495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31495) · [Before (L32508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32508)

```diff
-       const fb = "position" === Lb ? Yb.F : Yb.H;
+       const fx = "position" === px ? Zx.H : Zx.K;
```

#### 4236. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32512` → after: `L31499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31499) · [Before (L32512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32512)

```diff
-           Sb = rb && "position" !== Lb && 0 !== Vb && 1 !== Vb ? 1 / Vb : 1;
+           bx = Fx && "position" !== px && 0 !== Px && 1 !== Px ? 1 / Px : 1;
```

#### 4237. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32588` → after: `L31575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31575) · [Before (L32588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32588)

```diff
-             return null !== (Lb = fb(Qb)[rb]) && void 0 !== Lb ? Lb : []
+             return null !== (px = fx(gx)[Fx]) && void 0 !== px ? px : []
```

#### 4238. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32624` → after: `L31611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31611) · [Before (L32624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32624)

```diff
-   41078: (bb, Lb, Qb) => {
+   41129: (xx, px, gx) => {
```

#### 4239. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32703` → after: `L31690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31690) · [Before (L32703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32703)

```diff
-         const [Lb, Qb, Yb, Sb] = null !== (wb = null === Hb || void 0 === Hb ? void 0 : Hb[bb / 4]) && void 0 !== wb ? wb : [0, 0, 1, 1];
+         const [px, gx, Zx, bx] = null !== (ax = null === Ux || void 0 === Ux ? void 0 : Ux[xx / 4]) && void 0 !== ax ? ax : [0, 0, 1, 1];
```

#### 4240. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32723-L32726` → after: `L31710-L31713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31710-L31713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31710-L31713) · [Before (L32723-L32726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32723-L32726)

```diff
-       c: () => Hb,
-       g: () => Yb,
-       j: () => Vb,
-       l: () => Sb
+       e: () => Ux,
+       i: () => Zx,
+       k: () => Px,
+       n: () => bx
```

#### 4241. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32729` → after: `L31716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31716) · [Before (L32729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32729)

```diff
-   40902: (bb, Lb, Qb) => {
+   40968: (xx, px, gx) => {
```

#### 4242. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32733-L32735` → after: `L31719-L31721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31719-L31721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31719-L31721) · [Before (L32733-L32735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32733-L32735)

```diff
-       i: () => Ab,
-       j: () => mb,
-       n: () => fb,
+       h: () => sx,
+       k: () => kx,
+       o: () => zx,
```

#### 4243. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32737` → after: `L31723-L31724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31723-L31724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31723-L31724) · [Before (L32737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32737)

```diff
-       u: () => Sb
+       v: () => Fx,
+       z: () => bx
```

#### 4244. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32803` → after: `L31790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31790) · [Before (L32803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32803)

```diff
-       return (ArrayBuffer.isView(Qb) ? (Qb.byteOffset + Yb) % 4 === 0 && Vb % 4 === 0 : 12 === Vb && Yb % 4 === 0) ? Lb : null
+       return (ArrayBuffer.isView(gx) ? (gx.byteOffset + Zx) % 4 === 0 && Px % 4 === 0 : 12 === Px && Zx % 4 === 0) ? px : null
```

#### 4245. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32859` → after: `L31846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31846) · [Before (L32859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32859)

```diff
-   40919: (bb, Lb, Qb) => {
+   40989: (xx, px, gx) => {
```

#### 4246. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32863-L32864` → after: `L31849-L31851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31849-L31851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31849-L31851) · [Before (L32863-L32864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32863-L32864)

```diff
-       f: () => Fb,
-       j: () => Xb,
+       i: () => Ux,
+       l: () => sx,
+       m: () => wx,
```

#### 4247. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32866` → after: `L31853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31853) · [Before (L32866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32866)

```diff
-       p: () => kb,
+       o: () => Ix,
```

#### 4248. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32868-L32869` → after: `L31855-L31856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31855-L31856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31855-L31856) · [Before (L32868-L32869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32868-L32869)

```diff
-       u: () => Tb,
-       x: () => Sb
+       s: () => lx,
+       u: () => bx
```

#### 4249. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32871` → after: `L31858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31858) · [Before (L32871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32871)

```diff
-     var Yb = Qb(40811);
+     var Zx = gx(40835);
```

#### 4250. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32955` → after: `L31942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31942) · [Before (L32955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32955)

```diff
-       bb.live && (bb.live = !1, Vb--), bb.released = !0, (0, Yb.V)(bb.gpu)
+       xx.live && (xx.live = !1, Px--), xx.released = !0, (0, Zx.R)(xx.gpu)
```

#### 4251. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32962` → after: `L31949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31949) · [Before (L32962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32962)

```diff
-   40800: (bb, Lb, Qb) => {
+   40826: (xx, px, gx) => {
```

#### 4252. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32964` → after: `L31951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31951) · [Before (L32964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32964)

```diff
-       b: () => Yb
+       d: () => Zx
```

#### 4253. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32988` → after: `L31975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31975) · [Before (L32988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32988)

```diff
-   40806: (bb, Lb, Qb) => {
+   40833: (xx, px, gx) => {
```

#### 4254. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L32990-L32991` → after: `L31977-L31978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31977-L31978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31977-L31978) · [Before (L32990-L32991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L32990-L32991)

```diff
-       b: () => Hb,
-       f: () => Sb
+       d: () => Ux,
+       e: () => bx
```

#### 4255. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33002` → after: `L31989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31989) · [Before (L33002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33002)

```diff
-       return null !== (Lb = bb && Vb.get(bb)) && void 0 !== Lb ? Lb : Yb
+       return null !== (px = xx && Px.get(xx)) && void 0 !== px ? px : Zx
```

#### 4256. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33005` → after: `L31992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31992) · [Before (L33005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33005)

```diff
-   40792: (bb, Lb, Qb) => {
+   40822: (xx, px, gx) => {
```

#### 4257. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33007` → after: `L31994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31994) · [Before (L33007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33007)

```diff
-       B: () => jb,
+       $: () => Nx,
```

#### 4258. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33009-L33010` → after: `L31996-L31998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31996-L31998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L31996-L31998) · [Before (L33009-L33010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33009-L33010)

```diff
-       E: () => Eb,
-       H: () => ib,
+       G: () => ax,
+       I: () => Jx,
+       J: () => cx,
```

#### 4259. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33014-L33015` → after: `L32001-L32003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32001-L32003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32001-L32003) · [Before (L33014-L33015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33014-L33015)

```diff
-       S: () => lb,
-       W: () => ab,
+       Q: () => qx,
+       T: () => dx,
+       V: () => vx,
```

#### 4260. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33017` → after: `L32005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32005) · [Before (L33017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33017)

```diff
-       Z: () => Cb,
+       Y: () => Ox,
```

#### 4261. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33019-L33020` → after: `L32007-L32008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32007-L32008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32007-L32008) · [Before (L33019-L33020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33019-L33020)

```diff
-       bb: () => Gb,
-       cb: () => Xb,
+       b: () => Fx,
+       db: () => wx,
```

#### 4262. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33022` → after: `L32010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32010) · [Before (L33022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33022)

```diff
-       gb: () => Nb,
+       fb: () => Yx,
```

#### 4263. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33025` → after: `L32013-L32014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32013-L32014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32013-L32014) · [Before (L33025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33025)

```diff
-       lb: () => hb,
+       ib: () => Wx,
+       kb: () => Hx,
```

#### 4264. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33027-L33030` → after: `L32016-L32017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32016-L32017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32016-L32017) · [Before (L33027-L33030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33027-L33030)

```diff
-       o: () => zb,
-       ob: () => Kb,
-       s: () => Ab,
-       t: () => Sb,
+       q: () => kx,
+       r: () => bx,
```

#### 4265. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33032` → after: `L32019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32019) · [Before (L33032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33032)

```diff
-       y: () => eb,
+       w: () => Cx,
```

#### 4266. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33035-L33037` → after: `L32022-L32024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32022-L32024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32022-L32024) · [Before (L33035-L33037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33035-L33037)

```diff
-     var Yb = Qb(40800),
-       Vb = Qb(40806),
-       Hb = Qb(40811);
+     var Zx = gx(40826),
+       Px = gx(40833),
+       Ux = gx(40835);
```

#### 4267. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33105` → after: `L32092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32092) · [Before (L33105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33105)

```diff
-       Yb !== Qb && (Qb && (0, Hb.db)(Qb), bb[Lb] = Qb, Yb && (0, Hb.Y)(Yb), bb.version++)
+       Zx !== gx && (gx && (0, Ux._)(gx), xx[px] = gx, Zx && (0, Ux.U)(Zx), xx.version++)
```

#### 4268. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33113` → after: `L32100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32100) · [Before (L33113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33113)

```diff
-       return void 0 === Lb ? (0, Vb.f)() : Lb
+       return void 0 === px ? (0, Px.e)() : px
```

#### 4269. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33119` → after: `L32106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32106) · [Before (L33119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33119)

```diff
-         Sb = (0, Vb.f)(Lb);
+         bx = (0, Px.e)(px);
```

#### 4270. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33121` → after: `L32108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32108) · [Before (L33121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33121)

```diff
-       const rb = null !== (Qb = null === Sb || void 0 === Sb ? void 0 : Sb.create(Hb, Lb)) && void 0 !== Qb ? Qb : Yb.b.defines();
+       const Fx = null !== (gx = null === bx || void 0 === bx ? void 0 : bx.create(Ux, px)) && void 0 !== gx ? gx : Zx.d.defines();
```

#### 4271. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33123` → after: `L32110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32110) · [Before (L33123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33123)

```diff
-         feature: Yb.b,
+         feature: Zx.d,
```

#### 4272. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33135` → after: `L32122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32122) · [Before (L33135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33135)

```diff
-         for (const bb of [Lb.diffuseTexture, Lb.opacityTexture, Lb.emissiveTexture, Lb.reflectionTexture]) bb && ((0, Hb.db)(bb), Vb.push(bb));
+         for (const xx of [px.diffuseTexture, px.opacityTexture, px.emissiveTexture, px.reflectionTexture]) xx && ((0, Ux._)(xx), Px.push(xx));
```

#### 4273. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33141` → after: `L32128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32128) · [Before (L33141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33141)

```diff
-           if ("diffuseTexture" === Vb || "opacityTexture" === Vb || "emissiveTexture" === Vb || "reflectionTexture" === Vb) xb(bb, Vb, null !== (Sb = Hb) && void 0 !== Sb ? Sb : null);
+           if ("diffuseTexture" === Px || "opacityTexture" === Px || "emissiveTexture" === Px || "reflectionTexture" === Px) hx(xx, Px, null !== (bx = Ux) && void 0 !== bx ? bx : null);
```

#### 4274. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33146` → after: `L32133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32133) · [Before (L33146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33146)

```diff
-         for (const bb of Vb)(0, Hb.Y)(bb)
+         for (const xx of Px)(0, Ux.U)(xx)
```

#### 4275. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33189` → after: `L32176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32176) · [Before (L33189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33189)

```diff
-       --bb.refs > 0 || (mb--, (0, Hb.V)(bb.gpu), xb(bb, "diffuseTexture", null), xb(bb, "opacityTexture", null), xb(bb, "emissiveTexture", null), xb(bb, "reflectionTexture", null), bb.mirror && (Fb.delete(bb.mirror), bb.mirror = null))
+       --xx.refs > 0 || (zx--, (0, Ux.R)(xx.gpu), hx(xx, "diffuseTexture", null), hx(xx, "opacityTexture", null), hx(xx, "emissiveTexture", null), hx(xx, "reflectionTexture", null), xx.mirror && (sx.delete(xx.mirror), xx.mirror = null))
```

#### 4276. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33224` → after: `L32211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32211) · [Before (L33224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33224)

```diff
-   40811: (bb, Lb, Qb) => {
+   40835: (xx, px, gx) => {
```

#### 4277. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33227-L33231` → after: `L32214-L32218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32214-L32218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32214-L32218) · [Before (L33227-L33231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33227-L33231)

```diff
-       E: () => fb,
-       I: () => rb,
-       K: () => ib,
-       M: () => Pb,
-       Q: () => ab,
+       B: () => cx,
+       F: () => ox,
+       J: () => vx,
+       L: () => ex,
+       O: () => Dx,
```

#### 4278. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33233-L33234` → after: `L32220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32220) · [Before (L33233-L33234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33233-L33234)

```diff
-       S: () => Ib,
-       V: () => jb,
+       U: () => Hx,
```

#### 4279. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33236-L33238` → after: `L32222-L32224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32222-L32224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32222-L32224) · [Before (L33236-L33238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33236-L33238)

```diff
-       ab: () => xb,
-       d: () => Sb,
-       db: () => eb,
+       _: () => Cx,
+       bb: () => Lx,
+       e: () => bx,
```

#### 4280. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33240` → after: `L32226-L32228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32226-L32228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32226-L32228) · [Before (L33240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33240)

```diff
-       g: () => Vb,
+       f: () => Px,
+       h: () => Ux,
+       i: () => wx,
```

#### 4281. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33242-L33243` → after: `L32230-L32231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32230-L32231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32230-L32231) · [Before (L33242-L33243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33242-L33243)

```diff
-       k: () => Hb,
-       mb: () => Nb,
+       jb: () => qx,
+       l: () => Tx,
```

#### 4282. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33245-L33247` → after: `L32233-L32234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32233-L32234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32233-L32234) · [Before (L33245-L33247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33245-L33247)

```diff
-       pb: () => sb,
-       r: () => Jb,
-       v: () => Tb,
+       p: () => Ix,
+       t: () => Nx,
```

#### 4283. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33250` → after: `L32237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32237) · [Before (L33250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33250)

```diff
-     var Yb = Qb(40806);
+     var Zx = gx(40833);
```

#### 4284. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33302-L33303` → after: `L32289-L32290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32289-L32290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32289-L32290) · [Before (L33302-L33303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33302-L33303)

```diff
-         wrapU: null !== (Qb = Gb.wrapU) && void 0 !== Qb ? Qb : mb,
-         wrapV: null !== (Vb = Gb.wrapV) && void 0 !== Vb ? Vb : mb,
+         wrapU: null !== (gx = Nx.wrapU) && void 0 !== gx ? gx : zx,
+         wrapV: null !== (Px = Nx.wrapV) && void 0 !== Px ? Px : zx,
```

#### 4285. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33307` → after: `L32294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32294) · [Before (L33307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33307)

```diff
-       return kb.hasAlpha = null !== (Hb = Gb.hasAlpha) && void 0 !== Hb && Hb, null === (Sb = (0, Yb.f)(bb)) || void 0 === Sb || Sb.texture(kb, bb, Lb), kb
+       return Ix.hasAlpha = null !== (Ux = Nx.hasAlpha) && void 0 !== Ux && Ux, null === (bx = (0, Zx.e)(xx)) || void 0 === bx || bx.texture(Ix, xx, px), Ix
```

#### 4286. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33330` → after: `L32317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32317) · [Before (L33330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33330)

```diff
-       return Fb.matrix[10] = 1, null === (Qb = (0, Yb.f)(bb)) || void 0 === Qb || Qb.cube(Fb, bb, Lb), Fb
+       return sx.matrix[10] = 1, null === (gx = (0, Zx.e)(xx)) || void 0 === gx || gx.cube(sx, xx, px), sx
```

#### 4287. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33362` → after: `L32349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32349) · [Before (L33362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33362)

```diff
-       return Lb instanceof Error ? Lb : new Error(bb || "Failed to load texture")
+       return px instanceof Error ? px : new Error(xx || "Failed to load texture")
```

#### 4288. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33381` → after: `L32368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32368) · [Before (L33381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33381)

```diff
-       return null !== (Lb = null === (Qb = zb) || void 0 === Qb ? void 0 : Qb.loaded(bb)) && void 0 !== Lb ? Lb : null
+       return null !== (px = null === (gx = nx) || void 0 === gx ? void 0 : gx.loaded(xx)) && void 0 !== px ? px : null
```

#### 4289. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33392` → after: `L32379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32379) · [Before (L33392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33392)

```diff
-       bb.live || (bb.live = !0, wb++, null === (Lb = zb) || void 0 === Lb || Lb.zA(bb));
+       xx.live || (xx.live = !0, ax++, null === (px = nx) || void 0 === px || px.vk(xx));
```

#### 4290. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33418` → after: `L32405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32405) · [Before (L33418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33418)

```diff
-   40907: (bb, Lb, Qb) => {
+   40976: (xx, px, gx) => {
```

#### 4291. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33621` → after: `L32608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32608) · [Before (L33621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33621)

```diff
-       F: () => mb,
+       D: () => Nx,
```

#### 4292. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33624-L33629` → after: `L32612-L32615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32612-L32615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32612-L32615) · [Before (L33624-L33629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33624-L33629)

```diff
-       h: () => Vb,
-       k: () => fb,
-       l: () => Fb,
-       n: () => rb,
-       p: () => wb,
-       t: () => Yb,
+       i: () => Px,
+       m: () => fx,
+       o: () => sx,
+       s: () => Fx,
```

#### 4293. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33631` → after: `L32617-L32618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32617-L32618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32617-L32618) · [Before (L33631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33631)

```diff
-       y: () => Tb
+       x: () => Zx,
+       z: () => bx
```

#### 4294. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33634` → after: `L32621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32621) · [Before (L33634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33634)

```diff
-   40895: (bb, Lb, Qb) => {
+   40961: (xx, px, gx) => {
```

#### 4295. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33638-L33639` → after: `L32625-L32626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32625-L32626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32625-L32626) · [Before (L33638-L33639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33638-L33639)

```diff
-       f: () => fb,
-       h: () => mb
+       h: () => fx,
+       k: () => zx
```

#### 4296. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33641-L33643` → after: `L32628-L32630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32628-L32630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32628-L32630) · [Before (L33641-L33643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33641-L33643)

```diff
-     var Yb = Qb(40902),
-       Vb = Qb(40907),
-       Hb = Qb(40913);
+     var Zx = gx(40968),
+       Px = gx(40976),
+       Ux = gx(40984);
```

#### 4297. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33653` → after: `L32640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32640) · [Before (L33653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33653)

```diff
-         this.owner = bb, this.geometry = Lb, this.mk = Qb, this.materials = Yb, this.gpu = []
+         this.owner = xx, this.geometry = px, this.hI = gx, this.materials = Zx, this.gpu = []
```

#### 4298. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33658` → after: `L32645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32645) · [Before (L33658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33658)

```diff
-         this.model = void 0, this.position = void 0, this.count = 0, this.mk = new Int32Array(2), this.boxes = new Float64Array(6)
+         this.model = void 0, this.position = void 0, this.count = 0, this.hI = new Int32Array(2), this.boxes = new Float64Array(6)
```

#### 4299. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33661` → after: `L32648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32648) · [Before (L33661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33661)

```diff
-         this.count = bb, this.mk.length < 2 * bb && (this.mk = new Int32Array(2 * bb), this.boxes = new Float64Array(6 * bb))
+         this.count = xx, this.hI.length < 2 * xx && (this.hI = new Int32Array(2 * xx), this.boxes = new Float64Array(6 * xx))
```

#### 4300. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33672` → after: `L32659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32659) · [Before (L33672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33672)

```diff
-         this.flags.length < Sb && (this.layer = (0, Hb.m)(this.layer, Sb), this.flags = (0, Hb.m)(this.flags, Sb), this.version = (0, Hb.m)(this.version, Sb), this.radius = (0, Hb.m)(this.radius, Sb), this.visibility = (0, Hb.m)(this.visibility, Sb), this.sphere = (0, Hb.m)(this. … [truncated]
+         this.flags.length < bx && (this.layer = (0, Ux.j)(this.layer, bx), this.flags = (0, Ux.j)(this.flags, bx), this.version = (0, Ux.j)(this.version, bx), this.radius = (0, Ux.j)(this.radius, bx), this.visibility = (0, Ux.j)(this.visibility, bx), this.sphere = (0, Ux.j)(this. … [truncated]
```

#### 4301. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33693` → after: `L32680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32680) · [Before (L33693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33693)

```diff
-         this.looseIndex.length < this.nodes.capacity && (this.loose = (0, Hb.m)(this.loose, this.nodes.capacity), this.looseIndex = (0, Hb.m)(this.looseIndex, this.nodes.capacity));
+         this.looseIndex.length < this.nodes.capacity && (this.loose = (0, Ux.j)(this.loose, this.nodes.capacity), this.looseIndex = (0, Ux.j)(this.looseIndex, this.nodes.capacity));
```

#### 4302. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33709` → after: `L32696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32696) · [Before (L33709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33709)

```diff
-           gF: Qb,
+           os: gx,
```

#### 4303. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33711` → after: `L32698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32698) · [Before (L33711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33711)

```diff
-           IF: Vb
+           ys: Px
```

#### 4304. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33713` → after: `L32700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32700) · [Before (L33713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33713)

```diff
-         if (0 === (this.nodes.flags[bb] & Hb.h.mesh) || 0 === Yb[bb] || Qb[fb] * Qb[fb + 1] * Qb[fb + 2] === 0 || 0 === (rb & Sb.isVisible) || !(this.visibility[bb] > 0)) return !1;
+         if (0 === (this.nodes.flags[xx] & Ux.e.mesh) || 0 === Zx[xx] || gx[fx] * gx[fx + 1] * gx[fx + 2] === 0 || 0 === (Fx & bx.isVisible) || !(this.visibility[xx] > 0)) return !1;
```

#### 4305. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33735` → after: `L32722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32722) · [Before (L33735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33735)

```diff
-           gF: rb,
+           os: Fx,
```

#### 4306. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33740` → after: `L32727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32727) · [Before (L33740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33740)

```diff
-           if (0 === (mb[Sb] & Hb.h.mesh) || (Qb[Sb] & Ab) !== Ab || 0 === fb[Sb] || Number.isNaN(Yb[Sb])) continue;
+           if (0 === (zx[bx] & Ux.e.mesh) || (gx[bx] & kx) !== kx || 0 === fx[bx] || Number.isNaN(Zx[bx])) continue;
```

#### 4307. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33759` → after: `L32746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32746) · [Before (L33759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33759)

```diff
-         const Lb = Hb.h.mesh | Hb.h.enabled;
+         const px = Ux.e.mesh | Ux.e.enabled;
```

#### 4308. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33769` → after: `L32756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32756) · [Before (L33769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33769)

```diff
-         if (this.nodes.worldNow(bb, Hb, fb), (0, Vb.k)(fb, 0, mb), (0, Vb.F)(Lb, 0, mb, Ab, 0), (0, Vb.H)(Lb, 3, mb, Ab, 3), Ab[6] = Lb[6], (0, Yb.u)(Ab), !(0, Yb.r)(Ab, this.sphere, 4 * bb) || !(0, Yb.n)(Ab, this.box, 6 * bb)) return -1;
+         if (this.nodes.worldNow(xx, Ux, fx), (0, Px.m)(fx, 0, zx), (0, Px.H)(px, 0, zx, kx, 0), (0, Px.K)(px, 3, zx, kx, 3), kx[6] = px[6], (0, Zx.z)(kx), !(0, Zx.v)(kx, this.sphere, 4 * xx) || !(0, Zx.r)(kx, this.box, 6 * xx)) return -1;
```

#### 4309. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33772-L33773` → after: `L32759-L32760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32759-L32760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32759-L32760) · [Before (L33772-L33773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33772-L33773)

```diff
-           if (Sb.count > 1 && !(0, Yb.n)(Ab, Sb.boxes, 6 * Vb)) continue;
-           const bb = (0, Yb.i)(Sb.model, Sb.position, Ab, Qb, Sb.mk[2 * Vb], Sb.mk[2 * Vb + 1]); - 1 !== bb && (-1 === wb || bb < wb) && (wb = bb)
+           if (bx.count > 1 && !(0, Zx.r)(kx, bx.boxes, 6 * Px)) continue;
+           const xx = (0, Zx.k)(bx.model, bx.position, kx, gx, bx.hI[2 * Px], bx.hI[2 * Px + 1]); - 1 !== xx && (-1 === ax || xx < ax) && (ax = xx)
```

#### 4310. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33776` → after: `L32763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32763) · [Before (L33776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33776)

```diff
-         (0, Vb.F)(Ab, 0, fb, Fb, 0), Fb[3] = Ab[3] * wb, Fb[4] = Ab[4] * wb, Fb[5] = Ab[5] * wb, (0, Vb.H)(Fb, 3, fb, rb, 0), rb[0] += Fb[0], rb[1] += Fb[1], rb[2] += Fb[2];
+         (0, Px.H)(kx, 0, fx, sx, 0), sx[3] = kx[3] * ax, sx[4] = kx[4] * ax, sx[5] = kx[5] * ax, (0, Px.K)(sx, 3, fx, Fx, 0), Fx[0] += sx[0], Fx[1] += sx[1], Fx[2] += sx[2];
```

#### 4311. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33786` → after: `L32773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32773) · [Before (L33786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33786)

```diff
-         const Yb = Qb ? this.flags[bb] | Lb : this.flags[bb] & ~Lb;
+         const Zx = gx ? this.flags[xx] | px : this.flags[xx] & ~px;
```

#### 4312. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33792` → after: `L32779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32779) · [Before (L33792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33792)

```diff
-         for (let Qb = 0; Qb < bb.length; Qb++) 0 !== (bb[Qb] & Hb.h.mesh) && Lb++;
+         for (let gx = 0; gx < xx.length; gx++) 0 !== (xx[gx] & Ux.e.mesh) && px++;
```

#### 4313. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33797` → after: `L32784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32784) · [Before (L33797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33797)

```diff
-   40913: (bb, Lb, Qb) => {
+   40984: (xx, px, gx) => {
```

#### 4314. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33801-L33802` → after: `L32789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32789) · [Before (L33801-L33802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33801-L33802)

```diff
-       k: () => rb,
-       m: () => fb
+       j: () => fx
```

#### 4315. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33804` → after: `L32791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32791) · [Before (L33804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33804)

```diff
-     var Yb = Qb(40907);
+     var Zx = gx(40976);
```

#### 4316. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33822` → after: `L32809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32809) · [Before (L33822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33822)

```diff
-         this.capacity = 0, this.liveCount = 0, this.parent = new Int32Array(0), this.position = new Float64Array(0), this.rotation = new Float64Array(0), this.gF = new Float64Array(0), this.IF = new Float32Array(0), this.flags = new Uint8Array(0), this.billboard = new Uint8Array( … [truncated]
+         this.capacity = 0, this.liveCount = 0, this.parent = new Int32Array(0), this.position = new Float64Array(0), this.rotation = new Float64Array(0), this.os = new Float64Array(0), this.ys = new Float32Array(0), this.flags = new Uint8Array(0), this.billboard = new Uint8Array( … [truncated]
```

#### 4317. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33826` → after: `L32813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32813) · [Before (L33826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33826)

```diff
-         return this.freeCount > 0 ? bb = this.free[--this.freeCount] : (this.rows === this.capacity && this.grow(Math.max(16, 2 * this.capacity)), bb = this.rows++), this.parent[bb] = Lb, this.position.fill(0, 3 * bb, 3 * bb + 3), this.rotation.set(Sb, 4 * bb), this.gF.fill(1, 3  … [truncated]
+         return this.freeCount > 0 ? xx = this.free[--this.freeCount] : (this.rows === this.capacity && this.grow(Math.max(16, 2 * this.capacity)), xx = this.rows++), this.parent[xx] = px, this.position.fill(0, 3 * xx, 3 * xx + 3), this.rotation.set(bx, 4 * xx), this.os.fill(1, 3  … [truncated]
```

#### 4318. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33829` → after: `L32816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32816) · [Before (L33829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33829)

```diff
-         0 !== (this.flags[bb] & Hb.live) && (this.flags[bb] = 0, this.sources[bb] = null, this.enabled[bb] = 0, this.lG[this.disposedCount + this.pendingCount++] = bb, this.orderStale = !0, this.liveCount--)
+         0 !== (this.flags[xx] & Ux.live) && (this.flags[xx] = 0, this.sources[xx] = null, this.enabled[xx] = 0, this.DN[this.disposedCount + this.pendingCount++] = xx, this.orderStale = !0, this.liveCount--)
```

#### 4319. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33832` → after: `L32819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32819) · [Before (L33832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33832)

```diff
-         this.parent[bb] = Lb, this.hG[bb] = 1, this.orderStale = !0
+         this.parent[xx] = px, this.AN[xx] = 1, this.orderStale = !0
```

#### 4320. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33836` → after: `L32823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32823) · [Before (L33836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33836)

```diff
-         this.position[Vb] = Lb, this.position[Vb + 1] = Qb, this.position[Vb + 2] = Yb, this.hG[bb] = 1
+         this.position[Px] = px, this.position[Px + 1] = gx, this.position[Px + 2] = Zx, this.AN[xx] = 1
```

#### 4321. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33840` → after: `L32827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32827) · [Before (L33840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33840)

```diff
-         this.rotation[Hb] = Lb, this.rotation[Hb + 1] = Qb, this.rotation[Hb + 2] = Yb, this.rotation[Hb + 3] = Vb, this.hG[bb] = 1
+         this.rotation[Ux] = px, this.rotation[Ux + 1] = gx, this.rotation[Ux + 2] = Zx, this.rotation[Ux + 3] = Px, this.AN[xx] = 1
```

#### 4322. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33844` → after: `L32831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32831) · [Before (L33844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33844)

```diff
-         Hb[0] = Qb, Hb[1] = Lb, Hb[2] = Vb, (0, Yb.t)(Hb, 0, this.rotation, 4 * bb), this.hG[bb] = 1
+         Ux[0] = gx, Ux[1] = px, Ux[2] = Px, (0, Zx.x)(Ux, 0, this.rotation, 4 * xx), this.AN[xx] = 1
```

#### 4323. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33848` → after: `L32835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32835) · [Before (L33848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33848)

```diff
-         this.gF[Vb] = Lb, this.gF[Vb + 1] = Qb, this.gF[Vb + 2] = Yb, this.hG[bb] = 1
+         this.os[Px] = px, this.os[Px + 1] = gx, this.os[Px + 2] = Zx, this.AN[xx] = 1
```

#### 4324. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33854` → after: `L32841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32841) · [Before (L33854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33854)

```diff
-         this.billboard[bb] = Lb, this.hG[bb] = 1
+         this.billboard[xx] = px, this.AN[xx] = 1
```

#### 4325. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33857` → after: `L32844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32844) · [Before (L33857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33857)

```diff
-         this.setFlag(bb, Hb.infiniteDistance, Lb), this.hG[bb] = 1
+         this.setFlag(xx, Ux.infiniteDistance, px), this.AN[xx] = 1
```

#### 4326. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33863` → after: `L32850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32850) · [Before (L33863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33863)

```diff
-         this.sources[bb] = Lb, this.setFlag(bb, Hb.copied, null !== Lb), this.hG[bb] = 1
+         this.sources[xx] = px, this.setFlag(xx, Ux.copied, null !== px), this.AN[xx] = 1
```

#### 4327. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33868-L33869` → after: `L32855-L32856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32855-L32856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32855-L32856) · [Before (L33868-L33869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33868-L33869)

```diff
-         for (let Vb = 0; Vb < this.disposedCount; Vb++) this.free[this.freeCount++] = this.lG[Vb];
-         this.lG.copyWithin(0, this.disposedCount, this.disposedCount + this.pendingCount), this.disposedCount = this.pendingCount, this.pendingCount = 0, this.orderStale && this.sortParentsFirst(), this.cameraBillboards(Lb);
+         for (let Px = 0; Px < this.disposedCount; Px++) this.free[this.freeCount++] = this.DN[Px];
+         this.DN.copyWithin(0, this.disposedCount, this.disposedCount + this.pendingCount), this.disposedCount = this.pendingCount, this.pendingCount = 0, this.orderStale && this.sortParentsFirst(), this.cameraBillboards(px);
```

#### 4328. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33875` → after: `L32862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32862) · [Before (L33875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33875)

```diff
-           hG: fb,
+           AN: fx,
```

#### 4329. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33888` → after: `L32875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32875) · [Before (L33888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33888)

```diff
-           0 === fb[bb] && !ib && (Xb < 0 || Ab[bb] === mb[Xb]) || (fb[bb] = 0, Xb >= 0 && (Ab[bb] = mb[Xb]), kb ? this.out.set(this.sources[bb]) : this.computeWorld(bb, Xb, Tb, Lb, this.IF, 16 * Xb), this.storeWorld(bb) && mb[bb]++)
+           0 === fx[xx] && !cx && (wx < 0 || kx[xx] === zx[wx]) || (fx[xx] = 0, wx >= 0 && (kx[xx] = zx[wx]), Ix ? this.out.set(this.sources[xx]) : this.computeWorld(xx, wx, lx, px, this.ys, 16 * wx), this.storeWorld(xx) && zx[xx]++)
```

#### 4330. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33892` → after: `L32879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32879) · [Before (L33892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33892)

```diff
-         this.flags[bb] = Qb ? this.flags[bb] | Lb : this.flags[bb] & ~Lb
+         this.flags[xx] = gx ? this.flags[xx] | px : this.flags[xx] & ~px
```

#### 4331. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33895` → after: `L32882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32882) · [Before (L33895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33895)

```diff
-         this.capacity = bb, this.parent = fb(this.parent, bb), this.position = fb(this.position, 3 * bb), this.rotation = fb(this.rotation, 4 * bb), this.gF = fb(this.gF, 3 * bb), this.IF = fb(this.IF, 16 * bb), this.worldBits = new Uint32Array(this.IF.buffer), this.flags = fb(th … [truncated]
+         this.capacity = xx, this.parent = fx(this.parent, xx), this.position = fx(this.position, 3 * xx), this.rotation = fx(this.rotation, 4 * xx), this.os = fx(this.os, 3 * xx), this.ys = fx(this.ys, 16 * xx), this.worldBits = new Uint32Array(this.ys.buffer), this.flags = fx(th … [truncated]
```

#### 4332. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33901` → after: `L32888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32888) · [Before (L33901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33901)

```diff
-           hG: Qb,
+           AN: gx,
```

#### 4333. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33926` → after: `L32913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32913) · [Before (L33926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33926)

```diff
-         Lb.set(bb.viewMatrix), Lb[12] = 0, Lb[13] = 0, Lb[14] = 0, (0, Yb.k)(Lb, 0, Qb), (0, Yb.y)(Qb, this.scale, this.facing, Vb), Hb[0] = 0, (0, Yb.h)(Vb, Hb, 1), Hb[2] = 0, (0, Yb.t)(Hb, 0, Vb, 0), (0, Yb.u)(Vb, this.billboardY)
+         px.set(xx.viewMatrix), px[12] = 0, px[13] = 0, px[14] = 0, (0, Zx.m)(px, 0, gx), (0, Zx.B)(gx, this.scale, this.facing, Px), Ux[0] = 0, (0, Zx.i)(Px, Ux, 1), Ux[2] = 0, (0, Zx.x)(Ux, 0, Px, 0), (0, Zx.z)(Px, this.billboardY)
```

#### 4334. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33932` → after: `L32919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32919) · [Before (L33932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33932)

```diff
-           hG: Sb,
+           AN: bx,
```

#### 4335. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33939` → after: `L32926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32926) · [Before (L33939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33939)

```diff
-           const Lb = this.IF,
+           const px = this.ys,
```

#### 4336. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33946` → after: `L32933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32933) · [Before (L33946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33946)

```diff
-             0 !== (Vb[bb] & Hb.copied) ? this.out.set(this.sources[bb]) : this.computeWorld(bb, Sb, this.billboard[bb], Lb, Ab === mb ? this.IF : Qb, Ab === mb ? 16 * Sb : 0), Qb.set(this.out)
+             0 !== (Px[xx] & Ux.copied) ? this.out.set(this.sources[xx]) : this.computeWorld(xx, bx, this.billboard[xx], px, kx === zx ? this.ys : gx, kx === zx ? 16 * bx : 0), gx.set(this.out)
```

#### 4337. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33959` → after: `L32946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32946) · [Before (L33959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33959)

```diff
-         }(0, Yb.e)(this.gF, Fb, this.rotation, 4 * bb, wb, Xb, Lb < 0 ? mb : Ab), Lb >= 0 && (Qb === Vb.none ? (0, Yb.n)(Ab, rb, fb, mb) : ((0, Yb.B)(rb, fb, this.scale, this.inverse, this.parentPart), (0, Yb.n)(Ab, this.parentPart, 0, mb))), Qb === Vb.all ? this.turn(this.billbo … [truncated]
+         }(0, Zx.e)(this.os, sx, this.rotation, 4 * xx, ax, wx, px < 0 ? zx : kx), px >= 0 && (gx === Px.none ? (0, Zx.s)(kx, Fx, fx, zx) : ((0, Zx.D)(Fx, fx, this.scale, this.inverse, this.parentPart), (0, Zx.s)(kx, this.parentPart, 0, zx))), gx === Px.all ? this.turn(this.billbo … [truncated]
```

#### 4338. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33966` → after: `L32953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32953) · [Before (L33966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33966)

```diff
-         Lb[12] = 0, Lb[13] = 0, Lb[14] = 0, (0, Yb.n)(Lb, bb, 0, Lb), Lb[12] = Qb, Lb[13] = Vb, Lb[14] = Hb
+         px[12] = 0, px[13] = 0, px[14] = 0, (0, Zx.s)(px, xx, 0, px), px[12] = gx, px[13] = Px, px[14] = Ux
```

#### 4339. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33970` → after: `L32957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32957) · [Before (L33970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33970)

```diff
-         (0, Yb.k)(this.out, 0, Lb);
+         (0, Zx.m)(this.out, 0, px);
```

#### 4340. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33984` → after: `L32971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32971) · [Before (L33984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33984)

```diff
-         Fb[0] = -Math.atan2(fb, Math.sqrt(rb * rb + mb * mb)), Fb[1] = -Math.atan2(mb, rb) + Math.PI / 2, (0, Yb.t)(Fb, 0, this.quaternion, 0), (0, Yb.u)(this.quaternion, this.facing), this.turn(this.facing)
+         sx[0] = -Math.atan2(fx, Math.sqrt(Fx * Fx + zx * zx)), sx[1] = -Math.atan2(zx, Fx) + Math.PI / 2, (0, Zx.x)(sx, 0, this.quaternion, 0), (0, Zx.z)(this.quaternion, this.facing), this.turn(this.facing)
```

#### 4341. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33992` → after: `L32979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32979) · [Before (L33992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L33992)

```diff
-           if (Lb[Yb + Vb] !== Qb[Vb]) return this.IF.set(this.out, Yb), !0;
+           if (px[Zx + Px] !== gx[Px]) return this.ys.set(this.out, Zx), !0;
```

#### 4342. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L34002` → after: `L32989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32989) · [Before (L34002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L34002)

```diff
-   40828: (bb, Lb, Qb) => {
+   40853: (xx, px, gx) => {
```

#### 4343. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L34004-L34005` → after: `L32991-L32992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR32991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L32991-L32992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L32991-L32992) · [Before (L34004-L34005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L34004-L34005)

```diff
-       e: () => Vb,
-       i: () => Hb
+       b: () => Px,
+       c: () => Ux
```

#### 4344. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L34018` → after: `L33005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR33005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L33005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L33005) · [Before (L34018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L34018)

```diff
-   41794: (bb, Lb, Qb) => {
+   41839: (xx, px, gx) => {
```

#### 4345. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L34020-L34021` → after: `L33007-L33008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR33007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L33007-L33008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L33007-L33008) · [Before (L34020-L34021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L34020-L34021)

```diff
-       c: () => fb,
-       f: () => Fb
+       b: () => fx,
+       c: () => sx
```

#### 4346. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L34023-L34026` → after: `L33010-L33013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR33010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L33010-L33013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L33010-L33013) · [Before (L34023-L34026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L34023-L34026)

```diff
-     var Yb = Qb(40567),
-       Vb = Qb(773),
-       Hb = Qb(740),
-       Sb = Qb(445);
+     var Zx = gx(40617),
+       Px = gx(792),
+       Ux = gx(748),
+       bx = gx(488);
```

#### 4347. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L34037` → after: `L33024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR33024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L33024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L33024) · [Before (L34037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L34037)

```diff
-           ...Object.fromEntries(Sb.Sc.map((Lb => [`Invisible ${Lb} Light`, {
+           ...Object.fromEntries(bx._c.map((px => [`Invisible ${px} Light`, {
```

#### 4348. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L34039` → after: `L33026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR33026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L33026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L33026) · [Before (L34039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L34039)

```diff
-             altNames: [`${Lb} Light Block`]
+             altNames: [`${px} Light Block`]
```

#### 4349. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L34047` → after: `L33034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR33034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L33034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L33034) · [Before (L34047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L34047)

```diff
-       fb = ["Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Dry Grass Block", "Sand", "Red Sand", "Ash", "Clay", "Snow", "Ice", "Maple Log", "Ancient Maple Log", "Maple Wood Planks", "Stone", "Messy Stone", "Smooth Stone", "Diorite", "Smooth Diorite", "Andesite" … [truncated]
+       fx = ["Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Dry Grass Block", "Sand", "Red Sand", "Ash", "Clay", "Snow", "Ice", "Maple Log", "Ancient Maple Log", "Maple Wood Planks", "Stone", "Messy Stone", "Smooth Stone", "Diorite", "Smooth Diorite", "Andesite" … [truncated]
```

#### 4350. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35354` → after: `L34341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34341) · [Before (L35354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35354)

```diff
-       ...Object.fromEntries(Vb.y.map((bb => [bb, {
+       ...Object.fromEntries(Px.p.map((xx => [xx, {
```

#### 4351. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35453` → after: `L34440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34440) · [Before (L35453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35453)

```diff
-       return Object.fromEntries(Hb.v.map((bb => [(0, Sb.jc)(bb), Gb(bb, [`Mob ${bb} Spawn Egg`])])))
+       return Object.fromEntries(Ux.t.map((xx => [(0, bx.lc)(xx), Nx(xx, [`Mob ${xx} Spawn Egg`])])))
```

#### 4352. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35457` → after: `L34444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34444) · [Before (L35457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35457)

```diff
-       return Object.fromEntries(Hb.v.map((bb => [(0, Sb.lc)(bb), Gb(bb, [`${bb} Mob Spawner Block`])])))
+       return Object.fromEntries(Ux.t.map((xx => [(0, bx.pc)(xx), Nx(xx, [`${xx} Mob Spawner Block`])])))
```

#### 4353. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35461` → after: `L34448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34448) · [Before (L35461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35461)

```diff
-       const Qb = Hb.m.includes(bb);
+       const gx = Ux.h.includes(xx);
```

#### 4354. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35465` → after: `L34452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34452) · [Before (L35465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35465)

```diff
-         isDisabled: Qb ? mb : void 0
+         isDisabled: gx ? zx : void 0
```

#### 4355. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35469` → after: `L34456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34456) · [Before (L35469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35469)

```diff
-   41586: (bb, Lb, Qb) => {
+   41620: (xx, px, gx) => {
```

#### 4356. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35472` → after: `L34459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34459) · [Before (L35472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35472)

```diff
-       f: () => kb,
+       d: () => Ix,
```

#### 4357. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35474` → after: `L34461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34461) · [Before (L35474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35474)

```diff
-       i: () => lb
+       l: () => dx
```

#### 4358. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35476-L35477` → after: `L34463-L34464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34463-L34464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34463-L34464) · [Before (L35476-L35477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35476-L35477)

```diff
-     var Yb = Qb(734),
-       Vb = Qb(745);
+     var Zx = gx(742),
+       Px = gx(757);
```

#### 4359. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35563` → after: `L34550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34550) · [Before (L35563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35563)

```diff
-         const Vb = null !== (Yb = null === Lb || void 0 === Lb ? void 0 : Lb.rootName) && void 0 !== Yb ? Yb : bb.substring(0, Qb);
+         const Px = null !== (Zx = null === px || void 0 === px ? void 0 : px.rootName) && void 0 !== Zx ? Zx : xx.substring(0, gx);
```

#### 4360. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35565-L35566` → after: `L34552-L34553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34552-L34553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34552-L34553) · [Before (L35565-L35566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35565-L35566)

```diff
-           const Yb = Lb ? Lb.metaStr ? `|${Lb.metaStr}` : "" : bb.substring(Qb);
-           return `${Sb[Vb]}${Yb}`
+           const Zx = px ? px.metaStr ? `|${px.metaStr}` : "" : xx.substring(gx);
+           return `${bx[Px]}${Zx}`
```

#### 4361. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35580-L35584` → after: `L34567-L34571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34567-L34571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34567-L34571) · [Before (L35580-L35584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35580-L35584)

```diff
-     var Fb = Qb(40555),
-       wb = Qb(41595),
-       Xb = Qb(40338),
-       Gb = Qb(901),
-       Tb = Qb(41402);
+     var sx = gx(40602),
+       ax = gx(41626),
+       wx = gx(40357),
+       Nx = gx(909),
+       lx = gx(41422);
```

#### 4362. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35591` → after: `L34578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34578) · [Before (L35591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35591)

```diff
-       return (0, wb.d)(Fb.n[bb], Lb)
+       return (0, ax.d)(sx.j[xx], px)
```

#### 4363. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35595` → after: `L34582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34582) · [Before (L35595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35595)

```diff
-         this.gw = void 0, this.state = void 0, this.numSlots = void 0, this.items = void 0, this._selectedSlotI = 0, this.temporaryClone = null, this.updatesHeld = !1, this.heldUpdate = null, this.gw = bb, this.state = Lb, this.numSlots = Qb, this.items = new Array(this.numSlots) … [truncated]
+         this.Va = void 0, this.state = void 0, this.numSlots = void 0, this.items = void 0, this._selectedSlotI = 0, this.temporaryClone = null, this.updatesHeld = !1, this.heldUpdate = null, this.Va = xx, this.state = px, this.numSlots = gx, this.items = new Array(this.numSlots) … [truncated]
```

#### 4364. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35610` → after: `L34597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34597) · [Before (L35610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35610)

```diff
-               name: null !== (Yb = Fb.n[bb]) && void 0 !== Yb && Yb.keepMetaInChest ? bb : this.gw.bloxd.getMetaInfo(bb).rootName,
+               name: null !== (Zx = sx.j[xx]) && void 0 !== Zx && Zx.keepMetaInChest ? xx : this.Va.bloxd.getMetaInfo(xx).rootName,
```

#### 4365. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35615` → after: `L34602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34602) · [Before (L35615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35615)

```diff
-         return (0, Vb.C)(Qb)
+         return (0, Px.I)(gx)
```

#### 4366. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35621` → after: `L34608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34608) · [Before (L35621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35621)

```diff
-           Vb = Qb ? fb : mb,
+           Px = gx ? fx : zx,
```

#### 4367. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35630-L35631` → after: `L34617-L34618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34617-L34618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34617-L34618) · [Before (L35630-L35631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35630-L35631)

```diff
-           bb.name = Vb(bb.name, null === (Sb = this.gw.bloxd.XF.metadatas[bb.name]) || void 0 === Sb ? void 0 : Sb.meta);
-           if (Ab(bb, void 0 !== this.gw.bloxd.XF.metadatas[bb.name] && this.gw.bloxd.getItemTypeObj(bb.name).stackable), !this.checkItem(bb)) {
+           xx.name = Px(xx.name, null === (bx = this.Va.bloxd.ks.metadatas[xx.name]) || void 0 === bx ? void 0 : bx.meta);
+           if (kx(xx, void 0 !== this.Va.bloxd.ks.metadatas[xx.name] && this.Va.bloxd.getItemTypeObj(xx.name).stackable), !this.checkItem(xx)) {
```

#### 4368. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35643` → after: `L34630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34630) · [Before (L35643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35643)

```diff
-             typeObj: this.gw.bloxd.getItemTypeObj(Lb)
+             typeObj: this.Va.bloxd.getItemTypeObj(px)
```

#### 4369. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35653` → after: `L34640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34640) · [Before (L35653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35653)

```diff
-           inventory: new ab(this.gw, Nb(this.state.n_, null), 0),
+           inventory: new vx(this.Va, Yx(this.state.WG, null), 0),
```

#### 4370. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35656` → after: `L34643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34643) · [Before (L35656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35656)

```diff
-         bb.gw = this.gw, bb.state.n_ = this.state.n_, bb.numSlots = this.numSlots, bb._selectedSlotI = this._selectedSlotI, bb.items.length = this.items.length, Lb.length > this.items.length && (Lb.length = this.items.length);
+         xx.Va = this.Va, xx.state.WG = this.state.WG, xx.numSlots = this.numSlots, xx._selectedSlotI = this._selectedSlotI, xx.items.length = this.items.length, px.length > this.items.length && (px.length = this.items.length);
```

#### 4371. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35670` → after: `L34657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34657) · [Before (L35670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35670)

```diff
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yb.b.length;
+         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zx.d.length;
```

#### 4372. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35677-L35678` → after: `L34664-L34665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34664-L34665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34664-L34665) · [Before (L35677-L35678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35677-L35678)

```diff
-           if (bb.typeObj.stackable && (0 === bb.amount || null === bb.amount)) return console.error(new Error(`Stackable object ${bb.name} is being picked up with amount ${bb.amount}. Nothing will be added to inventory.`).stack), Qb;
-           if (bb.amount < 0) return console.error(new Error(`Found item with amount less than 0 ${bb.name} ${bb.amount}`).stack), Qb
+           if (xx.typeObj.stackable && (0 === xx.amount || null === xx.amount)) return console.error(new Error(`Stackable object ${xx.name} is being picked up with amount ${xx.amount}. Nothing will be added to inventory.`).stack), gx;
+           if (xx.amount < 0) return console.error(new Error(`Found item with amount less than 0 ${xx.name} ${xx.amount}`).stack), gx
```

#### 4373. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35687-L35688` → after: `L34674-L34675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34674-L34675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34674-L34675) · [Before (L35687-L35688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35687-L35688)

```diff
-             if (Lb && (0, Xb.d)(Lb, bb)) {
-               if (Lb.amount <= 0 || null === Lb.amount) return console.error(new Error(`Found item with different amount type to current item ${bb.name} ${Lb.name} ${bb.amount} ${Lb.amount}`).stack), Qb;
+             if (px && (0, wx.c)(px, xx)) {
+               if (px.amount <= 0 || null === px.amount) return console.error(new Error(`Found item with different amount type to current item ${xx.name} ${px.name} ${xx.amount} ${px.amount}`).stack), gx;
```

#### 4374. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35727` → after: `L34714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34714) · [Before (L35727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35727)

```diff
-         return null !== this.items[bb] && (null === this.items[bb].amount ? this.items[bb] = null : (this.items[bb].amount <= 0 && console.error(new Error(`Found item with amount less than or equal to zero ${this.items[bb].name} ${this.items[bb].amount}`)), this.items[bb].amount  … [truncated]
+         return null !== this.items[xx] && (null === this.items[xx].amount ? this.items[xx] = null : (this.items[xx].amount <= 0 && console.error(new Error(`Found item with amount less than or equal to zero ${this.items[xx].name} ${this.items[xx].amount}`)), this.items[xx].amount  … [truncated]
```

#### 4375. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35756` → after: `L34743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34743) · [Before (L35756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35756)

```diff
-           const Vb = this.gw.bloxd.getItemTypeObj(Lb);
+           const Px = this.Va.bloxd.getItemTypeObj(px);
```

#### 4376. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35768` → after: `L34755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34755) · [Before (L35768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35768)

```diff
-         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Yb.b.length;
+         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zx.d.length;
```

#### 4377. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35772` → after: `L34759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34759) · [Before (L35772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35772)

```diff
-         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Yb.b.length,
+         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zx.d.length,
```

#### 4378. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35778` → after: `L34765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34765) · [Before (L35778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35778)

```diff
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.items.length - Yb.b.length;
+         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.items.length - Zx.d.length;
```

#### 4379. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35796` → after: `L34783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34783) · [Before (L35796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35796)

```diff
-         this.state.selectedItem = this.items[this._selectedSlotI], Yb && (this.updatesHeld ? this.heldUpdate = this.heldUpdate || bb : null === (Lb = (Qb = this.state).onInventoryUpdate) || void 0 === Lb || Lb.call(Qb, bb))
+         this.state.selectedItem = this.items[this._selectedSlotI], Zx && (this.updatesHeld ? this.heldUpdate = this.heldUpdate || xx : null === (px = (gx = this.state).onInventoryUpdate) || void 0 === px || px.call(gx, xx))
```

#### 4380. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35821` → after: `L34808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34808) · [Before (L35821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35821)

```diff
-               console.error(new Error(`Found item ${Qb.name} with amount ${Qb.amount}`).stack);
+               console.error(new Error(`Found item ${gx.name} with amount ${gx.amount}`).stack);
```

#### 4381. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35834` → after: `L34821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34821) · [Before (L35834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35834)

```diff
-         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Yb.b.length,
+         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zx.d.length,
```

#### 4382. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35842-L35844` → after: `L34829-L34831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34829-L34831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34829-L34831) · [Before (L35842-L35844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35842-L35844)

```diff
-         if (!this.gw.bloxd.XF.metadatas[bb.name]) return console.warn(new Error(`Checked item with unknown/outdated name ${bb.name}`).stack), !1;
-         const Lb = this.gw.bloxd.getItemTypeObj(bb.name);
-         return Lb.stackable && null === bb.amount ? (console.error(new Error(`Checked stackable item ${bb.name} with null amount`).stack), !1) : Lb.stackable || null === bb.amount ? Lb.stackable && bb.amount <= 0 ? (console.error(new Error(`Checked stackable item ${bb.name} with  … [truncated]
+         if (!this.Va.bloxd.ks.metadatas[xx.name]) return console.warn(new Error(`Checked item with unknown/outdated name ${xx.name}`).stack), !1;
+         const px = this.Va.bloxd.getItemTypeObj(xx.name);
+         return px.stackable && null === xx.amount ? (console.error(new Error(`Checked stackable item ${xx.name} with null amount`).stack), !1) : px.stackable || null === xx.amount ? px.stackable && xx.amount <= 0 ? (console.error(new Error(`Checked stackable item ${xx.name} with  … [truncated]
```

#### 4383. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35851` → after: `L34838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34838) · [Before (L35851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35851)

```diff
-         Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Vb.k;
+         Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Px.o;
```

#### 4384. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35859` → after: `L34846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34846) · [Before (L35859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35859)

```diff
-         n_: bb,
+         WG: xx,
```

#### 4385. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35867` → after: `L34854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34854) · [Before (L35867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35867)

```diff
-   41789: (bb, Lb, Qb) => {
+   41831: (xx, px, gx) => {
```

#### 4386. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35869` → after: `L34856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34856) · [Before (L35869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35869)

```diff
-       c: () => Ab
+       e: () => kx
```

#### 4387. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35871-L35877` → after: `L34858-L34864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34858-L34864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34858-L34864) · [Before (L35871-L35877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35871-L35877)

```diff
-     var Yb = Qb(734),
-       Vb = Qb(901),
-       Hb = Qb(41794),
-       Sb = Qb(745),
-       rb = Qb(41586),
-       fb = Qb(40338),
-       mb = Qb(445);
+     var Zx = gx(742),
+       Px = gx(909),
+       Ux = gx(41839),
+       bx = gx(757),
+       Fx = gx(41620),
+       fx = gx(40357),
+       zx = gx(488);
```

#### 4388. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35880` → after: `L34867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34867) · [Before (L35880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35880)

```diff
-         this.callbacks = Qb, this.gw = void 0, this.playerInventory = void 0, this.Ab = null, this.Fb = null, this.wb = null, this.inCreative = !1, this.chestsWithUpdatesHeld = null, this.gw = bb, this.playerInventory = Lb
+         this.callbacks = gx, this.Va = void 0, this.playerInventory = void 0, this.lx = null, this.Ix = null, this.vx = null, this.inCreative = !1, this.chestsWithUpdatesHeld = null, this.Va = xx, this.playerInventory = px
```

#### 4389. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35883-L35884` → after: `L34870-L34871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34870-L34871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34870-L34871) · [Before (L35883-L35884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35883-L35884)

```diff
-         let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Sb.k;
-         this.loadOpenChestFromStr(bb, Vb), this.chestOpenedWithExistingInventory(this.Ab, Lb, Qb, Yb)
+         let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : bx.o;
+         this.loadOpenChestFromStr(xx, Px), this.chestOpenedWithExistingInventory(this.lx, px, gx, Zx)
```

#### 4390. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35887` → after: `L34874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34874) · [Before (L35887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35887)

```diff
-         this.Ab = bb, this.Fb = Lb, this.wb = Qb, this.holdChestUpdates()
+         this.lx = xx, this.Ix = px, this.vx = gx, this.holdChestUpdates()
```

#### 4391. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35890` → after: `L34877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34877) · [Before (L35890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35890)

```diff
-         this.Ab = null, this.Fb = null, this.wb = null
+         this.lx = null, this.Ix = null, this.vx = null
```

#### 4392. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35893` → after: `L34880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34880) · [Before (L35893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35893)

```diff
-         this.playerInventory.loadFromString(Vb), this.Ab ? this.Ab.loadFromString(bb) : this.chestOpened(bb, Lb, Qb, null, Yb)
+         this.playerInventory.loadFromString(Px), this.lx ? this.lx.loadFromString(xx) : this.chestOpened(xx, px, gx, null, Zx)
```

#### 4393. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35896` → after: `L34883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34883) · [Before (L35896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35896)

```diff
-         return !(bb >= this.playerInventory.numSlots && !this.Ab && !this.inCreative) && (bb < this.playerInventory.numSlots ? this.playerInventory.removeItem(bb, Lb) : this.Ab ? this.Ab.removeItem(bb - this.playerInventory.numSlots, Lb) : (console.assert(this.inCreative, "Must b … [truncated]
+         return !(xx >= this.playerInventory.numSlots && !this.lx && !this.inCreative) && (xx < this.playerInventory.numSlots ? this.playerInventory.removeItem(xx, px) : this.lx ? this.lx.removeItem(xx - this.playerInventory.numSlots, px) : (console.assert(this.inCreative, "Must b … [truncated]
```

#### 4394. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35899` → after: `L34886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34886) · [Before (L35899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35899)

```diff
-         if (!this.Ab && !this.inCreative && (bb >= this.playerInventory.numSlots || Lb >= this.playerInventory.numSlots)) return !1;
+         if (!this.lx && !this.inCreative && (xx >= this.playerInventory.numSlots || px >= this.playerInventory.numSlots)) return !1;
```

#### 4395. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35904` → after: `L34891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34891) · [Before (L35904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35904)

```diff
-         if (rb && Yb && (0, mb.Kb)(Yb.name) !== rb || Sb && Hb && (0, mb.Kb)(Hb.name) !== Sb) return !1;
+         if (Fx && Zx && (0, zx.Ib)(Zx.name) !== Fx || bx && Ux && (0, zx.Ib)(Ux.name) !== bx) return !1;
```

#### 4396. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35906-L35907` → after: `L34893-L34894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34893-L34894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34893-L34894) · [Before (L35906-L35907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35906-L35907)

```diff
-           if ("Name Tag" === Yb.name && Yb.attributes.customAttributes.text && null === Hb.amount && !Vb.f.nonRenameableItems.includes(Hb.name)) return this.gw.bloxd.renameItem(Hb, Yb, Qb), this.setItemAtIdx(bb, Hb), this.removeItem(Lb, 1), this.update(), !0;
-           if ("Name Tag" === Hb.name && Hb.attributes.customAttributes.text && null === Yb.amount && !Vb.f.nonRenameableItems.includes(Yb.name)) return this.gw.bloxd.renameItem(Yb, Hb, Qb), this.setItemAtIdx(Lb, Yb), this.removeItem(bb, 1), this.update(), !0
+           if ("Name Tag" === Zx.name && Zx.attributes.customAttributes.text && null === Ux.amount && !Px.f.nonRenameableItems.includes(Ux.name)) return this.Va.bloxd.renameItem(Ux, Zx, gx), this.setItemAtIdx(xx, Ux), this.removeItem(px, 1), this.update(), !0;
+           if ("Name Tag" === Ux.name && Ux.attributes.customAttributes.text && null === Zx.amount && !Px.f.nonRenameableItems.includes(Zx.name)) return this.Va.bloxd.renameItem(Zx, Ux, gx), this.setItemAtIdx(px, Zx), this.removeItem(xx, 1), this.update(), !0
```

#### 4397. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35912` → after: `L34899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34899) · [Before (L35912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35912)

```diff
-         return this.inCreative && !this.Ab && bb >= this.playerInventory.numSlots
+         return this.inCreative && !this.lx && xx >= this.playerInventory.numSlots
```

#### 4398. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35915` → after: `L34902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34902) · [Before (L35915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35915)

```diff
-         if (!this.Ab && !this.inCreative && (bb >= this.playerInventory.numSlots || Lb >= this.playerInventory.numSlots)) return !1;
+         if (!this.lx && !this.inCreative && (xx >= this.playerInventory.numSlots || px >= this.playerInventory.numSlots)) return !1;
```

#### 4399. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35920` → after: `L34907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34907) · [Before (L35920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35920)

```diff
-         if (Hb && (!(0, fb.d)(Yb, Hb) || Hb.amount + Qb > Vb.f.maxItemStackSize)) return !1;
+         if (Ux && (!(0, fx.c)(Zx, Ux) || Ux.amount + gx > Px.f.maxItemStackSize)) return !1;
```

#### 4400. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35922` → after: `L34909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34909) · [Before (L35922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35922)

```diff
-         if (Yb.amount <= 0) return console.error(new Error(`movePosWithAmt found item ${Yb.name} with amount ${Yb.amount}`).stack), !1;
+         if (Zx.amount <= 0) return console.error(new Error(`movePosWithAmt found item ${Zx.name} with amount ${Zx.amount}`).stack), !1;
```

#### 4401. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35925-L35926` → after: `L34912-L34913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34912-L34913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34912-L34913) · [Before (L35925-L35926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35925-L35926)

```diff
-         if (Sb && (0, mb.Kb)(Yb.name) !== Sb) return !1;
-         const Fb = (0, rb.f)(Yb.attributes);
+         if (bx && (0, zx.Ib)(Zx.name) !== bx) return !1;
+         const sx = (0, Fx.d)(Zx.attributes);
```

#### 4402. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35938` → after: `L34925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34925) · [Before (L35938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35938)

```diff
-         if (null !== Sb.amount && Sb.amount <= 0) return console.error(new Error(`moveItemIntoIdxs found item ${Sb.name} with amount ${Sb.amount}`).stack), Hb;
+         if (null !== bx.amount && bx.amount <= 0) return console.error(new Error(`moveItemIntoIdxs found item ${bx.name} with amount ${bx.amount}`).stack), Ux;
```

#### 4403. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35946` → after: `L34933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34933) · [Before (L35946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35946)

```diff
-             if (bb && (0, fb.d)(bb, Sb)) {
+             if (xx && (0, fx.c)(xx, bx)) {
```

#### 4404. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35948` → after: `L34935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34935) · [Before (L35948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35948)

```diff
-                 console.error(new Error(`moveItemIntoIdxs found item ${bb.name} with amount ${bb.amount}`).stack);
+                 console.error(new Error(`moveItemIntoIdxs found item ${xx.name} with amount ${xx.amount}`).stack);
```

#### 4405. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35952` → after: `L34939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34939) · [Before (L35952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35952)

```diff
-               if (bb.amount + Ab <= Vb.f.maxItemStackSize) return bb.amount += Ab, Sb.amount -= Ab, Sb.amount <= 0 && (this.setItemAtIdx(Qb, null), Sb.amount < 0 && !(this.inCreative && !this.Ab && Qb >= this.playerInventory.numSlots) && console.error(new Error("Moved too much it … [truncated]
+               if (xx.amount + kx <= Px.f.maxItemStackSize) return xx.amount += kx, bx.amount -= kx, bx.amount <= 0 && (this.setItemAtIdx(gx, null), bx.amount < 0 && !(this.inCreative && !this.lx && gx >= this.playerInventory.numSlots) && console.error(new Error("Moved too much it … [truncated]
```

#### 4406. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35969-L35970` → after: `L34956-L34957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34956-L34957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34956-L34957) · [Before (L35969-L35970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35969-L35970)

```diff
-             attributes: (0, rb.f)(Sb.attributes)
-           }), Sb.amount -= Ab, Sb.amount <= 0 && (this.setItemAtIdx(Qb, null), Sb.amount < 0 && !(this.inCreative && !this.Ab && Qb >= this.playerInventory.numSlots) && console.error(new Error(`Moved too much item: tried to move ${Ab} ${Sb.name} from slot ${Qb} that had ${bb} ${S … [truncated]
+             attributes: (0, Fx.d)(bx.attributes)
+           }), bx.amount -= kx, bx.amount <= 0 && (this.setItemAtIdx(gx, null), bx.amount < 0 && !(this.inCreative && !this.lx && gx >= this.playerInventory.numSlots) && console.error(new Error(`Moved too much item: tried to move ${kx} ${bx.name} from slot ${gx} that had ${xx} ${b … [truncated]
```

#### 4407. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35975` → after: `L34962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34962) · [Before (L35975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35975)

```diff
-         return this.update(), null === mb ? Hb : {
+         return this.update(), null === zx ? Ux : {
```

#### 4408. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35981` → after: `L34968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34968) · [Before (L35981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35981)

```diff
-         const Qb = this.playerInventory.numSlots + (this.Ab ? this.Ab.numSlots : 0);
+         const gx = this.playerInventory.numSlots + (this.lx ? this.lx.numSlots : 0);
```

#### 4409. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35988` → after: `L34975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34975) · [Before (L35988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35988)

```diff
-           if (this.Ab) this.Ab.setItemSlot(bb - this.playerInventory.numSlots, Lb, Qb, Vb);
+           if (this.lx) this.lx.setItemSlot(xx - this.playerInventory.numSlots, px, gx, Px);
```

#### 4410. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35990-L35992` → after: `L34977-L34979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34977-L34979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34977-L34979) · [Before (L35990-L35992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35990-L35992)

```diff
-         } else if (bb >= this.playerInventory.numSlots - Yb.b.length) {
-           const Hb = bb - this.playerInventory.numSlots + Yb.b.length;
-           if ("Air" !== Lb && (0, mb.Kb)(Lb) !== Yb.b[Hb]) throw new Error(`Attempting to put invalid item ${Lb} ${Qb} ${Vb} \t\t\t\t\tinto armour inven slot idx ${bb}`);
+         } else if (xx >= this.playerInventory.numSlots - Zx.d.length) {
+           const Ux = xx - this.playerInventory.numSlots + Zx.d.length;
+           if ("Air" !== px && (0, zx.Ib)(px) !== Zx.d[Ux]) throw new Error(`Attempting to put invalid item ${px} ${gx} ${Px} \t\t\t\t\tinto armour inven slot idx ${xx}`);
```

#### 4411. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L35998-L35999` → after: `L34985-L34986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34985-L34986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34985-L34986) · [Before (L35998-L35999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L35998-L35999)

```diff
-         if (Lb && null !== Lb.amount && (Lb.amount < 0 || Lb.amount > Vb.f.maxItemStackSize) && (console.error(new Error(`Tried to setItemAtIdx ${bb} with invalid amount ${Lb.amount}. Slot will be set to null instead`).stack), Lb = null), bb >= this.playerInventory.numSlots) {
-           if (this.Ab) this.Ab.items[bb - this.playerInventory.numSlots] = Lb;
+         if (px && null !== px.amount && (px.amount < 0 || px.amount > Px.f.maxItemStackSize) && (console.error(new Error(`Tried to setItemAtIdx ${xx} with invalid amount ${px.amount}. Slot will be set to null instead`).stack), px = null), xx >= this.playerInventory.numSlots) {
+           if (this.lx) this.lx.items[xx - this.playerInventory.numSlots] = px;
```

#### 4412. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36001-L36002` → after: `L34988-L34989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34988-L34989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34988-L34989) · [Before (L36001-L36002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36001-L36002)

```diff
-         } else if (bb >= this.playerInventory.numSlots - Yb.b.length) {
-           const Vb = bb - this.playerInventory.numSlots + Yb.b.length;
+         } else if (xx >= this.playerInventory.numSlots - Zx.d.length) {
+           const Px = xx - this.playerInventory.numSlots + Zx.d.length;
```

#### 4413. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36004` → after: `L34991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34991) · [Before (L36004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36004)

```diff
-           if (Lb && (0, mb.Kb)(Lb.name) !== Yb.b[Vb]) throw new Error(`Attempting to put invalid item ${null===(Qb=Lb)||void 0===Qb?void 0:Qb.name} ${null===(Hb=Lb)||void 0===Hb?void 0:Hb.amount} ${JSON.stringify(null!==(Sb=null===(rb=Lb)||void 0===rb?void 0:rb.attributes)&&void  … [truncated]
+           if (px && (0, zx.Ib)(px.name) !== Zx.d[Px]) throw new Error(`Attempting to put invalid item ${null===(gx=px)||void 0===gx?void 0:gx.name} ${null===(Ux=px)||void 0===Ux?void 0:Ux.amount} ${JSON.stringify(null!==(bx=null===(Fx=px)||void 0===Fx?void 0:Fx.attributes)&&void  … [truncated]
```

#### 4414. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36010` → after: `L34997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34997) · [Before (L36010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36010)

```diff
-           if (this.Ab) return this.Ab.items[bb - this.playerInventory.numSlots];
+           if (this.lx) return this.lx.items[xx - this.playerInventory.numSlots];
```

#### 4415. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36012-L36014` → after: `L34999-L35001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR34999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L34999-L35001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L34999-L35001) · [Before (L36012-L36014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36012-L36014)

```diff
-             const Lb = Hb.c[bb - this.playerInventory.numSlots],
-               Qb = this.gw.bloxd.getItemTypeObj(Lb);
-             if (!Qb) throw new Error(`item ${Lb} defined in creativeItems but not elsewhere`);
+             const px = Ux.b[xx - this.playerInventory.numSlots],
+               gx = this.Va.bloxd.getItemTypeObj(px);
+             if (!gx) throw new Error(`item ${px} defined in creativeItems but not elsewhere`);
```

#### 4416. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36022` → after: `L35009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35009) · [Before (L36022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36022)

```diff
-           return this.gw.NT(`Attempting to get item in high idx ${bb} when not in chest or creative`, new Error(`Attempting to get item in high idx ${bb} when not in chest or creative`)), null
+           return this.Va.Dl(`Attempting to get item in high idx ${xx} when not in chest or creative`, new Error(`Attempting to get item in high idx ${xx} when not in chest or creative`)), null
```

#### 4417. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36027-L36028` → after: `L35014-L35015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35014-L35015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35014-L35015) · [Before (L36027-L36028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36027-L36028)

```diff
-         const Lb = bb - Sb.t + Yb.b.length;
-         return Lb < 0 || Lb >= Yb.b.length ? null : Yb.b[Lb]
+         const px = xx - bx.w + Zx.d.length;
+         return px < 0 || px >= Zx.d.length ? null : Zx.d[px]
```

#### 4418. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36032` → after: `L35019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35019) · [Before (L36032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36032)

```diff
-         this.playerInventory.update(!0), null === (bb = this.Ab) || void 0 === bb || bb.update(!0)
+         this.playerInventory.update(!0), null === (xx = this.lx) || void 0 === xx || xx.update(!0)
```

#### 4419. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36045` → after: `L35032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35032) · [Before (L36045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36045)

```diff
-         this.Ab && this.chestsWithUpdatesHeld && !this.chestsWithUpdatesHeld.has(this.Ab) && (this.Ab.holdUpdates(), this.chestsWithUpdatesHeld.add(this.Ab))
+         this.lx && this.chestsWithUpdatesHeld && !this.chestsWithUpdatesHeld.has(this.lx) && (this.lx.holdUpdates(), this.chestsWithUpdatesHeld.add(this.lx))
```

#### 4420. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36049-L36053` → after: `L35036-L35040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35036-L35040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35036-L35040) · [Before (L36049-L36053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36049-L36053)

```diff
-           mb: this.playerInventory.stringify(),
-           Ab: this.Ab ? this.Ab.stringify() : null,
-           Fb: this.Fb,
-           wb: JSON.stringify(this.wb),
-           Xb: this.Ab ? this.Ab.numSlots : null
+           Nx: this.playerInventory.stringify(),
+           lx: this.lx ? this.lx.stringify() : null,
+           Ix: this.Ix,
+           vx: JSON.stringify(this.vx),
+           Yx: this.lx ? this.lx.numSlots : null
```

#### 4421. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36058-L36062` → after: `L35045-L35049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35045-L35049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35045-L35049) · [Before (L36058-L36062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36058-L36062)

```diff
-           mb: Lb,
-           Ab: Qb,
-           Fb: Yb,
-           wb: Vb,
-           Xb: Hb
+           Nx: px,
+           lx: gx,
+           Ix: Zx,
+           vx: Px,
+           Yx: Ux
```

#### 4422. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36064` → after: `L35051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35051) · [Before (L36064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36064)

```diff
-         this.playerInventory.loadFromString(Lb), Qb ? (this.loadOpenChestFromStr(Qb, null !== Hb && void 0 !== Hb ? Hb : Sb.k), this.Fb = Yb || null, this.wb = JSON.parse(Vb) || null) : (this.Ab = null, this.Fb = null, this.wb = null)
+         this.playerInventory.loadFromString(px), gx ? (this.loadOpenChestFromStr(gx, null !== Ux && void 0 !== Ux ? Ux : bx.o), this.Ix = Zx || null, this.vx = JSON.parse(Px) || null) : (this.lx = null, this.Ix = null, this.vx = null)
```

#### 4423. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36067-L36068` → after: `L35054-L35055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35054-L35055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35054-L35055) · [Before (L36067-L36068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36067-L36068)

```diff
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sb.k;
-         return this.Ab = (0, rb.i)(this.gw, this.playerInventory.state.n_, (bb => {
+         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bx.o;
+         return this.lx = (0, Fx.l)(this.Va, this.playerInventory.state.WG, (xx => {
```

#### 4424. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36071` → after: `L35058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35058) · [Before (L36071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36071)

```diff
-         }), Lb), this.holdChestUpdates(), this.Ab.loadFromString(bb), this.Ab
+         }), px), this.holdChestUpdates(), this.lx.loadFromString(xx), this.lx
```

#### 4425. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36075` → after: `L35062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35062) · [Before (L36075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36075)

```diff
-   40343: (bb, Lb, Qb) => {
+   40359: (xx, px, gx) => {
```

#### 4426. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36079` → after: `L35066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35066) · [Before (L36079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36079)

```diff
-     var Yb = Qb(134);
+     var Zx = gx(142);
```

#### 4427. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36083` → after: `L35070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35070) · [Before (L36083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36083)

```diff
-       return (0, Yb.b)(Vb, bb)
+       return (0, Zx.d)(Px, xx)
```

#### 4428. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36086` → after: `L35073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35073) · [Before (L36086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36086)

```diff
-   42058: (bb, Lb, Qb) => {
+   42102: (xx, px, gx) => {
```

#### 4429. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36089-L36091` → after: `L35076-L35078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35076-L35078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35076-L35078) · [Before (L36089-L36091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36089-L36091)

```diff
-       i: () => Gb,
-       m: () => Xb,
-       p: () => Ab,
+       h: () => Nx,
+       l: () => wx,
+       n: () => kx,
```

#### 4430. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36093-L36094` → after: `L35080-L35081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35080-L35081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35080-L35081) · [Before (L36093-L36094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36093-L36094)

```diff
-       s: () => Fb,
-       v: () => Sb
+       u: () => sx,
+       w: () => bx
```

#### 4431. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36096-L36098` → after: `L35083-L35085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35083-L35085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35083-L35085) · [Before (L36096-L36098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36096-L36098)

```diff
-     var Yb = Qb(2364),
-       Vb = Qb(5270),
-       Hb = Qb(2891);
+     var Zx = gx(2355),
+       Px = gx(5242),
+       Ux = gx(2935);
```

#### 4432. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36101` → after: `L35088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35088) · [Before (L36101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36101)

```diff
-       fb = (0, Yb.i)(20),
+       fx = (0, Zx.k)(20),
```

#### 4433. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36107-L36111` → after: `L35094-L35098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35094-L35098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35094-L35098) · [Before (L36107-L36111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36107-L36111)

```diff
-       Ab = (0, Yb.i)(40),
-       Fb = (0, Yb.i)(0),
-       wb = (0, Yb.i)(20),
-       Xb = (0, Yb.i)(35),
-       Gb = (0, Yb.i)(40),
+       kx = (0, Zx.k)(40),
+       sx = (0, Zx.k)(0),
+       ax = (0, Zx.k)(20),
+       wx = (0, Zx.k)(35),
+       Nx = (0, Zx.k)(40),
```

#### 4434. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36114-L36115` → after: `L35101-L35102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35101-L35102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35101-L35102) · [Before (L36114-L36115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36114-L36115)

```diff
-         numTexturesInAtlas: Vb.c,
-         textureOffsets: Hb.d,
+         numTexturesInAtlas: Px.d,
+         textureOffsets: Ux.e,
```

#### 4435. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36314` → after: `L35301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35301) · [Before (L36314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36314)

```diff
-               softTolerance: (0, Yb.i)(60),
+               softTolerance: (0, Zx.k)(60),
```

#### 4436. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36330` → after: `L35317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35317) · [Before (L36330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36330)

```diff
-               softTolerance: (0, Yb.i)(60),
+               softTolerance: (0, Zx.k)(60),
```

#### 4437. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36345` → after: `L35332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35332) · [Before (L36345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36345)

```diff
-               softTolerance: (0, Yb.i)(60),
+               softTolerance: (0, Zx.k)(60),
```

#### 4438. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36575` → after: `L35562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35562) · [Before (L36575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36575)

```diff
-               softTolerance: (0, Yb.i)(60),
+               softTolerance: (0, Zx.k)(60),
```

#### 4439. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36650` → after: `L35637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35637) · [Before (L36650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36650)

```diff
-             softTolerance: (0, Yb.i)(60),
+             softTolerance: (0, Zx.k)(60),
```

#### 4440. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36655` → after: `L35642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35642) · [Before (L36655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36655)

```diff
-             softTolerance: (0, Yb.i)(60),
+             softTolerance: (0, Zx.k)(60),
```

#### 4441. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36791` → after: `L35778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35778) · [Before (L36791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36791)

```diff
-   42060: (bb, Lb, Qb) => {
+   42111: (xx, px, gx) => {
```

#### 4442. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36793-L36794` → after: `L35780-L35781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35780-L35781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35780-L35781) · [Before (L36793-L36794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36793-L36794)

```diff
-       b: () => Hb,
-       e: () => Gb
+       d: () => Ux,
+       g: () => Nx
```

#### 4443. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36796-L36797` → after: `L35783-L35784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35783-L35784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35783-L35784) · [Before (L36796-L36797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36796-L36797)

```diff
-     var Yb = Qb(901),
-       Vb = Qb(41237);
+     var Zx = gx(909),
+       Px = gx(41266);
```

#### 4444. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36811-L36812` → after: `L35798-L35799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35798-L35799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35798-L35799) · [Before (L36811-L36812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36811-L36812)

```diff
-         MS: .5,
-         eHb: !1
+         Qb: .5,
+         oPx: !1
```

#### 4445. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36825-L36826` → after: `L35812-L35813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35812-L35813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35812-L35813) · [Before (L36825-L36826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36825-L36826)

```diff
-         MS: .5,
-         eHb: !1
+         Qb: .5,
+         oPx: !1
```

#### 4446. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36830-L36831` → after: `L35817-L35818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35817-L35818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35817-L35818) · [Before (L36830-L36831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36830-L36831)

```diff
-           width: Yb.f.wi,
-           height: Yb.f.Xi
+           width: Zx.f.qc,
+           height: Zx.f.hc
```

#### 4447. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36834-L36835` → after: `L35821-L35822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35821-L35822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35821-L35822) · [Before (L36834-L36835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36834-L36835)

```diff
-           width: Yb.f.wi + .4,
-           height: Yb.f.Xi + .6
+           width: Zx.f.qc + .4,
+           height: Zx.f.hc + .6
```

#### 4448. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36837-L36840` → after: `L35824-L35827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35824-L35827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35824-L35827) · [Before (L36837-L36840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36837-L36840)

```diff
-         eyeHeight: Yb.f.Xi * Yb.f.playerEyeToHeightRatio,
-         rideHeight: Yb.f.Xi - .3,
-         MS: .5,
-         eHb: !1
+         eyeHeight: Zx.f.hc * Zx.f.playerEyeToHeightRatio,
+         rideHeight: Zx.f.hc - .3,
+         Qb: .5,
+         oPx: !1
```

#### 4449. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36853-L36854` → after: `L35840-L35841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35840-L35841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35840-L35841) · [Before (L36853-L36854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36853-L36854)

```diff
-         MS: .5,
-         eHb: !1
+         Qb: .5,
+         oPx: !1
```

#### 4450. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36867-L36868` → after: `L35854-L35855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35854-L35855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35854-L35855) · [Before (L36867-L36868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36867-L36868)

```diff
-         MS: .5,
-         eHb: !1
+         Qb: .5,
+         oPx: !1
```

#### 4451. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36881-L36882` → after: `L35868-L35869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35868-L35869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35868-L35869) · [Before (L36881-L36882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36881-L36882)

```diff
-         MS: .5,
-         eHb: !1
+         Qb: .5,
+         oPx: !1
```

#### 4452. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36895-L36896` → after: `L35882-L35883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35882-L35883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35882-L35883) · [Before (L36895-L36896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36895-L36896)

```diff
-         MS: .5,
-         eHb: !1
+         Qb: .5,
+         oPx: !1
```

#### 4453. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36902-L36903` → after: `L35889-L35890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35889-L35890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35889-L35890) · [Before (L36902-L36903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36902-L36903)

```diff
-             width: Yb.f.wi,
-             height: Yb.f.Xi
+             width: Zx.f.qc,
+             height: Zx.f.hc
```

#### 4454. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36906-L36907` → after: `L35893-L35894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35893-L35894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35893-L35894) · [Before (L36906-L36907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36906-L36907)

```diff
-             width: Yb.f.wi + .4,
-             height: Yb.f.Xi + .6
+             width: Zx.f.qc + .4,
+             height: Zx.f.hc + .6
```

#### 4455. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36909-L36912` → after: `L35896-L35899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35896-L35899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35896-L35899) · [Before (L36909-L36912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36909-L36912)

```diff
-           eyeHeight: Yb.f.Xi * Yb.f.playerEyeToHeightRatio,
-           rideHeight: Yb.f.Xi - .1,
-           MS: Vb.c.MS,
-           eHb: !0
+           eyeHeight: Zx.f.hc * Zx.f.playerEyeToHeightRatio,
+           rideHeight: Zx.f.hc - .1,
+           Qb: Px.f.Qb,
+           oPx: !0
```

#### 4456. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36928-L36929` → after: `L35915-L35916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35915-L35916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35915-L35916) · [Before (L36928-L36929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36928-L36929)

```diff
-           MS: .5,
-           eHb: !1
+           Qb: .5,
+           oPx: !1
```

#### 4457. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36942-L36943` → after: `L35929-L35930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35929-L35930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35929-L35930) · [Before (L36942-L36943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36942-L36943)

```diff
-           MS: .5,
-           eHb: !1
+           Qb: .5,
+           oPx: !1
```

#### 4458. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36956-L36957` → after: `L35943-L35944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35943-L35944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35943-L35944) · [Before (L36956-L36957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36956-L36957)

```diff
-           MS: .5,
-           eHb: !1
+           Qb: .5,
+           oPx: !1
```

#### 4459. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36970-L36971` → after: `L35957-L35958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35957-L35958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35957-L35958) · [Before (L36970-L36971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36970-L36971)

```diff
-           MS: .5,
-           eHb: !1
+           Qb: .5,
+           oPx: !1
```

#### 4460. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36985-L36986` → after: `L35972-L35973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35972-L35973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35972-L35973) · [Before (L36985-L36986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36985-L36986)

```diff
-           MS: .5,
-           eHb: !1
+           Qb: .5,
+           oPx: !1
```

#### 4461. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L36999-L37000` → after: `L35986-L35987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35986-L35987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L35986-L35987) · [Before (L36999-L37000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L36999-L37000)

```diff
-           MS: .5,
-           eHb: !1
+           Qb: .5,
+           oPx: !1
```

#### 4462. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L37016-L37017` → after: `L36003-L36004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR36003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L36003-L36004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L36003-L36004) · [Before (L37016-L37017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L37016-L37017)

```diff
-             width: Yb.f.wi,
-             height: Yb.f.Xi
+             width: Zx.f.qc,
+             height: Zx.f.hc
```

#### 4463. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L37020` → after: `L36007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR36007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L36007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L36007) · [Before (L37020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L37020)

```diff
-             width: Yb.f.wi + .4,
+             width: Zx.f.qc + .4,
```

#### 4464. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L37025-L37026` → after: `L36012-L36013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR36012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L36012-L36013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L36012-L36013) · [Before (L37025-L37026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L37025-L37026)

```diff
-           MS: .5,
-           eHb: !1
+           Qb: .5,
+           oPx: !1
```

#### 4465. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L37041-L37042` → after: `L36028-L36029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR36028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L36028-L36029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L36028-L36029) · [Before (L37041-L37042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L37041-L37042)

```diff
-           MS: .5,
-           eHb: !1
+           Qb: .5,
+           oPx: !1
```

#### 4466. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L37056-L37057` → after: `L36043-L36044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR36043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L36043-L36044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L36043-L36044) · [Before (L37056-L37057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L37056-L37057)

```diff
-           MS: .5,
-           eHb: !1
+           Qb: .5,
+           oPx: !1
```

#### 4467. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L37071-L37072` → after: `L36058-L36059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR36058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L36058-L36059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L36058-L36059) · [Before (L37071-L37072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L37071-L37072)

```diff
-           MS: .5,
-           eHb: !1
+           Qb: .5,
+           oPx: !1
```

#### 4468. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L37092-L37093` → after: `L36079-L36080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR36079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L36079-L36080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L36079-L36080) · [Before (L37092-L37093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L37092-L37093)

```diff
-           MS: .5,
-           eHb: !1
+           Qb: .5,
+           oPx: !1
```

#### 4469. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L37107-L37108` → after: `L36094-L36095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR36094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L36094-L36095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L36094-L36095) · [Before (L37107-L37108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L37107-L37108)

```diff
-           MS: .5,
-           eHb: !1
+           Qb: .5,
+           oPx: !1
```

#### 4470. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L37121-L37122` → after: `L36108-L36109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR36108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L36108-L36109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L36108-L36109) · [Before (L37121-L37122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L37121-L37122)

```diff
-           MS: .5,
-           eHb: !1
+           Qb: .5,
+           oPx: !1
```

#### 4471. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L37126-L37127` → after: `L36113-L36114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR36113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L36113-L36114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L36113-L36114) · [Before (L37126-L37127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L37126-L37127)

```diff
-             width: Yb.f.wi,
-             height: Yb.f.Xi
+             width: Zx.f.qc,
+             height: Zx.f.hc
```

#### 4472. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L37130-L37131` → after: `L36117-L36118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR36117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L36117-L36118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L36117-L36118) · [Before (L37130-L37131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L37130-L37131)

```diff
-             width: Yb.f.wi + .4,
-             height: Yb.f.Xi + .6
+             width: Zx.f.qc + .4,
+             height: Zx.f.hc + .6
```

#### 4473. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L37133-L37136` → after: `L36120-L36123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR36120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L36120-L36123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L36120-L36123) · [Before (L37133-L37136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L37133-L37136)

```diff
-           eyeHeight: Yb.f.Xi * Yb.f.playerEyeToHeightRatio,
-           rideHeight: Yb.f.Xi - .1,
-           MS: .5,
-           eHb: !1
+           eyeHeight: Zx.f.hc * Zx.f.playerEyeToHeightRatio,
+           rideHeight: Zx.f.hc - .1,
+           Qb: .5,
+           oPx: !1
```

#### 4474. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L37149-L37150` → after: `L36136-L36137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR36136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L36136-L36137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L36136-L36137) · [Before (L37149-L37150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L37149-L37150)

```diff
-           MS: .5,
-           eHb: !1
+           Qb: .5,
+           oPx: !1
```

#### 4475. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L37154-L37155` → after: `L36141-L36142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR36141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L36141-L36142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L36141-L36142) · [Before (L37154-L37155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L37154-L37155)

```diff
-             width: Yb.f.wi,
-             height: Yb.f.Xi
+             width: Zx.f.qc,
+             height: Zx.f.hc
```

#### 4476. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L37158-L37159` → after: `L36145-L36146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR36145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L36145-L36146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L36145-L36146) · [Before (L37158-L37159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L37158-L37159)

```diff
-             width: Yb.f.wi + .4,
-             height: Yb.f.Xi + .6
+             width: Zx.f.qc + .4,
+             height: Zx.f.hc + .6
```

#### 4477. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L37161-L37164` → after: `L36148-L36151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR36148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L36148-L36151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L36148-L36151) · [Before (L37161-L37164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L37161-L37164)

```diff
-           eyeHeight: Yb.f.Xi * Yb.f.playerEyeToHeightRatio,
-           rideHeight: Yb.f.Xi - .1,
-           MS: .5,
-           eHb: !1
+           eyeHeight: Zx.f.hc * Zx.f.playerEyeToHeightRatio,
+           rideHeight: Zx.f.hc - .1,
+           Qb: .5,
+           oPx: !1
```

#### 4478. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L37177-L37178` → after: `L36164-L36165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR36164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L36164-L36165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L36164-L36165) · [Before (L37177-L37178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L37177-L37178)

```diff
-           MS: .5,
-           eHb: !1
+           Qb: .5,
+           oPx: !1
```

#### 4479. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L37191-L37192` → after: `L36178-L36179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR36178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L36178-L36179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L36178-L36179) · [Before (L37191-L37192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L37191-L37192)

```diff
-           MS: .5,
-           eHb: !1
+           Qb: .5,
+           oPx: !1
```

#### 4480. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L37205-L37206` → after: `L36192-L36193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR36192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L36192-L36193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L36192-L36193) · [Before (L37205-L37206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L37205-L37206)

```diff
-           MS: .5,
-           eHb: !1
+           Qb: .5,
+           oPx: !1
```

#### 4481. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L37219-L37220` → after: `L36206-L36207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR36206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L36206-L36207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L36206-L36207) · [Before (L37219-L37220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L37219-L37220)

```diff
-           MS: .5,
-           eHb: !1
+           Qb: .5,
+           oPx: !1
```

#### 4482. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L37233-L37234` → after: `L36220-L36221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR36220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L36220-L36221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L36220-L36221) · [Before (L37233-L37234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L37233-L37234)

```diff
-           MS: .5,
-           eHb: !1
+           Qb: .5,
+           oPx: !1
```

#### 4483. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L37247-L37248` → after: `L36234-L36235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR36234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L36234-L36235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L36234-L36235) · [Before (L37247-L37248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L37247-L37248)

```diff
-           MS: .5,
-           eHb: !1
+           Qb: .5,
+           oPx: !1
```

#### 4484. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L37261-L37262` → after: `L36248-L36249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR36248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L36248-L36249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L36248-L36249) · [Before (L37261-L37262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L37261-L37262)

```diff
-           MS: .5,
-           eHb: !1
+           Qb: .5,
+           oPx: !1
```

#### 4485. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L37275-L37276` → after: `L36262-L36263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR36262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L36262-L36263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L36262-L36263) · [Before (L37275-L37276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L37275-L37276)

```diff
-           MS: .5,
-           eHb: !1
+           Qb: .5,
+           oPx: !1
```

#### 4486. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L37298-L37299` → after: `L36285-L36286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR36285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L36285-L36286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L36285-L36286) · [Before (L37298-L37299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L37298-L37299)

```diff
-           MS: .5,
-           eHb: !1
+           Qb: .5,
+           oPx: !1
```

#### 4487. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L37312-L37313` → after: `L36299-L36300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR36299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L36299-L36300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L36299-L36300) · [Before (L37312-L37313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L37312-L37313)

```diff
-           MS: .5,
-           eHb: !1
+           Qb: .5,
+           oPx: !1
```

#### 4488. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L37326-L37327` → after: `L36313-L36314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR36313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L36313-L36314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L36313-L36314) · [Before (L37326-L37327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L37326-L37327)

```diff
-           MS: .5,
-           eHb: !1
+           Qb: .5,
+           oPx: !1
```

#### 4489. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L37340-L37341` → after: `L36327-L36328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR36327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L36327-L36328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L36327-L36328) · [Before (L37340-L37341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L37340-L37341)

```diff
-           MS: .5,
-           eHb: !1
+           Qb: .5,
+           oPx: !1
```

#### 4490. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L37354-L37355` → after: `L36341-L36342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR36341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L36341-L36342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L36341-L36342) · [Before (L37354-L37355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L37354-L37355)

```diff
-           MS: .5,
-           eHb: !1
+           Qb: .5,
+           oPx: !1
```

#### 4491. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L37369-L37370` → after: `L36356-L36357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR36356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L36356-L36357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L36356-L36357) · [Before (L37369-L37370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L37369-L37370)

```diff
-           MS: .5,
-           eHb: !1
+           Qb: .5,
+           oPx: !1
```

#### 4492. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L37392-L37393` → after: `L36379-L36380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR36379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L36379-L36380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L36379-L36380) · [Before (L37392-L37393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L37392-L37393)

```diff
-           MS: .5,
-           eHb: !1
+           Qb: .5,
+           oPx: !1
```

#### 4493. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L37401` → after: `L36388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR36388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L36388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L36388) · [Before (L37401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L37401)

```diff
-   40704: (bb, Lb, Qb) => {
+   40746: (xx, px, gx) => {
```

#### 4494. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L37403` → after: `L36390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR36390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L36390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L36390) · [Before (L37403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L37403)

```diff
-       b: () => Vb
+       e: () => Px
```

#### 4495. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L37427` → after: `L36414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR36414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L36414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L36414) · [Before (L37427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L37427)

```diff
-       return null !== (Lb = Sb[bb]) && void 0 !== Lb ? Lb : null
+       return null !== (px = bx[xx]) && void 0 !== px ? px : null
```

#### 4496. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L37499` → after: `L36486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR36486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L36486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L36486) · [Before (L37499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L37499)

```diff
-   42052: (bb, Lb, Qb) => {
+   42096: (xx, px, gx) => {
```

#### 4497. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L37501` → after: `L36488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR36488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L36488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L36488) · [Before (L37501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L37501)

```diff
-       d: () => Vb
+       e: () => Px
```

#### 4498. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L38287` → after: `L37274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR37274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L37274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L37274) · [Before (L38287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L38287)

```diff
-   41727: (bb, Lb, Qb) => {
+   41773: (xx, px, gx) => {
```

#### 4499. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L38293` → after: `L37280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR37280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L37280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L37280) · [Before (L38293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L38293)

```diff
-   41256: (bb, Lb, Qb) => {
+   41277: (xx, px, gx) => {
```

#### 4500. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L38296-L38297` → after: `L37283-L37284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR37283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L37283-L37284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L37283-L37284) · [Before (L38296-L38297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L38296-L38297)

```diff
-       f: () => nb,
-       j: () => Cb
+       i: () => Ex,
+       k: () => Ox
```

#### 4501. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L38299-L38303` → after: `L37286-L37290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR37286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L37286-L37290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L37286-L37290) · [Before (L38299-L38303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L38299-L38303)

```diff
-     var Yb = Qb(901),
-       Vb = Qb(11506),
-       Hb = Qb(11521),
-       Sb = Qb(41261),
-       rb = Qb(445);
+     var Zx = gx(909),
+       Px = gx(11659),
+       Ux = gx(11684),
+       bx = gx(41281),
+       Fx = gx(488);
```

#### 4502. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L38307` → after: `L37294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR37294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L37294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L37294) · [Before (L38307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L38307)

```diff
-       return (0, Sb.f)((Yb => {
+       return (0, bx.h)((Zx => {
```

#### 4503. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L38310` → after: `L37297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR37297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L37297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L37297) · [Before (L38310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L38310)

```diff
-         return Yb === Hb.OE.Cbb(Hb.i_) ? function(bb, Lb) {
+         return Zx === Ux.ZH.k_(Ux.rM) ? function(xx, px) {
```

#### 4504. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L38314` → after: `L37301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR37301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L37301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L37301) · [Before (L38314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L38314)

```diff
-             if (!bb.GLb(Lb[0], Lb[1], Lb[2])) return !0
+             if (!xx.bxx(px[0], px[1], px[2])) return !0
```

#### 4505. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L38317` → after: `L37304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR37304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L37304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L37304) · [Before (L38317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L38317)

```diff
-         }(Vb, Yb) : (Qb[0] = Math.floor((Yb.iw.base[0] + Yb.iw.max[0]) / 2), Qb[1] = Math.floor(Yb.iw.base[1]), Qb[2] = Math.floor((Yb.iw.base[2] + Yb.iw.max[2]) / 2), Vb.bQb(Qb, Qb), !Vb.GLb(Qb[0], Qb[1], Qb[2]))
+         }(Px, Zx) : (gx[0] = Math.floor((Zx.Xa.base[0] + Zx.Xa.max[0]) / 2), gx[1] = Math.floor(Zx.Xa.base[1]), gx[2] = Math.floor((Zx.Xa.base[2] + Zx.Xa.max[2]) / 2), Px.ixx(gx, gx), !Px.bxx(gx[0], gx[1], gx[2]))
```

#### 4506. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L38322-L38325` → after: `L37309-L37312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR37309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L37309-L37312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L37309-L37312) · [Before (L38322-L38325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L38322-L38325)

```diff
-       Fb = [...rb.Vc.map((bb => Vb.f[bb].id)), Vb.f.Vines.id, Vb.f["Maple Trapdoor"].id, Vb.f["Pine Trapdoor"].id, Vb.f["Plum Trapdoor"].id, Vb.f["Cedar Trapdoor"].id, Vb.f["Aspen Trapdoor"].id, Vb.f["Jungle Trapdoor"].id, Vb.f["Palm Trapdoor"].id, Vb.f["Pear Trapdoor"].id, Vb.f[ … [truncated]
-       wb = [Vb.f.Cobweb.id, Vb.f.Net.id],
-       Xb = [Vb.f["Fat Brown Mushroom"].id, Vb.f["Fat Red Mushroom"].id],
-       Gb = Object.keys(Vb.f).filter((bb => Vb.f[bb].lX)).map((bb => Vb.f[bb].id)),
+       sx = [...Fx.dd.map((xx => Px.i[xx].id)), Px.i.Vines.id, Px.i["Maple Trapdoor"].id, Px.i["Pine Trapdoor"].id, Px.i["Plum Trapdoor"].id, Px.i["Cedar Trapdoor"].id, Px.i["Aspen Trapdoor"].id, Px.i["Jungle Trapdoor"].id, Px.i["Palm Trapdoor"].id, Px.i["Pear Trapdoor"].id, Px.i[ … [truncated]
+       ax = [Px.i.Cobweb.id, Px.i.Net.id],
+       wx = [Px.i["Fat Brown Mushroom"].id, Px.i["Fat Red Mushroom"].id],
+       Nx = Object.keys(Px.i).filter((xx => Px.i[xx].Jw)).map((xx => Px.i[xx].id)),
```

#### 4507. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L38328-L38330` → after: `L37315-L37317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR37315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L37315-L37317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L37315-L37317) · [Before (L38328-L38330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L38328-L38330)

```diff
-     for (const [QL, YL] of Object.entries(Hb.ac)) {
-       const bb = Vb.f[QL];
-       if (!bb) throw new Error(`Jump pad "${QL}" not found in blockMetadata`);
+     for (const [gp, Zp] of Object.entries(Ux.Pb)) {
+       const xx = Px.i[gp];
+       if (!xx) throw new Error(`Jump pad "${gp}" not found in blockMetadata`);
```

#### 4508. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L38338-L38339` → after: `L37325-L37326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR37325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L37325-L37326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L37325-L37326) · [Before (L38338-L38339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L38338-L38339)

```diff
-     for (const QL of Object.keys(Vb.f)) {
-       const bb = Vb.f[QL],
+     for (const gp of Object.keys(Px.i)) {
+       const xx = Px.i[gp],
```

#### 4509. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L38343-L38344` → after: `L37330-L37331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR37330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L37330-L37331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L37330-L37331) · [Before (L38343-L38344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L38343-L38344)

```diff
-       let Qb = bb.Ak ? 0 : 1;
-       for (let Yb = 4; bb.Ak && Yb < bb.Ak.length; Yb += 6) Qb = Math.max(Qb, bb.Ak[Yb]);
+       let gx = xx.nI ? 0 : 1;
+       for (let Zx = 4; xx.nI && Zx < xx.nI.length; Zx += 6) gx = Math.max(gx, xx.nI[Zx]);
```

#### 4510. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L38349` → after: `L37336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR37336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L37336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L37336) · [Before (L38349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L38349)

```diff
-       return bb[bb.bounceable = 1] = "bounceable", bb[bb.wallClimbable = 2] = "wallClimbable", bb[bb.ceilingClimbable = 4] = "ceilingClimbable", bb[bb.cobweb = 8] = "cobweb", bb[bb.lX = 16] = "lX", bb[bb.jumpPad = 32] = "jumpPad", bb[bb.conveyor = 64] = "conveyor", bb
+       return xx[xx.bounceable = 1] = "bounceable", xx[xx.wallClimbable = 2] = "wallClimbable", xx[xx.ceilingClimbable = 4] = "ceilingClimbable", xx[xx.cobweb = 8] = "cobweb", xx[xx.Jw = 16] = "Jw", xx[xx.jumpPad = 32] = "jumpPad", xx[xx.conveyor = 64] = "conveyor", xx
```

#### 4511. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L38351` → after: `L37338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR37338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L37338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L37338) · [Before (L38351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L38351)

```diff
-     const Pb = (0, rb.db)(Vb.f, (bb => {
+     const ox = (0, Fx.Z)(Px.i, (xx => {
```

#### 4512. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L38354` → after: `L37341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR37341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L37341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L37341) · [Before (L38354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L38354)

```diff
-       return Xb.includes(bb) && (Qb |= zb.bounceable), Fb.includes(bb) && (Qb |= zb.wallClimbable), null !== (Lb = Vb.f[bb]) && void 0 !== Lb && Lb.climbableInside && (Qb |= zb.ceilingClimbable), wb.includes(bb) && (Qb |= zb.cobweb), Gb.includes(bb) && (Qb |= zb.lX), Tb.includes( … [truncated]
+       return wx.includes(xx) && (gx |= nx.bounceable), sx.includes(xx) && (gx |= nx.wallClimbable), null !== (px = Px.i[xx]) && void 0 !== px && px.climbableInside && (gx |= nx.ceilingClimbable), ax.includes(xx) && (gx |= nx.cobweb), Nx.includes(xx) && (gx |= nx.Jw), lx.includes( … [truncated]
```

#### 4513. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L38361-L38362` → after: `L37348-L37349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR37348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L37348-L37349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L37348-L37349) · [Before (L38361-L38362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L38361-L38362)

```diff
-     const Mb = (0, rb.db)(Vb.f, (bb => {
-       const Lb = Vb.f[bb];
+     const ex = (0, Fx.Z)(Px.i, (xx => {
+       const px = Px.i[xx];
```

#### 4514. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L38368` → after: `L37355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR37355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L37355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L37355) · [Before (L38368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L38368)

```diff
-       return 1 === Lb || 2 === Lb ? 1 === Lb : "trapdoor" === Vb.f[bb].model
+       return 1 === px || 2 === px ? 1 === px : "trapdoor" === Px.i[xx].model
```

#### 4515. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L38372` → after: `L37359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR37359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L37359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L37359) · [Before (L38372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L38372)

```diff
-       const Lb = bb.XF;
+       const px = xx.ks;
```
