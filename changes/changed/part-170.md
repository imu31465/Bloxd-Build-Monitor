# Changed — Bundle Modifications Report (Part 170 / 235)

- **Updated at**: `2026-12-05T02:36 JST`
- **Part**: `170 / 235` (**419** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 169](part-169.md) · [Part 171 →](part-171.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/98.js` (tjvbl.ddc90569 → 03psyh.04fd175c · continued)

- **File**: `bundles/bloxd.io/chunks/js/98.js` (5915 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1)

#### 4815. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31754-L31756` → after: `L31143-L31145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31143-L31145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31143-L31145) · [Before (L31754-L31756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31754-L31756)

```diff
-           for (var IF = arguments.length, KF = new Array(IF), sF = 0; sF < IF; sF++) KF[sF] = arguments[sF];
-           const AF = (0, uF.r)(FF, "vec3", ...KF);
-           return (0, uF.r)(FF, "vec3", (0, uF.O)(FF, `equal(${cF}, ${AF})`, `${cF} == ${AF}`))
+           for (var qs = arguments.length, Ps = new Array(qs), as = 0; as < qs; as++) Ps[as] = arguments[as];
+           const Ys = (0, bs.p)(ss, "vec3", ...Ps);
+           return (0, bs.p)(ss, "vec3", (0, bs.O)(ss, `equal(${Ms}, ${Ys})`, `${Ms} == ${Ys}`))
```

#### 4816. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31758-L31759` → after: `L31147-L31148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31147-L31148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31147-L31148) · [Before (L31758-L31759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31758-L31759)

```diff
-         KF = [`dot(${(0,uF.Ib)(FF,"aAtlasIdxFaces012")}, ${IF("0.0","1.0","2.0")})`, `dot(${(0,uF.Ib)(FF,"aAtlasIdxFaces345")}, ${IF("3.0","4.0","5.0")})`].join(" + ");
-       return `\n                    #ifdef BLOXD_PER_FACE_ATLAS_IDX\n                        ${(0,uF.G)(FF,"float","atlasIdxIn",KF,"highp")}\n                    #else\n                        ${(0,uF.G)(FF,"float","atlasIdxIn",(0,uF.Ib)(FF,"texAtlasIndices"),"highp")}\n          … [truncated]
+         Ps = [`dot(${(0,bs.Vb)(ss,"aAtlasIdxFaces012")}, ${qs("0.0","1.0","2.0")})`, `dot(${(0,bs.Vb)(ss,"aAtlasIdxFaces345")}, ${qs("3.0","4.0","5.0")})`].join(" + ");
+       return `\n                    #ifdef BLOXD_PER_FACE_ATLAS_IDX\n                        ${(0,bs.G)(ss,"float","atlasIdxIn",Ps,"highp")}\n                    #else\n                        ${(0,bs.G)(ss,"float","atlasIdxIn",(0,bs.Vb)(ss,"texAtlasIndices"),"highp")}\n          … [truncated]
```

#### 4817. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31765-L31766` → after: `L31154-L31155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31154-L31155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31154-L31155) · [Before (L31765-L31766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31765-L31766)

```diff
-         layers: null !== (cF = FF.imagesPerAtlas[0]) && void 0 !== cF ? cF : rF,
-         width: null !== (IF = FF.atlasTexelWidth) && void 0 !== IF ? IF : oF
+         layers: null !== (Ms = ss.imagesPerAtlas[0]) && void 0 !== Ms ? Ms : zs,
+         width: null !== (qs = ss.atlasTexelWidth) && void 0 !== qs ? qs : Fs
```

#### 4818. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31775` → after: `L31164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31164) · [Before (L31775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31775)

```diff
-       return FF.useWebGL2 && cF > 1 && (0, uF.Z)(IF)
+       return ss.useWebGL2 && Ms > 1 && (0, bs.db)(qs)
```

#### 4819. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31781-L31783` → after: `L31170-L31172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31170-L31172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31170-L31172) · [Before (L31781-L31783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31781-L31783)

```diff
-       const sF = (0, KF.sb)(null !== (IF = FF.atlasTexelWidth) && void 0 !== IF ? IF : oF),
-         AF = (0, uF.S)(cF, "vDiffuseUV");
-       return `\n                        ${(0,uF.G)(cF,"vec2","atlasTexelUV",`${AF} * ${sF}`)}\n                        ${(0,uF.G)(cF,"vec2","atlasDdx",(0,uF.u)(cF,"atlasTexelUV"))}\n                        ${(0,uF.G)(cF,"vec2","atlasDdy",(0,uF.v)(cF,"atlasTexelUV"))}\n            … [truncated]
+       const as = (0, Ps.eb)(null !== (qs = ss.atlasTexelWidth) && void 0 !== qs ? qs : Fs),
+         Ys = (0, bs._)(Ms, "vDiffuseUV");
+       return `\n                        ${(0,bs.G)(Ms,"vec2","atlasTexelUV",`${Ys} * ${as}`)}\n                        ${(0,bs.G)(Ms,"vec2","atlasDdx",(0,bs.s)(Ms,"atlasTexelUV"))}\n                        ${(0,bs.G)(Ms,"vec2","atlasDdy",(0,bs.w)(Ms,"atlasTexelUV"))}\n            … [truncated]
```

#### 4820. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31786-L31793` → after: `L31175-L31182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31175-L31182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31175-L31182) · [Before (L31786-L31793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31786-L31793)

```diff
-     function BF(FF, cF, IF, KF, sF, AF) {
-       const iF = `textureAtlas${IF}`,
-         bF = (0, uF.S)(cF, "vDiffuseUV"),
-         oF = YF(FF, sF, cF) ? "atlasLod" : void 0,
-         rF = IF > 0 ? `${AF} - ${KF[0].toFixed(1)} * ${IF.toFixed(1)}` : AF;
-       if (FF.useWebGL2) return (0, uF.hb)(cF, iF, bF, rF, oF);
-       const GF = FF.greedyMeshed ? `vec2(${bF}.x, (fract(${bF}.y) + floor(${rF} + 0.5)) / ${KF[IF].toFixed(1)})` : sF > 1 ? `${bF} - vec2(0.0, ${IF.toFixed(1)})` : bF;
-       return (0, uF.lb)(cF, iF, GF)
+     function is(ss, Ms, qs, Ps, as, Ys) {
+       const gs = `textureAtlas${qs}`,
+         vs = (0, bs._)(Ms, "vDiffuseUV"),
+         Fs = Bs(ss, as, Ms) ? "atlasLod" : void 0,
+         zs = qs > 0 ? `${Ys} - ${Ps[0].toFixed(1)} * ${qs.toFixed(1)}` : Ys;
+       if (ss.useWebGL2) return (0, bs.ob)(Ms, gs, vs, zs, Fs);
+       const Xs = ss.greedyMeshed ? `vec2(${vs}.x, (fract(${vs}.y) + floor(${zs} + 0.5)) / ${Ps[qs].toFixed(1)})` : as > 1 ? `${vs} - vec2(0.0, ${qs.toFixed(1)})` : vs;
+       return (0, bs.pb)(Ms, gs, Xs)
```

#### 4821. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31797-L31798` → after: `L31186-L31187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31186-L31187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31186-L31187) · [Before (L31797-L31798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31797-L31798)

```diff
-       const sF = KF.length;
-       return 1 === sF ? `baseColor = ${BF(FF,cF,0,KF,1,IF)};` : KF.map(((AF, uF) => `\n                        if (${IF} < ${KF[0]*(uF+1)-.5}) {\n                            baseColor = ${BF(FF,cF,uF,KF,sF,IF)};\n                        }${uF+1<sF?" else ":""}`)).join("")
+       const as = Ps.length;
+       return 1 === as ? `baseColor = ${is(ss,Ms,0,Ps,1,qs)};` : Ps.map(((Ys, bs) => `\n                        if (${qs} < ${Ps[0]*(bs+1)-.5}) {\n                            baseColor = ${is(ss,Ms,bs,Ps,as,qs)};\n                        }${bs+1<as?" else ":""}`)).join("")
```

#### 4822. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31802` → after: `L31191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31191) · [Before (L31802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31802)

```diff
-       return `\n                    ${(0,uF.G)(FF,"float","animParamIndex","3.0 * min(numAnimTextures, floor(atlasIdxIn))")}\n                    ${(0,uF.G)(FF,"float","animStateMask",cF((0,uF.xb)(FF,"animParamIndex")))}\n                    ${(0,uF.G)(FF,"float","animTexIndexSta … [truncated]
+       return `\n                    ${(0,bs.G)(ss,"float","animParamIndex","3.0 * min(numAnimTextures, floor(atlasIdxIn))")}\n                    ${(0,bs.G)(ss,"float","animStateMask",Ms((0,bs.Fb)(ss,"animParamIndex")))}\n                    ${(0,bs.G)(ss,"float","animTexIndexSta … [truncated]
```

#### 4823. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31809` → after: `L31198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31198) · [Before (L31809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31809)

```diff
-         ...(0, sF.b)("ATLAS_TEXTURE"),
+         ...(0, as.e)("ATLAS_TEXTURE"),
```

#### 4824. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31817` → after: `L31206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31206) · [Before (L31817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31817)

```diff
-         for (let cF = 0; cF < this.textureAtlases.length; cF++) FF.push(`textureAtlas${cF}`)
+         for (let Ms = 0; Ms < this.textureAtlases.length; Ms++) ss.push(`textureAtlas${Ms}`)
```

#### 4825. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31823` → after: `L31212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31212) · [Before (L31823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31823)

```diff
-         return this.animDataPerTex ? (0, AF.e)([{
+         return this.animDataPerTex ? (0, Ys.c)([{
```

#### 4826. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31839-L31840` → after: `L31228-L31229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31228-L31229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31228-L31229) · [Before (L31839-L31840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31839-L31840)

```diff
-           if (this.textureAtlases[KF]) FF.setTexture(`textureAtlas${KF}`, this.textureAtlases[KF]);
-           else null === (IF = FF.expectTexture) || void 0 === IF || IF.call(FF, `textureAtlas${KF}`)
+           if (this.textureAtlases[Ps]) ss.setTexture(`textureAtlas${Ps}`, this.textureAtlases[Ps]);
+           else null === (qs = ss.expectTexture) || void 0 === qs || qs.call(ss, `textureAtlas${Ps}`)
```

#### 4827. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31842` → after: `L31231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31231) · [Before (L31842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31842)

```diff
-         this.animDataPerTex && (this.animData.x = (0, iF.i)(cF), FF.updateVector3("uAnimData", this.animData))
+         this.animDataPerTex && (this.animData.x = (0, gs.f)(Ms), ss.updateVector3("uAnimData", this.animData))
```

#### 4828. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31851` → after: `L31240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31240) · [Before (L31851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31851)

```diff
-             return null !== (IF = this.imagesPerAtlas[cF]) && void 0 !== IF ? IF : rF
+             return null !== (qs = this.imagesPerAtlas[Ms]) && void 0 !== qs ? qs : zs
```

#### 4829. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31853-L31855` → after: `L31242-L31244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31242-L31244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31242-L31244) · [Before (L31853-L31855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31853-L31855)

```diff
-           sF = IF.map(((FF, IF) => (0, uF.vb)(cF, `textureAtlas${IF}`, this.useWebGL2 ? "2dArray" : "2d"))).join("\n"),
-           AF = (0, uF.Db)(cF, "uAnimData"),
-           iF = (0, uF.Db)(cF, "uAnimDataPerTex"),
+           as = qs.map(((ss, qs) => (0, bs.Cb)(Ms, `textureAtlas${qs}`, this.useWebGL2 ? "2dArray" : "2d"))).join("\n"),
+           Ys = (0, bs.Jb)(Ms, "uAnimData"),
+           gs = (0, bs.Jb)(Ms, "uAnimDataPerTex"),
```

#### 4830. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31858-L31859` → after: `L31247-L31248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31247-L31248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31247-L31248) · [Before (L31858-L31859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31858-L31859)

```diff
-             const cF = (0, uF.Eb)(FF, "texAtlasIndex", "float", "mediump");
-             return (0, uF.Z)(FF) ? cF : `#ifdef WEBGL2\nflat ${(0,uF.Eb)(FF,"texAtlasIndex","float","highp")}\n#else\n${cF}\n#endif`
+             const Ms = (0, bs.Nb)(ss, "texAtlasIndex", "float", "mediump");
+             return (0, bs.db)(ss) ? Ms : `#ifdef WEBGL2\nflat ${(0,bs.Nb)(ss,"texAtlasIndex","float","highp")}\n#else\n${Ms}\n#endif`
```

#### 4831. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31861` → after: `L31250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31250) · [Before (L31861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31861)

```diff
-           kF = (0, uF.S)(cF, "texAtlasIndex");
+           ds = (0, bs._)(Ms, "texAtlasIndex");
```

#### 4832. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31864-L31865` → after: `L31253-L31254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31253-L31254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31253-L31254) · [Before (L31864-L31865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31864-L31865)

```diff
-           CUSTOM_VERTEX_MAIN_BEGIN: GF(cF) + (this.animDataPerTex ? `\n                    ${(0,uF.G)(cF,"float","animTick",(0,uF.W)(cF,"animTick",`${AF}.x`))}\n                    ${(0,uF.G)(cF,"float","animTickStride",`${AF}.y`)}\n                    ${(0,uF.G)(cF,"float","numA … [truncated]
-           CUSTOM_VERTEX_DEFINITIONS: `\n                ${(0,uF.Z)(cF)?"":sF}\n                ${(0,uF.h)(cF,"texAtlasIndices","float","mediump")}\n                #ifdef BLOXD_PER_FACE_ATLAS_IDX\n                    ${(0,uF.h)(cF,"aAtlasIdxFaces012","vec3","highp")}\n            … [truncated]
+           CUSTOM_VERTEX_MAIN_BEGIN: Xs(Ms) + (this.animDataPerTex ? `\n                    ${(0,bs.G)(Ms,"float","animTick",(0,bs.$)(Ms,"animTick",`${Ys}.x`))}\n                    ${(0,bs.G)(Ms,"float","animTickStride",`${Ys}.y`)}\n                    ${(0,bs.G)(Ms,"float","numA … [truncated]
+           CUSTOM_VERTEX_DEFINITIONS: `\n                ${(0,bs.db)(Ms)?"":as}\n                ${(0,bs.i)(Ms,"texAtlasIndices","float","mediump")}\n                #ifdef BLOXD_PER_FACE_ATLAS_IDX\n                    ${(0,bs.i)(Ms,"aAtlasIdxFaces012","vec3","highp")}\n           … [truncated]
```

#### 4833. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31868-L31869` → after: `L31257-L31258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31257-L31258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31257-L31258) · [Before (L31868-L31869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31868-L31869)

```diff
-           [(0, uF.K)(cF)]: `${zF(this,cF)}${JF(this,cF,kF,KF)}`,
-           CUSTOM_FRAGMENT_DEFINITIONS: `\n                ${sF}\n                ${oF}\n            `
+           [(0, bs.I)(Ms)]: `${Os(this,Ms)}${Ds(this,Ms,ds,Ps)}`,
+           CUSTOM_FRAGMENT_DEFINITIONS: `\n                ${as}\n                ${Fs}\n            `
```

#### 4834. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31873` → after: `L31262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31262) · [Before (L31873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31873)

```diff
-     (0, bF.n)(VF)
+     (0, vs.h)(Gs)
```

#### 4835. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31875` → after: `L31264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31264) · [Before (L31875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31875)

```diff
-   40833: (FF, cF, IF) => {
+   40888: (ss, Ms, qs) => {
```

#### 4836. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31877-L31880` → after: `L31266-L31269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31266-L31269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31266-L31269) · [Before (L31877-L31880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31877-L31880)

```diff
-       e: () => BF,
-       i: () => JF,
-       m: () => zF,
-       n: () => GF
+       b: () => is,
+       c: () => Ds,
+       g: () => Os,
+       h: () => Xs
```

#### 4837. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31882-L31887` → after: `L31271-L31276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31271-L31276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31271-L31276) · [Before (L31882-L31887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31882-L31887)

```diff
-     var KF = IF(40324),
-       sF = IF(40196),
-       AF = IF(40310),
-       uF = IF(40205),
-       iF = IF(40220),
-       bF = IF(40213);
+     var Ps = qs(40325),
+       as = qs(40207),
+       Ys = qs(40309),
+       bs = qs(40215),
+       gs = qs(40229),
+       vs = qs(40221);
```

#### 4838. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31903` → after: `L31292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31292) · [Before (L31903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31903)

```diff
-       return `${FF}.r > 0.0 || ${FF}.g > 0.0 || ${FF}.b > 0.0`
+       return `${ss}.r > 0.0 || ${ss}.g > 0.0 || ${ss}.b > 0.0`
```

#### 4839. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31907` → after: `L31296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31296) · [Before (L31907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31907)

```diff
-       const sF = (cF, IF) => (0, uF.G)(FF, "float", cF, IF),
+       const as = (Ms, qs) => (0, bs.G)(ss, "float", Ms, qs),
```

#### 4840. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31909` → after: `L31298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31298) · [Before (L31909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31909)

```diff
-       return `\n\t\t${AF("localPos",`rotationY(${cF}.w) * ${IF}.xyz`)}\n\t\t${sF("tickVal",`${IF}.w / 1000.0`)}\n\t\t${sF("mix1","addLine(localPos, tickVal, 1.1)")}\n\t\t${sF("mix2","addLine(localPos / GOLDEN_RATIO, tickVal / GOLDEN_RATIO, 2.4)")}\n\t\t${sF("totalMix","mix1 * 0.7 … [truncated]
+       return `\n\t\t${Ys("localPos",`rotationY(${Ms}.w) * ${qs}.xyz`)}\n\t\t${as("tickVal",`${qs}.w / 1000.0`)}\n\t\t${as("mix1","addLine(localPos, tickVal, 1.1)")}\n\t\t${as("mix2","addLine(localPos / GOLDEN_RATIO, tickVal / GOLDEN_RATIO, 2.4)")}\n\t\t${as("totalMix","mix1 * 0.7 … [truncated]
```

#### 4841. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31913-L31915` → after: `L31302-L31304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31302-L31304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31302-L31304) · [Before (L31913-L31915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31913-L31915)

```diff
-       const cF = (0, uF.S)(FF, "vEnchantRgbAndRotY"),
-         IF = (0, uF.S)(FF, "vPositionAndAnimTick");
-       return `\n\t\t\n\t\tif (${QF(cF)}) {\n\t\t\t${YF(FF,cF,IF,"baseColor.xyz")}\n\t\t\t${(0,uF.rb)(FF,"color","mix(color.xyz, newColor, totalMix)")}\n\t\t}\n\t`
+       const Ms = (0, bs._)(ss, "vEnchantRgbAndRotY"),
+         qs = (0, bs._)(ss, "vPositionAndAnimTick");
+       return `\n\t\t\n\t\tif (${os(Ms)}) {\n\t\t\t${Bs(ss,Ms,qs,"baseColor.xyz")}\n\t\t\t${(0,bs.ub)(ss,"color","mix(color.xyz, newColor, totalMix)")}\n\t\t}\n\t`
```

#### 4842. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31919` → after: `L31308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31308) · [Before (L31919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31919)

```diff
-       return `fn ${FF}(rgbAndRotY: vec4f, posAndTick: vec4f, albedo: vec3f) -> vec4f {\n\tif (!(${QF("rgbAndRotY")})) {\n\t\treturn vec4f(0.0);\n\t}\n\t${YF(uF.e.WGSL,"rgbAndRotY","posAndTick","albedo")}\n\treturn vec4f(newColor, totalMix);\n}\n`
+       return `fn ${ss}(rgbAndRotY: vec4f, posAndTick: vec4f, albedo: vec3f) -> vec4f {\n\tif (!(${os("rgbAndRotY")})) {\n\t\treturn vec4f(0.0);\n\t}\n\t${Bs(bs.e.WGSL,"rgbAndRotY","posAndTick","albedo")}\n\treturn vec4f(newColor, totalMix);\n}\n`
```

#### 4843. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31926` → after: `L31315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31315) · [Before (L31926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31926)

```diff
-         ...(0, sF.b)("ENCHANTMENT"),
+         ...(0, as.e)("ENCHANTMENT"),
```

#### 4844. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31937` → after: `L31326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31326) · [Before (L31937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31937)

```diff
-         if (!rF.Dz()) {
+         if (!zs.DO()) {
```

#### 4845. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31944` → after: `L31333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31333) · [Before (L31944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31944)

```diff
-       getUniforms: FF => (0, uF.Z)(FF) ? {} : (0, AF.e)(oF, "vertex", FF),
+       getUniforms: ss => (0, bs.db)(ss) ? {} : (0, Ys.c)(Fs, "vertex", ss),
```

#### 4846. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31947-L31951` → after: `L31336-L31340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31336-L31340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31336-L31340) · [Before (L31947-L31951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31947-L31951)

```diff
-           const FF = (0, uF.W)(cF, "timeMs", "uAnimTick"),
-             IF = (0, uF.Ib)(cF, "aEnchantmentSpeed"),
-             KF = (0, uF.Ib)(cF, "aEnchantmentColour"),
-             sF = (0, uF.Lb)(cF, "vEnchantRgbAndRotY"),
-             AF = (0, uF.Lb)(cF, "vPositionAndAnimTick");
+           const ss = (0, bs.$)(Ms, "timeMs", "uAnimTick"),
+             qs = (0, bs.Vb)(Ms, "aEnchantmentSpeed"),
+             Ps = (0, bs.Vb)(Ms, "aEnchantmentColour"),
+             as = (0, bs.Wb)(Ms, "vEnchantRgbAndRotY"),
+             Ys = (0, bs.Wb)(Ms, "vPositionAndAnimTick");
```

#### 4847. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31953-L31954` → after: `L31342-L31343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31342-L31343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31342-L31343) · [Before (L31953-L31954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31953-L31954)

```diff
-             CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,uF.h)(cF,"aEnchantmentColour","vec3","lowp")}\n\t\t\t\t\t${(0,uF.h)(cF,"aEnchantmentSpeed","float","lowp")}\n\t\t\t\t\t#ifdef BLOXD_NODE_TRANSFORM\n\t\t\t\t\t\t${(0,uF.h)(cF,"aPosition","vec3","lowp")}\n\t\t\t\t\t\t${(0,uF. … [truncated]
-             CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t#ifdef BLOXD_NODE_TRANSFORM\n\t\t\t\t\t\t${sF} = ${(0,uF.r)(cF,"vec4",KF,`${(0,uF.Ib)(cF,"aRotation")}.y`)};\n\n\t\t\t\t\t\t\n\t\t\t\t\t\t${(0,uF.rb)(cF,AF,`worldPos.xyz - ${(0,uF.Ib)(cF,"aPosition")} + ${(0,uF.Ib)(cF,"aOffset")}`) … [truncated]
+             CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,bs.i)(Ms,"aEnchantmentColour","vec3","lowp")}\n\t\t\t\t\t${(0,bs.i)(Ms,"aEnchantmentSpeed","float","lowp")}\n\t\t\t\t\t#ifdef BLOXD_NODE_TRANSFORM\n\t\t\t\t\t\t${(0,bs.i)(Ms,"aPosition","vec3","lowp")}\n\t\t\t\t\t\t${(0,bs. … [truncated]
+             CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t#ifdef BLOXD_NODE_TRANSFORM\n\t\t\t\t\t\t${as} = ${(0,bs.p)(Ms,"vec4",Ps,`${(0,bs.Vb)(Ms,"aRotation")}.y`)};\n\n\t\t\t\t\t\t\n\t\t\t\t\t\t${(0,bs.ub)(Ms,Ys,`worldPos.xyz - ${(0,bs.Vb)(Ms,"aPosition")} + ${(0,bs.Vb)(Ms,"aOffset")}`) … [truncated]
```

#### 4848. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31960` → after: `L31349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31349) · [Before (L31960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31960)

```diff
-             sF = (FF, IF) => (0, uF.G)(cF, "vec4", FF, IF);
+             as = (ss, qs) => (0, bs.G)(Ms, "vec4", ss, qs);
```

#### 4849. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31962` → after: `L31351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31351) · [Before (L31962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31962)

```diff
-             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,uF.Eb)(cF,"vEnchantRgbAndRotY","vec4","lowp")}\n\t\t\t\t\t${(0,uF.Eb)(cF,"vPositionAndAnimTick","vec4","highp")}\n\n\t\t\t\t\t${(0,uF.x)(cF,"float","GOLDEN_RATIO",(0,KF.sb)((1+Math.sqrt(5))/2))}\n\t\t\t\t\t${(0,uF.x)(cF," … [truncated]
+             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,bs.Nb)(Ms,"vEnchantRgbAndRotY","vec4","lowp")}\n\t\t\t\t\t${(0,bs.Nb)(Ms,"vPositionAndAnimTick","vec4","highp")}\n\n\t\t\t\t\t${(0,bs.y)(Ms,"float","GOLDEN_RATIO",(0,Ps.eb)((1+Math.sqrt(5))/2))}\n\t\t\t\t\t${(0,bs.y)(Ms," … [truncated]
```

#### 4850. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31967` → after: `L31356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31356) · [Before (L31967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31967)

```diff
-               (0, uF.sb)(cF, "P.x == 0.0 && P.y == 0.0 && P.z == 0.0", "0.00001", "P.x")
+               (0, bs.yb)(Ms, "P.x == 0.0 && P.y == 0.0 && P.z == 0.0", "0.00001", "P.x")
```

#### 4851. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31969` → after: `L31358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31358) · [Before (L31969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31969)

```diff
-               IF("Pi", `floor(P + dot(P, ${(0,uF.r)(cF,"vec3","SKEWFACTOR")}))`)
+               qs("Pi", `floor(P + dot(P, ${(0,bs.p)(Ms,"vec3","SKEWFACTOR")}))`)
```

#### 4852. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31972` → after: `L31361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31361) · [Before (L31972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31972)

```diff
-               IF("x0", `P - Pi + dot(Pi, ${(0,uF.r)(cF,"vec3","UNSKEWFACTOR")})`)
+               qs("x0", `P - Pi + dot(Pi, ${(0,bs.p)(Ms,"vec3","UNSKEWFACTOR")})`)
```

#### 4853. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31996` → after: `L31385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31385) · [Before (L31996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31996)

```diff
-               sF("v1234_x", (0, uF.r)(cF, "vec4", "x0.x", "x1.x", "x2.x", "x3.x"))
+               as("v1234_x", (0, bs.p)(Ms, "vec4", "x0.x", "x1.x", "x2.x", "x3.x"))
```

#### 4854. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L31999` → after: `L31388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31388) · [Before (L31999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L31999)

```diff
-               sF("v1234_y", (0, uF.r)(cF, "vec4", "x0.y", "x1.y", "x2.y", "x3.y"))
+               as("v1234_y", (0, bs.p)(Ms, "vec4", "x0.y", "x1.y", "x2.y", "x3.y"))
```

#### 4855. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32002` → after: `L31391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31391) · [Before (L32002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32002)

```diff
-               sF("v1234_z", (0, uF.r)(cF, "vec4", "x0.z", "x1.z", "x2.z", "x3.z"))
+               as("v1234_z", (0, bs.p)(Ms, "vec4", "x0.z", "x1.z", "x2.z", "x3.z"))
```

#### 4856. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32005` → after: `L31394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31394) · [Before (L32005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32005)

```diff
-               IF("Pi_inc1", `step(Pi, ${(0,uF.r)(cF,"vec3","69.0 - 1.5")}) * (Pi + 1.0)`)
+               qs("Pi_inc1", `step(Pi, ${(0,bs.p)(Ms,"vec3","69.0 - 1.5")}) * (Pi + 1.0)`)
```

#### 4857. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32008` → after: `L31397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31397) · [Before (L32008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32008)

```diff
-               sF("Pt", `${(0,uF.r)(cF,"vec4","Pi.xy","Pi_inc1.xy")} + ${(0,uF.r)(cF,"vec2","50.0","161.0")}.xyxy`)
+               as("Pt", `${(0,bs.p)(Ms,"vec4","Pi.xy","Pi_inc1.xy")} + ${(0,bs.p)(Ms,"vec2","50.0","161.0")}.xyxy`)
```

#### 4858. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32011` → after: `L31400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31400) · [Before (L32011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32011)

```diff
-               sF("V1xy_V2xy", `mix(Pt.xyxy, Pt.zwzw, ${(0,uF.r)(cF,"vec4","Pi_1.xy","Pi_2.xy")})`)
+               as("V1xy_V2xy", `mix(Pt.xyxy, Pt.zwzw, ${(0,bs.p)(Ms,"vec4","Pi_1.xy","Pi_2.xy")})`)
```

#### 4859. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32014` → after: `L31403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31403) · [Before (L32014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32014)

```diff
-               (0, uF.r)(cF, "vec4", "Pt.x", "V1xy_V2xy.xz", "Pt.z")
+               (0, bs.p)(Ms, "vec4", "Pt.x", "V1xy_V2xy.xz", "Pt.z")
```

#### 4860. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32016` → after: `L31405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31405) · [Before (L32016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32016)

```diff
-               (0, uF.r)(cF, "vec4", "Pt.y", "V1xy_V2xy.yw", "Pt.w")
+               (0, bs.p)(Ms, "vec4", "Pt.y", "V1xy_V2xy.yw", "Pt.w")
```

#### 4861. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32018` → after: `L31407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31407) · [Before (L32018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32018)

```diff
-               (0, uF.x)(cF, "vec3", "SOMELARGEFLOATS", (0, uF.r)(cF, "vec3", "635.298681", "682.357502", "668.926525"))
+               (0, bs.y)(Ms, "vec3", "SOMELARGEFLOATS", (0, bs.p)(Ms, "vec3", "635.298681", "682.357502", "668.926525"))
```

#### 4862. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32021` → after: `L31410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31410) · [Before (L32021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32021)

```diff
-               (0, uF.x)(cF, "vec3", "ZINC", (0, uF.r)(cF, "vec3", "48.500388", "65.294118", "63.934599"))
+               (0, bs.y)(Ms, "vec3", "ZINC", (0, bs.p)(Ms, "vec3", "48.500388", "65.294118", "63.934599"))
```

#### 4863. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32030` → after: `L31419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31419) · [Before (L32030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32030)

```diff
-               (0, uF.sb)(cF, "Pi_1.z < 0.5", "lowz_mods", "highz_mods")
+               (0, bs.yb)(Ms, "Pi_1.z < 0.5", "lowz_mods", "highz_mods")
```

#### 4864. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32032` → after: `L31421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31421) · [Before (L32032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32032)

```diff
-               (0, uF.sb)(cF, "Pi_2.z < 0.5", "lowz_mods", "highz_mods")
+               (0, bs.yb)(Ms, "Pi_2.z < 0.5", "lowz_mods", "highz_mods")
```

#### 4865. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32034` → after: `L31423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31423) · [Before (L32034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32034)

```diff
-               sF("hash_0", `fract( Pt * ${(0,uF.r)(cF,"vec4","lowz_mods.x","Pi_1.x","Pi_2.x","highz_mods.x")} ) - 0.49999`)
+               as("hash_0", `fract( Pt * ${(0,bs.p)(Ms,"vec4","lowz_mods.x","Pi_1.x","Pi_2.x","highz_mods.x")} ) - 0.49999`)
```

#### 4866. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32037` → after: `L31426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31426) · [Before (L32037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32037)

```diff
-               sF("hash_1", `fract( Pt * ${(0,uF.r)(cF,"vec4","lowz_mods.y","Pi_1.y","Pi_2.y","highz_mods.y")} ) - 0.49999`)
+               as("hash_1", `fract( Pt * ${(0,bs.p)(Ms,"vec4","lowz_mods.y","Pi_1.y","Pi_2.y","highz_mods.y")} ) - 0.49999`)
```

#### 4867. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32040` → after: `L31429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31429) · [Before (L32040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32040)

```diff
-               sF("hash_2", `fract( Pt * ${(0,uF.r)(cF,"vec4","lowz_mods.z","Pi_1.z","Pi_2.z","highz_mods.z")} ) - 0.49999`)
+               as("hash_2", `fract( Pt * ${(0,bs.p)(Ms,"vec4","lowz_mods.z","Pi_1.z","Pi_2.z","highz_mods.z")} ) - 0.49999`)
```

#### 4868. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32043` → after: `L31432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31432) · [Before (L32043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32043)

```diff
-               sF("grad_results", `${(0,uF.Y)(cF,"hash_0 * hash_0 + hash_1 * hash_1 + hash_2 * hash_2")} * ( hash_0 * v1234_x + hash_1 * v1234_y + hash_2 * v1234_z )`)
+               as("grad_results", `${(0,bs.cb)(Ms,"hash_0 * hash_0 + hash_1 * hash_1 + hash_2 * hash_2")} * ( hash_0 * v1234_x + hash_1 * v1234_y + hash_2 * v1234_z )`)
```

#### 4869. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32046` → after: `L31435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31435) · [Before (L32046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32046)

```diff
-               (0, uF.x)(cF, "float", "FINAL_NORMALIZATION", "37.837227241611314102871574478976")
+               (0, bs.y)(Ms, "float", "FINAL_NORMALIZATION", "37.837227241611314102871574478976")
```

#### 4870. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32049` → after: `L31438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31438) · [Before (L32049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32049)

```diff
-               sF("kernel_weights", "v1234_x * v1234_x + v1234_y * v1234_y + v1234_z * v1234_z")
+               as("kernel_weights", "v1234_x * v1234_x + v1234_y * v1234_y + v1234_z * v1234_z")
```

#### 4871. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32052-L32053` → after: `L31441-L31442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31441-L31442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31441-L31442) · [Before (L32052-L32053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32052-L32053)

```diff
-               (0, uF.r)(cF, "vec4", "0.0")
-             });\n\ t\ t\ t\ t\ t\ tkernel_weights = kernel_weights * kernel_weights * kernel_weights;\n\ t\ t\ t\ t\ t\ treturn dot(kernel_weights, grad_results) * FINAL_NORMALIZATION;\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t\n\t\t\t\t\t${(0,uF.B)(cF,"mat3","rotationY",[{name:"y",type:" … [truncated]
+               (0, bs.p)(Ms, "vec4", "0.0")
+             });\n\ t\ t\ t\ t\ t\ tkernel_weights = kernel_weights * kernel_weights * kernel_weights;\n\ t\ t\ t\ t\ t\ treturn dot(kernel_weights, grad_results) * FINAL_NORMALIZATION;\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t\n\t\t\t\t\t${(0,bs.B)(Ms,"mat3","rotationY",[{name:"y",type:" … [truncated]
```

#### 4872. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32055-L32056` → after: `L31444-L31445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31444-L31445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31444-L31445) · [Before (L32055-L32056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32055-L32056)

```diff
-               (0, uF.r)(cF, "mat3", "-cos(y)", "0.0", "-sin(y)", "0.0", "1.0", "0.0", "sin(y)", "0.0", "-cos(y)")
-             };\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t\n\t\t\t\t\t\n\t\t\t\t\t${(0,uF.B)(cF,"float","pcurve",[{name:"x",type:"float"},{name:"a",type:"float"},{name:"b",type:"float"}],`\
+               (0, bs.p)(Ms, "mat3", "-cos(y)", "0.0", "-sin(y)", "0.0", "1.0", "0.0", "sin(y)", "0.0", "-cos(y)")
+             };\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t\n\t\t\t\t\t\n\t\t\t\t\t${(0,bs.B)(Ms,"float","pcurve",[{name:"x",type:"float"},{name:"a",type:"float"},{name:"b",type:"float"}],`\
```

#### 4873. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32060` → after: `L31449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31449) · [Before (L32060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32060)

```diff
-             n\ t\ t\ t\ t\ t\ treturn k * pow(x, a) * pow(1.0 - x, b);\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t${(0,uF.B)(cF,"float","addLine",[{name:"localPos",type:"vec3"},{name:"tickVal",type:"float"},{name:"tiltScale",type:"float"}],`\
+             n\ t\ t\ t\ t\ t\ treturn k * pow(x, a) * pow(1.0 - x, b);\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t${(0,bs.B)(Ms,"float","addLine",[{name:"localPos",type:"vec3"},{name:"tickVal",type:"float"},{name:"tiltScale",type:"float"}],`\
```

#### 4874. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32068` → after: `L31457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31457) · [Before (L32068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32068)

```diff
-               FF("intersection", `dot(\n\t\t\t\t\t\t\tlocalPos * ${(0,uF.r)(cF,"vec3","tiltScale","1.0","tiltScale")},\n\t\t\t\t\t\t\tnormalize(${(0,uF.r)(cF,"vec3","sin(planeAnim) * PLANE_TILT_AMOUNT","1.0","cos(planeAnim) * PLANE_TILT_AMOUNT")})\n\t\t\t\t\t\t)`)
+               ss("intersection", `dot(\n\t\t\t\t\t\t\tlocalPos * ${(0,bs.p)(Ms,"vec3","tiltScale","1.0","tiltScale")},\n\t\t\t\t\t\t\tnormalize(${(0,bs.p)(Ms,"vec3","sin(planeAnim) * PLANE_TILT_AMOUNT","1.0","cos(planeAnim) * PLANE_TILT_AMOUNT")})\n\t\t\t\t\t\t)`)
```

#### 4875. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32071` → after: `L31460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31460) · [Before (L32071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32071)

```diff
-               FF("sawtooth", (0, uF.cb)(cF, "intersection - loopedTickVal", "1.0"))
+               ss("sawtooth", (0, bs.gb)(Ms, "intersection - loopedTickVal", "1.0"))
```

#### 4876. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32074` → after: `L31463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31463) · [Before (L32074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32074)

```diff
-               IF("noisePos", `localPos * 4.0 - ${(0,uF.r)(cF,"vec3","0.0","tickVal * GOLDEN_RATIO * GOLDEN_RATIO","0.0")}`)
+               qs("noisePos", `localPos * 4.0 - ${(0,bs.p)(Ms,"vec3","0.0","tickVal * GOLDEN_RATIO * GOLDEN_RATIO","0.0")}`)
```

#### 4877. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32085` → after: `L31474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31474) · [Before (L32085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32085)

```diff
-             n\ n\ t\ t\ t\ t\ t\ treturn ramp;\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t${(0,bF.e)(cF,"enchantment")}\n\t\t\t\t`,
+             n\ n\ t\ t\ t\ t\ t\ treturn ramp;\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t${(0,vs.b)(Ms,"enchantment")}\n\t\t\t\t`,
```

#### 4878. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32092` → after: `L31481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31481) · [Before (L32092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32092)

```diff
-     (0, iF.n)(JF)
+     (0, gs.h)(Ds)
```

#### 4879. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32094` → after: `L31483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31483) · [Before (L32094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32094)

```diff
-   40337: (FF, cF, IF) => {
+   40335: (ss, Ms, qs) => {
```

#### 4880. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32098-L32099` → after: `L31486-L31488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31486-L31488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31486-L31488) · [Before (L32098-L32099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32098-L32099)

```diff
-       h: () => YF,
-       l: () => kF
+       i: () => Os,
+       k: () => Bs,
+       m: () => ds
```

#### 4881. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32101-L32108` → after: `L31490-L31497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31490-L31497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31490-L31497) · [Before (L32101-L32108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32101-L32108)

```diff
-     var KF = IF(40324),
-       sF = IF(40341),
-       AF = IF(40350),
-       uF = IF(40196),
-       iF = IF(40310),
-       bF = IF(40205),
-       oF = IF(40239),
-       rF = IF(40220);
+     var Ps = qs(40325),
+       as = qs(40341),
+       Ys = qs(40348),
+       bs = qs(40207),
+       gs = qs(40309),
+       vs = qs(40215),
+       Fs = qs(40248),
+       zs = qs(40229);
```

#### 4882. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32111` → after: `L31500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31500) · [Before (L32111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32111)

```diff
-       const KF = (0, oF.v)(FF, zF, function(FF, cF, IF, KF) {
+       const Ps = (0, Fs.t)(ss, Os, function(ss, Ms, qs, Ps) {
```

#### 4883. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32113-L32114` → after: `L31502-L31503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31502-L31503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31502-L31503) · [Before (L32113-L32114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32113-L32114)

```diff
-           UG: FF,
-           uniformWriter: new AF.i(FF),
+           OX: ss,
+           uniformWriter: new Ys.g(ss),
```

#### 4884. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32127` → after: `L31516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31516) · [Before (L32127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32127)

```diff
-       (0, KF.ab)(IF.x, IF.y, IF.z, IF.w, cF) && (IF.x = cF[0], IF.y = cF[1], IF.z = cF[2], IF.w = cF[3], FF.uniformLightVersion++)
+       (0, Ps.R)(qs.x, qs.y, qs.z, qs.w, Ms) && (qs.x = Ms[0], qs.y = Ms[1], qs.z = Ms[2], qs.w = Ms[3], ss.uniformLightVersion++)
```

#### 4885. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32139` → after: `L31528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31528) · [Before (L32139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32139)

```diff
-         ...(0, uF.b)("ENTITY_LIGHT"),
+         ...(0, bs.e)("ENTITY_LIGHT"),
```

#### 4886. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32146` → after: `L31535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31535) · [Before (L32146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32146)

```diff
-         (0, sF.e)(FF, this.UG.IB);
+         (0, as.c)(ss, this.OX.uO);
```

#### 4887. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32148` → after: `L31537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31537) · [Before (L32148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32148)

```diff
-         KF ? (0, rF.i)(FF, KF) : QF.disableUnusedSpecularTerm(FF, AF);
+         Ps ? (0, zs.c)(ss, Ps) : os.disableUnusedSpecularTerm(ss, Ys);
```

#### 4888. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32153` → after: `L31542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31542) · [Before (L32153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32153)

```diff
-         return (0, iF.e)(this.uniformLevels ? [...AF.g, {
+         return (0, gs.c)(this.uniformLevels ? [...Ys.e, {
```

#### 4889. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32156` → after: `L31545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31545) · [Before (L32156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32156)

```diff
-         }] : AF.g, "both", FF)
+         }] : Ys.e, "both", ss)
```

#### 4890. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32162` → after: `L31551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31551) · [Before (L32162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32162)

```diff
-         return (0, AF.r)(this.UG) + this.uniformLightVersion
+         return (0, Ys.o)(this.OX) + this.uniformLightVersion
```

#### 4891. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32165` → after: `L31554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31554) · [Before (L32165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32165)

```diff
-         this.UG.IB && !this.uniformLevels && FF.push("aLightLevels")
+         this.OX.uO && !this.uniformLevels && ss.push("aLightLevels")
```

#### 4892. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32169` → after: `L31558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31558) · [Before (L32169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32169)

```diff
-           const FF = this.uniformLevels ? (0, bF.Db)(cF, "uEntityLightLevels") : (0, bF.Ib)(cF, "aLightLevels");
+           const ss = this.uniformLevels ? (0, vs.Jb)(Ms, "uEntityLightLevels") : (0, vs.Vb)(Ms, "aLightLevels");
```

#### 4893. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32171-L32172` → after: `L31560-L31561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31560-L31561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31560-L31561) · [Before (L32171-L32172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32171-L32172)

```diff
-             CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t#ifdef BLOXD_LIGHTING\n\t\t\t\t\t\t${this.uniformLevels?"":(0,bF.h)(cF,"aLightLevels","vec4","mediump")}\n\t\t\t\t\t\t${(0,KF.T)(cF)}\n\t\t\t\t\t#endif\n\t\t\t\t`,
-             CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t#ifdef BLOXD_LIGHTING\n\t\t\t\t\t{\n\t\t\t\t\t\t${(0,KF.Q)(cF,FF)}\n\t\t\t\t\t\t${(0,bF.G)(cF,"vec3","blockLightContrib",(0,KF.n)(cF,"lightLevels.rgb"))}\n\t\t\t\t\t\t${(0,bF.G)(cF,"vec3","skyContrib",`mix(${(0,bF.Db)(cF,"uAmbientL … [truncated]
+             CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t#ifdef BLOXD_LIGHTING\n\t\t\t\t\t\t${this.uniformLevels?"":(0,vs.i)(Ms,"aLightLevels","vec4","mediump")}\n\t\t\t\t\t\t${(0,Ps.K)(Ms)}\n\t\t\t\t\t#endif\n\t\t\t\t`,
+             CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t#ifdef BLOXD_LIGHTING\n\t\t\t\t\t{\n\t\t\t\t\t\t${(0,Ps.I)(Ms,ss)}\n\t\t\t\t\t\t${(0,vs.G)(Ms,"vec3","blockLightContrib",(0,Ps.m)(Ms,"lightLevels.rgb"))}\n\t\t\t\t\t\t${(0,vs.G)(Ms,"vec3","skyContrib",`mix(${(0,vs.Jb)(Ms,"uAmbientL … [truncated]
```

#### 4894. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32176-L32177` → after: `L31565-L31566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31565-L31566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31565-L31566) · [Before (L32176-L32177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32176-L32177)

```diff
-           CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t#ifdef BLOXD_LIGHTING\n\t\t\t\t\t\t${(0,KF.T)(cF)}\n\t\t\t\t\t#endif\n\t\t\t\t`,
-           CUSTOM_FRAGMENT_BEFORE_FOG: (0, KF.N)(cF)
+           CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t#ifdef BLOXD_LIGHTING\n\t\t\t\t\t\t${(0,Ps.K)(Ms)}\n\t\t\t\t\t#endif\n\t\t\t\t`,
+           CUSTOM_FRAGMENT_BEFORE_FOG: (0, Ps.H)(Ms)
```

#### 4895. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32181` → after: `L31570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31570) · [Before (L32181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32181)

```diff
-     (0, rF.n)(zF)
+     (0, zs.h)(Os)
```

#### 4896. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32183` → after: `L31572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31572) · [Before (L32183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32183)

```diff
-   40220: (FF, cF, IF) => {
+   40229: (ss, Ms, qs) => {
```

#### 4897. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32189-L32193` → after: `L31578-L31582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31578-L31582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31578-L31582) · [Before (L32189-L32193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32189-L32193)

```diff
-       e: () => uF,
-       i: () => KF,
-       j: () => AF,
-       k: () => oF,
-       n: () => bF
+       b: () => bs,
+       c: () => Ps,
+       f: () => Ys,
+       g: () => Fs,
+       h: () => vs
```

#### 4898. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32195` → after: `L31584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31584) · [Before (L32195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32195)

```diff
-     const sF = new WeakMap;
+     const as = new WeakMap;
```

#### 4899. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32198` → after: `L31587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31587) · [Before (L32198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32198)

```diff
-       let cF = sF.get(FF);
+       let Ms = as.get(ss);
```

#### 4900. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32202` → after: `L31591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31591) · [Before (L32202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32202)

```diff
-         sF.set(FF, cF)
+         as.set(ss, Ms)
```

#### 4901. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32226` → after: `L31615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31615) · [Before (L32226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32226)

```diff
-   40213: (FF, cF, IF) => {
+   40221: (ss, Ms, qs) => {
```

#### 4902. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32228` → after: `L31617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31617) · [Before (L32228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32228)

```diff
-       e: () => sF
+       b: () => as
```

#### 4903. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32230` → after: `L31619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31619) · [Before (L32230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32230)

```diff
-     var KF = IF(40205);
+     var Ps = qs(40215);
```

#### 4904. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32232-L32233` → after: `L31621-L31622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31621-L31622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31621-L31622) · [Before (L32232-L32233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32232-L32233)

```diff
-     function sF(FF, cF) {
-       return `\n\t\t${(0,KF.B)(FF,"vec3",`${cF}Rgb2hsv`,[{name:"c",type:"vec3"}],`\
+     function as(ss, Ms) {
+       return `\n\t\t${(0,Ps.B)(ss,"vec3",`${Ms}Rgb2hsv`,[{name:"c",type:"vec3"}],`\
```

#### 4905. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32235` → after: `L31624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31624) · [Before (L32235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32235)

```diff
-         (0, KF.G)(FF, "vec4", "K", (0, KF.r)(FF, "vec4", "0.0", "-1.0 / 3.0", "2.0 / 3.0", "-1.0"))
+         (0, Ps.G)(ss, "vec4", "K", (0, Ps.p)(ss, "vec4", "0.0", "-1.0 / 3.0", "2.0 / 3.0", "-1.0"))
```

#### 4906. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32238` → after: `L31627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31627) · [Before (L32238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32238)

```diff
-         (0, KF.G)(FF, "vec4", "p", `mix(${(0,KF.r)(FF,"vec4","c.bg","K.wz")}, ${(0,KF.r)(FF,"vec4","c.gb","K.xy")}, step(c.b, c.g))`)
+         (0, Ps.G)(ss, "vec4", "p", `mix(${(0,Ps.p)(ss,"vec4","c.bg","K.wz")}, ${(0,Ps.p)(ss,"vec4","c.gb","K.xy")}, step(c.b, c.g))`)
```

#### 4907. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32241` → after: `L31630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31630) · [Before (L32241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32241)

```diff
-         (0, KF.G)(FF, "vec4", "q", `mix(${(0,KF.r)(FF,"vec4","p.xyw","c.r")}, ${(0,KF.r)(FF,"vec4","c.r","p.yzx")}, step(p.x, c.r))`)
+         (0, Ps.G)(ss, "vec4", "q", `mix(${(0,Ps.p)(ss,"vec4","p.xyw","c.r")}, ${(0,Ps.p)(ss,"vec4","c.r","p.yzx")}, step(p.x, c.r))`)
```

#### 4908. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32250` → after: `L31639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31639) · [Before (L32250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32250)

```diff
-         (0, KF.r)(FF, "vec3", "abs(q.z + (q.w - q.y) / (6.0 * d + e))", "d / (q.x + e)", "q.x")
+         (0, Ps.p)(ss, "vec3", "abs(q.z + (q.w - q.y) / (6.0 * d + e))", "d / (q.x + e)", "q.x")
```

#### 4909. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32252` → after: `L31641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31641) · [Before (L32252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32252)

```diff
-       n\ t\ t`)}\n\n\t\t${(0,KF.B)(FF,"vec3",`${cF}Hsv2rgb`,[{name:"c",type:"vec3"}],`\
+       n\ t\ t`)}\n\n\t\t${(0,Ps.B)(ss,"vec3",`${Ms}Hsv2rgb`,[{name:"c",type:"vec3"}],`\
```

#### 4910. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32254` → after: `L31643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31643) · [Before (L32254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32254)

```diff
-         (0, KF.G)(FF, "vec4", "K", (0, KF.r)(FF, "vec4", "1.0", "2.0 / 3.0", "1.0 / 3.0", "3.0"))
+         (0, Ps.G)(ss, "vec4", "K", (0, Ps.p)(ss, "vec4", "1.0", "2.0 / 3.0", "1.0 / 3.0", "3.0"))
```

#### 4911. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32260` → after: `L31649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31649) · [Before (L32260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32260)

```diff
-         (0, KF.r)(FF, "vec3", "0.0")
+         (0, Ps.p)(ss, "vec3", "0.0")
```

#### 4912. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32262` → after: `L31651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31651) · [Before (L32262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32262)

```diff
-         (0, KF.r)(FF, "vec3", "1.0")
+         (0, Ps.p)(ss, "vec3", "1.0")
```

#### 4913. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32267` → after: `L31656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31656) · [Before (L32267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32267)

```diff
-   40821: (FF, cF, IF) => {
+   40877: (ss, Ms, qs) => {
```

#### 4914. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32269-L32271` → after: `L31658-L31660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31658-L31660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31658-L31660) · [Before (L32269-L32271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32269-L32271)

```diff
-       d: () => bF,
-       g: () => rF,
-       j: () => oF
+       b: () => vs,
+       f: () => zs,
+       i: () => Fs
```

#### 4915. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32273-L32277` → after: `L31662-L31666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31662-L31666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31662-L31666) · [Before (L32273-L32277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32273-L32277)

```diff
-     var KF = IF(40324),
-       sF = IF(40196),
-       AF = IF(40205),
-       uF = IF(40239),
-       iF = IF(40220);
+     var Ps = qs(40325),
+       as = qs(40207),
+       Ys = qs(40215),
+       bs = qs(40248),
+       gs = qs(40229);
```

#### 4916. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32284` → after: `L31673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31673) · [Before (L32284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32284)

```diff
-           ...(0, sF.b)("TERRAIN_FADE"),
+           ...(0, as.e)("TERRAIN_FADE"),
```

#### 4917. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32292` → after: `L31681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31681) · [Before (L32292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32292)

```diff
-           const IF = (0, AF.$)(cF);
+           const qs = (0, Ys.eb)(Ms);
```

#### 4918. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32294-L32295` → after: `L31683-L31684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31683-L31684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31683-L31684) · [Before (L32294-L32295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32294-L32295)

```diff
-             CUSTOM_FRAGMENT_DEFINITIONS: `\n                ${(0,KF.s)(cF)}\n            `,
-             CUSTOM_FRAGMENT_MAIN_BEGIN: `\n                #ifdef ${bF}\n                if (${IF} < 255.0 / 256.0 && ${IF} < bayerDither(${(0,AF.Q)(cF)}.xy)) {\n                    discard;\n                }\n                #endif\n            `,
+             CUSTOM_FRAGMENT_DEFINITIONS: `\n                ${(0,Ps.r)(Ms)}\n            `,
+             CUSTOM_FRAGMENT_MAIN_BEGIN: `\n                #ifdef ${vs}\n                if (${qs} < 255.0 / 256.0 && ${qs} < bayerDither(${(0,Ys.T)(Ms)}.xy)) {\n                    discard;\n                }\n                #endif\n            `,
```

#### 4919. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32303-L32306` → after: `L31692-L31695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31692-L31695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31692-L31695) · [Before (L32303-L32306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32303-L32306)

```diff
-         const cF = (0, uF.Z)(FF, 1, !1),
-           IF = (0, uF.$)(FF, 1, !1);
-         (0, uF.nb)(FF, {
-           transparencyMode: cF ? uF.r.alphaBlend : IF ? uF.r.alphaTest : uF.r.opaque
+         const Ms = (0, bs.T)(ss, 1, !1),
+           qs = (0, bs.W)(ss, 1, !1);
+         (0, bs.mb)(ss, {
+           transparencyMode: Ms ? bs.q.alphaBlend : qs ? bs.q.alphaTest : bs.q.opaque
```

#### 4920. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32308` → after: `L31697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31697) · [Before (L32308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32308)

```diff
-       }(0, uF.v)(FF, oF, {
+       }(0, bs.t)(ss, Fs, {
```

#### 4921. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32312` → after: `L31701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31701) · [Before (L32312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32312)

```diff
-     }(0, iF.n)(oF)
+     }(0, gs.h)(Fs)
```

#### 4922. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32314` → after: `L31703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31703) · [Before (L32314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32314)

```diff
-   40825: (FF, cF, IF) => {
+   40880: (ss, Ms, qs) => {
```

#### 4923. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32319-L32320` → after: `L31708-L31709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31708-L31709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31708-L31709) · [Before (L32319-L32320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32319-L32320)

```diff
-       k: () => BF,
-       m: () => YF
+       l: () => is,
+       p: () => Bs
```

#### 4924. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32322-L32329` → after: `L31711-L31718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31711-L31718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31711-L31718) · [Before (L32322-L32329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32322-L32329)

```diff
-     var KF = IF(40324),
-       sF = IF(40341),
-       AF = IF(40350),
-       uF = IF(40196),
-       iF = IF(40310),
-       bF = IF(40205),
-       oF = IF(40239),
-       rF = IF(40220);
+     var Ps = qs(40325),
+       as = qs(40341),
+       Ys = qs(40348),
+       bs = qs(40207),
+       gs = qs(40309),
+       vs = qs(40215),
+       Fs = qs(40248),
+       zs = qs(40229);
```

#### 4925. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32345` → after: `L31734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31734) · [Before (L32345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32345)

```diff
-         ...(0, uF.b)("TERRAIN_LIGHT"),
+         ...(0, bs.e)("TERRAIN_LIGHT"),
```

#### 4926. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32356` → after: `L31745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31745) · [Before (L32356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32356)

```diff
-         (0, sF.e)(FF, this.UG.IB), FF.BLOXD_LIGHT_WORD = QF.has(IF);
+         (0, as.c)(ss, this.OX.uO), ss.BLOXD_LIGHT_WORD = os.has(qs);
```

#### 4927. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32358` → after: `L31747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31747) · [Before (L32358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32358)

```diff
-         AF || this.warnedMissingNormals || (this.warnedMissingNormals = !0, console.error(`Material "${this.material.name}" has the terrain directional light but a mesh with no normals; it will render without a directional term. Give the mesh normals.`)), FF.BLOXD_TERRAIN_DIRECTI … [truncated]
+         Ys || this.warnedMissingNormals || (this.warnedMissingNormals = !0, console.error(`Material "${this.material.name}" has the terrain directional light but a mesh with no normals; it will render without a directional term. Give the mesh normals.`)), ss.BLOXD_TERRAIN_DIRECTI … [truncated]
```

#### 4928. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32361` → after: `L31750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31750) · [Before (L32361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32361)

```diff
-         this.UG.IB && FF.push("aPackedLightLevels")
+         this.OX.uO && ss.push("aPackedLightLevels")
```

#### 4929. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32364` → after: `L31753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31753) · [Before (L32364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32364)

```diff
-         const cF = (0, iF.e)(AF.g, "both", FF);
+         const Ms = (0, gs.c)(Ys.e, "both", ss);
```

#### 4930. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32366-L32367` → after: `L31755-L31756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31755-L31756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31755-L31756) · [Before (L32366-L32367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32366-L32367)

```diff
-         const IF = (0, iF.e)([...(0, KF.A)(this.dirLightCount), KF.m], "vertex", FF);
-         return (0, bF.Z)(FF) ? {
+         const qs = (0, gs.c)([...(0, Ps.x)(this.dirLightCount), Ps.k], "vertex", ss);
+         return (0, vs.db)(ss) ? {
```

#### 4931. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32371` → after: `L31760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31760) · [Before (L32371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32371)

```diff
-           vertex: `${cF.vertex}\n${IF.vertex}`,
+           vertex: `${Ms.vertex}\n${qs.vertex}`,
```

#### 4932. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32380` → after: `L31769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31769) · [Before (L32380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32380)

```diff
-         return (0, AF.r)(this.UG) + (0, AF.x)(this.UG).version
+         return (0, Ys.o)(this.OX) + (0, Ys.s)(this.OX).version
```

#### 4933. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32384-L32385` → after: `L31773-L31774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31773-L31774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31773-L31774) · [Before (L32384-L32385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32384-L32385)

```diff
-           CUSTOM_VERTEX_DEFINITIONS: `\n                    ${(0,KF.bb)(cF)}\n                    ${(0,KF.G)(cF)}\n                `,
-           CUSTOM_VERTEX_MAIN_END: `\n                    ${(0,KF.eb)(cF)}\n                    ${(0,KF.J)(cF,this.dirLightCount)}\n                    ${(0,KF.D)(cF)}\n                `
+           CUSTOM_VERTEX_DEFINITIONS: `\n                    ${(0,Ps.S)(Ms)}\n                    ${(0,Ps.B)(Ms)}\n                `,
+           CUSTOM_VERTEX_MAIN_END: `\n                    ${(0,Ps.T)(Ms)}\n                    ${(0,Ps.E)(Ms,this.dirLightCount)}\n                    ${(0,Ps.z)(Ms)}\n                `
```

#### 4934. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32387-L32389` → after: `L31776-L31778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31776-L31778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31776-L31778) · [Before (L32387-L32389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32387-L32389)

```diff
-           CUSTOM_FRAGMENT_DEFINITIONS: `\n                    ${(0,KF._)(cF)}\n                    ${(0,KF.G)(cF)}\n                `,
-           CUSTOM_FRAGMENT_BEFORE_FOG: (0, KF.W)(cF),
-           [(0, KF.u)(cF)]: `\n                    ${(0,KF.y)(cF)}\n                    ${(0,KF.t)(cF)}\n                `
+           CUSTOM_FRAGMENT_DEFINITIONS: `\n                    ${(0,Ps.O)(Ms)}\n                    ${(0,Ps.B)(Ms)}\n                `,
+           CUSTOM_FRAGMENT_BEFORE_FOG: (0, Ps.M)(Ms),
+           [(0, Ps.u)(Ms)]: `\n                    ${(0,Ps.v)(Ms)}\n                    ${(0,Ps.s)(Ms)}\n                `
```

#### 4935. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32396` → after: `L31785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31785) · [Before (L32396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32396)

```diff
-       const KF = (0, AF.z)(FF.model.view);
+       const Ps = (0, Ys.w)(ss.model.view);
```

#### 4936. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32398-L32401` → after: `L31787-L31790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31787-L31790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31787-L31790) · [Before (L32398-L32401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32398-L32401)

```diff
-         UG: FF,
-         uniformWriter: new AF.i(FF),
-         dirLightWriter: KF > 0 ? new AF.d(FF.model.view, KF) : null,
-         unshadedLayersWriter: KF > 0 ? new AF.l((0, AF.x)(FF)) : null,
+         OX: ss,
+         uniformWriter: new Ys.g(ss),
+         dirLightWriter: Ps > 0 ? new Ys.b(ss.model.view, Ps) : null,
+         unshadedLayersWriter: Ps > 0 ? new Ys.i((0, Ys.s)(ss)) : null,
```

#### 4937. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32403` → after: `L31792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31792) · [Before (L32403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32403)

```diff
-         acF: IF,
+         uMs: qs,
```

#### 4938. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32410-L32412` → after: `L31799-L31801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31799-L31801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31799-L31801) · [Before (L32410-L32412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32410-L32412)

```diff
-       const IF = (0, oF.gb)(FF);
-       (0, oF.C)(IF, zF.name) || (0, oF.v)(IF, zF, BF(cF, FF)), FF.checkReadyOnlyOnce = !0, (0, oF.hb)(FF, !0)
-     }(0, rF.n)(zF)
+       const qs = (0, Fs.eb)(ss);
+       (0, Fs.x)(qs, Os.name) || (0, Fs.t)(qs, Os, is(Ms, ss)), ss.checkReadyOnlyOnce = !0, (0, Fs.gb)(ss, !0)
+     }(0, zs.h)(Os)
```

#### 4939. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32414` → after: `L31803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31803) · [Before (L32414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32414)

```diff
-   40298: (FF, cF, IF) => {
+   40296: (ss, Ms, qs) => {
```

#### 4940. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32416-L32417` → after: `L31805-L31806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31805-L31806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31805-L31806) · [Before (L32416-L32417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32416-L32417)

```diff
-       e: () => BF,
-       g: () => rF
+       d: () => is,
+       h: () => zs
```

#### 4941. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32419-L32423` → after: `L31808-L31812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31808-L31812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31808-L31812) · [Before (L32419-L32423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32419-L32423)

```diff
-     var KF = IF(40302),
-       sF = IF(40196),
-       AF = IF(40310),
-       uF = IF(40205),
-       iF = IF(40220);
+     var Ps = qs(40303),
+       as = qs(40207),
+       Ys = qs(40309),
+       bs = qs(40215),
+       gs = qs(40229);
```

#### 4942. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32447` → after: `L31836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31836) · [Before (L32447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32447)

```diff
-         frameMs: sF
+         frameMs: as
```

#### 4943. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32453` → after: `L31842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31842) · [Before (L32453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32453)

```diff
-         ticksPerFrame: GF(sF),
+         ticksPerFrame: Xs(as),
```

#### 4944. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32459` → after: `L31848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31848) · [Before (L32459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32459)

```diff
-       return FF > 0 ? FF / KF.d : 1
+       return ss > 0 ? ss / Ps.c : 1
```

#### 4945. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32463-L32464` → after: `L31852-L31853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31852-L31853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31852-L31853) · [Before (L32463-L32464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32463-L32464)

```diff
-       const cF = (0, uF.W)(FF, "animTick", "uStripTick");
-       return (0, uF.cb)(FF, `floor(${cF} / ${(0,uF.Db)(FF,"uStripTicksPerFrame")})`, (0, uF.Db)(FF, "uStripFrames"))
+       const Ms = (0, bs.$)(ss, "animTick", "uStripTick");
+       return (0, bs.gb)(ss, `floor(${Ms} / ${(0,bs.Jb)(ss,"uStripTicksPerFrame")})`, (0, bs.Jb)(ss, "uStripFrames"))
```

#### 4946. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32468` → after: `L31857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31857) · [Before (L32468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32468)

```diff
-       return `clamp(${cF}, ${(0,uF.r)(FF,"vec2","0.0")}, ${(0,uF.r)(FF,"vec2","1.0 - 1.0 / 2048.0")})`
+       return `clamp(${Ms}, ${(0,bs.p)(ss,"vec2","0.0")}, ${(0,bs.p)(ss,"vec2","1.0 - 1.0 / 2048.0")})`
```

#### 4947. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32472` → after: `L31861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31861) · [Before (L32472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32472)

```diff
-       return (0, uF.r)(FF, "vec2", `${cF}.x / ${(0,uF.Db)(FF,"uStripColumns")}`, `(${cF}.y + ${IF}) / ${(0,uF.Db)(FF,"uStripRows")}`)
+       return (0, bs.p)(ss, "vec2", `${Ms}.x / ${(0,bs.Jb)(ss,"uStripColumns")}`, `(${Ms}.y + ${qs}) / ${(0,bs.Jb)(ss,"uStripRows")}`)
```

#### 4948. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32479-L32480` → after: `L31868-L31869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31868-L31869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31868-L31869) · [Before (L32479-L32480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32479-L32480)

```diff
-         defines: () => (0, sF.b)("TEXTURE_STRIP"),
-         getUniforms: FF => (0, AF.e)((0, uF.Z)(FF) ? oF : bF, "fragment", FF),
+         defines: () => (0, as.e)("TEXTURE_STRIP"),
+         getUniforms: ss => (0, Ys.c)((0, bs.db)(ss) ? Fs : vs, "fragment", ss),
```

#### 4949. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32482` → after: `L31871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31871) · [Before (L32482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32482)

```diff
-           FF.updateFloat("uStripTick", (0, KF.i)(cF) % (this.frames * this.ticksPerFrame)), FF.updateFloat("uStripFrames", this.frames), FF.updateFloat("uStripRows", this.rows), FF.updateFloat("uStripColumns", this.columns), FF.updateFloat("uStripTicksPerFrame", this.ticksPerFram … [truncated]
+           ss.updateFloat("uStripTick", (0, Ps.f)(Ms) % (this.frames * this.ticksPerFrame)), ss.updateFloat("uStripFrames", this.frames), ss.updateFloat("uStripRows", this.rows), ss.updateFloat("uStripColumns", this.columns), ss.updateFloat("uStripTicksPerFrame", this.ticksPerFram … [truncated]
```

#### 4950. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32489-L32491` → after: `L31878-L31880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31878-L31880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31878-L31880) · [Before (L32489-L32491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32489-L32491)

```diff
-           const IF = (0, uF.Db)(cF, "uStripColumns"),
-             KF = YF(cF, QF(cF, (0, uF.S)(cF, "vMainUV1")), "stripFrame"),
-             sF = `(${IF} - 1.0) * ${(0,uF.lb)(cF,"diffuseSampler",`stripUv + ${(0,uF.r)(cF,"vec2",`1.0 / ${IF}`,"0.0")}`)}.r`;
+           const qs = (0, bs.Jb)(Ms, "uStripColumns"),
+             Ps = Bs(Ms, os(Ms, (0, bs._)(Ms, "vMainUV1")), "stripFrame"),
+             as = `(${qs} - 1.0) * ${(0,bs.pb)(Ms,"diffuseSampler",`stripUv + ${(0,bs.p)(Ms,"vec2",`1.0 / ${qs}`,"0.0")}`)}.r`;
```

#### 4951. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32493-L32494` → after: `L31882-L31883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31882-L31883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31882-L31883) · [Before (L32493-L32494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32493-L32494)

```diff
-             [(0, uF.K)(cF)]: `\n                ${(0,uF.G)(cF,"float","stripFrame",kF(cF))}\n                ${(0,uF.G)(cF,"vec2","stripUv",KF)}\n                baseColor = ${(0,uF.lb)(cF,"diffuseSampler","stripUv")};\n                ${(0,uF.G)(cF,"float",zF,sF)}\n            ` … [truncated]
-             CUSTOM_FRAGMENT_BEFORE_FOG: `\n                ${(0,uF.pb)(cF,"color",`mix(color.rgb, baseColor.rgb, ${zF})`)}\n            `
+             [(0, bs.I)(Ms)]: `\n                ${(0,bs.G)(Ms,"float","stripFrame",ds(Ms))}\n                ${(0,bs.G)(Ms,"vec2","stripUv",Ps)}\n                baseColor = ${(0,bs.pb)(Ms,"diffuseSampler","stripUv")};\n                ${(0,bs.G)(Ms,"float",Os,as)}\n            ` … [truncated]
+             CUSTOM_FRAGMENT_BEFORE_FOG: `\n                ${(0,bs.tb)(Ms,"color",`mix(color.rgb, baseColor.rgb, ${Os})`)}\n            `
```

#### 4952. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32497` → after: `L31886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31886) · [Before (L32497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32497)

```diff
-         xY() {
+         WB() {
```

#### 4953. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32499` → after: `L31888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31888) · [Before (L32499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32499)

```diff
-             cF = (0, uF.Db)(FF, "uStripColumns"),
+             Ms = (0, bs.Jb)(ss, "uStripColumns"),
```

#### 4954. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32501` → after: `L31890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31890) · [Before (L32501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32501)

```diff
-             KF = (0, uF.S)(FF, "vMainUV1");
+             Ps = (0, bs._)(ss, "vMainUV1");
```

#### 4955. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32504-L32505` → after: `L31893-L31894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31893-L31894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31893-L31894) · [Before (L32504-L32505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32504-L32505)

```diff
-               cells: `vec2f(${cF}, ${(0,uF.Db)(FF,"uStripRows")})`,
-               layers: [`${IF} * ${cF}`],
+               cells: `vec2f(${Ms}, ${(0,bs.Jb)(ss,"uStripRows")})`,
+               layers: [`${qs} * ${Ms}`],
```

#### 4956. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32507` → after: `L31896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31896) · [Before (L32507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32507)

```diff
-               levelUv: YF(FF, KF, `(${IF})`)
+               levelUv: Bs(ss, Ps, `(${qs})`)
```

#### 4957. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32513` → after: `L31902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31902) · [Before (L32513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32513)

```diff
-     (0, iF.n)(BF)
+     (0, gs.h)(is)
```

#### 4958. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32515` → after: `L31904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31904) · [Before (L32515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32515)

```diff
-   40352: (FF, cF, IF) => {
+   40354: (ss, Ms, qs) => {
```

#### 4959. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32519-L32520` → after: `L31907-L31909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31907-L31909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31907-L31909) · [Before (L32519-L32520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32519-L32520)

```diff
-       f: () => sF,
-       h: () => uF
+       g: () => Ps,
+       j: () => as,
+       l: () => bs
```

#### 4960. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32526` → after: `L31915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31915) · [Before (L32526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32526)

```diff
-       sF = {
+       as = {
```

#### 4961. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32536` → after: `L31925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31925) · [Before (L32536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32536)

```diff
-         this.matrices = new Float32Array(64), this.worldMatrix = this.matrices.subarray(0, 16), this.viewMatrix = this.matrices.subarray(16, 32), this.projectionMatrix = this.matrices.subarray(32, 48), this.viewProjectionMatrix = this.matrices.subarray(48, 64), this.eye = new Flo … [truncated]
+         this.matrices = new Float32Array(64), this.worldMatrix = this.matrices.subarray(0, 16), this.viewMatrix = this.matrices.subarray(16, 32), this.projectionMatrix = this.matrices.subarray(32, 48), this.viewProjectionMatrix = this.matrices.subarray(48, 64), this.eye = new Flo … [truncated]
```

#### 4962. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32540` → after: `L31929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31929) · [Before (L32540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32540)

```diff
-   40885: (FF, cF, IF) => {
+   40938: (ss, Ms, qs) => {
```

#### 4963. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32542-L32544` → after: `L31931-L31933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31931-L31933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31931-L31933) · [Before (L32542-L32544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32542-L32544)

```diff
-       e: () => GF,
-       f: () => QF,
-       i: () => kF
+       c: () => Xs,
+       g: () => os,
+       j: () => ds
```

#### 4964. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32546-L32547` → after: `L31935-L31936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31935-L31936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31935-L31936) · [Before (L32546-L32547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32546-L32547)

```diff
-     var KF = IF(40376);
-     const sF = ["position", "normal", "tangent"],
+     var Ps = qs(40378);
+     const as = ["position", "normal", "tangent"],
```

#### 4965. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32550-L32552` → after: `L31939-L31941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31939-L31941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31939-L31941) · [Before (L32550-L32552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32550-L32552)

```diff
-     function uF(FF, cF, IF, sF, uF, iF) {
-       const bF = "position" === cF ? KF.C : KF.E;
-       for (let KF = sF; KF < uF; KF += "tangent" === cF ? 4 : 3) {
+     function bs(ss, Ms, qs, as, bs, gs) {
+       const vs = "position" === Ms ? Ps.E : Ps.I;
+       for (let Ps = as; Ps < bs; Ps += "tangent" === Ms ? 4 : 3) {
```

#### 4966. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32554-L32555` → after: `L31943-L31944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31943-L31944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31943-L31944) · [Before (L32554-L32555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32554-L32555)

```diff
-         const sF = Math.sqrt(AF[0] * AF[0] + AF[1] * AF[1] + AF[2] * AF[2]),
-           uF = iF && "position" !== cF && 0 !== sF && 1 !== sF ? 1 / sF : 1;
+         const as = Math.sqrt(Ys[0] * Ys[0] + Ys[1] * Ys[1] + Ys[2] * Ys[2]),
+           bs = gs && "position" !== Ms && 0 !== as && 1 !== as ? 1 / as : 1;
```

#### 4967. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32569` → after: `L31958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31958) · [Before (L32569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32569)

```diff
-         named: sF
+         named: as
```

#### 4968. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32575` → after: `L31964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31964) · [Before (L32575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32575)

```diff
-         ...sF
+         ...as
```

#### 4969. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32596` → after: `L31985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31985) · [Before (L32596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32596)

```diff
-         indices: sF,
+         indices: as,
```

#### 4970. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32605` → after: `L31994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R31994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L31994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L31994) · [Before (L32605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32605)

```diff
-         indices: Array.from(sF),
+         indices: Array.from(as),
```

#### 4971. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32613` → after: `L32002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32002) · [Before (L32613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32613)

```diff
-       for (const AF of sF) {
+       for (const Ys of as) {
```

#### 4972. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32631` → after: `L32020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32020) · [Before (L32631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32631)

```diff
-             return null !== (cF = bF(IF)[iF]) && void 0 !== cF ? cF : []
+             return null !== (Ms = vs(qs)[gs]) && void 0 !== Ms ? Ms : []
```

#### 4973. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32640` → after: `L32029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32029) · [Before (L32640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32640)

```diff
-           KF && sF.includes(iF) && uF(AF, iF, KF, rF, rF + bF.length, !1), rF += bF.length
+           Ps && as.includes(gs) && bs(Ys, gs, Ps, zs, zs + vs.length, !1), zs += vs.length
```

#### 4974. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32655` → after: `L32044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32044) · [Before (L32655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32655)

```diff
-         const sF = kF.length;
+         const as = ds.length;
```

#### 4975. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32657` → after: `L32046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32046) · [Before (L32657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32657)

```diff
-         KF && (cF > 0 || QF) && iF(KF) && rF(kF, sF, kF.length), YF += IF.positions.length / 3
+         Ps && (Ms > 0 || os) && gs(Ps) && zs(ds, as, ds.length), Bs += qs.positions.length / 3
```

#### 4976. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32667` → after: `L32056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32056) · [Before (L32667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32667)

```diff
-   40522: (FF, cF, IF) => {
+   40532: (ss, Ms, qs) => {
```

#### 4977. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32674` → after: `L32063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32063) · [Before (L32674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32674)

```diff
-         sF = [.5, .5],
+         as = [.5, .5],
```

#### 4978. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32679` → after: `L32068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32068) · [Before (L32679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32679)

```diff
-         KF.push(cF * FF, cF * IF, 0), sF.push((FF + 1) / 2, (1 - IF) / 2)
+         Ps.push(Ms * ss, Ms * qs, 0), as.push((ss + 1) / 2, (1 - qs) / 2)
```

#### 4979. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32681` → after: `L32070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32070) · [Before (L32681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32681)

```diff
-       KF.push(KF[3], KF[4], KF[5]), sF.push(sF[2], sF[3]);
+       Ps.push(Ps[3], Ps[4], Ps[5]), as.push(as[2], as[3]);
```

#### 4980. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32690` → after: `L32079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32079) · [Before (L32690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32690)

```diff
-         uvs: sF,
+         uvs: as,
```

#### 4981. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32695` → after: `L32084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32084) · [Before (L32695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32695)

```diff
-     function sF(FF) {
+     function as(ss) {
```

#### 4982. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32701` → after: `L32090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32090) · [Before (L32701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32701)

```diff
-       const sF = cF / 2,
+       const as = Ms / 2,
```

#### 4983. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32703` → after: `L32092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32092) · [Before (L32703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32703)

```diff
-         uF = [-sF, -AF, 0, sF, -AF, 0, sF, AF, 0, -sF, AF, 0],
+         bs = [-as, -Ys, 0, as, -Ys, 0, as, Ys, 0, -as, Ys, 0],
```

#### 4984. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32708` → after: `L32097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32097) · [Before (L32708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32708)

```diff
-         const [FF, cF, IF, sF] = KF;
+         const [ss, Ms, qs, as] = Ps;
```

#### 4985. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32710` → after: `L32099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32099) · [Before (L32710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32710)

```diff
-         for (let KF = 0; KF < 8; KF += 2) bF.push(FF + (IF - FF) * bF[KF], cF + (sF - cF) * bF[KF + 1]);
+         for (let Ps = 0; Ps < 8; Ps += 2) vs.push(ss + (qs - ss) * vs[Ps], Ms + (as - Ms) * vs[Ps + 1]);
```

#### 4986. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32726` → after: `L32115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32115) · [Before (L32726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32726)

```diff
-         inside: sF = !1,
+         inside: as = !1,
```

#### 4987. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32731` → after: `L32120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32120) · [Before (L32731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32731)

```diff
-         bF = sF ? -1 : 1,
+         vs = as ? -1 : 1,
```

#### 4988. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32745-L32747` → after: `L32134-L32136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32134-L32136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32134-L32136) · [Before (L32745-L32747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32745-L32747)

```diff
-         for (let sF = 0; sF < 4; sF++) oF.push(bF * QF, bF * YF, bF * zF);
-         const [cF, IF, KF, uF] = null !== (kF = null === AF || void 0 === AF ? void 0 : AF[FF / 4]) && void 0 !== kF ? kF : [0, 0, 1, 1];
-         rF.push(KF, uF, cF, uF, cF, IF, KF, IF), GF.push(...sF ? [FF + 2, FF + 1, FF, FF + 3, FF + 2, FF] : [FF, FF + 1, FF + 2, FF, FF + 2, FF + 3])
+         for (let as = 0; as < 4; as++) Fs.push(vs * os, vs * Bs, vs * Os);
+         const [Ms, qs, Ps, bs] = null !== (ds = null === Ys || void 0 === Ys ? void 0 : Ys[ss / 4]) && void 0 !== ds ? ds : [0, 0, 1, 1];
+         zs.push(Ps, bs, Ms, bs, Ms, qs, Ps, qs), Xs.push(...as ? [ss + 2, ss + 1, ss, ss + 3, ss + 2, ss] : [ss, ss + 1, ss + 2, ss, ss + 2, ss + 3])
```

#### 4989. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32766-L32768` → after: `L32155-L32157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32155-L32157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32155-L32157) · [Before (L32766-L32768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32766-L32768)

```diff
-       d: () => AF,
-       f: () => KF,
-       h: () => sF,
+       b: () => Ys,
+       e: () => Ps,
+       i: () => as,
```

#### 4990. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32772` → after: `L32161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32161) · [Before (L32772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32772)

```diff
-   40372: (FF, cF, IF) => {
+   40375: (ss, Ms, qs) => {
```

#### 4991. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32778-L32780` → after: `L32168-L32169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32168-L32169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32168-L32169) · [Before (L32778-L32780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32778-L32780)

```diff
-       n: () => bF,
-       p: () => iF,
-       q: () => uF
+       l: () => gs,
+       p: () => bs
```

#### 4992. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32784` → after: `L32173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32173) · [Before (L32784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32784)

```diff
-     function sF(FF, cF, IF) {
+     function as(ss, Ms, qs) {
```

#### 4993. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32789` → after: `L32178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32178) · [Before (L32789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32789)

```diff
-       sF(FF.origin, cF, 0), sF(FF.direction, cF, 3), cF[6] = FF.length
+       as(ss.origin, Ms, 0), as(ss.direction, Ms, 3), Ms[6] = ss.length
```

#### 4994. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32802` → after: `L32191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32191) · [Before (L32802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32802)

```diff
-         sF = cF[IF + 1] - FF[1],
+         as = Ms[qs + 1] - ss[1],
```

#### 4995. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32804` → after: `L32193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32193) · [Before (L32804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32804)

```diff
-         uF = KF * KF + sF * sF + AF * AF,
+         bs = Ps * Ps + as * as + Ys * Ys,
```

#### 4996. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32807` → after: `L32196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32196) · [Before (L32807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32807)

```diff
-       const bF = KF * FF[3] + sF * FF[4] + AF * FF[5];
+       const vs = Ps * ss[3] + as * ss[4] + Ys * ss[5];
```

#### 4997. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32813` → after: `L32202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32202) · [Before (L32813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32813)

```diff
-         sF = Number.MAX_VALUE;
+         as = Number.MAX_VALUE;
```

#### 4998. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32828` → after: `L32217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32217) · [Before (L32828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32828)

```diff
-         if (KF = Math.max(oF, KF), sF = Math.min(rF, sF), KF > sF) return !1
+         if (Ps = Math.max(Fs, Ps), as = Math.min(zs, as), Ps > as) return !1
```

#### 4999. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32844` → after: `L32233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32233) · [Before (L32844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32844)

```diff
-         stride: sF
+         stride: as
```

#### 5000. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32846` → after: `L32235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32235) · [Before (L32846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32846)

```diff
-       return (ArrayBuffer.isView(IF) ? (IF.byteOffset + KF) % 4 === 0 && sF % 4 === 0 : 12 === sF && KF % 4 === 0) ? cF : null
+       return (ArrayBuffer.isView(qs) ? (qs.byteOffset + Ps) % 4 === 0 && as % 4 === 0 : 12 === as && Ps % 4 === 0) ? Ms : null
```

#### 5001. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32849` → after: `L32238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32238) · [Before (L32849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32849)

```diff
-     function rF(FF, cF, IF, KF, sF, AF) {
+     function zs(ss, Ms, qs, Ps, as, Ys) {
```

#### 5002. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32862` → after: `L32251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32251) · [Before (L32862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32862)

```diff
-       for (let pF = sF; pF < AF; pF += 3) {
+       for (let Qs = as; Qs < Ys; Qs += 3) {
```

#### 5003. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32867` → after: `L32256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32256) · [Before (L32867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32867)

```diff
-           sF = oF[cF] - oF[FF],
+           as = Fs[Ms] - Fs[ss],
```

#### 5004. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32876` → after: `L32265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32265) · [Before (L32876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32876)

```diff
-           LF = sF * MF + AF * eF + uF * DF;
+           ps = as * Es + Ys * cs + bs * Ss;
```

#### 5005. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32885-L32886` → after: `L32274-L32275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32274-L32275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32274-L32275) · [Before (L32885-L32886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32885-L32886)

```diff
-           dF = qF * sF - xF * uF,
-           XF = xF * AF - aF * sF,
+           Ls = Is * as - Ks * bs,
+           Ts = Ks * Ys - ns * as,
```

#### 5006. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32897-L32898` → after: `L32286-L32287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32286-L32287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32286-L32287) · [Before (L32897-L32898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32897-L32898)

```diff
-       const sF = oF(FF),
-         iF = sF ? rF(FF, sF, KF, cF.epsilon, 0, FF.indexData.length) : -1;
+       const as = Fs(ss),
+         gs = as ? zs(ss, as, Ps, Ms.epsilon, 0, ss.indexData.length) : -1;
```

#### 5007. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32902` → after: `L32291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32291) · [Before (L32902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32902)

```diff
-   40381: (FF, cF, IF) => {
+   40394: (ss, Ms, qs) => {
```

#### 5008. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32908-L32911` → after: `L32299-L32300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32299-L32300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32299-L32300) · [Before (L32908-L32911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32908-L32911)

```diff
-       k: () => YF,
-       n: () => BF,
-       o: () => kF,
-       q: () => zF,
+       l: () => ds,
+       p: () => Os,
```

#### 5009. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32914-L32915` → after: `L32303-L32304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32303-L32304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32303-L32304) · [Before (L32914-L32915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32914-L32915)

```diff
-     var KF = IF(40253);
-     let sF = 0;
+     var Ps = qs(40260);
+     let as = 0;
```

#### 5010. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32917-L32918` → after: `L32306-L32307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32306-L32307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32306-L32307) · [Before (L32917-L32918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32917-L32918)

```diff
-       constructor(FF, cF, IF, KF, sF) {
-         this.vertexAttributes = FF, this.indexData = cF, this.vertexCount = IF, this.boundsMin = KF, this.boundsMax = sF, this.live = !1, this.released = !1, this.gpu = []
+       constructor(ss, Ms, qs, Ps, as) {
+         this.vertexAttributes = ss, this.indexData = Ms, this.vertexCount = qs, this.boundsMin = Ps, this.boundsMax = as, this.live = !1, this.released = !1, this.gpu = []
```

#### 5011. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32934` → after: `L32323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32323) · [Before (L32934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32934)

```diff
-         stride: sF,
+         stride: as,
```

#### 5012. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32944` → after: `L32333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32333) · [Before (L32944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32944)

```diff
-         const FF = kF[bF[QF]](KF + Math.floor(zF / AF) * sF + zF % AF * oF[QF], !0);
+         const ss = ds[vs[os]](Ps + Math.floor(Os / Ys) * as + Os % Ys * Fs[os], !0);
```

#### 5013. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32953` → after: `L32342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32342) · [Before (L32953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32953)

```diff
-       for (let sF = 0; sF < FF; sF++)
+       for (let as = 0; as < ss; as++)
```

#### 5014. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32955` → after: `L32344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32344) · [Before (L32955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32955)

```diff
-           const AF = cF(sF, FF);
+           const Ys = Ms(as, ss);
```

#### 5015. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32966` → after: `L32355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32355) · [Before (L32966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32966)

```diff
-         indices: sF,
+         indices: as,
```

#### 5016. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32989` → after: `L32378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32378) · [Before (L32989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32989)

```diff
-       return new AF(oF, sF, bF, ...rF)
+       return new Ys(Fs, as, vs, ...zs)
```

#### 5017. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32994` → after: `L32383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32383) · [Before (L32994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32994)

```diff
-       FF.live = !0, sF++
+       ss.live = !0, as++
```

#### 5018. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L32998` → after: `L32387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32387) · [Before (L32998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L32998)

```diff
-       FF.live && (FF.live = !1, sF--), FF.released = !0, (0, KF.L)(FF.gpu)
+       ss.live && (ss.live = !1, as--), ss.released = !0, (0, Ps.Q)(ss.gpu)
```

#### 5019. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33002` → after: `L32391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32391) · [Before (L33002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33002)

```diff
-       return sF
+       return as
```

#### 5020. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33005` → after: `L32394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32394) · [Before (L33005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33005)

```diff
-   40243: (FF, cF, IF) => {
+   40251: (ss, Ms, qs) => {
```

#### 5021. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33007` → after: `L32396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32396) · [Before (L33007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33007)

```diff
-       d: () => KF
+       c: () => Ps
```

#### 5022. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33031` → after: `L32420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32420) · [Before (L33031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33031)

```diff
-   40249: (FF, cF, IF) => {
+   40253: (ss, Ms, qs) => {
```

#### 5023. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33033-L33034` → after: `L32422-L32423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32422-L32423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32422-L32423) · [Before (L33033-L33034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33033-L33034)

```diff
-       e: () => AF,
-       g: () => uF
+       c: () => Ys,
+       f: () => bs
```

#### 5024. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33037` → after: `L32426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32426) · [Before (L33037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33037)

```diff
-     const sF = new WeakMap;
+     const as = new WeakMap;
```

#### 5025. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33040` → after: `L32429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32429) · [Before (L33040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33040)

```diff
-       cF ? sF.set(cF, FF) : KF = FF
+       Ms ? as.set(Ms, ss) : Ps = ss
```

#### 5026. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33045` → after: `L32434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32434) · [Before (L33045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33045)

```diff
-       return null !== (cF = FF && sF.get(FF)) && void 0 !== cF ? cF : KF
+       return null !== (Ms = ss && as.get(ss)) && void 0 !== Ms ? Ms : Ps
```

#### 5027. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33048` → after: `L32437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32437) · [Before (L33048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33048)

```diff
-   40239: (FF, cF, IF) => {
+   40248: (ss, Ms, qs) => {
```

#### 5028. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33052-L33054` → after: `L32440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32440) · [Before (L33052-L33054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33052-L33054)

```diff
-       D: () => PF,
-       G: () => kF,
-       H: () => dF,
+       F: () => Ls,
```

#### 5029. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33060-L33061` → after: `L32448-L32449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32448-L32449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32448-L32449) · [Before (L33060-L33061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33060-L33061)

```diff
-       X: () => SF,
-       Z: () => HF,
+       W: () => Rs,
+       _: () => xs,
```

#### 5030. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33063-L33065` → after: `L32451-L32452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32451-L32452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32451-L32452) · [Before (L33063-L33065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33063-L33065)

```diff
-       e: () => iF,
-       fb: () => YF,
-       g: () => MF,
+       d: () => gs,
+       eb: () => os,
```

#### 5031. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33067-L33069` → after: `L32454-L32455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32454-L32455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32454-L32455) · [Before (L33067-L33069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33067-L33069)

```diff
-       hb: () => tF,
-       k: () => bF,
-       kb: () => pF,
+       h: () => Es,
+       jb: () => Qs,
```

#### 5032. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33072-L33075` → after: `L32458-L32464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32458-L32464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32458-L32464) · [Before (L33072-L33075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33072-L33075)

```diff
-       n: () => rF,
-       nb: () => CF,
-       r: () => uF,
-       v: () => qF,
+       m: () => Ws,
+       mb: () => Hs,
+       o: () => zs,
+       q: () => bs,
+       t: () => Is,
+       u: () => ps,
+       x: () => Ks,
```

#### 5033. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33078-L33080` → after: `L32467-L32469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32467-L32469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32467-L32469) · [Before (L33078-L33080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33078-L33080)

```diff
-     var KF = IF(40243),
-       sF = IF(40249),
-       AF = IF(40253);
+     var Ps = qs(40251),
+       as = qs(40253),
+       Ys = qs(40260);
```

#### 5034. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33148` → after: `L32537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32537) · [Before (L33148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33148)

```diff
-       KF !== IF && (IF && (0, AF.O)(IF), FF[cF] = IF, KF && (0, AF.N)(KF), FF.version++)
+       Ps !== qs && (qs && (0, Ys.U)(qs), ss[Ms] = qs, Ps && (0, Ys.S)(Ps), ss.version++)
```

#### 5035. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33156` → after: `L32545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32545) · [Before (L33156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33156)

```diff
-       return void 0 === cF ? (0, sF.g)() : cF
+       return void 0 === Ms ? (0, as.f)() : Ms
```

#### 5036. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33162` → after: `L32551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32551) · [Before (L33162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33162)

```diff
-         uF = (0, sF.g)(cF);
+         bs = (0, as.f)(Ms);
```

#### 5037. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33164` → after: `L32553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32553) · [Before (L33164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33164)

```diff
-       const iF = null !== (IF = null === uF || void 0 === uF ? void 0 : uF.create(AF, cF)) && void 0 !== IF ? IF : KF.d.defines();
+       const gs = null !== (qs = null === bs || void 0 === bs ? void 0 : bs.create(Ys, Ms)) && void 0 !== qs ? qs : Ps.c.defines();
```

#### 5038. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33166` → after: `L32555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32555) · [Before (L33166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33166)

```diff
-         feature: KF.d,
+         feature: Ps.c,
```

#### 5039. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33176` → after: `L32565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32565) · [Before (L33176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33176)

```diff
-         sF = [];
+         as = [];
```

#### 5040. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33178` → after: `L32567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32567) · [Before (L33178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33178)

```diff
-         for (const FF of [cF.diffuseTexture, cF.opacityTexture, cF.emissiveTexture, cF.reflectionTexture]) FF && ((0, AF.O)(FF), sF.push(FF));
+         for (const ss of [Ms.diffuseTexture, Ms.opacityTexture, Ms.emissiveTexture, Ms.reflectionTexture]) ss && ((0, Ys.U)(ss), as.push(ss));
```

#### 5041. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33180-L33182` → after: `L32569-L32571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32569-L32571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32569-L32571) · [Before (L33180-L33182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33180-L33182)

```diff
-           const sF = IF,
-             AF = cF[sF],
-             iF = FF[sF];
+           const as = qs,
+             Ys = Ms[as],
+             gs = ss[as];
```

#### 5042. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33184-L33186` → after: `L32573-L32575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32573-L32575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32573-L32575) · [Before (L33184-L33186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33184-L33186)

```diff
-           if ("diffuseTexture" === sF || "opacityTexture" === sF || "emissiveTexture" === sF || "reflectionTexture" === sF) pF(FF, sF, null !== (uF = AF) && void 0 !== uF ? uF : null);
-           else iF instanceof Float64Array ? iF.set(AF) : FF[sF] = AF;
-           null === KF || void 0 === KF || KF.write(FF, sF, AF)
+           if ("diffuseTexture" === as || "opacityTexture" === as || "emissiveTexture" === as || "reflectionTexture" === as) Qs(ss, as, null !== (bs = Ys) && void 0 !== bs ? bs : null);
+           else gs instanceof Float64Array ? gs.set(Ys) : ss[as] = Ys;
+           null === Ps || void 0 === Ps || Ps.write(ss, as, Ys)
```

#### 5043. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33189` → after: `L32578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32578) · [Before (L33189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33189)

```diff
-         for (const FF of sF)(0, AF.N)(FF)
+         for (const ss of as)(0, Ys.S)(ss)
```

#### 5044. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33211` → after: `L32600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32600) · [Before (L33211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33211)

```diff
-       for (var sF = arguments.length, AF = new Array(sF > 2 ? sF - 2 : 0), uF = 2; uF < sF; uF++) AF[uF - 2] = arguments[uF];
+       for (var as = arguments.length, Ys = new Array(as > 2 ? as - 2 : 0), bs = 2; bs < as; bs++) Ys[bs - 2] = arguments[bs];
```

#### 5045. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33222-L33223` → after: `L32611-L32612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32611-L32612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32611-L32612) · [Before (L33222-L33223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33222-L33223)

```diff
-       const sF = GF.get(FF);
-       sF && !xF(sF, cF.name) && aF(sF, {
+       const as = Xs.get(ss);
+       as && !Ks(as, Ms.name) && ns(as, {
```

#### 5046. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33232` → after: `L32621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32621) · [Before (L33232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33232)

```diff
-       --FF.refs > 0 || (oF--, (0, AF.L)(FF.gpu), pF(FF, "diffuseTexture", null), pF(FF, "opacityTexture", null), pF(FF, "emissiveTexture", null), pF(FF, "reflectionTexture", null), FF.mirror && (GF.delete(FF.mirror), FF.mirror = null))
+       --ss.refs > 0 || (Fs--, (0, Ys.Q)(ss.gpu), Qs(ss, "diffuseTexture", null), Qs(ss, "opacityTexture", null), Qs(ss, "emissiveTexture", null), Qs(ss, "reflectionTexture", null), ss.mirror && (Xs.delete(ss.mirror), ss.mirror = null))
```

#### 5047. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33267` → after: `L32656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32656) · [Before (L33267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33267)

```diff
-   40253: (FF, cF, IF) => {
+   40260: (ss, Ms, qs) => {
```

#### 5048. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33282-L33284` → after: `L32671-L32672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32671-L32672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32671-L32672) · [Before (L33282-L33284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33282-L33284)

```diff
-       f: () => sF,
-       j: () => AF,
-       l: () => QF,
+       h: () => as,
+       k: () => Ys,
```

#### 5049. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33288` → after: `L32676-L32677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32676-L32677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32676-L32677) · [Before (L33288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33288)

```diff
-       w: () => YF
+       w: () => is,
+       z: () => Bs
```

#### 5050. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33290-L33291` → after: `L32679-L32680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32679-L32680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32679-L32680) · [Before (L33290-L33291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33290-L33291)

```diff
-     var KF = IF(40249);
-     const sF = {
+     var Ps = qs(40253);
+     const as = {
```

#### 5051. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33325` → after: `L32714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32714) · [Before (L33325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33325)

```diff
-       var IF, sF, AF, uF;
+       var qs, as, Ys, bs;
```

#### 5052. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33342-L33343` → after: `L32731-L32732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32731-L32732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32731-L32732) · [Before (L33342-L33343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33342-L33343)

```diff
-         wrapU: null !== (IF = YF.wrapU) && void 0 !== IF ? IF : oF,
-         wrapV: null !== (sF = YF.wrapV) && void 0 !== sF ? sF : oF,
+         wrapU: null !== (qs = Bs.wrapU) && void 0 !== qs ? qs : Fs,
+         wrapV: null !== (as = Bs.wrapV) && void 0 !== as ? as : Fs,
```

#### 5053. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33347` → after: `L32736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32736) · [Before (L33347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33347)

```diff
-       return BF.hasAlpha = null !== (AF = YF.hasAlpha) && void 0 !== AF && AF, null === (uF = (0, KF.g)(FF)) || void 0 === uF || uF.texture(BF, FF, cF), BF
+       return is.hasAlpha = null !== (Ys = Bs.hasAlpha) && void 0 !== Ys && Ys, null === (bs = (0, Ps.f)(ss)) || void 0 === bs || bs.texture(is, ss, Ms), is
```

#### 5054. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33353` → after: `L32742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32742) · [Before (L33353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33353)

```diff
-         rootUrl: sF,
+         rootUrl: as,
```

#### 5055. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33360` → after: `L32749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32749) · [Before (L33360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33360)

```diff
-         rootUrl: sF,
+         rootUrl: as,
```

#### 5056. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33370` → after: `L32759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32759) · [Before (L33370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33370)

```diff
-       return GF.matrix[10] = 1, null === (IF = (0, KF.g)(FF)) || void 0 === IF || IF.cube(GF, FF, cF), GF
+       return Xs.matrix[10] = 1, null === (qs = (0, Ps.f)(ss)) || void 0 === qs || qs.cube(Xs, ss, Ms), Xs
```

#### 5057. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33403` → after: `L32792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32792) · [Before (L33403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33403)

```diff
-       return null !== (cF = null === (IF = VF) || void 0 === IF ? void 0 : IF.loaded(FF)) && void 0 !== cF ? cF : null
+       return null !== (Ms = null === (qs = Gs) || void 0 === qs ? void 0 : qs.loaded(ss)) && void 0 !== Ms ? Ms : null
```

#### 5058. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33414` → after: `L32803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32803) · [Before (L33414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33414)

```diff
-       FF.live || (FF.live = !0, kF++, null === (cF = VF) || void 0 === cF || cF.nu(FF));
+       ss.live || (ss.live = !0, ds++, null === (Ms = Gs) || void 0 === Ms || Ms.fb(ss));
```

#### 5059. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33440` → after: `L32829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32829) · [Before (L33440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33440)

```diff
-   40376: (FF, cF, IF) => {
+   40378: (ss, Ms, qs) => {
```

#### 5060. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33442` → after: `L32831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32831) · [Before (L33442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33442)

```diff
-       const sF = .5 * FF[cF + 2],
+       const as = .5 * ss[Ms + 2],
```

#### 5061. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33445-L33446` → after: `L32834-L32835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32834-L32835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32834-L32835) · [Before (L33445-L33446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33445-L33446)

```diff
-         iF = Math.sin(sF),
-         bF = Math.cos(sF),
+         gs = Math.sin(as),
+         vs = Math.cos(as),
```

#### 5062. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33454` → after: `L32843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32843) · [Before (L33454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33454)

```diff
-     function sF(FF, cF, IF) {
+     function as(ss, Ms, qs) {
```

#### 5063. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33456` → after: `L32845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32845) · [Before (L33456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33456)

```diff
-         sF = FF[1],
+         as = ss[1],
```

#### 5064. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33459` → after: `L32848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32848) · [Before (L33459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33459)

```diff
-         iF = sF * AF - KF * uF,
+         gs = as * Ys - Ps * bs,
```

#### 5065. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33461` → after: `L32850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32850) · [Before (L33461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33461)

```diff
-       cF[IF] = iF < -bF || iF > bF ? 2 * Math.atan2(sF, uF) : Math.atan2(2 * (AF * KF + sF * uF), AF * AF - KF * KF - sF * sF + uF * uF)
+       Ms[qs] = gs < -vs || gs > vs ? 2 * Math.atan2(as, bs) : Math.atan2(2 * (Ys * Ps + as * bs), Ys * Ys - Ps * Ps - as * as + bs * bs)
```

#### 5066. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33464` → after: `L32853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32853) · [Before (L33464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33464)

```diff
-     function AF(FF, cF, IF, KF, sF, AF, uF) {
+     function Ys(ss, Ms, qs, Ps, as, Ys, bs) {
```

#### 5067. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33484` → after: `L32873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32873) · [Before (L33484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33484)

```diff
-       uF[0] = (1 - (JF + VF)) * fF, uF[1] = (zF + pF) * fF, uF[2] = (BF - RF) * fF, uF[3] = 0, uF[4] = (zF - pF) * MF, uF[5] = (1 - (YF + VF)) * MF, uF[6] = (SF + tF) * MF, uF[7] = 0, uF[8] = (BF + RF) * eF, uF[9] = (SF - tF) * eF, uF[10] = (1 - (YF + JF)) * eF, uF[11] = 0, uF[12 … [truncated]
+       bs[0] = (1 - (Ds + Gs)) * Ws, bs[1] = (Os + Qs) * Ws, bs[2] = (is - Us) * Ws, bs[3] = 0, bs[4] = (Os - Qs) * Es, bs[5] = (1 - (Bs + Gs)) * Es, bs[6] = (ts + Zs) * Es, bs[7] = 0, bs[8] = (is + Us) * cs, bs[9] = (ts - Zs) * cs, bs[10] = (1 - (Bs + Ds)) * cs, bs[11] = 0, bs[12 … [truncated]
```

#### 5068. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33490` → after: `L32879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32879) · [Before (L33490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33490)

```diff
-         sF = FF[2] * FF[2],
+         as = ss[2] * ss[2],
```

#### 5069. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33497` → after: `L32886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32886) · [Before (L33497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33497)

```diff
-       cF.fill(0), cF[0] = 1 - 2 * (KF + sF), cF[1] = 2 * (AF + uF), cF[2] = 2 * (iF - bF), cF[4] = 2 * (AF - uF), cF[5] = 1 - 2 * (sF + IF), cF[6] = 2 * (oF + rF), cF[8] = 2 * (iF + bF), cF[9] = 2 * (oF - rF), cF[10] = 1 - 2 * (KF + IF), cF[15] = 1
+       Ms.fill(0), Ms[0] = 1 - 2 * (Ps + as), Ms[1] = 2 * (Ys + bs), Ms[2] = 2 * (gs - vs), Ms[4] = 2 * (Ys - bs), Ms[5] = 1 - 2 * (as + qs), Ms[6] = 2 * (Fs + zs), Ms[8] = 2 * (gs + vs), Ms[9] = 2 * (Fs - zs), Ms[10] = 1 - 2 * (Ps + qs), Ms[15] = 1
```

#### 5070. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33501-L33506` → after: `L32890-L32895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32890-L32895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32890-L32895) · [Before (L33501-L33506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33501-L33506)

```diff
-       for (let sF = 0; sF < 16; sF += 4) {
-         const AF = FF[sF],
-           uF = FF[sF + 1],
-           iF = FF[sF + 2],
-           bF = FF[sF + 3];
-         for (let FF = 0; FF < 4; FF++) KF[sF + FF] = AF * cF[IF + FF] + uF * cF[IF + 4 + FF] + iF * cF[IF + 8 + FF] + bF * cF[IF + 12 + FF]
+       for (let as = 0; as < 16; as += 4) {
+         const Ys = ss[as],
+           bs = ss[as + 1],
+           gs = ss[as + 2],
+           vs = ss[as + 3];
+         for (let ss = 0; ss < 4; ss++) Ps[as + ss] = Ys * Ms[qs + ss] + bs * Ms[qs + 4 + ss] + gs * Ms[qs + 8 + ss] + vs * Ms[qs + 12 + ss]
```

#### 5071. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33512` → after: `L32901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32901) · [Before (L33512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33512)

```diff
-         sF = FF[cF + 1],
+         as = ss[Ms + 1],
```

#### 5072. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33537` → after: `L32926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32926) · [Before (L33537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33537)

```diff
-         xF = KF * eF + sF * DF + AF * LF + uF * CF;
+         Ks = Ps * cs + as * Ss + Ys * ps + bs * Hs;
```

#### 5073. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33555` → after: `L32944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32944) · [Before (L33555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33555)

```diff
-       return IF[0] = eF * aF, IF[1] = -(sF * VF - AF * tF + uF * RF) * aF, IF[2] = +(sF * qF - AF * PF + uF * TF) * aF, IF[3] = -(sF * lF - AF * HF + uF * OF) * aF, IF[4] = DF * aF, IF[5] = +(KF * VF - AF * pF + uF * fF) * aF, IF[6] = -(KF * qF - AF * dF + uF * XF) * aF, IF[7] =  … [truncated]
+       return qs[0] = cs * ns, qs[1] = -(as * Gs - Ys * Zs + bs * Us) * ns, qs[2] = +(as * Is - Ys * ks + bs * xs) * ns, qs[3] = -(as * As - Ys * fs + bs * Rs) * ns, qs[4] = Ss * ns, qs[5] = +(Ps * Gs - Ys * Qs + bs * Ws) * ns, qs[6] = -(Ps * Is - Ys * Ls + bs * Ts) * ns, qs[7] =  … [truncated]
```

#### 5074. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33558` → after: `L32947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32947) · [Before (L33558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33558)

```diff
-     function oF(FF, cF, IF, KF, sF) {
+     function Fs(ss, Ms, qs, Ps, as) {
```

#### 5075. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33566` → after: `L32955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32955) · [Before (L33566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33566)

```diff
-       KF[sF] = bF * GF, KF[sF + 1] = oF * GF, KF[sF + 2] = rF * GF
+       Ps[as] = vs * Xs, Ps[as + 1] = Fs * Xs, Ps[as + 2] = zs * Xs
```

#### 5076. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33569` → after: `L32958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32958) · [Before (L33569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33569)

```diff
-     function rF(FF, cF, IF, KF, sF) {
+     function zs(ss, Ms, qs, Ps, as) {
```

#### 5077. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33573` → after: `L32962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32962) · [Before (L33573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33573)

```diff
-       KF[sF] = AF * IF[0] + uF * IF[4] + iF * IF[8], KF[sF + 1] = AF * IF[1] + uF * IF[5] + iF * IF[9], KF[sF + 2] = AF * IF[2] + uF * IF[6] + iF * IF[10]
+       Ps[as] = Ys * qs[0] + bs * qs[4] + gs * qs[8], Ps[as + 1] = Ys * qs[1] + bs * qs[5] + gs * qs[9], Ps[as + 2] = Ys * qs[2] + bs * qs[6] + gs * qs[10]
```

#### 5078. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33577` → after: `L32966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32966) · [Before (L33577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33577)

```diff
-       const sF = FF[0],
+       const as = ss[0],
```

#### 5079. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33580` → after: `L32969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32969) · [Before (L33580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33580)

```diff
-       let iF = cF[0] - sF,
+       let gs = Ms[0] - as,
```

#### 5080. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33605` → after: `L32994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R32994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L32994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L32994) · [Before (L33605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33605)

```diff
-       KF[0] = GF, KF[1] = zF, KF[2] = iF, KF[3] = 0, KF[4] = kF, KF[5] = BF, KF[6] = bF, KF[7] = 0, KF[8] = QF, KF[9] = JF, KF[10] = oF, KF[11] = 0, KF[12] = -(GF * sF + kF * AF + QF * uF), KF[13] = -(zF * sF + BF * AF + JF * uF), KF[14] = -(iF * sF + bF * AF + oF * uF), KF[15] = … [truncated]
+       Ps[0] = Xs, Ps[1] = Os, Ps[2] = gs, Ps[3] = 0, Ps[4] = ds, Ps[5] = is, Ps[6] = vs, Ps[7] = 0, Ps[8] = os, Ps[9] = Ds, Ps[10] = Fs, Ps[11] = 0, Ps[12] = -(Xs * as + ds * Ys + os * bs), Ps[13] = -(Os * as + is * Ys + Ds * bs), Ps[14] = -(gs * as + vs * Ys + Fs * bs), Ps[15] = … [truncated]
```

#### 5081. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33611-L33612` → after: `L33000-L33001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33000-L33001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33000-L33001) · [Before (L33611-L33612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33611-L33612)

```diff
-         sF = 1 / Math.tan(.5 * FF[0]);
-       cF.fill(0), cF[0] = sF / FF[1], cF[5] = sF, cF[10] = 0 !== KF ? (KF + IF) / (KF - IF) : 1, cF[11] = 1, cF[14] = 0 !== KF ? -2 * KF * IF / (KF - IF) : -2 * IF
+         as = 1 / Math.tan(.5 * ss[0]);
+       Ms.fill(0), Ms[0] = as / ss[1], Ms[5] = as, Ms[10] = 0 !== Ps ? (Ps + qs) / (Ps - qs) : 1, Ms[11] = 1, Ms[14] = 0 !== Ps ? -2 * Ps * qs / (Ps - qs) : -2 * qs
```

#### 5082. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33619-L33620` → after: `L33008-L33009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33008-L33009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33008-L33009) · [Before (L33619-L33620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33619-L33620)

```diff
-     function YF(FF, cF, IF, KF, sF) {
-       QF(FF, cF, IF, KF), sF.fill(0), sF[0] = IF[0], sF[5] = IF[1], sF[10] = IF[2], sF[12] = FF[cF + 12], sF[13] = FF[cF + 13], sF[14] = FF[cF + 14], sF[15] = 1
+     function Bs(ss, Ms, qs, Ps, as) {
+       os(ss, Ms, qs, Ps), as.fill(0), as[0] = qs[0], as[5] = qs[1], as[10] = qs[2], as[12] = ss[Ms + 12], as[13] = ss[Ms + 13], as[14] = ss[Ms + 14], as[15] = 1
```

#### 5083. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33625` → after: `L33014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33014) · [Before (L33625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33625)

```diff
-       const sF = 1 / cF[0],
+       const as = 1 / Ms[0],
```

#### 5084. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33628` → after: `L33017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33017) · [Before (L33628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33628)

```diff
-         iF = Math.fround(FF[0] * sF),
+         gs = Math.fround(ss[0] * as),
```

#### 5085. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33631` → after: `L33020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33020) · [Before (L33631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33631)

```diff
-         rF = Math.fround(FF[1] * sF),
+         zs = Math.fround(ss[1] * as),
```

#### 5086. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33634` → after: `L33023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33023) · [Before (L33634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33634)

```diff
-         YF = Math.fround(FF[2] * sF),
+         Bs = Math.fround(ss[2] * as),
```

#### 5087. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33646-L33648` → after: `L33033-L33035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33033-L33035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33033-L33035) · [Before (L33646-L33648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33646-L33648)

```diff
-       b: () => AF,
-       c: () => sF,
-       g: () => bF,
+       I: () => zs,
+       e: () => Ys,
+       i: () => as,
```

#### 5088. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33650` → after: `L33037-L33038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33037-L33038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33037-L33038) · [Before (L33650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33650)

```diff
-       n: () => iF,
+       l: () => Xs,
+       m: () => gs,
```

#### 5089. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33652-L33653` → after: `L33040-L33042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33040-L33042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33040-L33042) · [Before (L33652-L33653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33652-L33653)

```diff
-       s: () => KF,
-       w: () => uF
+       r: () => Ps,
+       u: () => bs,
+       x: () => Os
```

#### 5090. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33656` → after: `L33045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33045) · [Before (L33656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33656)

```diff
-   40363: (FF, cF, IF) => {
+   40371: (ss, Ms, qs) => {
```

#### 5091. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33658` → after: `L33047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33047) · [Before (L33658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33658)

```diff
-       b: () => uF,
+       e: () => bs,
```

#### 5092. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33660` → after: `L33049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33049) · [Before (L33660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33660)

```diff
-       i: () => bF,
+       h: () => vs,
```

#### 5093. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33663-L33665` → after: `L33052-L33054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33052-L33054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33052-L33054) · [Before (L33663-L33665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33663-L33665)

```diff
-     var KF = IF(40372),
-       sF = IF(40376),
-       AF = IF(40379);
+     var Ps = qs(40375),
+       as = qs(40378),
+       Ys = qs(40386);
```

#### 5094. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33675` → after: `L33064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33064) · [Before (L33675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33675)

```diff
-         this.owner = FF, this.geometry = cF, this.xB = IF, this.materials = KF, this.gpu = []
+         this.owner = ss, this.geometry = Ms, this.GJ = qs, this.materials = Ps, this.gpu = []
```

#### 5095. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33680` → after: `L33069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33069) · [Before (L33680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33680)

```diff
-         this.model = void 0, this.position = void 0, this.count = 0, this.xB = new Int32Array(2), this.boxes = new Float64Array(6)
+         this.model = void 0, this.position = void 0, this.count = 0, this.GJ = new Int32Array(2), this.boxes = new Float64Array(6)
```

#### 5096. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33683` → after: `L33072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33072) · [Before (L33683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33683)

```diff
-         this.count = FF, this.xB.length < 2 * FF && (this.xB = new Int32Array(2 * FF), this.boxes = new Float64Array(6 * FF))
+         this.count = ss, this.GJ.length < 2 * ss && (this.GJ = new Int32Array(2 * ss), this.boxes = new Float64Array(6 * ss))
```

#### 5097. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33692` → after: `L33081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33081) · [Before (L33692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33692)

```diff
-           sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
+           as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
```

#### 5098. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33694` → after: `L33083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33083) · [Before (L33694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33694)

```diff
-         this.flags.length < uF && (this.layer = (0, AF.n)(this.layer, uF), this.flags = (0, AF.n)(this.flags, uF), this.version = (0, AF.n)(this.version, uF), this.radius = (0, AF.n)(this.radius, uF), this.visibility = (0, AF.n)(this.visibility, uF), this.sphere = (0, AF.n)(this. … [truncated]
+         this.flags.length < bs && (this.layer = (0, Ys.j)(this.layer, bs), this.flags = (0, Ys.j)(this.flags, bs), this.version = (0, Ys.j)(this.version, bs), this.radius = (0, Ys.j)(this.radius, bs), this.visibility = (0, Ys.j)(this.visibility, bs), this.sphere = (0, Ys.j)(this. … [truncated]
```

#### 5099. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33702` → after: `L33091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33091) · [Before (L33702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33702)

```diff
-           sF = cF[0] - IF[0],
+           as = Ms[0] - qs[0],
```

#### 5100. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33705` → after: `L33094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33094) · [Before (L33705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33705)

```diff
-         this.sphere[KF] = .5 * (IF[0] + cF[0]), this.sphere[KF + 1] = .5 * (IF[1] + cF[1]), this.sphere[KF + 2] = .5 * (IF[2] + cF[2]), this.sphere[KF + 3] = .5 * Math.sqrt(sF * sF + AF * AF + uF * uF), this.version[FF]++
+         this.sphere[Ps] = .5 * (qs[0] + Ms[0]), this.sphere[Ps + 1] = .5 * (qs[1] + Ms[1]), this.sphere[Ps + 2] = .5 * (qs[2] + Ms[2]), this.sphere[Ps + 3] = .5 * Math.sqrt(as * as + Ys * Ys + bs * bs), this.version[ss]++
```

#### 5101. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33715` → after: `L33104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33104) · [Before (L33715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33715)

```diff
-         this.looseIndex.length < this.nodes.capacity && (this.loose = (0, AF.n)(this.loose, this.nodes.capacity), this.looseIndex = (0, AF.n)(this.looseIndex, this.nodes.capacity));
+         this.looseIndex.length < this.nodes.capacity && (this.loose = (0, Ys.j)(this.loose, this.nodes.capacity), this.looseIndex = (0, Ys.j)(this.looseIndex, this.nodes.capacity));
```

#### 5102. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33718-L33719` → after: `L33107-L33108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33107-L33108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33107-L33108) · [Before (L33718-L33719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33718-L33719)

```diff
-           looseIndex: sF
-         } = this, uF = sF[FF] - 1;
+           looseIndex: as
+         } = this, bs = as[ss] - 1;
```

#### 5103. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33721-L33722` → after: `L33110-L33111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33110-L33111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33110-L33111) · [Before (L33721-L33722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33721-L33722)

```diff
-         if (cF) return KF[this.looseCount++] = FF, void(sF[FF] = this.looseCount);
-         sF[FF] = 0;
+         if (Ms) return Ps[this.looseCount++] = ss, void(as[ss] = this.looseCount);
+         as[ss] = 0;
```

#### 5104. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33726-L33727` → after: `L33115-L33116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33115-L33116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33115-L33116) · [Before (L33726-L33727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33726-L33727)

```diff
-           for (let FF = uF; FF < iF; FF++) sF[KF[FF]] = FF + 1
-         } else uF !== iF && (KF[uF] = KF[iF], sF[KF[uF]] = uF + 1)
+           for (let ss = bs; ss < gs; ss++) as[Ps[ss]] = ss + 1
+         } else bs !== gs && (Ps[bs] = Ps[gs], as[Ps[bs]] = bs + 1)
```

#### 5105. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33731` → after: `L33120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33120) · [Before (L33731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33731)

```diff
-           HG: IF,
+           oX: qs,
```

#### 5106. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33733` → after: `L33122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33122) · [Before (L33733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33733)

```diff
-           NG: sF
+           ZX: as
```

#### 5107. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33735` → after: `L33124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33124) · [Before (L33735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33735)

```diff
-         if (0 === (this.nodes.flags[FF] & AF.g.mesh) || 0 === KF[FF] || IF[bF] * IF[bF + 1] * IF[bF + 2] === 0 || 0 === (iF & uF.isVisible) || !(this.visibility[FF] > 0)) return !1;
+         if (0 === (this.nodes.flags[ss] & Ys.c.mesh) || 0 === Ps[ss] || qs[vs] * qs[vs + 1] * qs[vs + 2] === 0 || 0 === (gs & bs.isVisible) || !(this.visibility[ss] > 0)) return !1;
```

#### 5108. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33742-L33746` → after: `L33131-L33135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33131-L33135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33131-L33135) · [Before (L33742-L33746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33742-L33746)

```diff
-           YF = 1 / (GF * sF[oF + 3] + kF * sF[oF + 7] + QF * sF[oF + 11] + sF[oF + 15]),
-           zF = (GF * sF[oF] + kF * sF[oF + 4] + QF * sF[oF + 8] + sF[oF + 12]) * YF,
-           BF = (GF * sF[oF + 1] + kF * sF[oF + 5] + QF * sF[oF + 9] + sF[oF + 13]) * YF,
-           JF = (GF * sF[oF + 2] + kF * sF[oF + 6] + QF * sF[oF + 10] + sF[oF + 14]) * YF,
-           SF = Math.max(Math.abs(sF[oF] + sF[oF + 4] + sF[oF + 8]), Math.abs(sF[oF + 1] + sF[oF + 5] + sF[oF + 9]), Math.abs(sF[oF + 2] + sF[oF + 6] + sF[oF + 10])) * this.sphere[rF + 3];
+           Bs = 1 / (Xs * as[Fs + 3] + ds * as[Fs + 7] + os * as[Fs + 11] + as[Fs + 15]),
+           Os = (Xs * as[Fs] + ds * as[Fs + 4] + os * as[Fs + 8] + as[Fs + 12]) * Bs,
+           is = (Xs * as[Fs + 1] + ds * as[Fs + 5] + os * as[Fs + 9] + as[Fs + 13]) * Bs,
+           Ds = (Xs * as[Fs + 2] + ds * as[Fs + 6] + os * as[Fs + 10] + as[Fs + 14]) * Bs,
+           ts = Math.max(Math.abs(as[Fs] + as[Fs + 4] + as[Fs + 8]), Math.abs(as[Fs + 1] + as[Fs + 5] + as[Fs + 9]), Math.abs(as[Fs + 2] + as[Fs + 6] + as[Fs + 10])) * this.sphere[zs + 3];
```

#### 5109. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33756-L33757` → after: `L33145-L33146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33145-L33146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33145-L33146) · [Before (L33756-L33757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33756-L33757)

```diff
-           position: sF,
-           HG: iF,
+           position: as,
+           oX: gs,
```

#### 5110. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33762` → after: `L33151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33151) · [Before (L33762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33762)

```diff
-           if (0 === (oF[uF] & AF.g.mesh) || (IF[uF] & rF) !== rF || 0 === bF[uF] || Number.isNaN(KF[uF])) continue;
+           if (0 === (Fs[bs] & Ys.c.mesh) || (qs[bs] & zs) !== zs || 0 === vs[bs] || Number.isNaN(Ps[bs])) continue;
```

#### 5111. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33768-L33770` → after: `L33157-L33159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33157-L33159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33157-L33159) · [Before (L33768-L33770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33768-L33770)

```diff
-             BF = sF[3 * uF],
-             JF = sF[3 * uF + 1],
-             SF = sF[3 * uF + 2];
+             is = as[3 * bs],
+             Ds = as[3 * bs + 1],
+             ts = as[3 * bs + 2];
```

#### 5112. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33781` → after: `L33170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33170) · [Before (L33781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33781)

```diff
-         const cF = AF.g.mesh | AF.g.enabled;
+         const Ms = Ys.c.mesh | Ys.c.enabled;
```

#### 5113. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33791` → after: `L33180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33180) · [Before (L33791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33791)

```diff
-         if (this.nodes.worldNow(FF, AF, bF), (0, sF.g)(bF, 0, oF), (0, sF.C)(cF, 0, oF, rF, 0), (0, sF.E)(cF, 3, oF, rF, 3), rF[6] = cF[6], (0, KF.q)(rF), !(0, KF.p)(rF, this.sphere, 4 * FF) || !(0, KF.n)(rF, this.box, 6 * FF)) return -1;
+         if (this.nodes.worldNow(ss, Ys, vs), (0, as.k)(vs, 0, Fs), (0, as.E)(Ms, 0, Fs, zs, 0), (0, as.I)(Ms, 3, Fs, zs, 3), zs[6] = Ms[6], (0, Ps.p)(zs), !(0, Ps.l)(zs, this.sphere, 4 * ss) || !(0, Ps.j)(zs, this.box, 6 * ss)) return -1;
```

#### 5114. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33793-L33795` → after: `L33182-L33184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33182-L33184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33182-L33184) · [Before (L33793-L33795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33793-L33795)

```diff
-         for (let sF = 0; sF < uF.count; sF++) {
-           if (uF.count > 1 && !(0, KF.n)(rF, uF.boxes, 6 * sF)) continue;
-           const FF = (0, KF.h)(uF.model, uF.position, rF, IF, uF.xB[2 * sF], uF.xB[2 * sF + 1]); - 1 !== FF && (-1 === kF || FF < kF) && (kF = FF)
+         for (let as = 0; as < bs.count; as++) {
+           if (bs.count > 1 && !(0, Ps.j)(zs, bs.boxes, 6 * as)) continue;
+           const ss = (0, Ps.e)(bs.model, bs.position, zs, qs, bs.GJ[2 * as], bs.GJ[2 * as + 1]); - 1 !== ss && (-1 === ds || ss < ds) && (ds = ss)
```

#### 5115. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33798` → after: `L33187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33187) · [Before (L33798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33798)

```diff
-         (0, sF.C)(rF, 0, bF, GF, 0), GF[3] = rF[3] * kF, GF[4] = rF[4] * kF, GF[5] = rF[5] * kF, (0, sF.E)(GF, 3, bF, iF, 0), iF[0] += GF[0], iF[1] += GF[1], iF[2] += GF[2];
+         (0, as.E)(zs, 0, vs, Xs, 0), Xs[3] = zs[3] * ds, Xs[4] = zs[4] * ds, Xs[5] = zs[5] * ds, (0, as.I)(Xs, 3, vs, gs, 0), gs[0] += Xs[0], gs[1] += Xs[1], gs[2] += Xs[2];
```

#### 5116. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33808` → after: `L33197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33197) · [Before (L33808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33808)

```diff
-         const KF = IF ? this.flags[FF] | cF : this.flags[FF] & ~cF;
+         const Ps = qs ? this.flags[ss] | Ms : this.flags[ss] & ~Ms;
```

#### 5117. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33814` → after: `L33203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33203) · [Before (L33814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33814)

```diff
-         for (let IF = 0; IF < FF.length; IF++) 0 !== (FF[IF] & AF.g.mesh) && cF++;
+         for (let qs = 0; qs < ss.length; qs++) 0 !== (ss[qs] & Ys.c.mesh) && Ms++;
```

#### 5118. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33819` → after: `L33208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33208) · [Before (L33819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33819)

```diff
-   40379: (FF, cF, IF) => {
+   40386: (ss, Ms, qs) => {
```

#### 5119. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33822-L33824` → after: `L33212-L33213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33212-L33213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33212-L33213) · [Before (L33822-L33824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33822-L33824)

```diff
-       g: () => AF,
-       k: () => iF,
-       n: () => bF
+       f: () => gs,
+       j: () => vs
```

#### 5120. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33826-L33827` → after: `L33215-L33216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33215-L33216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33215-L33216) · [Before (L33826-L33827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33826-L33827)

```diff
-     var KF = IF(40376);
-     const sF = {
+     var Ps = qs(40378);
+     const as = {
```

#### 5121. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33844` → after: `L33233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33233) · [Before (L33844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33844)

```diff
-         this.capacity = 0, this.liveCount = 0, this.parent = new Int32Array(0), this.position = new Float64Array(0), this.rotation = new Float64Array(0), this.HG = new Float64Array(0), this.NG = new Float32Array(0), this.flags = new Uint8Array(0), this.billboard = new Uint8Array( … [truncated]
+         this.capacity = 0, this.liveCount = 0, this.parent = new Int32Array(0), this.position = new Float64Array(0), this.rotation = new Float64Array(0), this.oX = new Float64Array(0), this.ZX = new Float32Array(0), this.flags = new Uint8Array(0), this.billboard = new Uint8Array( … [truncated]
```

#### 5122. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33848` → after: `L33237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33237) · [Before (L33848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33848)

```diff
-         return this.freeCount > 0 ? FF = this.free[--this.freeCount] : (this.rows === this.capacity && this.grow(Math.max(16, 2 * this.capacity)), FF = this.rows++), this.parent[FF] = cF, this.position.fill(0, 3 * FF, 3 * FF + 3), this.rotation.set(uF, 4 * FF), this.HG.fill(1, 3  … [truncated]
+         return this.freeCount > 0 ? ss = this.free[--this.freeCount] : (this.rows === this.capacity && this.grow(Math.max(16, 2 * this.capacity)), ss = this.rows++), this.parent[ss] = Ms, this.position.fill(0, 3 * ss, 3 * ss + 3), this.rotation.set(bs, 4 * ss), this.oX.fill(1, 3  … [truncated]
```

#### 5123. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33851` → after: `L33240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33240) · [Before (L33851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33851)

```diff
-         0 !== (this.flags[FF] & AF.live) && (this.flags[FF] = 0, this.sources[FF] = null, this.enabled[FF] = 0, this.lY[this.disposedCount + this.pendingCount++] = FF, this.orderStale = !0, this.liveCount--)
+         0 !== (this.flags[ss] & Ys.live) && (this.flags[ss] = 0, this.sources[ss] = null, this.enabled[ss] = 0, this.kB[this.disposedCount + this.pendingCount++] = ss, this.orderStale = !0, this.liveCount--)
```

#### 5124. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33854` → after: `L33243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33243) · [Before (L33854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33854)

```diff
-         this.parent[FF] = cF, this.Az[FF] = 1, this.orderStale = !0
+         this.parent[ss] = Ms, this.mB[ss] = 1, this.orderStale = !0
```

#### 5125. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33857-L33858` → after: `L33246-L33247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33246-L33247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33246-L33247) · [Before (L33857-L33858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33857-L33858)

```diff
-         const sF = 3 * FF;
-         this.position[sF] = cF, this.position[sF + 1] = IF, this.position[sF + 2] = KF, this.Az[FF] = 1
+         const as = 3 * ss;
+         this.position[as] = Ms, this.position[as + 1] = qs, this.position[as + 2] = Ps, this.mB[ss] = 1
```

#### 5126. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33860` → after: `L33249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33249) · [Before (L33860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33860)

```diff
-       setRotationQuaternion(FF, cF, IF, KF, sF) {
+       setRotationQuaternion(ss, Ms, qs, Ps, as) {
```

#### 5127. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33862` → after: `L33251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33251) · [Before (L33862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33862)

```diff
-         this.rotation[AF] = cF, this.rotation[AF + 1] = IF, this.rotation[AF + 2] = KF, this.rotation[AF + 3] = sF, this.Az[FF] = 1
+         this.rotation[Ys] = Ms, this.rotation[Ys + 1] = qs, this.rotation[Ys + 2] = Ps, this.rotation[Ys + 3] = as, this.mB[ss] = 1
```

#### 5128. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33864` → after: `L33253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33253) · [Before (L33864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33864)

```diff
-       setRotationYawPitchRoll(FF, cF, IF, sF) {
+       setRotationYawPitchRoll(ss, Ms, qs, as) {
```

#### 5129. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33866` → after: `L33255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33255) · [Before (L33866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33866)

```diff
-         AF[0] = IF, AF[1] = cF, AF[2] = sF, (0, KF.s)(AF, 0, this.rotation, 4 * FF), this.Az[FF] = 1
+         Ys[0] = qs, Ys[1] = Ms, Ys[2] = as, (0, Ps.r)(Ys, 0, this.rotation, 4 * ss), this.mB[ss] = 1
```

#### 5130. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33869-L33870` → after: `L33258-L33259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33258-L33259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33258-L33259) · [Before (L33869-L33870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33869-L33870)

```diff
-         const sF = 3 * FF;
-         this.HG[sF] = cF, this.HG[sF + 1] = IF, this.HG[sF + 2] = KF, this.Az[FF] = 1
+         const as = 3 * ss;
+         this.oX[as] = Ms, this.oX[as + 1] = qs, this.oX[as + 2] = Ps, this.mB[ss] = 1
```

#### 5131. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33876` → after: `L33265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33265) · [Before (L33876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33876)

```diff
-         this.billboard[FF] = cF, this.Az[FF] = 1
+         this.billboard[ss] = Ms, this.mB[ss] = 1
```

#### 5132. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33879` → after: `L33268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33268) · [Before (L33879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33879)

```diff
-         this.setFlag(FF, AF.infiniteDistance, cF), this.Az[FF] = 1
+         this.setFlag(ss, Ys.infiniteDistance, Ms), this.mB[ss] = 1
```

#### 5133. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33885` → after: `L33274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33274) · [Before (L33885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33885)

```diff
-         this.sources[FF] = cF, this.setFlag(FF, AF.copied, null !== cF), this.Az[FF] = 1
+         this.sources[ss] = Ms, this.setFlag(ss, Ys.copied, null !== Ms), this.mB[ss] = 1
```

#### 5134. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33890-L33891` → after: `L33279-L33280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33279-L33280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33279-L33280) · [Before (L33890-L33891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33890-L33891)

```diff
-         for (let sF = 0; sF < this.disposedCount; sF++) this.free[this.freeCount++] = this.lY[sF];
-         this.lY.copyWithin(0, this.disposedCount, this.disposedCount + this.pendingCount), this.disposedCount = this.pendingCount, this.pendingCount = 0, this.orderStale && this.sortParentsFirst(), this.cameraBillboards(cF);
+         for (let as = 0; as < this.disposedCount; as++) this.free[this.freeCount++] = this.kB[as];
+         this.kB.copyWithin(0, this.disposedCount, this.disposedCount + this.pendingCount), this.disposedCount = this.pendingCount, this.pendingCount = 0, this.orderStale && this.sortParentsFirst(), this.cameraBillboards(Ms);
```

#### 5135. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33897` → after: `L33286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33286) · [Before (L33897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33897)

```diff
-           Az: bF,
+           mB: vs,
```

#### 5136. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33909-L33910` → after: `L33298-L33299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33298-L33299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33298-L33299) · [Before (L33909-L33910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33909-L33910)

```diff
-             JF = BF || zF !== sF.none || QF < 0 && 0 !== (YF & AF.infiniteDistance);
-           0 === bF[FF] && !JF && (QF < 0 || rF[FF] === oF[QF]) || (bF[FF] = 0, QF >= 0 && (rF[FF] = oF[QF]), BF ? this.out.set(this.sources[FF]) : this.computeWorld(FF, QF, zF, cF, this.NG, 16 * QF), this.storeWorld(FF) && oF[FF]++)
+             Ds = is || Os !== as.none || os < 0 && 0 !== (Bs & Ys.infiniteDistance);
+           0 === vs[ss] && !Ds && (os < 0 || zs[ss] === Fs[os]) || (vs[ss] = 0, os >= 0 && (zs[ss] = Fs[os]), is ? this.out.set(this.sources[ss]) : this.computeWorld(ss, os, Os, Ms, this.ZX, 16 * os), this.storeWorld(ss) && Fs[ss]++)
```

#### 5137. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33914` → after: `L33303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33303) · [Before (L33914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33914)

```diff
-         this.flags[FF] = IF ? this.flags[FF] | cF : this.flags[FF] & ~cF
+         this.flags[ss] = qs ? this.flags[ss] | Ms : this.flags[ss] & ~Ms
```

#### 5138. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33917` → after: `L33306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33306) · [Before (L33917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33917)

```diff
-         this.capacity = FF, this.parent = bF(this.parent, FF), this.position = bF(this.position, 3 * FF), this.rotation = bF(this.rotation, 4 * FF), this.HG = bF(this.HG, 3 * FF), this.NG = bF(this.NG, 16 * FF), this.worldBits = new Uint32Array(this.NG.buffer), this.flags = bF(th … [truncated]
+         this.capacity = ss, this.parent = vs(this.parent, ss), this.position = vs(this.position, 3 * ss), this.rotation = vs(this.rotation, 4 * ss), this.oX = vs(this.oX, 3 * ss), this.ZX = vs(this.ZX, 16 * ss), this.worldBits = new Uint32Array(this.ZX.buffer), this.flags = vs(th … [truncated]
```

#### 5139. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33923` → after: `L33312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33312) · [Before (L33923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33923)

```diff
-           Az: IF,
+           mB: qs,
```

#### 5140. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33925` → after: `L33314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33314) · [Before (L33925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33925)

```diff
-           placed: sF,
+           placed: as,
```

#### 5141. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33932-L33933` → after: `L33321-L33322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33321-L33322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33321-L33322) · [Before (L33932-L33933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33932-L33933)

```diff
-           for (let KF = oF; KF >= 0 && sF[KF] !== iF;) {
-             sF[KF] = iF, uF[rF++] = KF;
+           for (let Ps = Fs; Ps >= 0 && as[Ps] !== gs;) {
+             as[Ps] = gs, bs[zs++] = Ps;
```

#### 5142. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33945` → after: `L33334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33334) · [Before (L33945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33945)

```diff
-           quaternion: sF,
+           quaternion: as,
```

#### 5143. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33948` → after: `L33337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33337) · [Before (L33948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33948)

```diff
-         cF.set(FF.viewMatrix), cF[12] = 0, cF[13] = 0, cF[14] = 0, (0, KF.g)(cF, 0, IF), (0, KF.A)(IF, this.scale, this.facing, sF), AF[0] = 0, (0, KF.c)(sF, AF, 1), AF[2] = 0, (0, KF.s)(AF, 0, sF, 0), (0, KF.w)(sF, this.billboardY)
+         Ms.set(ss.viewMatrix), Ms[12] = 0, Ms[13] = 0, Ms[14] = 0, (0, Ps.k)(Ms, 0, qs), (0, Ps.x)(qs, this.scale, this.facing, as), Ys[0] = 0, (0, Ps.i)(as, Ys, 1), Ys[2] = 0, (0, Ps.r)(Ys, 0, as, 0), (0, Ps.u)(as, this.billboardY)
```

#### 5144. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33953-L33954` → after: `L33342-L33343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33342-L33343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33342-L33343) · [Before (L33953-L33954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33953-L33954)

```diff
-           flags: sF,
-           Az: uF,
+           flags: as,
+           mB: bs,
```

#### 5145. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33959` → after: `L33348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33348) · [Before (L33959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33959)

```diff
-         for (let rF = FF; rF >= 0; rF = KF[rF]) 1 !== uF[rF] && 0 === (sF[rF] & AF.copied) || (oF = bF), iF[bF++] = rF;
+         for (let zs = ss; zs >= 0; zs = Ps[zs]) 1 !== bs[zs] && 0 === (as[zs] & Ys.copied) || (Fs = vs), gs[vs++] = zs;
```

#### 5146. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33961` → after: `L33350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33350) · [Before (L33961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33961)

```diff
-           const cF = this.NG,
+           const Ms = this.ZX,
```

#### 5147. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33968` → after: `L33357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33357) · [Before (L33968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33968)

```diff
-             0 !== (sF[FF] & AF.copied) ? this.out.set(this.sources[FF]) : this.computeWorld(FF, uF, this.billboard[FF], cF, rF === oF ? this.NG : IF, rF === oF ? 16 * uF : 0), IF.set(this.out)
+             0 !== (as[ss] & Ys.copied) ? this.out.set(this.sources[ss]) : this.computeWorld(ss, bs, this.billboard[ss], Ms, zs === Fs ? this.ZX : qs, zs === Fs ? 16 * bs : 0), qs.set(this.out)
```

#### 5148. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33981` → after: `L33370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33370) · [Before (L33981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33981)

```diff
-         }(0, KF.b)(this.HG, GF, this.rotation, 4 * FF, kF, QF, cF < 0 ? oF : rF), cF >= 0 && (IF === sF.none ? (0, KF.n)(rF, iF, bF, oF) : ((0, KF.B)(iF, bF, this.scale, this.inverse, this.parentPart), (0, KF.n)(rF, this.parentPart, 0, oF))), IF === sF.all ? this.turn(this.billbo … [truncated]
+         }(0, Ps.e)(this.oX, Xs, this.rotation, 4 * ss, ds, os, Ms < 0 ? Fs : zs), Ms >= 0 && (qs === as.none ? (0, Ps.m)(zs, gs, vs, Fs) : ((0, Ps.A)(gs, vs, this.scale, this.inverse, this.parentPart), (0, Ps.m)(zs, this.parentPart, 0, Fs))), qs === as.all ? this.turn(this.billbo … [truncated]
```

#### 5149. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33986` → after: `L33375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33375) · [Before (L33986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33986)

```diff
-           sF = cF[13],
+           as = Ms[13],
```

#### 5150. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33988` → after: `L33377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33377) · [Before (L33988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33988)

```diff
-         cF[12] = 0, cF[13] = 0, cF[14] = 0, (0, KF.n)(cF, FF, 0, cF), cF[12] = IF, cF[13] = sF, cF[14] = AF
+         Ms[12] = 0, Ms[13] = 0, Ms[14] = 0, (0, Ps.m)(Ms, ss, 0, Ms), Ms[12] = qs, Ms[13] = as, Ms[14] = Ys
```

#### 5151. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33992` → after: `L33381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33381) · [Before (L33992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33992)

```diff
-         (0, KF.g)(this.out, 0, cF);
+         (0, Ps.k)(this.out, 0, Ms);
```

#### 5152. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33994` → after: `L33383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33383) · [Before (L33994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33994)

```diff
-           sF = FF[1],
+           as = ss[1],
```

#### 5153. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L33996-L33999` → after: `L33385-L33388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33385-L33388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33385-L33388) · [Before (L33996-L33999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L33996-L33999)

```diff
-           uF = 1 / (IF * cF[3] + sF * cF[7] + AF * cF[11] + cF[15]);
-         let iF = (IF * cF[0] + sF * cF[4] + AF * cF[8] + cF[12]) * uF,
-           bF = (IF * cF[1] + sF * cF[5] + AF * cF[9] + cF[13]) * uF,
-           oF = (IF * cF[2] + sF * cF[6] + AF * cF[10] + cF[14]) * uF;
+           bs = 1 / (qs * Ms[3] + as * Ms[7] + Ys * Ms[11] + Ms[15]);
+         let gs = (qs * Ms[0] + as * Ms[4] + Ys * Ms[8] + Ms[12]) * bs,
+           vs = (qs * Ms[1] + as * Ms[5] + Ys * Ms[9] + Ms[13]) * bs,
+           Fs = (qs * Ms[2] + as * Ms[6] + Ys * Ms[10] + Ms[14]) * bs;
```

#### 5154. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L34006` → after: `L33395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33395) · [Before (L34006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L34006)

```diff
-         GF[0] = -Math.atan2(bF, Math.sqrt(iF * iF + oF * oF)), GF[1] = -Math.atan2(oF, iF) + Math.PI / 2, (0, KF.s)(GF, 0, this.quaternion, 0), (0, KF.w)(this.quaternion, this.facing), this.turn(this.facing)
+         Xs[0] = -Math.atan2(vs, Math.sqrt(gs * gs + Fs * Fs)), Xs[1] = -Math.atan2(Fs, gs) + Math.PI / 2, (0, Ps.r)(Xs, 0, this.quaternion, 0), (0, Ps.u)(this.quaternion, this.facing), this.turn(this.facing)
```

#### 5155. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L34013-L34014` → after: `L33402-L33403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33402-L33403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33402-L33403) · [Before (L34013-L34014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L34013-L34014)

```diff
-         for (let sF = 0; sF < 16; sF++)
-           if (cF[KF + sF] !== IF[sF]) return this.NG.set(this.out, KF), !0;
+         for (let as = 0; as < 16; as++)
+           if (Ms[Ps + as] !== qs[as]) return this.ZX.set(this.out, Ps), !0;
```

#### 5156. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L34024` → after: `L33413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33413) · [Before (L34024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L34024)

```diff
-   40273: (FF, cF, IF) => {
+   40278: (ss, Ms, qs) => {
```

#### 5157. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L34026-L34027` → after: `L33415-L33416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33415-L33416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33415-L33416) · [Before (L34026-L34027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L34026-L34027)

```diff
-       c: () => sF,
-       e: () => AF
+       b: () => as,
+       f: () => Ys
```

#### 5158. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L34030` → after: `L33419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33419) · [Before (L34030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L34030)

```diff
-     class sF {
+     class as {
```

#### 5159. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L34040` → after: `L33429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33429) · [Before (L34040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L34040)

```diff
-   41195: (FF, cF, IF) => {
+   41257: (ss, Ms, qs) => {
```

#### 5160. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L34042-L34043` → after: `L33431-L33432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33431-L33432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33431-L33432) · [Before (L34042-L34043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L34042-L34043)

```diff
-       c: () => bF,
-       d: () => GF
+       b: () => vs,
+       f: () => Xs
```

#### 5161. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L34046-L34047` → after: `L33435-L33436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33435-L33436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33435-L33436) · [Before (L34046-L34047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L34046-L34047)

```diff
-       sF = IF(771),
-       AF = IF(736),
+       as = qs(789),
+       Ys = qs(763),
```

#### 5162. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L34059` → after: `L33448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33448) · [Before (L34059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L34059)

```diff
-           ...Object.fromEntries(uF.Zc.map((cF => [`Invisible ${cF} Light`, {
+           ...Object.fromEntries(bs.ed.map((Ms => [`Invisible ${Ms} Light`, {
```

#### 5163. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L34061` → after: `L33450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33450) · [Before (L34061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L34061)

```diff
-             altNames: [`${cF} Light Block`]
+             altNames: [`${Ms} Light Block`]
```

#### 5164. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L34069` → after: `L33458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R33458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L33458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L33458) · [Before (L34069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L34069)

```diff
-       bF = ["Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Dry Grass Block", "Sand", "Red Sand", "Ash", "Clay", "Snow", "Ice", "Maple Log", "Ancient Maple Log", "Maple Wood Planks", "Stone", "Messy Stone", "Smooth Stone", "Diorite", "Smooth Diorite", "Andesite" … [truncated]
+       vs = ["Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Dry Grass Block", "Sand", "Red Sand", "Ash", "Clay", "Snow", "Ice", "Maple Log", "Ancient Maple Log", "Maple Wood Planks", "Stone", "Messy Stone", "Smooth Stone", "Diorite", "Smooth Diorite", "Andesite" … [truncated]
```

#### 5165. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35376` → after: `L34765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L34765) · [Before (L35376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35376)

```diff
-       ...Object.fromEntries(sF.x.map((FF => [FF, {
+       ...Object.fromEntries(as.v.map((ss => [ss, {
```

#### 5166. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35417` → after: `L34806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L34806) · [Before (L35417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35417)

```diff
-       [(0, uF.oc)("Sheep")]: {
+       [(0, bs.tc)("Sheep")]: {
```

#### 5167. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35420` → after: `L34809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L34809) · [Before (L35420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35420)

```diff
-       [(0, uF.oc)("Cow")]: {
+       [(0, bs.tc)("Cow")]: {
```

#### 5168. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35423` → after: `L34812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L34812) · [Before (L35423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35423)

```diff
-       [(0, uF.oc)("Pig")]: {
+       [(0, bs.tc)("Pig")]: {
```

#### 5169. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35426` → after: `L34815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L34815) · [Before (L35426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35426)

```diff
-       [(0, uF.oc)("Horse")]: {
+       [(0, bs.tc)("Horse")]: {
```

#### 5170. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35429` → after: `L34818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L34818) · [Before (L35429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35429)

```diff
-       [(0, uF.oc)("Camel")]: {
+       [(0, bs.tc)("Camel")]: {
```

#### 5171. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35432` → after: `L34821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L34821) · [Before (L35432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35432)

```diff
-       [(0, uF.oc)("Wolf")]: {
+       [(0, bs.tc)("Wolf")]: {
```

#### 5172. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35435` → after: `L34824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L34824) · [Before (L35435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35435)

```diff
-       [(0, uF.oc)("Deer")]: {
+       [(0, bs.tc)("Deer")]: {
```

#### 5173. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35438` → after: `L34827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L34827) · [Before (L35438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35438)

```diff
-       [(0, uF.oc)("Wildcat")]: {
+       [(0, bs.tc)("Wildcat")]: {
```

#### 5174. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35465` → after: `L34854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L34854) · [Before (L35465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35465)

```diff
-       var sF, AF, uF;
+       var as, Ys, bs;
```

#### 5175. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35467` → after: `L34856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L34856) · [Before (L35467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35467)

```diff
-       return null !== (sF = null === iF || void 0 === iF || null === (AF = iF.isDisabled) || void 0 === AF ? void 0 : AF.call(iF, cF)) && void 0 !== sF && sF || !IF || !KF && null !== (uF = null === iF || void 0 === iF ? void 0 : iF.devOnly) && void 0 !== uF && uF
+       return null !== (as = null === gs || void 0 === gs || null === (Ys = gs.isDisabled) || void 0 === Ys ? void 0 : Ys.call(gs, Ms)) && void 0 !== as && as || !qs || !Ps && null !== (bs = null === gs || void 0 === gs ? void 0 : gs.devOnly) && void 0 !== bs && bs
```

#### 5176. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35475` → after: `L34864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L34864) · [Before (L35475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35475)

```diff
-       return Object.fromEntries(AF.q.map((FF => [(0, uF.rc)(FF), YF(FF, [`Mob ${FF} Spawn Egg`])])))
+       return Object.fromEntries(Ys.y.map((ss => [(0, bs.vc)(ss), Bs(ss, [`Mob ${ss} Spawn Egg`])])))
```

#### 5177. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35479` → after: `L34868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L34868) · [Before (L35479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35479)

```diff
-       return Object.fromEntries(AF.q.map((FF => [(0, uF.uc)(FF), YF(FF, [`${FF} Mob Spawner Block`])])))
+       return Object.fromEntries(Ys.y.map((ss => [(0, bs.wc)(ss), Bs(ss, [`${ss} Mob Spawner Block`])])))
```

#### 5178. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35483` → after: `L34872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L34872) · [Before (L35483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35483)

```diff
-       const IF = AF.e.includes(FF);
+       const qs = Ys.j.includes(ss);
```

#### 5179. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35487` → after: `L34876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L34876) · [Before (L35487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35487)

```diff
-         isDisabled: IF ? oF : void 0
+         isDisabled: qs ? Fs : void 0
```

#### 5180. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35491` → after: `L34880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L34880) · [Before (L35491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35491)

```diff
-   40978: (FF, cF, IF) => {
+   41027: (ss, Ms, qs) => {
```

#### 5181. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35494` → after: `L34883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L34883) · [Before (L35494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35494)

```diff
-       e: () => BF,
+       f: () => is,
```

#### 5182. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35496` → after: `L34885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L34885) · [Before (L35496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35496)

```diff
-       l: () => VF
+       k: () => Gs
```

#### 5183. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35498-L35499` → after: `L34887-L34888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34887-L34888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L34887-L34888) · [Before (L35498-L35499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35498-L35499)

```diff
-     var KF = IF(730),
-       sF = IF(741);
+     var Ps = qs(758),
+       as = qs(766);
```

#### 5184. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35585-L35588` → after: `L34974-L34977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34974-L34977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L34974-L34977) · [Before (L35585-L35588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35585-L35588)

```diff
-         const sF = null !== (KF = null === cF || void 0 === cF ? void 0 : cF.rootName) && void 0 !== KF ? KF : FF.substring(0, IF);
-         if (sF in uF) {
-           const KF = cF ? cF.metaStr ? `|${cF.metaStr}` : "" : FF.substring(IF);
-           return `${uF[sF]}${KF}`
+         const as = null !== (Ps = null === Ms || void 0 === Ms ? void 0 : Ms.rootName) && void 0 !== Ps ? Ps : ss.substring(0, qs);
+         if (as in bs) {
+           const Ps = Ms ? Ms.metaStr ? `|${Ms.metaStr}` : "" : ss.substring(qs);
+           return `${bs[as]}${Ps}`
```

#### 5185. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35602-L35606` → after: `L34991-L34995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34991-L34995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L34991-L34995) · [Before (L35602-L35606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35602-L35606)

```diff
-     var GF = IF(40013),
-       kF = IF(40980),
-       QF = IF(39826),
-       YF = IF(879),
-       zF = IF(40804);
+     var Xs = qs(40005),
+       ds = qs(41030),
+       os = qs(39781),
+       Bs = qs(902),
+       Os = qs(40851);
```

#### 5186. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35613` → after: `L35002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35002) · [Before (L35613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35613)

```diff
-       return (0, kF.b)(GF.m[FF], cF)
+       return (0, ds.e)(Xs.p[ss], Ms)
```

#### 5187. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35617` → after: `L35006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35006) · [Before (L35617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35617)

```diff
-         this.Nk = void 0, this.state = void 0, this.numSlots = void 0, this.items = void 0, this._selectedSlotI = 0, this.temporaryClone = null, this.updatesHeld = !1, this.heldUpdate = null, this.Nk = FF, this.state = cF, this.numSlots = IF, this.items = new Array(this.numSlots) … [truncated]
+         this.Wd = void 0, this.state = void 0, this.numSlots = void 0, this.items = void 0, this._selectedSlotI = 0, this.temporaryClone = null, this.updatesHeld = !1, this.heldUpdate = null, this.Wd = ss, this.state = Ms, this.numSlots = qs, this.items = new Array(this.numSlots) … [truncated]
```

#### 5188. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35623-L35624` → after: `L35012-L35013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35012-L35013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35012-L35013) · [Before (L35623-L35624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35623-L35624)

```diff
-         for (let sF = FF; sF < cF; sF++)
-           if (this.items[sF]) {
+         for (let as = ss; as < Ms; as++)
+           if (this.items[as]) {
```

#### 5189. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35630` → after: `L35019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35019) · [Before (L35630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35630)

```diff
-             } = this.items[sF];
+             } = this.items[as];
```

#### 5190. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35632` → after: `L35021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35021) · [Before (L35632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35632)

```diff
-               name: null !== (KF = GF.m[FF]) && void 0 !== KF && KF.keepMetaInChest ? FF : this.Nk.bloxd.getMetaInfo(FF).rootName,
+               name: null !== (Ps = Xs.p[ss]) && void 0 !== Ps && Ps.keepMetaInChest ? ss : this.Wd.bloxd.getMetaInfo(ss).rootName,
```

#### 5191. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35637` → after: `L35026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35026) · [Before (L35637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35637)

```diff
-         return (0, sF.t)(IF)
+         return (0, as.u)(qs)
```

#### 5192. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35643` → after: `L35032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35032) · [Before (L35643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35643)

```diff
-           sF = IF ? bF : oF,
+           as = qs ? vs : Fs,
```

#### 5193. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35652-L35653` → after: `L35041-L35042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35041-L35042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35041-L35042) · [Before (L35652-L35653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35652-L35653)

```diff
-           FF.name = sF(FF.name, null === (uF = this.Nk.bloxd.DG.metadatas[FF.name]) || void 0 === uF ? void 0 : uF.meta);
-           if (rF(FF, void 0 !== this.Nk.bloxd.DG.metadatas[FF.name] && this.Nk.bloxd.getItemTypeObj(FF.name).stackable), !this.checkItem(FF)) {
+           ss.name = as(ss.name, null === (bs = this.Wd.bloxd.MX.metadatas[ss.name]) || void 0 === bs ? void 0 : bs.meta);
+           if (zs(ss, void 0 !== this.Wd.bloxd.MX.metadatas[ss.name] && this.Wd.bloxd.getItemTypeObj(ss.name).stackable), !this.checkItem(ss)) {
```

#### 5194. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35665` → after: `L35054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35054) · [Before (L35665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35665)

```diff
-             typeObj: this.Nk.bloxd.getItemTypeObj(cF)
+             typeObj: this.Wd.bloxd.getItemTypeObj(Ms)
```

#### 5195. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35675` → after: `L35064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35064) · [Before (L35675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35675)

```diff
-           inventory: new SF(this.Nk, tF(this.state.TE, null), 0),
+           inventory: new ts(this.Wd, Zs(this.state.KV, null), 0),
```

#### 5196. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35678` → after: `L35067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35067) · [Before (L35678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35678)

```diff
-         FF.Nk = this.Nk, FF.state.TE = this.state.TE, FF.numSlots = this.numSlots, FF._selectedSlotI = this._selectedSlotI, FF.items.length = this.items.length, cF.length > this.items.length && (cF.length = this.items.length);
+         ss.Wd = this.Wd, ss.state.KV = this.state.KV, ss.numSlots = this.numSlots, ss._selectedSlotI = this._selectedSlotI, ss.items.length = this.items.length, Ms.length > this.items.length && (Ms.length = this.items.length);
```

#### 5197. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35699-L35700` → after: `L35088-L35089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35088-L35089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35088-L35089) · [Before (L35699-L35700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35699-L35700)

```diff
-           if (FF.typeObj.stackable && (0 === FF.amount || null === FF.amount)) return console.error(new Error(`Stackable object ${FF.name} is being picked up with amount ${FF.amount}. Nothing will be added to inventory.`).stack), IF;
-           if (FF.amount < 0) return console.error(new Error(`Found item with amount less than 0 ${FF.name} ${FF.amount}`).stack), IF
+           if (ss.typeObj.stackable && (0 === ss.amount || null === ss.amount)) return console.error(new Error(`Stackable object ${ss.name} is being picked up with amount ${ss.amount}. Nothing will be added to inventory.`).stack), qs;
+           if (ss.amount < 0) return console.error(new Error(`Found item with amount less than 0 ${ss.name} ${ss.amount}`).stack), qs
```

#### 5198. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35703` → after: `L35092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35092) · [Before (L35703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35703)

```diff
-         let sF = FF.amount,
+         let as = ss.amount,
```

#### 5199. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35710-L35711` → after: `L35099-L35100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35099-L35100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35099-L35100) · [Before (L35710-L35711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35710-L35711)

```diff
-               if (cF.amount <= 0 || null === cF.amount) return console.error(new Error(`Found item with different amount type to current item ${FF.name} ${cF.name} ${FF.amount} ${cF.amount}`).stack), IF;
-               if (cF.amount + sF <= YF.g.maxItemStackSize) return cF.amount += sF, this.update(!0), {
+               if (Ms.amount <= 0 || null === Ms.amount) return console.error(new Error(`Found item with different amount type to current item ${ss.name} ${Ms.name} ${ss.amount} ${Ms.amount}`).stack), qs;
+               if (Ms.amount + as <= Bs.f.maxItemStackSize) return Ms.amount += as, this.update(!0), {
```

#### 5200. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35714` → after: `L35103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35103) · [Before (L35714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35714)

```diff
-                 amountAddedToSlot: sF
+                 amountAddedToSlot: as
```

#### 5201. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35716-L35718` → after: `L35105-L35107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35105-L35107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35105-L35107) · [Before (L35716-L35718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35716-L35718)

```diff
-               if (cF.amount < YF.g.maxItemStackSize) {
-                 const FF = YF.g.maxItemStackSize - cF.amount;
-                 sF -= FF, cF.amount += FF, null === AF && (AF = KF, uF = FF)
+               if (Ms.amount < Bs.f.maxItemStackSize) {
+                 const ss = Bs.f.maxItemStackSize - Ms.amount;
+                 as -= ss, Ms.amount += ss, null === Ys && (Ys = Ps, bs = ss)
```

#### 5202. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35725` → after: `L35114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35114) · [Before (L35725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35725)

```diff
-           const KF = null === sF ? null : Math.min(sF, YF.g.maxItemStackSize);
+           const Ps = null === as ? null : Math.min(as, Bs.f.maxItemStackSize);
```

#### 5203. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35731` → after: `L35120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35120) · [Before (L35731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35731)

```diff
-             }, this.update(!0), null === AF && (AF = IF, uF = null === KF ? 1 : KF), null === sF) return {
+             }, this.update(!0), null === Ys && (Ys = qs, bs = null === Ps ? 1 : Ps), null === as) return {
```

#### 5204. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35736-L35739` → after: `L35125-L35128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35125-L35128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35125-L35128) · [Before (L35736-L35739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35736-L35739)

```diff
-           sF -= Math.min(sF, YF.g.maxItemStackSize)
-         } while (sF > 0);
-         return sF !== FF.amount ? {
-           amountPickedUp: FF.amount - sF,
+           as -= Math.min(as, Bs.f.maxItemStackSize)
+         } while (as > 0);
+         return as !== ss.amount ? {
+           amountPickedUp: ss.amount - as,
```

#### 5205. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35742` → after: `L35131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35131) · [Before (L35742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35742)

```diff
-         } : 0 === sF ? {
+         } : 0 === as ? {
```

#### 5206. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35749` → after: `L35138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35138) · [Before (L35749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35749)

```diff
-         return null !== this.items[FF] && (null === this.items[FF].amount ? this.items[FF] = null : (this.items[FF].amount <= 0 && console.error(new Error(`Found item with amount less than or equal to zero ${this.items[FF].name} ${this.items[FF].amount}`)), this.items[FF].amount  … [truncated]
+         return null !== this.items[ss] && (null === this.items[ss].amount ? this.items[ss] = null : (this.items[ss].amount <= 0 && console.error(new Error(`Found item with amount less than or equal to zero ${this.items[ss].name} ${this.items[ss].amount}`)), this.items[ss].amount  … [truncated]
```

#### 5207. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35754-L35756` → after: `L35143-L35145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35143-L35145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35143-L35145) · [Before (L35754-L35756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35754-L35756)

```diff
-           const sF = this.items[KF];
-           if ((null === sF || void 0 === sF ? void 0 : sF.name) === FF) {
-             if (null === sF.amount) {
+           const as = this.items[Ps];
+           if ((null === as || void 0 === as ? void 0 : as.name) === ss) {
+             if (null === as.amount) {
```

#### 5208. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35760` → after: `L35149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35149) · [Before (L35760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35760)

```diff
-             if (sF.amount <= 0) this.items[KF] = null;
+             if (as.amount <= 0) this.items[Ps] = null;
```

#### 5209. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35762-L35763` → after: `L35151-L35152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35151-L35152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35151-L35152) · [Before (L35762-L35763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35762-L35763)

```diff
-               if (sF.amount >= cF) return sF.amount -= cF, 0 === sF.amount && (this.items[KF] = null), this.update(!0), IF;
-               cF -= sF.amount, this.items[KF] = null
+               if (as.amount >= Ms) return as.amount -= Ms, 0 === as.amount && (this.items[Ps] = null), this.update(!0), qs;
+               Ms -= as.amount, this.items[Ps] = null
```

#### 5210. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35778-L35779` → after: `L35167-L35168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35167-L35168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35167-L35168) · [Before (L35778-L35779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35778-L35779)

```diff
-           const sF = this.Nk.bloxd.getItemTypeObj(cF);
-           if (sF.stackable || null === IF || (IF = null), sF.stackable && (IF <= 0 || null === IF)) return void this.update(!0);
+           const as = this.Wd.bloxd.getItemTypeObj(Ms);
+           if (as.stackable || null === qs || (qs = null), as.stackable && (qs <= 0 || null === qs)) return void this.update(!0);
```

#### 5211. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35783` → after: `L35172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35172) · [Before (L35783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35783)

```diff
-             typeObj: sF,
+             typeObj: as,
```

#### 5212. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35818` → after: `L35207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35207) · [Before (L35818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35818)

```diff
-         this.state.selectedItem = this.items[this._selectedSlotI], KF && (this.updatesHeld ? this.heldUpdate = this.heldUpdate || FF : null === (cF = (IF = this.state).onInventoryUpdate) || void 0 === cF || cF.call(IF, FF))
+         this.state.selectedItem = this.items[this._selectedSlotI], Ps && (this.updatesHeld ? this.heldUpdate = this.heldUpdate || ss : null === (Ms = (qs = this.state).onInventoryUpdate) || void 0 === Ms || Ms.call(qs, ss))
```

#### 5213. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35843` → after: `L35232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35232) · [Before (L35843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35843)

```diff
-               console.error(new Error(`Found item ${IF.name} with amount ${IF.amount}`).stack);
+               console.error(new Error(`Found item ${qs.name} with amount ${qs.amount}`).stack);
```

#### 5214. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35864-L35866` → after: `L35253-L35255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35253-L35255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35253-L35255) · [Before (L35864-L35866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35864-L35866)

```diff
-         if (!this.Nk.bloxd.DG.metadatas[FF.name]) return console.warn(new Error(`Checked item with unknown/outdated name ${FF.name}`).stack), !1;
-         const cF = this.Nk.bloxd.getItemTypeObj(FF.name);
-         return cF.stackable && null === FF.amount ? (console.error(new Error(`Checked stackable item ${FF.name} with null amount`).stack), !1) : cF.stackable || null === FF.amount ? cF.stackable && FF.amount <= 0 ? (console.error(new Error(`Checked stackable item ${FF.name} with  … [truncated]
+         if (!this.Wd.bloxd.MX.metadatas[ss.name]) return console.warn(new Error(`Checked item with unknown/outdated name ${ss.name}`).stack), !1;
+         const Ms = this.Wd.bloxd.getItemTypeObj(ss.name);
+         return Ms.stackable && null === ss.amount ? (console.error(new Error(`Checked stackable item ${ss.name} with null amount`).stack), !1) : Ms.stackable || null === ss.amount ? Ms.stackable && ss.amount <= 0 ? (console.error(new Error(`Checked stackable item ${ss.name} with  … [truncated]
```

#### 5215. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35873` → after: `L35262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35262) · [Before (L35873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35873)

```diff
-         KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : sF.j;
+         Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : as.j;
```

#### 5216. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35881` → after: `L35270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35270) · [Before (L35881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35881)

```diff
-         TE: FF,
+         KV: ss,
```

#### 5217. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35889` → after: `L35278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35278) · [Before (L35889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35889)

```diff
-   41192: (FF, cF, IF) => {
+   41250: (ss, Ms, qs) => {
```

#### 5218. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35891` → after: `L35280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35280) · [Before (L35891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35891)

```diff
-       e: () => rF
+       b: () => zs
```

#### 5219. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35893-L35898` → after: `L35282-L35287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35282-L35287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35282-L35287) · [Before (L35893-L35898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35893-L35898)

```diff
-     var KF = IF(730),
-       sF = IF(879),
-       AF = IF(41195),
-       uF = IF(741),
-       iF = IF(40978),
-       bF = IF(39826),
+     var Ps = qs(758),
+       as = qs(902),
+       Ys = qs(41257),
+       bs = qs(766),
+       gs = qs(41027),
+       vs = qs(39781),
```

#### 5220. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35902` → after: `L35291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35291) · [Before (L35902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35902)

```diff
-         this.callbacks = IF, this.Nk = void 0, this.playerInventory = void 0, this.uc = null, this.bc = null, this.oc = null, this.inCreative = !1, this.chestsWithUpdatesHeld = null, this.Nk = FF, this.playerInventory = cF
+         this.callbacks = qs, this.Wd = void 0, this.playerInventory = void 0, this.BM = null, this.OM = null, this.JM = null, this.inCreative = !1, this.chestsWithUpdatesHeld = null, this.Wd = ss, this.playerInventory = Ms
```

#### 5221. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35905-L35906` → after: `L35294-L35295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35294-L35295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35294-L35295) · [Before (L35905-L35906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35905-L35906)

```diff
-         let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : uF.j;
-         this.loadOpenChestFromStr(FF, sF), this.chestOpenedWithExistingInventory(this.uc, cF, IF, KF)
+         let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : bs.j;
+         this.loadOpenChestFromStr(ss, as), this.chestOpenedWithExistingInventory(this.BM, Ms, qs, Ps)
```

#### 5222. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35909` → after: `L35298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35298) · [Before (L35909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35909)

```diff
-         this.uc = FF, this.bc = cF, this.oc = IF, this.holdChestUpdates()
+         this.BM = ss, this.OM = Ms, this.JM = qs, this.holdChestUpdates()
```

#### 5223. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35912` → after: `L35301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35301) · [Before (L35912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35912)

```diff
-         this.uc = null, this.bc = null, this.oc = null
+         this.BM = null, this.OM = null, this.JM = null
```

#### 5224. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35914-L35915` → after: `L35303-L35304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35303-L35304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35303-L35304) · [Before (L35914-L35915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35914-L35915)

```diff
-       chestRefreshed(FF, cF, IF, KF, sF) {
-         this.playerInventory.loadFromString(sF), this.uc ? this.uc.loadFromString(FF) : this.chestOpened(FF, cF, IF, null, KF)
+       chestRefreshed(ss, Ms, qs, Ps, as) {
+         this.playerInventory.loadFromString(as), this.BM ? this.BM.loadFromString(ss) : this.chestOpened(ss, Ms, qs, null, Ps)
```

#### 5225. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35918` → after: `L35307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35307) · [Before (L35918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35918)

```diff
-         return !(FF >= this.playerInventory.numSlots && !this.uc && !this.inCreative) && (FF < this.playerInventory.numSlots ? this.playerInventory.removeItem(FF, cF) : this.uc ? this.uc.removeItem(FF - this.playerInventory.numSlots, cF) : (console.assert(this.inCreative, "Must b … [truncated]
+         return !(ss >= this.playerInventory.numSlots && !this.BM && !this.inCreative) && (ss < this.playerInventory.numSlots ? this.playerInventory.removeItem(ss, Ms) : this.BM ? this.BM.removeItem(ss - this.playerInventory.numSlots, Ms) : (console.assert(this.inCreative, "Must b … [truncated]
```

#### 5226. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35921` → after: `L35310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35310) · [Before (L35921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35921)

```diff
-         if (!this.uc && !this.inCreative && (FF >= this.playerInventory.numSlots || cF >= this.playerInventory.numSlots)) return !1;
+         if (!this.BM && !this.inCreative && (ss >= this.playerInventory.numSlots || Ms >= this.playerInventory.numSlots)) return !1;
```

#### 5227. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35926` → after: `L35315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35315) · [Before (L35926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35926)

```diff
-         if (iF && KF && (0, oF.Mb)(KF.name) !== iF || uF && AF && (0, oF.Mb)(AF.name) !== uF) return !1;
+         if (gs && Ps && (0, Fs.Tb)(Ps.name) !== gs || bs && Ys && (0, Fs.Tb)(Ys.name) !== bs) return !1;
```

#### 5228. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35928-L35929` → after: `L35317-L35318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35317-L35318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35317-L35318) · [Before (L35928-L35929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35928-L35929)

```diff
-           if ("Name Tag" === KF.name && KF.attributes.customAttributes.text && null === AF.amount && !sF.g.nonRenameableItems.includes(AF.name)) return this.Nk.bloxd.renameItem(AF, KF, IF), this.setItemAtIdx(FF, AF), this.removeItem(cF, 1), this.update(), !0;
-           if ("Name Tag" === AF.name && AF.attributes.customAttributes.text && null === KF.amount && !sF.g.nonRenameableItems.includes(KF.name)) return this.Nk.bloxd.renameItem(KF, AF, IF), this.setItemAtIdx(cF, KF), this.removeItem(FF, 1), this.update(), !0
+           if ("Name Tag" === Ps.name && Ps.attributes.customAttributes.text && null === Ys.amount && !as.f.nonRenameableItems.includes(Ys.name)) return this.Wd.bloxd.renameItem(Ys, Ps, qs), this.setItemAtIdx(ss, Ys), this.removeItem(Ms, 1), this.update(), !0;
+           if ("Name Tag" === Ys.name && Ys.attributes.customAttributes.text && null === Ps.amount && !as.f.nonRenameableItems.includes(Ps.name)) return this.Wd.bloxd.renameItem(Ps, Ys, qs), this.setItemAtIdx(Ms, Ps), this.removeItem(ss, 1), this.update(), !0
```

#### 5229. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35934` → after: `L35323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35323) · [Before (L35934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35934)

```diff
-         return this.inCreative && !this.uc && FF >= this.playerInventory.numSlots
+         return this.inCreative && !this.BM && ss >= this.playerInventory.numSlots
```

#### 5230. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35937` → after: `L35326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35326) · [Before (L35937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35937)

```diff
-         if (!this.uc && !this.inCreative && (FF >= this.playerInventory.numSlots || cF >= this.playerInventory.numSlots)) return !1;
+         if (!this.BM && !this.inCreative && (ss >= this.playerInventory.numSlots || Ms >= this.playerInventory.numSlots)) return !1;
```

#### 5231. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35942` → after: `L35331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35331) · [Before (L35942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35942)

```diff
-         if (AF && (!(0, bF.c)(KF, AF) || AF.amount + IF > sF.g.maxItemStackSize)) return !1;
+         if (Ys && (!(0, vs.c)(Ps, Ys) || Ys.amount + qs > as.f.maxItemStackSize)) return !1;
```

#### 5232. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35944` → after: `L35333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35333) · [Before (L35944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35944)

```diff
-         if (KF.amount <= 0) return console.error(new Error(`movePosWithAmt found item ${KF.name} with amount ${KF.amount}`).stack), !1;
+         if (Ps.amount <= 0) return console.error(new Error(`movePosWithAmt found item ${Ps.name} with amount ${Ps.amount}`).stack), !1;
```

#### 5233. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35947-L35948` → after: `L35336-L35337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35336-L35337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35336-L35337) · [Before (L35947-L35948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35947-L35948)

```diff
-         if (uF && (0, oF.Mb)(KF.name) !== uF) return !1;
-         const GF = (0, iF.e)(KF.attributes);
+         if (bs && (0, Fs.Tb)(Ps.name) !== bs) return !1;
+         const Xs = (0, gs.f)(Ps.attributes);
```
