# Changed — Bundle Modifications Report (Part 005 / 167)

- **Updated at**: `2026-12-05T00:18 JST`
- **Part**: `5 / 167` (**440** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 004](part-004.md) · [Part 006 →](part-006.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/104.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb · continued)

- **File**: `bundles/bloxd.io/chunks/js/104.js` (426 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9)

#### 185. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3046-L3049` → after: `L3046-L3049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3046-L3049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3046-L3049) · [Before (L3046-L3049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3046-L3049)

```diff
-                                   if (null !== uU) return `${DF}    presetId: "${uU}",\n${Ut}\n})`;
-                                   const FU = UU.velocityGradients.map((UU => `        {\n            timeFraction: ${wF(UU.timeFraction)},\n            factor: ${wF(UU.factor)},\n            factor2: ${wF(UU.factor2)},\n        },`)),
-                                     tU = [`    dir1: ${YF(UU.dir1)},`, `    dir2: ${YF(UU.dir2)},`, Ut, `    texture: "${UU.texture}",`, `    minLifeTime: ${wF(UU.minLifeTime)},`, `    maxLifeTime: ${wF(UU.maxLifeTime)},`, `    minEmitPower: ${wF(UU.minEmitPower)},`, `    maxEmit … [truncated]
-                                   return void 0 !== UU.hideDist && tU.push(`    hideDist: ${wF(UU.hideDist)},`), `${DF}${tU.join("\n")}\n})`
+                                   if (null !== ds) return `${xx}    presetId: "${ds}",\n${fx}\n})`;
+                                   const xs = ss.velocityGradients.map((ss => `        {\n            timeFraction: ${sx(ss.timeFraction)},\n            factor: ${sx(ss.factor)},\n            factor2: ${sx(ss.factor2)},\n        },`)),
+                                     fs = [`    dir1: ${jx(ss.dir1)},`, `    dir2: ${jx(ss.dir2)},`, fx, `    texture: "${ss.texture}",`, `    minLifeTime: ${sx(ss.minLifeTime)},`, `    maxLifeTime: ${sx(ss.maxLifeTime)},`, `    minEmitPower: ${sx(ss.minEmitPower)},`, `    maxEmit … [truncated]
+                                   return void 0 !== ss.hideDist && fs.push(`    hideDist: ${sx(ss.hideDist)},`), `${xx}${fs.join("\n")}\n})`
```

#### 186. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3051` → after: `L3051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3051) · [Before (L3051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3051)

```diff
-                                 PU = pU.includes(dU.texture) ? pU : [...pU, dU.texture];
+                                 Ss = Ys.includes(Es.texture) ? Ys : [...Ys, Es.texture];
```

#### 187. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3092` → after: `L3092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3092) · [Before (L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3092)

```diff
-                                     value: null !== oU && void 0 !== oU ? oU : "custom",
+                                     value: null !== Ns && void 0 !== Ns ? Ns : "custom",
```

#### 188. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3114` → after: `L3114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3114) · [Before (L3114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3114)

```diff
-                                       textureUrl: null !== (FU = null === nU || void 0 === nU ? void 0 : nU.getParticleTextureUrl(dU.texture)) && void 0 !== FU ? FU : null,
+                                       textureUrl: null !== (xs = null === Xs || void 0 === Xs ? void 0 : Xs.getParticleTextureUrl(Es.texture)) && void 0 !== xs ? xs : null,
```

#### 189. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3160` → after: `L3160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3160) · [Before (L3160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3160)

```diff
-                                           const FU = null !== (uU = null === nU || void 0 === nU ? void 0 : nU.getParticleTextureUrl(UU)) && void 0 !== uU ? uU : null;
+                                           const xs = null !== (ds = null === Xs || void 0 === Xs ? void 0 : Xs.getParticleTextureUrl(ss)) && void 0 !== ds ? ds : null;
```

#### 190. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3238` → after: `L3238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3238) · [Before (L3238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3238)

```diff
-                                       value: null !== (aU = dU.gravity[1]) && void 0 !== aU ? aU : 0,
+                                       value: null !== (Bs = Es.gravity[1]) && void 0 !== Bs ? Bs : 0,
```

#### 191. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3242` → after: `L3242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3242) · [Before (L3242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3242)

```diff
-                                           gravity: [null !== (uU = dU.gravity[0]) && void 0 !== uU ? uU : 0, UU, null !== (FU = dU.gravity[2]) && void 0 !== FU ? FU : 0]
+                                           gravity: [null !== (ds = Es.gravity[0]) && void 0 !== ds ? ds : 0, ss, null !== (xs = Es.gravity[2]) && void 0 !== xs ? xs : 0]
```

#### 192. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3287-L3288` → after: `L3287-L3288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3287-L3288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3287-L3288) · [Before (L3287-L3288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3287-L3288)

```diff
-                           var Aa = FU(5989),
-                             oa = FU(2363);
+                           var Nf = xs(5875),
+                             Kf = xs(2307);
```

#### 193. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3291` → after: `L3291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3291) · [Before (L3291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3291)

```diff
-                             return UU ? Aa.c.includes(uU) ? UU.getIngameIconUrl(uU) : UU.getItemIconUrl(uU) : null
+                             return ss ? Nf.b.includes(ds) ? ss.getIngameIconUrl(ds) : ss.getItemIconUrl(ds) : null
```

#### 194. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3301-L3302` → after: `L3301-L3302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3301-L3302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3301-L3302) · [Before (L3301-L3302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3301-L3302)

```diff
-                               NU = null !== (uU = null === (FU = aU.style) || void 0 === FU ? void 0 : FU.fontSize) && void 0 !== uU ? uU : "1.8em",
-                               dU = (0, Iu.jc)(aU.style);
+                               rs = null !== (ds = null === (xs = Bs.style) || void 0 === xs ? void 0 : xs.fontSize) && void 0 !== ds ? ds : "1.8em",
+                               Es = (0, zj.zc)(Bs.style);
```

#### 195. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3317-L3318` → after: `L3317-L3318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3317-L3318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3317-L3318) · [Before (L3317-L3318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3317-L3318)

```diff
-                                   maskImage: `url("${nU}")`,
-                                   WebkitMaskImage: `url("${nU}")`
+                                   maskImage: `url("${Xs}")`,
+                                   WebkitMaskImage: `url("${Xs}")`
```

#### 196. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3341` → after: `L3341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3341) · [Before (L3341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3341)

```diff
-                               pU.length > 0 && (aU.push((0, xU.jsx)(oa.c, {
+                               Ys.length > 0 && (Bs.push((0, Ls.jsx)(Kf.e, {
```

#### 197. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3343` → after: `L3343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3343) · [Before (L3343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3343)

```diff
-                               }, `run-${UU}`)), pU = [])
+                               }, `run-${ss}`)), Ys = [])
```

#### 198. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3349` → after: `L3349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3349) · [Before (L3349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3349)

```diff
-                               }, `icon-${uU}`)))
+                               }, `icon-${ds}`)))
```

#### 199. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3362` → after: `L3362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3362) · [Before (L3362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3362)

```diff
-                             return uU.startsWith("#") ? uU : "#000000"
+                             return ds.startsWith("#") ? ds : "#000000"
```

#### 200. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3376` → after: `L3376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3376) · [Before (L3376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3376)

```diff
-                                 "aria-label": `${FU} picker`,
+                                 "aria-label": `${xs} picker`,
```

#### 201. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3403` → after: `L3403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3403) · [Before (L3403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3403)

```diff
-                               WU = "bloxd" === nU ? Aa.c : FU,
+                               Ks = "bloxd" === Xs ? Nf.b : xs,
```

#### 202. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3432` → after: `L3432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3432) · [Before (L3432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3432)

```diff
-                                     children: "bloxd" === UU ? `Bloxd icons (${Aa.c.length})` : `Font Awesome (${FU.length})`
+                                     children: "bloxd" === ss ? `Bloxd icons (${Nf.b.length})` : `Font Awesome (${xs.length})`
```

#### 203. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3459` → after: `L3459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3459) · [Before (L3459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3459)

```diff
-                                     children: "fontAwesome" === nU ? (0, xU.jsx)(vF.c, {
+                                     children: "fontAwesome" === Xs ? (0, Ls.jsx)(gd.e, {
```

#### 204. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3486` → after: `L3486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3486) · [Before (L3486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3486)

```diff
-                             } = uU, nU = UU => "" !== UU || uU.isRequired ? UU : void 0;
+                             } = ds, Xs = ss => "" !== ss || ds.isRequired ? ss : void 0;
```

#### 205. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3490` → after: `L3490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3490) · [Before (L3490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3490)

```diff
-                                   value: String(null !== FU && void 0 !== FU ? FU : ""),
+                                   value: String(null !== xs && void 0 !== xs ? xs : ""),
```

#### 206. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3498` → after: `L3498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3498) · [Before (L3498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3498)

```diff
-                                   value: String(null !== FU && void 0 !== FU ? FU : ""),
+                                   value: String(null !== xs && void 0 !== xs ? xs : ""),
```

#### 207. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3507` → after: `L3507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3507) · [Before (L3507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3507)

```diff
-                                   value: String(null !== FU && void 0 !== FU ? FU : ""),
+                                   value: String(null !== xs && void 0 !== xs ? xs : ""),
```

#### 208. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3518` → after: `L3518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3518) · [Before (L3518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3518)

```diff
-                                   value: String(null !== FU && void 0 !== FU ? FU : ""),
+                                   value: String(null !== xs && void 0 !== xs ? xs : ""),
```

#### 209. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3525` → after: `L3525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3525) · [Before (L3525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3525)

```diff
-                                 const UU = Array.isArray(FU) ? FU : [],
+                                 const ss = Array.isArray(xs) ? xs : [],
```

#### 210. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3527` → after: `L3527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3527) · [Before (L3527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3527)

```diff
-                                     aU(UU.length > 0 ? UU : void 0)
+                                     Bs(ss.length > 0 ? ss : void 0)
```

#### 211. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3535` → after: `L3535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3535) · [Before (L3535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3535)

```diff
-                                       label: `${pU} ${tU+1}`,
+                                       label: `${Ys} ${fs+1}`,
```

#### 212. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3537` → after: `L3537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3537) · [Before (L3537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3537)

```diff
-                                         uU(UU.map(((UU, uU) => uU === tU ? FU : UU)))
+                                         ds(ss.map(((ss, ds) => ds === fs ? xs : ss)))
```

#### 213. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3542` → after: `L3542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3542) · [Before (L3542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3542)

```diff
-                                       "aria-label": `Remove colour ${tU+1}`,
+                                       "aria-label": `Remove colour ${fs+1}`,
```

#### 214. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3555` → after: `L3555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3555) · [Before (L3555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3555)

```diff
-                                       uU([...UU, null !== (FU = UU.at(-1)) && void 0 !== FU ? FU : "#ffffff"])
+                                       ds([...ss, null !== (xs = ss.at(-1)) && void 0 !== xs ? xs : "#ffffff"])
```

#### 215. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3565` → after: `L3565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3565) · [Before (L3565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3565)

```diff
-                                 const UU = "number" === typeof FU ? FU : Number(null !== (NU = uU.defaultText) && void 0 !== NU ? NU : 0);
+                                 const ss = "number" === typeof xs ? xs : Number(null !== (rs = ds.defaultText) && void 0 !== rs ? rs : 0);
```

#### 216. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3585` → after: `L3585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3585) · [Before (L3585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3585)

```diff
-                                   value: String(null !== FU && void 0 !== FU ? FU : ""),
+                                   value: String(null !== xs && void 0 !== xs ? xs : ""),
```

#### 217. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3600` → after: `L3600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3600) · [Before (L3600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3600)

```diff
-                                   value: String(null !== FU && void 0 !== FU ? FU : ""),
+                                   value: String(null !== xs && void 0 !== xs ? xs : ""),
```

#### 218. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3614` → after: `L3614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3614) · [Before (L3614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3614)

```diff
-                                 error: `Not valid JSON yet: ${FU.message}`
+                                 error: `Not valid JSON yet: ${xs.message}`
```

#### 219. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3632` → after: `L3632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3632) · [Before (L3632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3632)

```diff
-                               qT: pU,
+                               rD: Ys,
```

#### 220. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3655` → after: `L3655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3655) · [Before (L3655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3655)

```diff
-                                 "aria-label": `Edit part ${FU+1}: ${Mu[WU]}`,
+                                 "aria-label": `Edit part ${xs+1}: ${oj[Ks]}`,
```

#### 221. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3659` → after: `L3659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3659) · [Before (L3659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3659)

```diff
-                                     const FU = Array.from(UU.querySelectorAll(Ku.d)),
+                                     const xs = Array.from(ss.querySelectorAll(wj.b)),
```

#### 222. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3723` → after: `L3723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3723) · [Before (L3723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3723)

```diff
-                                           "aria-label": `Reset ${UU.label.toLowerCase()} to default`,
+                                           "aria-label": `Reset ${ss.label.toLowerCase()} to default`,
```

#### 223. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3825` → after: `L3825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3825) · [Before (L3825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3825)

```diff
-                                   return null === (uU = vU.current) || void 0 === uU ? void 0 : uU.querySelector(`[data-focus-key="${UU}"]`)
+                                   return null === (ds = us.current) || void 0 === ds ? void 0 : ds.querySelector(`[data-focus-key="${ss}"]`)
```

#### 224. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3828` → after: `L3828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3828) · [Before (L3828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3828)

```diff
-                               null === (UU = FU && !FU.disabled ? FU : uU(qU.fallback)) || void 0 === UU || UU.focus(), CU(null)
+                               null === (ss = xs && !xs.disabled ? xs : ds(Os.fallback)) || void 0 === ss || ss.focus(), ps(null)
```

#### 225. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3835` → after: `L3835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3835) · [Before (L3835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3835)

```diff
-                                   key: `edit-${Math.min(UU,FU.length-2)}`,
+                                   key: `edit-${Math.min(ss,xs.length-2)}`,
```

#### 226. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3844-L3845` → after: `L3844-L3845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3844-L3845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3844-L3845) · [Before (L3844-L3845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3844-L3845)

```diff
-                                   key: `${uU<0?"up":"down"}-${UU+uU}`,
-                                   fallback: `edit-${UU+uU}`
+                                   key: `${ds<0?"up":"down"}-${ss+ds}`,
+                                   fallback: `edit-${ss+ds}`
```

#### 227. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3894-L3895` → after: `L3894-L3895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3894-L3895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3894-L3895) · [Before (L3894-L3895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3894-L3895)

```diff
-                                           "data-focus-key": `edit-${uU}`,
-                                           "aria-label": `Edit part ${uU+1}, ${Mu[tU]}`,
+                                           "data-focus-key": `edit-${ds}`,
+                                           "aria-label": `Edit part ${ds+1}, ${oj[fs]}`,
```

#### 228. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3914-L3915` → after: `L3914-L3915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3914-L3915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3914-L3915) · [Before (L3914-L3915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3914-L3915)

```diff
-                                             "aria-label": `Move part ${uU+1} up`,
-                                             "data-focus-key": `up-${uU}`,
+                                             "aria-label": `Move part ${ds+1} up`,
+                                             "data-focus-key": `up-${ds}`,
```

#### 229. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3926-L3927` → after: `L3926-L3927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3926-L3927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3926-L3927) · [Before (L3926-L3927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3926-L3927)

```diff
-                                             "aria-label": `Move part ${uU+1} down`,
-                                             "data-focus-key": `down-${uU}`,
+                                             "aria-label": `Move part ${ds+1} down`,
+                                             "data-focus-key": `down-${ds}`,
```

#### 230. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L3938` → after: `L3938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R3938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L3938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L3938) · [Before (L3938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L3938)

```diff
-                                             "aria-label": `Remove part ${uU+1}`,
+                                             "aria-label": `Remove part ${ds+1}`,
```

#### 231. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4022` → after: `L4022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4022) · [Before (L4022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4022)

```diff
-                                     code: `api.sendMessage(playerId, ${iU})`
+                                     code: `api.sendMessage(playerId, ${gs})`
```

#### 232. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4031` → after: `L4031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4031) · [Before (L4031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4031)

```diff
-                                     sU(FU.map(((FU, tU) => tU === UU ? uU : FU)))
+                                     es(xs.map(((xs, fs) => fs === ss ? ds : xs)))
```

#### 233. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4034` → after: `L4034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4034) · [Before (L4034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4034)

```diff
-                                 qT: () => {
+                                 rD: () => {
```

#### 234. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4039` → after: `L4039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4039) · [Before (L4039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4039)

```diff
-                                     key: `edit-${WU}`,
+                                     key: `edit-${Ks}`,
```

#### 235. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4046-L4049` → after: `L4046-L4049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4046-L4049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4046-L4049) · [Before (L4046-L4049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4046-L4049)

```diff
-                           var Ea = FU(6484),
-                             ya = FU(6468),
-                             ca = FU(6480),
-                             za = FU(6489);
+                           var vf = xs(6657),
+                             Uf = xs(6646),
+                             Tf = xs(6652),
+                             yf = xs(6666);
```

#### 236. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4060` → after: `L4060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4060) · [Before (L4060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4060)

```diff
-                           function Ia(UU, uU) {
+                           function of(ss, ds) {
```

#### 237. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4065` → after: `L4065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4065) · [Before (L4065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4065)

```diff
-                             return `${UU} ms`
+                             return `${ss} ms`
```

#### 238. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4069` → after: `L4069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4069) · [Before (L4069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4069)

```diff
-                             return `${UU} st`
+                             return `${ss} st`
```

#### 239. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4094` → after: `L4094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4094) · [Before (L4094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4094)

```diff
-                             const tU = (0, Ea.k)(uU);
+                             const fs = (0, vf.i)(ds);
```

#### 240. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4111` → after: `L4111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4111) · [Before (L4111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4111)

```diff
-                                     children: Ea.g.map((UU => (0, xU.jsx)("button", {
+                                     children: vf.d.map((ss => (0, Ls.jsx)("button", {
```

#### 241. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4131` → after: `L4131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4131) · [Before (L4131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4131)

```diff
-                                   format: () => `${uU.pitchHz} Hz`,
+                                   format: () => `${ds.pitchHz} Hz`,
```

#### 242. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4134` → after: `L4134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4134) · [Before (L4134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4134)

```diff
-                                       pitchHz: Ia(Ja, UU)
+                                       pitchHz: of(Zf, ss)
```

#### 243. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4221` → after: `L4221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4221) · [Before (L4221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4221)

```diff
-                                         lowpassHz: UU.target.checked ? Qa : null
+                                         lowpassHz: ss.target.checked ? af : null
```

#### 244. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4233` → after: `L4233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4233) · [Before (L4233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4233)

```diff
-                                   format: () => `${uU.lowpassHz} Hz`,
+                                   format: () => `${ds.lowpassHz} Hz`,
```

#### 245. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4236` → after: `L4236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4236) · [Before (L4236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4236)

```diff
-                                       lowpassHz: Ia(Za, UU)
+                                       lowpassHz: of(Af, ss)
```

#### 246. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4271` → after: `L4271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4271) · [Before (L4271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4271)

```diff
-                           const Ra = Object.keys(Ea.i),
+                           const Pf = Object.keys(vf.g),
```

#### 247. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4276-L4277` → after: `L4276-L4277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4276-L4277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4276-L4277) · [Before (L4276-L4277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4276-L4277)

```diff
-                             const FU = JSON.stringify((0, Ea.k)(UU));
-                             return null !== (uU = Ra.find((UU => JSON.stringify((0, Ea.k)(Ea.i[UU])) === FU))) && void 0 !== uU ? uU : null
+                             const xs = JSON.stringify((0, vf.i)(ss));
+                             return null !== (ds = Pf.find((ss => JSON.stringify((0, vf.i)(vf.g[ss])) === xs))) && void 0 !== ds ? ds : null
```

#### 248. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4283` → after: `L4283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4283) · [Before (L4283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4283)

```diff
-                             return `{\n${Object.entries(UU).map((UU=>{let[FU,tU]=UU;return`${uU}    ${FU}: ${Oa(tU,`${uU}    `)},`})).join("\n")}\n${uU}}`
+                             return `{\n${Object.entries(ss).map((ss=>{let[xs,fs]=ss;return`${ds}    ${xs}: ${tf(fs,`${ds}    `)},`})).join("\n")}\n${ds}}`
```

#### 249. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4288-L4289` → after: `L4288-L4289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4288-L4289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4288-L4289) · [Before (L4288-L4289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4288-L4289)

```diff
-                               aU = [`    line: ${JSON.stringify(uU)},`];
-                             return FU && aU.push(`    speakerName: ${JSON.stringify(FU)},`), aU.push("    voice,"), `const voice = ${tU?JSON.stringify(tU):Oa((0,Ea.k)(UU))}\n\napi.setClientOption(playerId, "dialogue", {\n${aU.join("\n")}\n})`
+                               Bs = [`    line: ${JSON.stringify(ds)},`];
+                             return xs && Bs.push(`    speakerName: ${JSON.stringify(xs)},`), Bs.push("    voice,"), `const voice = ${fs?JSON.stringify(fs):tf((0,vf.i)(ss))}\n\napi.setClientOption(playerId, "dialogue", {\n${Bs.join("\n")}\n})`
```

#### 250. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4296` → after: `L4296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4296) · [Before (L4296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4296)

```diff
-                             return wa ??= new AudioContext, wa.resume(), (0, za.c)(wa, wa.destination, UU, uU, FU, (() => {}))
+                             return jJ ??= new AudioContext, jJ.resume(), (0, yf.d)(jJ, jJ.destination, ss, ds, xs, (() => {}))
```

#### 251. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4300` → after: `L4300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4300) · [Before (L4300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4300)

```diff
-                             const [UU, uU] = (0, tU.useState)(Ea.i.regular), [FU, aU] = (0, tU.useState)(fa[0]), [pU, nU] = (0, tU.useState)("Innkeeper"), [NU, dU] = (0, tU.useState)(0), AU = ot((UU => UU.volume)), oU = (0, tU.useRef)(null), WU = (0, tU.useRef)(0), KU = (0, tU.us … [truncated]
+                             const [ss, ds] = (0, fs.useState)(vf.g.regular), [xs, Bs] = (0, fs.useState)(nf[0]), [Ys, Xs] = (0, fs.useState)("Innkeeper"), [rs, Es] = (0, fs.useState)(0), qs = Kx((ss => ss.volume)), Ns = (0, fs.useRef)(null), Ks = (0, fs.useRef)(0), ws = (0, fs.us … [truncated]
```

#### 252. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4321` → after: `L4321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4321) · [Before (L4321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4321)

```diff
-                                 } = (0, ca.c)(UU);
+                                 } = (0, Tf.d)(ss);
```

#### 253. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4352` → after: `L4352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4352) · [Before (L4352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4352)

```diff
-                                       const FU = Ea.i[UU];
+                                       const xs = vf.g[ss];
```

#### 254. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4370` → after: `L4370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4370) · [Before (L4370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4370)

```diff
-                                     children: (0, xU.jsx)(ya.c, {
+                                     children: (0, Ls.jsx)(Uf.b, {
```

#### 255. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4437-L4438` → after: `L4437-L4438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4437-L4438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4437-L4438) · [Before (L4437-L4438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4437-L4438)

```diff
-                                       const UU = (0, ca.c)(aU).plan.blips[0];
-                                       UU && (oU.current = Ya((0, Ea.k)(tU), [{
+                                       const ss = (0, Tf.d)(Bs).plan.blips[0];
+                                       ss && (Ns.current = dJ((0, vf.i)(fs), [{
```

#### 256. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4454` → after: `L4454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4454) · [Before (L4454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4454)

```diff
-                           var Da = FU(6497);
+                           var fJ = xs(6676);
```

#### 257. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4458` → after: `L4458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4458) · [Before (L4458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4458)

```diff
-                               [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${ug}`, "g"), Da.o],
+                               [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${BJ}`, "g"), fJ.k],
```

#### 258. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4460` → after: `L4460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4460) · [Before (L4460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4460)

```diff
-                               [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, Da.o]
+                               [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, fJ.k]
```

#### 259. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4464` → after: `L4464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4464) · [Before (L4464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4464)

```diff
-                             return `${UU.pageId}#${UU.anchor}`
+                             return `${ss.pageId}#${ss.anchor}`
```

#### 260. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4469` → after: `L4469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4469) · [Before (L4469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4469)

```diff
-                             const uU = (0, PU.g)(UU),
+                             const ds = (0, Ss.i)(ss),
```

#### 261. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4471` → after: `L4471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4471) · [Before (L4471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4471)

```diff
-                             for (const [, , tU] of uU.matchAll(PU.d)) {
+                             for (const [, , fs] of ds.matchAll(Ss.e)) {
```

#### 262. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4496` → after: `L4496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4496) · [Before (L4496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4496)

```diff
-                               for (const [, UU] of(0, Da.e)(tU, aU, gU)) uU.has(UU) && FU.add(UU);
+                               for (const [, ss] of(0, fJ.g)(fs, Bs, Gs)) ds.has(ss) && xs.add(ss);
```

#### 263. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4512` → after: `L4512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4512) · [Before (L4512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4512)

```diff
-                             return uU ? `${UU.name} = (${FU}) => {\n\t\n}` : `api.${UU.name}(${FU})`
+                             return ds ? `${ss.name} = (${xs}) => {\n\t\n}` : `api.${ss.name}(${xs})`
```

#### 264. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4549` → after: `L4549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4549) · [Before (L4549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4549)

```diff
-                                     href: `#${uU.name}-${og(UU)}`,
+                                     href: `#${ds.name}-${LJ(ss)}`,
```

#### 265. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4582-L4583` → after: `L4582-L4583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4582-L4583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4582-L4583) · [Before (L4582-L4583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4582-L4583)

```diff
-                               }), FU.map((UU => (0, xU.jsx)(pU.c, {
-                                 to: lU(aU, kU(UU.pageId), UU.anchor),
+                               }), xs.map((ss => (0, Ls.jsx)(Ys.b, {
+                                 to: ks(Bs, as(ss.pageId), ss.anchor),
```

#### 266. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4585` → after: `L4585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4585) · [Before (L4585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4585)

```diff
-                               }, `${UU.pageId}#${UU.anchor}`)))]
+                               }, `${ss.pageId}#${ss.anchor}`)))]
```

#### 267. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4605` → after: `L4605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4605) · [Before (L4605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4605)

```diff
-                                       for (const gU of (0, PU.x)(MU(aU)))
+                                       for (const Gs of (0, Ss.y)(os(Bs)))
```

#### 268. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4616-L4617` → after: `L4616-L4617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4616-L4617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4616-L4617) · [Before (L4616-L4617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4616-L4617)

```diff
-                                                 anchor: null !== (UU = null === (uU = gU.heading) || void 0 === uU ? void 0 : uU.anchor) && void 0 !== UU ? UU : "",
-                                                 label: null !== (FU = aU.navTitle) && void 0 !== FU ? FU : aU.title
+                                                 anchor: null !== (ss = null === (ds = Gs.heading) || void 0 === ds ? void 0 : ds.anchor) && void 0 !== ss ? ss : "",
+                                                 label: null !== (xs = Bs.navTitle) && void 0 !== xs ? xs : Bs.title
```

#### 269. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4624` → after: `L4624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4624) · [Before (L4624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4624)

```diff
-                               }().get(gU)) && void 0 !== uU ? uU : [],
+                               }().get(Gs)) && void 0 !== ds ? ds : [],
```

#### 270. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4628` → after: `L4628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4628) · [Before (L4628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4628)

```diff
-                                   const UU = kU("changelog");
+                                   const ss = as("changelog");
```

#### 271. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4642` → after: `L4642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4642) · [Before (L4642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4642)

```diff
-                               }().get(gU)) && void 0 !== FU ? FU : [];
+                               }().get(Gs)) && void 0 !== xs ? xs : [];
```

#### 272. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4663` → after: `L4663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4663) · [Before (L4663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4663)

```diff
-                               pU = uU.description.length > 0 || null === gU || void 0 === gU || !gU.description ? uU.description : (0, PU.F)(gU.description);
+                               Ys = ds.description.length > 0 || null === Gs || void 0 === Gs || !Gs.description ? ds.description : (0, Ss.E)(Gs.description);
```

#### 273. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4687` → after: `L4687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4687) · [Before (L4687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4687)

```diff
-                                     text: (nU = gU.deprecation, (0, Da.w)(nU, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, Da.l)("`\\w"), (UU => {
+                                     text: (Xs = Gs.deprecation, (0, fJ.r)(Xs, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, fJ.j)("`\\w"), (ss => {
```

#### 274. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4689` → after: `L4689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4689) · [Before (L4689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4689)

```diff
-                                       return ou().has(uU) ? `\`${uU}\`` : uU
+                                       return Nj().has(ds) ? `\`${ds}\`` : ds
```

#### 275. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4706` → after: `L4706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4706) · [Before (L4706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4706)

```diff
-                                     id: `${uU.name}-${og(UU)}`,
+                                     id: `${ds.name}-${LJ(ss)}`,
```

#### 276. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4748` → after: `L4748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4748) · [Before (L4748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4748)

```diff
-                             return null !== UU.defaultValue && "undefined" !== UU.defaultValue ? UU.defaultValue : null !== (uU = UU.example) && void 0 !== uU ? uU : "value"
+                             return null !== ss.defaultValue && "undefined" !== ss.defaultValue ? ss.defaultValue : null !== (ds = ss.example) && void 0 !== ds ? ds : "value"
```

#### 277. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4888-L4889` → after: `L4888-L4889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4888-L4889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4888-L4889) · [Before (L4888-L4889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4888-L4889)

```diff
-                                   const aU = null !== (FU = iF(UU[2])) && void 0 !== FU ? FU : UU[2];
-                                   "Type" === UU[1] ? uU.type = aU : "Default" === UU[1] ? uU.defaultValue = aU : "" !== aU && (uU.example = aU)
+                                   const Bs = null !== (xs = ed(ss[2])) && void 0 !== xs ? xs : ss[2];
+                                   "Type" === ss[1] ? ds.type = Bs : "Default" === ss[1] ? ds.defaultValue = Bs : "" !== Bs && (ds.example = Bs)
```

#### 278. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4891` → after: `L4891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4891) · [Before (L4891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4891)

```diff
-                                 return uU.type ? uU : null
+                                 return ds.type ? ds : null
```

#### 279. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4958` → after: `L4958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4958) · [Before (L4958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4958)

```diff
-                                   return (null !== (uU = cF(UU)) && void 0 !== uU ? uU : []).flatMap((UU => Bu(UU.name) ? [UU.name] : []))
+                                   return (null !== (ds = vd(ss)) && void 0 !== ds ? ds : []).flatMap((ss => lj(ss.name) ? [ss.name] : []))
```

#### 280. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4963` → after: `L4963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L4963) · [Before (L4963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L4963)

```diff
-                                 return !!UU.heading.text.toLowerCase().includes(uU) || UU.blocks.some((UU => (0, PU.g)(UU).toLowerCase().includes(uU)))
+                                 return !!ss.heading.text.toLowerCase().includes(ds) || ss.blocks.some((ss => (0, Ss.i)(ss).toLowerCase().includes(ds)))
```

#### 281. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5013` → after: `L5013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5013) · [Before (L5013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5013)

```diff
-                                   value: uU.hasParticlePlayground ? WU : null,
+                                   value: ds.hasParticlePlayground ? Ks : null,
```

#### 282. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5032-L5033` → after: `L5032-L5033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5032-L5033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5032-L5033) · [Before (L5032-L5033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5032-L5033)

```diff
-                                 placeholder: `Filter ${aU.sections.length} ${ig[uU.layout]}\u2026`,
-                                 label: `Filter ${ig[uU.layout]}`,
+                                 placeholder: `Filter ${Bs.sections.length} ${SJ[ds.layout]}\u2026`,
+                                 label: `Filter ${SJ[ds.layout]}`,
```

#### 283. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5040` → after: `L5040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5040) · [Before (L5040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5040)

```diff
-                                 className: `DocsSections Layout-${uU.layout}`,
+                                 className: `DocsSections Layout-${ds.layout}`,
```

#### 284. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5062` → after: `L5062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5062) · [Before (L5062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5062)

```diff
-                               href: `#${uU.anchor}`,
+                               href: `#${ds.anchor}`,
```

#### 285. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5064` → after: `L5064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5064) · [Before (L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5064)

```diff
-                               className: gU()(`Level${uU.level}`, {
+                               className: Gs()(`Level${ds.level}`, {
```

#### 286. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5108` → after: `L5108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5108) · [Before (L5108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5108)

```diff
-                                     month: `${uU[2]} ${uU[3]}`
+                                     month: `${ds[2]} ${ds[3]}`
```

#### 287. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5111` → after: `L5111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5111) · [Before (L5111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5111)

```diff
-                                 pU = null !== (FU = null === gU || void 0 === gU ? void 0 : gU.month) && void 0 !== FU ? FU : null;
+                                 Ys = null !== (xs = null === Gs || void 0 === Gs ? void 0 : Gs.month) && void 0 !== xs ? xs : null;
```

#### 288. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5117` → after: `L5117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5117) · [Before (L5117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5117)

```diff
-                                 day: null !== (aU = null === gU || void 0 === gU ? void 0 : gU.day) && void 0 !== aU ? aU : null,
+                                 day: null !== (Bs = null === Gs || void 0 === Gs ? void 0 : Gs.day) && void 0 !== Bs ? Bs : null,
```

#### 289. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5152` → after: `L5152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5152) · [Before (L5152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5152)

```diff
-                                             children: null !== FU && void 0 !== FU ? FU : uU.text
+                                             children: null !== xs && void 0 !== xs ? xs : ds.text
```

#### 290. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5226-L5227` → after: `L5226-L5227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5226-L5227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5226-L5227) · [Before (L5226-L5227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5226-L5227)

```diff
-                             return (0, PU.x)(FU).flatMap((tU => {
-                               const aU = tU.heading ? `${UU.title} \u203a ${tU.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : UU.title;
+                             return (0, Ss.y)(xs).flatMap((fs => {
+                               const Bs = fs.heading ? `${ss.title} \u203a ${fs.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : ss.title;
```

#### 291. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5253` → after: `L5253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5253) · [Before (L5253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5253)

```diff
-                             return aU - Math.min(tU.length / 10, 9) + ("Page" === UU.kind ? 8 : "Method" === UU.kind ? 3 : 0) - (UU.listedUnder ? Jg : 0)
+                             return Bs - Math.min(fs.length / 10, 9) + ("Page" === ss.kind ? 8 : "Method" === ss.kind ? 3 : 0) - (ss.listedUnder ? ZJ : 0)
```

#### 292. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5259` → after: `L5259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5259) · [Before (L5259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5259)

```diff
-                             return `${tU>0?"\u2026":""}${UU.slice(tU,tU+jg)}${tU+jg<UU.length?"\u2026":""}`
+                             return `${fs>0?"\u2026":""}${ss.slice(fs,fs+zJ)}${fs+zJ<ss.length?"\u2026":""}`
```

#### 293. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5282` → after: `L5282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5282) · [Before (L5282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5282)

```diff
-                             const aU = (0, nU.x)(),
+                             const Bs = (0, Xs.z)(),
```

#### 294. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5298` → after: `L5298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5298) · [Before (L5298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5298)

```diff
-                                     const FU = uU.blocks.filter((UU => "paragraph" === UU.kind)).map(PU.g).join(" ").replace(/[`*]/g, ""),
+                                     const xs = ds.blocks.filter((ss => "paragraph" === ss.kind)).map(Ss.i).join(" ").replace(/[`*]/g, ""),
```

#### 295. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5371` → after: `L5371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5371) · [Before (L5371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5371)

```diff
-                                     "aria-activedescendant": LU.length > 0 ? `DocsSearchResult-${dU}` : void 0,
+                                     "aria-activedescendant": Vs.length > 0 ? `DocsSearchResult-${Es}` : void 0,
```

#### 296. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5396` → after: `L5396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5396) · [Before (L5396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5396)

```diff
-                                       id: `DocsSearchResult-${uU}`,
+                                       id: `DocsSearchResult-${ds}`,
```

#### 297. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5427` → after: `L5427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5427) · [Before (L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5427)

```diff
-                                         children: "Page" === UU.kind ? "Page" : null !== (FU = UU.listedUnder) && void 0 !== FU ? FU : `${UU.kind} \xb7 ${UU.page.title}`
+                                         children: "Page" === ss.kind ? "Page" : null !== (xs = ss.listedUnder) && void 0 !== xs ? xs : `${ss.kind} \xb7 ${ss.page.title}`
```

#### 298. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5429` → after: `L5429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5429) · [Before (L5429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5429)

```diff
-                                     }, `${UU.page.id}#${UU.anchor}`)
+                                     }, `${ss.page.id}#${ss.anchor}`)
```

#### 299. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5440` → after: `L5440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5440) · [Before (L5440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5440)

```diff
-                             if (uU < 10) return `${UU.toFixed(1)}s`;
+                             if (ds < 10) return `${ss.toFixed(1)}s`;
```

#### 300. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5442` → after: `L5442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5442) · [Before (L5442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5442)

```diff
-                             return `${Math.floor(FU/60)}:${String(FU%60).padStart(2,"0")}`
+                             return `${Math.floor(xs/60)}:${String(xs%60).padStart(2,"0")}`
```

#### 301. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5471` → after: `L5471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5471) · [Before (L5471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5471)

```diff
-                                   "aria-label": nU ? `Pause ${UU.name}` : `Play ${UU.name}`,
+                                   "aria-label": Xs ? `Pause ${ss.name}` : `Play ${ss.name}`,
```

#### 302. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5497` → after: `L5497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5497) · [Before (L5497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5497)

```diff
-                                       "aria-valuetext": `${Xg(NU,UU.duration)} of ${Xg(UU.duration,UU.duration)}`,
+                                       "aria-valuetext": `${kJ(rs,ss.duration)} of ${kJ(ss.duration,ss.duration)}`,
```

#### 303. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5540` → after: `L5540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5540) · [Before (L5540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5540)

```diff
-                                     null === (uU = document.querySelector(`[data-docs-track="${CSS.escape(Ft(UU.name,UU.isSong))}"]`)) || void 0 === uU || uU.focus(), bt()
+                                     null === (ds = document.querySelector(`[data-docs-track="${CSS.escape(Bx(ss.name,ss.isSong))}"]`)) || void 0 === ds || ds.focus(), Ox()
```

#### 304. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5549` → after: `L5549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5549) · [Before (L5549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5549)

```diff
-                           var fg = FU(34);
+                           var nJ = xs(31);
```

#### 305. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5562-L5563` → after: `L5562-L5563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5562-L5563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5562-L5563) · [Before (L5562-L5563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5562-L5563)

```diff
-                               "aria-label": `Switch to ${tU} theme`,
-                               title: `Switch to ${tU} theme`,
+                               "aria-label": `Switch to ${fs} theme`,
+                               title: `Switch to ${fs} theme`,
```

#### 306. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5593-L5594` → after: `L5593-L5594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5593-L5594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5593-L5594) · [Before (L5593-L5594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5593-L5594)

```diff
-                                   const nU = kU(UU);
-                                   return (0, xU.jsxs)(pU.c, {
+                                   const Xs = as(ss);
+                                   return (0, Ls.jsxs)(Ys.b, {
```

#### 307. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5604` → after: `L5604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5604) · [Before (L5604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5604)

```diff
-                                       children: null !== (aU = nU.navTitle) && void 0 !== aU ? aU : nU.title
+                                       children: null !== (Bs = Xs.navTitle) && void 0 !== Bs ? Bs : Xs.title
```

#### 308. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5619-L5620` → after: `L5619-L5620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5619-L5620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5619-L5620) · [Before (L5619-L5620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5619-L5620)

```diff
-                               gU = aU > 0 ? kU(tU[aU - 1]) : null,
-                               nU = aU < tU.length - 1 ? kU(tU[aU + 1]) : null;
+                               Gs = Bs > 0 ? as(fs[Bs - 1]) : null,
+                               Xs = Bs < fs.length - 1 ? as(fs[Bs + 1]) : null;
```

#### 309. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5624` → after: `L5624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5624) · [Before (L5624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5624)

```diff
-                               children: [gU ? (0, xU.jsxs)(pU.c, {
+                               children: [Gs ? (0, Ls.jsxs)(Ys.b, {
```

#### 310. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5634` → after: `L5634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5634) · [Before (L5634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5634)

```diff
-                               }) : (0, xU.jsx)("span", {}), nU && (0, xU.jsxs)(pU.c, {
+                               }) : (0, Ls.jsx)("span", {}), Xs && (0, Ls.jsxs)(Ys.b, {
```

#### 311. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5655` → after: `L5655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5655) · [Before (L5655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5655)

```diff
-                             } = (0, nU.D)(), dU = (0, nU.u)(), AU = (0, nU.x)(), oU = (WU = aU, rU.find((UU => UU.slug === WU)));
+                             } = (0, Xs.G)(), Es = (0, Xs.v)(), qs = (0, Xs.z)(), Ns = (Ks = Bs, As.find((ss => ss.slug === Ks)));
```

#### 312. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5659-L5660` → after: `L5659-L5660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5659-L5660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5659-L5660) · [Before (L5659-L5660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5659-L5660)

```diff
-                                 const UU = fg.g.getItem(lg);
-                                 return "dark" === UU || "light" === UU ? UU : null
+                                 const ss = nJ.i.getItem(MJ);
+                                 return "dark" === ss || "light" === ss ? ss : null
```

#### 313. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5669-L5670` → after: `L5669-L5670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5669-L5670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5669-L5670) · [Before (L5669-L5670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5669-L5670)

```diff
-                               }), []), [null !== UU && void 0 !== UU ? UU : FU, UU => {
-                                 fg.g.setItem(lg, UU), uU(UU)
+                               }), []), [null !== ss && void 0 !== ss ? ss : xs, ss => {
+                                 nJ.i.setItem(MJ, ss), ds(ss)
```

#### 314. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5681` → after: `L5681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5681) · [Before (L5681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5681)

```diff
-                                     let nU = null !== (tU = null === (gU = UU[0]) || void 0 === gU ? void 0 : gU.anchor) && void 0 !== tU ? tU : "";
+                                     let Xs = null !== (fs = null === (Gs = ss[0]) || void 0 === Gs ? void 0 : Gs.anchor) && void 0 !== fs ? fs : "";
```

#### 315. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5698-L5699` → after: `L5698-L5699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5698-L5699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5698-L5699) · [Before (L5698-L5699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5698-L5699)

```diff
-                               const uU = (0, PU.q)(UU);
-                               if (XU(kU("welcome"), uU)) return null;
+                               const ds = (0, Ss.s)(ss);
+                               if (ms(as("welcome"), ds)) return null;
```

#### 316. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5702` → after: `L5702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5702) · [Before (L5702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5702)

```diff
-                                 page: kU(FU.pageId),
+                                 page: as(xs.pageId),
```

#### 317. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5705` → after: `L5705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5705) · [Before (L5705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5705)

```diff
-                               const tU = kU("readme");
+                               const fs = as("readme");
```

#### 318. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5709` → after: `L5709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5709) · [Before (L5709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5709)

```diff
-                               } : RU(`#${uU}`)
+                               } : Is(`#${ds}`)
```

#### 319. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5711` → after: `L5711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5711) · [Before (L5711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5711)

```diff
-                             (0, tU.useEffect)((() => (NU.d.set({
+                             (0, fs.useEffect)((() => (rs.c.set({
```

#### 320. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5714` → after: `L5714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5714) · [Before (L5714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5714)

```diff
-                               NU.d.set({
+                               rs.c.set({
```

#### 321. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5734` → after: `L5734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5734) · [Before (L5734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5734)

```diff
-                               const tU = (0, PU.q)(dU.hash),
+                               const fs = (0, Ss.s)(Es.hash),
```

#### 322. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5739` → after: `L5739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5739) · [Before (L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5739)

```diff
-                                 (null !== (gU = aU.closest(".DocsChangelogEntry")) && void 0 !== gU ? gU : aU).scrollIntoView({
+                                 (null !== (Gs = Bs.closest(".DocsChangelogEntry")) && void 0 !== Gs ? Gs : Bs).scrollIntoView({
```

#### 323. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5788` → after: `L5788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5788) · [Before (L5788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5788)

```diff
-                                     }), (0, xU.jsxs)(pU.c, {
+                                     }), (0, Ls.jsxs)(Ys.b, {
```

#### 324. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5839` → after: `L5839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5839) · [Before (L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5839)

```diff
-                                       }), !FU && (0, xU.jsxs)(pU.c, {
+                                       }), !xs && (0, Ls.jsxs)(Ys.b, {
```

#### 325. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5895` → after: `L5895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5895) · [Before (L5895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5895)

```diff
-                         }, 6471: (UU, uU, FU) => {
+                         }, 6648: (ss, ds, xs) => {
```

#### 326. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5897` → after: `L5897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5897) · [Before (L5897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5897)

```diff
-                             e: () => nU
+                             d: () => Xs
```

#### 327. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5899-L5902` → after: `L5899-L5902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5899-L5902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5899-L5902) · [Before (L5899-L5902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5899-L5902)

```diff
-                           var tU = FU(55),
-                             aU = FU(371),
-                             gU = FU(2539),
-                             pU = FU(1548);
+                           var fs = xs(66),
+                             Bs = xs(447),
+                             Gs = xs(2492),
+                             Ys = xs(1518);
```

#### 328. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5910-L5911` → after: `L5910-L5911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5910-L5911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5910-L5911) · [Before (L5910-L5911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5910-L5911)

```diff
-                             return (0, aU.qc)(uU).forEach(((UU, uU) => {
-                               if ("string" === typeof UU || !(0, gU.f)(UU.icon)) return void(nU += "string" === typeof UU ? UU : UU.icon);
+                             return (0, Bs.Fc)(ds).forEach(((ss, ds) => {
+                               if ("string" === typeof ss || !(0, Gs.f)(ss.icon)) return void(Xs += "string" === typeof ss ? ss : ss.icon);
```

#### 329. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5920` → after: `L5920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5920) · [Before (L5920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5920)

```diff
-                                     children: (0, pU.jsx)(gU.e, {
+                                     children: (0, Ys.jsx)(Gs.d, {
```

#### 330. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5931` → after: `L5931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5931) · [Before (L5931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5931)

```diff
-                         }, 6407: (UU, uU, FU) => {
+                         }, 6577: (ss, ds, xs) => {
```

#### 331. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5936-L5940` → after: `L5936-L5940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5936-L5940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5936-L5940) · [Before (L5936-L5940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5936-L5940)

```diff
-                           var tU = FU(55),
-                             aU = FU(1789),
-                             gU = FU(2363),
-                             pU = FU(6413),
-                             nU = FU(1548);
+                           var fs = xs(66),
+                             Bs = xs(1765),
+                             Gs = xs(2307),
+                             Ys = xs(6579),
+                             Xs = xs(1518);
```

#### 332. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5950` → after: `L5950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5950) · [Before (L5950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5950)

```diff
-                               oU = uU.ta,
+                               Ns = ds.lf,
```

#### 333. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5954` → after: `L5954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5954) · [Before (L5954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5954)

```diff
-                               } = null !== uU && void 0 !== uU ? uU : {},
+                               } = null !== ds && void 0 !== ds ? ds : {},
```

#### 334. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5980` → after: `L5980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5980) · [Before (L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5980)

```diff
-                                     "--rotation": `${KU}deg`
+                                     "--rotation": `${ws}deg`
```

#### 335. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5991` → after: `L5991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5991) · [Before (L5991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5991)

```diff
-                                   children: (0, nU.jsx)(gU.c, {
+                                   children: (0, Xs.jsx)(Gs.e, {
```

#### 336. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L5998` → after: `L5998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R5998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L5998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L5998) · [Before (L5998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L5998)

```diff
-                                   children: (0, nU.jsx)(gU.c, {
+                                   children: (0, Xs.jsx)(Gs.e, {
```

#### 337. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6005` → after: `L6005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6005) · [Before (L6005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6005)

```diff
-                           var dU = FU(1331),
+                           var Es = xs(1311),
```

#### 338. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6017` → after: `L6017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6017) · [Before (L6017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6017)

```diff
-                                 KU = uU.pa,
+                                 ws = ds.kf,
```

#### 339. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6021-L6022` → after: `L6021-L6022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6021-L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6021-L6022) · [Before (L6021-L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6021-L6022)

```diff
-                                   na: eU
-                                 } = null !== uU && void 0 !== uU ? uU : {},
+                                   Pf: Fs
+                                 } = null !== ds && void 0 !== ds ? ds : {},
```

#### 340. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6030-L6031` → after: `L6030-L6031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6030-L6031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6030-L6031) · [Before (L6030-L6031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6030-L6031)

```diff
-                                     pU = null !== (UU = gU.timeRemaining) && void 0 !== UU ? UU : 0,
-                                     nU = null !== (uU = gU.ga) && void 0 !== uU ? uU : 1,
+                                     Ys = null !== (ss = Gs.timeRemaining) && void 0 !== ss ? ss : 0,
+                                     Xs = null !== (ds = Gs.Qf) && void 0 !== ds ? ds : 1,
```

#### 341. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6033` → after: `L6033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6033) · [Before (L6033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6033)

```diff
-                                   aU.current.style.strokeDashoffset = `${dU}`, FU.current && (FU.current.style.opacity = pU > 0 ? "1" : "0"), NU.current && KU && (NU.current.textContent = `${(pU/1e3).toFixed(1)}s`)
+                                   Bs.current.style.strokeDashoffset = `${Es}`, xs.current && (xs.current.style.opacity = Ys > 0 ? "1" : "0"), rs.current && ws && (rs.current.textContent = `${(Ys/1e3).toFixed(1)}s`)
```

#### 342. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6046` → after: `L6046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6046) · [Before (L6046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6046)

```diff
-                                     "--rotation": `${LU}deg`
+                                     "--rotation": `${Vs}deg`
```

#### 343. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6074` → after: `L6074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6074) · [Before (L6074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6074)

```diff
-                                     children: (0, nU.jsx)(gU.c, {
+                                     children: (0, Xs.jsx)(Gs.e, {
```

#### 344. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6085` → after: `L6085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6085) · [Before (L6085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6085)

```diff
-                                   children: [(0, nU.jsx)(gU.c, {
+                                   children: [(0, Xs.jsx)(Gs.e, {
```

#### 345. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6112-L6113` → after: `L6112-L6113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6112-L6113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6112-L6113) · [Before (L6112-L6113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6112-L6113)

```diff
-                                     const UU = 100 * (uU.catchZonePosition - uU.da / 2);
-                                     FU.current.style.left = `${UU}%`, FU.current.style.width = 100 * uU.da + "%", uU.isCatching !== dU.current && (dU.current = uU.isCatching, uU.isCatching ? FU.current.classList.add("catching") : FU.current.classList.remove("catching"))
+                                     const ss = 100 * (ds.catchZonePosition - ds.Mf / 2);
+                                     xs.current.style.left = `${ss}%`, xs.current.style.width = 100 * ds.Mf + "%", ds.isCatching !== Es.current && (Es.current = ds.isCatching, ds.isCatching ? xs.current.classList.add("catching") : xs.current.classList.remove("catching"))
```

#### 346. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6124` → after: `L6124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6124) · [Before (L6124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6124)

```diff
-                                   children: (0, nU.jsx)(gU.c, {
+                                   children: (0, Xs.jsx)(Gs.e, {
```

#### 347. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6140` → after: `L6140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6140) · [Before (L6140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6140)

```diff
-                                       children: oU && (0, nU.jsx)(gU.c, {
+                                       children: Ns && (0, Xs.jsx)(Gs.e, {
```

#### 348. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6153` → after: `L6153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6153) · [Before (L6153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6153)

```diff
-                           var xU = FU(721);
+                           var Ls = xs(744);
```

#### 349. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6160` → after: `L6160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6160) · [Before (L6160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6160)

```diff
-                                 NU = uU.ea,
+                                 rs = ds.xJ,
```

#### 350. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6165` → after: `L6165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6165) · [Before (L6165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6165)

```diff
-                                 } = null !== uU && void 0 !== uU ? uU : {},
+                                 } = null !== ds && void 0 !== ds ? ds : {},
```

#### 351. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6182` → after: `L6182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6182) · [Before (L6182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6182)

```diff
-                                   ...!(0, xU.Q)(AU) && {
+                                   ...!(0, Ls.P)(qs) && {
```

#### 352. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6185-L6186` → after: `L6185-L6186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6185-L6186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6185-L6186) · [Before (L6185-L6186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6185-L6186)

```diff
-                                   ...!(0, xU.Q)(oU) && {
-                                     "--rotation": `${oU}deg`
+                                   ...!(0, Ls.P)(Ns) && {
+                                     "--rotation": `${Ns}deg`
```

#### 353. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6189` → after: `L6189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6189) · [Before (L6189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6189)

```diff
-                                 children: [dU && (0, nU.jsx)(gU.c, {
+                                 children: [Es && (0, Xs.jsx)(Gs.e, {
```

#### 354. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6199-L6200` → after: `L6199-L6200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6199-L6200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6199-L6200) · [Before (L6199-L6200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6199-L6200)

```diff
-                                       left: `${WU}%`,
-                                       width: `${KU}%`
+                                       left: `${Ks}%`,
+                                       width: `${ws}%`
```

#### 355. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6208` → after: `L6208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6208) · [Before (L6208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6208)

```diff
-                                   children: (0, nU.jsx)(gU.c, {
+                                   children: (0, Xs.jsx)(Gs.e, {
```

#### 356. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6219` → after: `L6219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6219) · [Before (L6219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6219)

```diff
-                                 [aU, NU] = (0, tU.useState)((() => new Array(uU.qa).fill("pending"))),
+                                 [Bs, rs] = (0, fs.useState)((() => new Array(ds.JJ).fill("pending"))),
```

#### 357. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6221-L6222` → after: `L6221-L6222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6221-L6222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6221-L6222) · [Before (L6221-L6222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6221-L6222)

```diff
-                                   const UU = uU.ia;
-                                   return (0, xU.Q)(UU) || UU <= 0 ? [] : new Array(UU).fill("pending")
+                                   const ss = ds.YJ;
+                                   return (0, Ls.P)(ss) || ss <= 0 ? [] : new Array(ss).fill("pending")
```

#### 358. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6255` → after: `L6255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6255) · [Before (L6255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6255)

```diff
-                                     for (let tU = 0; tU < uU.qa; tU++) FU[tU] = tU < uU.successes ? "success" : "pending";
+                                     for (let fs = 0; fs < ds.JJ; fs++) xs[fs] = fs < ds.successes ? "success" : "pending";
```

#### 359. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6295` → after: `L6295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6295) · [Before (L6295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6295)

```diff
-                                     children: (0, nU.jsx)(gU.c, {
+                                     children: (0, Xs.jsx)(Gs.e, {
```

#### 360. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6309` → after: `L6309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6309) · [Before (L6309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6309)

```diff
-                                   children: (0, nU.jsx)(gU.c, {
+                                   children: (0, Xs.jsx)(Gs.e, {
```

#### 361. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6352` → after: `L6352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6352) · [Before (L6352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6352)

```diff
-                             return (0, aU.d)("qteStateUpdated", (UU => {
+                             return (0, Bs.e)("qteStateUpdated", (ss => {
```

#### 362. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6362` → after: `L6362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6362) · [Before (L6362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6362)

```diff
-                         }, 6413: (UU, uU, FU) => {
+                         }, 6579: (ss, ds, xs) => {
```

#### 363. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6367-L6369` → after: `L6367-L6369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6367-L6369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6367-L6369) · [Before (L6367-L6369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6367-L6369)

```diff
-                           var tU = FU(55),
-                             aU = FU(1576),
-                             gU = FU(6415);
+                           var fs = xs(66),
+                             Bs = xs(1536),
+                             Gs = xs(6583);
```

#### 364. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6371-L6372` → after: `L6371-L6372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6371-L6372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6371-L6372) · [Before (L6371-L6372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6371-L6372)

```diff
-                               getState: () => gU.b.getCurrentState(),
-                               onFrame: aU.B
+                               getState: () => Gs.d.getCurrentState(),
+                               onFrame: Bs.O
```

#### 365. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6379` → after: `L6379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6379) · [Before (L6379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6379)

```diff
-                         }, 6480: (UU, uU, FU) => {
+                         }, 6652: (ss, ds, xs) => {
```

#### 366. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6382` → after: `L6382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6382) · [Before (L6382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6382)

```diff
-                             c: () => ZU
+                             d: () => ys
```

#### 367. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6384-L6385` → after: `L6384-L6385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6384-L6385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6384-L6385) · [Before (L6384-L6385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6384-L6385)

```diff
-                           var tU = FU(6484),
-                             aU = FU(371);
+                           var fs = xs(6657),
+                             Bs = xs(447);
```

#### 368. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6396-L6398` → after: `L6396-L6398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6396-L6398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6396-L6398) · [Before (L6396-L6398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6396-L6398)

```diff
-                             LU = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${xU}$`),
-                             eU = new RegExp(`[?\uff1f]${xU}$`),
-                             bU = new RegExp(`[!\uff01]${xU}$`),
+                             Vs = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Ls}$`),
+                             Fs = new RegExp(`[?\uff1f]${Ls}$`),
+                             is = new RegExp(`[!\uff01]${Ls}$`),
```

#### 369. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6401-L6402` → after: `L6401-L6402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6401-L6402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6401-L6402) · [Before (L6401-L6402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6401-L6402)

```diff
-                             vU = new RegExp(`[${CU}]`),
-                             iU = new RegExp(`[${CU}]|[^${CU}]+`, "g"),
+                             us = new RegExp(`[${ps}]`),
+                             gs = new RegExp(`[${ps}]|[^${ps}]+`, "g"),
```

#### 370. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6417` → after: `L6417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6417) · [Before (L6417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6417)

```diff
-                             const aU = null !== (uU = FU.match(sU)) && void 0 !== uU ? uU : [];
+                             const Bs = null !== (ds = xs.match(es)) && void 0 !== ds ? ds : [];
```

#### 371. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6420` → after: `L6420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6420) · [Before (L6420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6420)

```diff
-                               const UU = null !== (gU = null === (pU = FU.match(/\p{L}/gu)) || void 0 === pU ? void 0 : pU.length) && void 0 !== gU ? gU : 0;
+                               const ss = null !== (Gs = null === (Ys = xs.match(/\p{L}/gu)) || void 0 === Ys ? void 0 : Ys.length) && void 0 !== Gs ? Gs : 0;
```

#### 372. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6439-L6440` → after: `L6439-L6440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6439-L6440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6439-L6440) · [Before (L6439-L6440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6439-L6440)

```diff
-                             const KU = uU && (0, tU.k)(uU),
-                               xU = null !== (FU = null === KU || void 0 === KU ? void 0 : KU.syllableMs) && void 0 !== FU ? FU : tU.c,
+                             const ws = ds && (0, fs.i)(ds),
+                               Ls = null !== (xs = null === ws || void 0 === ws ? void 0 : ws.syllableMs) && void 0 !== xs ? xs : fs.b,
```

#### 373. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6443` → after: `L6443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6443) · [Before (L6443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6443)

```diff
-                                 for (const tU of (0, aU.qc)(UU))
+                                 for (const fs of (0, Bs.Fc)(ss))
```

#### 374. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6463` → after: `L6463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6463) · [Before (L6463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6463)

```diff
-                                       for (const aU of null !== (FU = UU.match(iU)) && void 0 !== FU ? FU : []) {
+                                       for (const Bs of null !== (xs = ss.match(gs)) && void 0 !== xs ? xs : []) {
```

#### 375. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6490` → after: `L6490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6490) · [Before (L6490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6490)

```diff
-                               const UU = null !== (JU = null === (SU = tU.at(-1)) || void 0 === SU ? void 0 : SU.text) && void 0 !== JU ? JU : "",
+                               const ss = null !== (Us = null === (Ts = fs.at(-1)) || void 0 === Ts ? void 0 : Ts.text) && void 0 !== Us ? Us : "",
```

#### 376. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6504` → after: `L6504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6504) · [Before (L6504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6504)

```diff
-                                   pU += GU(`${hU(bU.text)}|${aU}`) * gU.variationSemitones;
+                                   Ys += Rs(`${bs(is.text)}|${Bs}`) * Gs.variationSemitones;
```

#### 377. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6516` → after: `L6516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6516) · [Before (L6516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6516)

```diff
-                                 zU += tU * xU + (LU.test(bU.text) ? pU : qU.test(bU.text) ? gU : 0)
+                                 vs += fs * Ls + (Vs.test(is.text) ? Ys : Os.test(is.text) ? Gs : 0)
```

#### 378. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6520` → after: `L6520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6520) · [Before (L6520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6520)

```diff
-                               pieces: CU.map((UU => "space" === UU.kind ? UU : "icon" === UU.kind ? {
+                               pieces: ps.map((ss => "space" === ss.kind ? ss : "icon" === ss.kind ? {
```

#### 379. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6532-L6534` → after: `L6532-L6534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6532-L6534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6532-L6534) · [Before (L6532-L6534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6532-L6534)

```diff
-                           var cU = FU(1424),
-                             zU = FU(1498),
-                             JU = FU(2406);
+                           var Hs = xs(1418),
+                             vs = xs(1477),
+                             Us = xs(2371);
```

#### 380. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6539` → after: `L6539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6539) · [Before (L6539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6539)

```diff
-                             return (0, cU.t)(uU, UU.translationKey, (0, cU.r)(UU.params, JU.b.shown))
+                             return (0, Hs.w)(ds, ss.translationKey, (0, Hs.t)(ss.params, Us.e.shown))
```

#### 381. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6544` → after: `L6544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6544) · [Before (L6544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6544)

```diff
-                               FU = uU && (0, tU.k)(uU);
+                               xs = ds && (0, fs.i)(ds);
```

#### 382. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6560` → after: `L6560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6560) · [Before (L6560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6560)

```diff
-                         }, 6489: (UU, uU, FU) => {
+                         }, 6666: (ss, ds, xs) => {
```

#### 383. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6562-L6563` → after: `L6562-L6563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6562-L6563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6562-L6563) · [Before (L6562-L6563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6562-L6563)

```diff
-                             c: () => AU,
-                             d: () => oU
+                             d: () => qs,
+                             g: () => Ns
```

#### 384. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6565-L6566` → after: `L6565-L6566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6565-L6566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6565-L6566) · [Before (L6565-L6566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6565-L6566)

```diff
-                           var tU = FU(6491),
-                             aU = FU(22);
+                           var fs = xs(6668),
+                             Bs = xs(16);
```

#### 385. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6623` → after: `L6623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6623) · [Before (L6623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6623)

```diff
-                             if (!gU || !pU || !aU.d.get("soundOnFromAd")) return () => {};
+                             if (!Gs || !Ys || !Bs.c.get("soundOnFromAd")) return () => {};
```

#### 386. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6625` → after: `L6625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6625) · [Before (L6625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6625)

```diff
-                             return null === (FU = nU._autoResume) || void 0 === FU || FU.call(nU), AU(gU, pU, UU, uU, aU.d.get("soundVolume"), (() => {
+                             return null === (xs = Xs._autoResume) || void 0 === xs || xs.call(Xs), qs(Gs, Ys, ss, ds, Bs.c.get("soundVolume"), (() => {
```

#### 387. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6630` → after: `L6630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6630) · [Before (L6630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6630)

```diff
-                         }, 6466: (UU, uU, FU) => {
+                         }, 6642: (ss, ds, xs) => {
```

#### 388. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6632-L6633` → after: `L6632-L6633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6632-L6633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6632-L6633) · [Before (L6632-L6633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6632-L6633)

```diff
-                             e: () => nU,
-                             i: () => aU,
+                             d: () => Xs,
+                             h: () => Bs,
```

#### 389. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6635-L6636` → after: `L6635-L6636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6635-L6636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6635-L6636) · [Before (L6635-L6636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6635-L6636)

```diff
-                             m: () => pU,
-                             q: () => gU
+                             k: () => Ys,
+                             l: () => Gs
```

#### 390. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6638` → after: `L6638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6638) · [Before (L6638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6638)

```diff
-                           var tU = FU(6457);
+                           var fs = xs(6634);
```

#### 391. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6647` → after: `L6647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6647) · [Before (L6647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6647)

```diff
-                             pU = `${tU.k} lists every page of the Bloxd Code API docs.`;
+                             Ys = `${fs.l} lists every page of the Bloxd Code API docs.`;
```

#### 392. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6650` → after: `L6650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6650) · [Before (L6650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6650)

```diff
-                             return `${UU.url}${encodeURIComponent(uU.toWellFormed())}`
+                             return `${ss.url}${encodeURIComponent(ds.toWellFormed())}`
```

#### 393. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6663` → after: `L6663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6663) · [Before (L6663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6663)

```diff
-                         }, 6491: (UU, uU, FU) => {
+                         }, 6668: (ss, ds, xs) => {
```

#### 394. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6671-L6674` → after: `L6672-L6676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6672-L6676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6672-L6676) · [Before (L6671-L6674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6671-L6674)

```diff
-                           var tU, aU = FU(6493),
-                             gU = FU(5441),
-                             pU = FU(6183);
-                           const nU = aU.Howler;
+                           var fs, Bs = xs(6674),
+                             Gs = xs(5313),
+                             Ys = xs(6094);
+                           const Xs = Bs.Howler,
+                             rs = Xs;
```

#### 395. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6678` → after: `L6680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6680) · [Before (L6678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6678)

```diff
-                             if (nU.ctx || !nU.usingWebAudio || "undefined" === typeof AudioContext || !(0, pU.f)()) return;
+                             if (Xs.ctx || !Xs.usingWebAudio || "undefined" === typeof AudioContext || !(0, Ys.h)()) return;
```

#### 396. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6690` → after: `L6692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6692) · [Before (L6690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6690)

```diff
-                             aU.gain.setValueAtTime(nU._muted ? 0 : null !== (UU = nU._volume) && void 0 !== UU ? UU : 1, tU.currentTime), aU.connect(tU.destination), nU.ctx = tU, nU.masterGain = aU, null === (uU = nU._setup) || void 0 === uU || uU.call(nU)
+                             Bs.gain.setValueAtTime(Xs._muted ? 0 : null !== (ss = Xs._volume) && void 0 !== ss ? ss : 1, fs.currentTime), Bs.connect(fs.destination), Xs.ctx = fs, Xs.masterGain = Bs, null === (ds = Xs._setup) || void 0 === ds || ds.call(Xs)
```

#### 397. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6734` → after: `L6736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6736) · [Before (L6734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6734)

```diff
-                           }, (0, pU.f)() && (nU._unlockAudio = () => {
+                           }, (0, Ys.h)() && (Xs._unlockAudio = () => {
```

#### 398. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6767` → after: `L6769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6769) · [Before (L6767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6767)

```diff
-                             for (const gU of pU.b) document.addEventListener(gU, dU, {
+                             for (const Gs of Ys.e) document.addEventListener(Gs, Es, {
```

#### 399. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6800` → after: `L6815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6815) · [Before (L6800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6800)

```diff
-                         }, 6396: (UU, uU, FU) => {
+                         }, 6566: (ss, ds, xs) => {
```

#### 400. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6802-L6804` → after: `L6817-L6818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6817-L6818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6817-L6818) · [Before (L6802-L6804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6802-L6804)

```diff
-                             B: () => KU,
-                             F: () => WU,
-                             d: () => tU,
+                             C: () => ws,
+                             E: () => Ks,
```

#### 401. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6806` → after: `L6820-L6821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6820-L6821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6820-L6821) · [Before (L6806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6806)

```diff
-                             g: () => eU,
+                             f: () => Ys,
+                             i: () => Fs,
```

#### 402. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6809-L6811` → after: `L6824-L6826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6824-L6826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6824-L6826) · [Before (L6809-L6811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6809-L6811)

```diff
-                             q: () => aU,
-                             t: () => gU,
-                             x: () => xU
+                             s: () => Bs,
+                             v: () => Gs,
+                             y: () => Ls
```

#### 403. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6826` → after: `L6841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6841) · [Before (L6826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6826)

```diff
-                           const pU = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${tU.source}`, "g");
+                           const Ys = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${fs.source}`, "g");
```

#### 404. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6838` → after: `L6853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6853) · [Before (L6838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6838)

```diff
-                             for (const FU of UU.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) uU.length > 0 && uU[uU.length - 1].endsWith("\\") ? uU[uU.length - 1] += `|${FU}` : uU.push(FU);
+                             for (const xs of ss.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) ds.length > 0 && ds[ds.length - 1].endsWith("\\") ? ds[ds.length - 1] += `|${xs}` : ds.push(xs);
```

#### 405. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6853` → after: `L6868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6868) · [Before (L6853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6853)

```diff
-                                 tU && (tU.text += ` ${aU.trim()}`);
+                                 fs && (fs.text += ` ${Bs.trim()}`);
```

#### 406. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6958-L6959` → after: `L6973-L6974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6973-L6974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L6973-L6974) · [Before (L6958-L6959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L6958-L6959)

```diff
-                                 const UU = (null !== (nU = pU.get(dU.anchor)) && void 0 !== nU ? nU : 0) + 1;
-                                 pU.set(dU.anchor, UU), UU > 1 && (dU.anchor = `${dU.anchor}-${UU}`)
+                                 const ss = (null !== (Xs = Ys.get(Es.anchor)) && void 0 !== Xs ? Xs : 0) + 1;
+                                 Ys.set(Es.anchor, ss), ss > 1 && (Es.anchor = `${Es.anchor}-${ss}`)
```

#### 407. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L7015` → after: `L7030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R7030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L7030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L7030) · [Before (L7015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L7015)

```diff
-                                 const uU = UU => UU.map((UU => `${UU.text} ${uU(UU.children)}`)).join(" ");
+                                 const ds = ss => ss.map((ss => `${ss.text} ${ds(ss.children)}`)).join(" ");
```

#### 408. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L7024` → after: `L7039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R7039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L7039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L7039) · [Before (L7024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L7024)

```diff
-                         }, 6457: (UU, uU, FU) => {
+                         }, 6634: (ss, ds, xs) => {
```

#### 409. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L7026-L7027` → after: `L7041-L7042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R7041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L7041-L7042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L7041-L7042) · [Before (L7026-L7027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L7026-L7027)

```diff
-                             A: () => KU,
-                             d: () => aU,
+                             e: () => Bs,
+                             g: () => rs,
```

#### 410. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L7029-L7031` → after: `L7044-L7045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R7044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L7044-L7045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L7044-L7045) · [Before (L7029-L7031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L7029-L7031)

```diff
-                             i: () => gU,
-                             k: () => pU,
-                             m: () => nU,
+                             l: () => Ys,
+                             n: () => Xs,
```

#### 411. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L7037` → after: `L7052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R7052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L7052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L7052) · [Before (L7037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L7037)

```diff
-                           var tU = FU(1944);
+                           var fs = xs(784);
```

#### 412. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L7040` → after: `L7055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R7055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L7055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L7055) · [Before (L7040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L7040)

```diff
-                             pU = `${tU.d}${gU}`,
+                             Ys = `${fs.c}${Gs}`,
```

#### 413. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L7049` → after: `L7064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R7064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L7064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L7064) · [Before (L7049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L7049)

```diff
-                             return `/docs/${dU(UU)}.md`
+                             return `/docs/${Es(ss)}.md`
```

#### 414. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L7053` → after: `L7068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R7068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L7068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L7068) · [Before (L7053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L7053)

```diff
-                             return `/docs/${dU(UU)}/${uU+1}.md`
+                             return `/docs/${Es(ss)}/${ds+1}.md`
```

#### 415. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L7074` → after: `L7089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R7089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L7089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L7089) · [Before (L7074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L7074)

```diff
-                             return `/docsHtml/${dU(UU)}.html`
+                             return `/docsHtml/${Es(ss)}.html`
```

#### 416. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L7076` → after: `L7091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R7091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L7091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L7091) · [Before (L7076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L7076)

```diff
-                         }, 6497: (UU, uU, FU) => {
+                         }, 6676: (ss, ds, xs) => {
```

#### 417. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L7083-L7087` → after: `L7098-L7102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R7098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L7098-L7102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L7098-L7102) · [Before (L7083-L7087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L7083-L7087)

```diff
-                             A: () => oU,
-                             c: () => NU,
-                             e: () => dU,
-                             i: () => nU,
-                             l: () => tU,
+                             d: () => rs,
+                             g: () => Es,
+                             h: () => Xs,
+                             j: () => fs,
+                             k: () => Bs,
```

#### 418. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L7089-L7091` → after: `L7104-L7106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R7104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L7104-L7106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L7104-L7106) · [Before (L7089-L7091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L7089-L7091)

```diff
-                             s: () => gU,
-                             t: () => pU,
-                             w: () => AU
+                             p: () => Ys,
+                             r: () => qs,
+                             t: () => Ns
```

#### 419. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L7105` → after: `L7120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R7120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L7120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L7120) · [Before (L7105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L7105)

```diff
-                             return UU.index > 0 && new RegExp(`[${uU}]`).test(UU.input[UU.index - 1])
+                             return ss.index > 0 && new RegExp(`[${ds}]`).test(ss.input[ss.index - 1])
```

#### 420. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L7113` → after: `L7128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R7128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L7128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L7128) · [Before (L7113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L7113)

```diff
-                                 aU = new RegExp(`[^${FU}](?:${uU.source})`, `${tU}g`),
+                                 Bs = new RegExp(`[^${xs}](?:${ds.source})`, `${fs}g`),
```

#### 421. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L7119` → after: `L7134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R7134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L7134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L7134) · [Before (L7119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L7119)

```diff
-                                 nU = new RegExp(`(?:${uU.source})`, `${tU}y`).exec(UU);
+                                 Xs = new RegExp(`(?:${ds.source})`, `${fs}y`).exec(ss);
```

#### 422. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L7131` → after: `L7146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R7146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L7146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L7146) · [Before (L7131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L7131)

```diff
-                               const tU = new RegExp(uU.source, `${uU.flags.replace(/[gy]/g,"")}g`),
+                               const fs = new RegExp(ds.source, `${ds.flags.replace(/[gy]/g,"")}g`),
```

#### 423. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L7158` → after: `L7173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R7173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L7173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L7173) · [Before (L7158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L7158)

```diff
-                             return FU + (uU.unicode && (null !== (tU = UU.codePointAt(FU)) && void 0 !== tU ? tU : 0) > 65535 ? 2 : 1)
+                             return xs + (ds.unicode && (null !== (fs = ss.codePointAt(xs)) && void 0 !== fs ? fs : 0) > 65535 ? 2 : 1)
```

#### 424. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L7160` → after: `L7175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R7175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L7175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L7175) · [Before (L7160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L7160)

```diff
-                         }, 6484: (UU, uU, FU) => {
+                         }, 6657: (ss, ds, xs) => {
```

#### 425. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L7162` → after: `L7177-L7178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R7177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L7177-L7178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L7177-L7178) · [Before (L7162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L7162)

```diff
-                             c: () => aU,
+                             b: () => Bs,
+                             d: () => fs,
```

#### 426. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L7310` → after: `L7325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R7325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L7325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/104.js#L7325) · [Before (L7310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/104.js#L7310)

```diff
-                             return "string" !== typeof UU ? UU : Object.hasOwn(gU, UU) ? gU[UU] : null
+                             return "string" !== typeof ss ? ss : Object.hasOwn(Gs, ss) ? Gs[ss] : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/105.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb)

- **File**: `bundles/bloxd.io/chunks/js/105.js` (133 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8)

#### 1. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L4)

```diff
-   6360: UU => {
+   6521: ss => {
```

#### 2. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L54) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L54)

```diff
-             return [`${FU}${uU.shift()}`, ...uU.map(((UU, uU) => `${UU}${"_".repeat(uU+1)}`))].join(" ")
+             return [`${xs}${ds.shift()}`, ...ds.map(((ss, ds) => `${ss}${"_".repeat(ds+1)}`))].join(" ")
```

#### 3. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L56)

```diff
-           return `${FU}${UU}`
+           return `${xs}${ss}`
```

#### 4. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L69)

```diff
-         this.buffer += `<span class="${UU}">`
+         this.buffer += `<span class="${ss}">`
```

#### 5. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L81) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L81)

```diff
-         this.fC = nU(), this.stack = [this.fC]
+         this.fR = Xs(), this.stack = [this.fR]
```

#### 6. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L87) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L87)

```diff
-         return this.fC
+         return this.fR
```

#### 7. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L105` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L105) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L105)

```diff
-         return JSON.stringify(this.fC, null, 4)
+         return JSON.stringify(this.fR, null, 4)
```

#### 8. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L108)

```diff
-         return this.constructor._walk(UU, this.fC)
+         return this.constructor._walk(ss, this.fR)
```

#### 9. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L134` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L134) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L134)

```diff
-         uU && (FU.scope = `language:${uU}`), this.add(FU)
+         ds && (xs.scope = `language:${ds}`), this.add(xs)
```

#### 10. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L145) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L145)

```diff
-       return UU ? "string" === typeof UU ? UU : UU.source : null
+       return ss ? "string" === typeof ss ? ss : ss.source : null
```

#### 11. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L197` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L197) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L197)

```diff
-       })).map((UU => `(${UU})`)).join(FU)
+       })).map((ss => `(${ss})`)).join(xs)
```

#### 12. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L205` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L205) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L205)

```diff
-         co: "\\\\[\\s\\S]",
+         WE: "\\\\[\\s\\S]",
```

#### 13. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L210` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L210) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L210)

```diff
-         co: "'",
+         WE: "'",
```

#### 14. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L217` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L217) · [Before (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L217)

```diff
-         co: '"',
+         WE: '"',
```

#### 15. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L225` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L225) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L225)

```diff
-           co: UU,
+           WE: ss,
```

#### 16. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L231` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L231) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L231)

```diff
-           co: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
+           WE: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
```

#### 17. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L238` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L238) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L238)

```diff
-           co: xU(/[ ]+/, "(", tU, /[.]?[:]?([.][ ]|[ ])/, "){3}")
+           WE: Ls(/[ ]+/, "(", fs, /[.]?[:]?([.][ ]|[ ])/, "){3}")
```

#### 18. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L246` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L246) · [Before (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L246)

```diff
-         co: iU,
+         WE: gs,
```

#### 19. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L251` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L251) · [Before (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L251)

```diff
-         co: sU,
+         WE: es,
```

#### 20. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L256` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L256) · [Before (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L256)

```diff
-         co: GU,
+         WE: Rs,
```

#### 21. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L261` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L261) · [Before (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L261)

```diff
-         co: /\/(?=[^/\n]*\/)/,
+         WE: /\/(?=[^/\n]*\/)/,
```

#### 22. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L264) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L264)

```diff
-           co: /\[/,
+           WE: /\[/,
```

#### 23. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L272` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L272) · [Before (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L272)

```diff
-         co: CU,
+         WE: ps,
```

#### 24. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L277` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L277) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L277)

```diff
-         co: vU,
+         WE: us,
```

#### 25. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L280-L281` → after: `L280-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L280-L281) · [Before (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L280-L281)

```diff
-       kU = {
-         co: "\\.\\s*" + vU,
+       as = {
+         WE: "\\.\\s*" + us,
```

#### 26. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L308` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L308) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L308)

```diff
-       METHOD_GUARD: kU,
+       METHOD_GUARD: as,
```

#### 27. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L312` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L312) · [Before (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L312)

```diff
-         co: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
+         WE: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
```

#### 28. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L320` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L320) · [Before (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L320)

```diff
-         return UU.binary && (UU.co = xU(uU, /.*\b/, UU.binary, /\b.*/)), aU({
+         return ss.binary && (ss.WE = Ls(ds, /.*\b/, ss.binary, /\b.*/)), Bs({
```

#### 29. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L322` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L322) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L322)

```diff
-           co: uU,
+           WE: ds,
```

#### 30. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L344` → after: `L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L344) · [Before (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L344)

```diff
-       uU && UU.beginKeywords && (UU.co = "\\b(" + UU.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", UU.__beforeBegin = MU, UU.keywords = UU.keywords || UU.beginKeywords, delete UU.beginKeywords, void 0 === UU.relevance && (UU.relevance = 0))
+       ds && ss.beginKeywords && (ss.WE = "\\b(" + ss.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", ss.__beforeBegin = os, ss.keywords = ss.keywords || ss.beginKeywords, delete ss.beginKeywords, void 0 === ss.relevance && (ss.relevance = 0))
```

#### 31. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L353-L354` → after: `L353-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L353-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L353-L354) · [Before (L353-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L353-L354)

```diff
-         if (UU.co || UU.end) throw new Error("begin & end are not supported with match");
-         UU.co = UU.match, delete UU.match
+         if (ss.WE || ss.end) throw new Error("begin & end are not supported with match");
+         ss.WE = ss.match, delete ss.match
```

#### 32. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L367` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L367) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L367)

```diff
-         })), UU.keywords = FU.keywords, UU.co = xU(FU.beforeMatch, oU(FU.co)), UU.starts = {
+         })), ss.keywords = xs.keywords, ss.WE = Ls(xs.beforeMatch, Ns(xs.WE)), ss.starts = {
```

#### 33. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L402` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L402) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L402)

```diff
-         console.log(`WARN: ${UU}`, ...FU)
+         console.log(`WARN: ${ss}`, ...xs)
```

#### 34. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L405` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L405) · [Before (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L405)

```diff
-         YU[`${UU}/${uU}`] || (console.log(`Deprecated as of ${UU}. ${uU}`), YU[`${UU}/${uU}`] = !0)
+         Ds[`${ss}/${ds}`] || (console.log(`Deprecated as of ${ss}. ${ds}`), Ds[`${ss}/${ds}`] = !0)
```

#### 35. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L429` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L429) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L429)

```diff
-           if (Array.isArray(UU.co)) {
+           if (Array.isArray(ss.WE)) {
```

#### 36. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L432` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L432) · [Before (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L432)

```diff
-             Fu(UU, UU.co, {
+             fj(ss, ss.WE, {
```

#### 37. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L434` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L434) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L434)

```diff
-             }), UU.co = qU(UU.co, {
+             }), ss.WE = Os(ss.WE, {
```

#### 38. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L498` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L498) · [Before (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L498)

```diff
-           this.rules.push([UU, uU]), "co" === uU.type && this.count++
+           this.rules.push([ss, ds]), "WE" === ds.type && this.count++
```

#### 39. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L519` → after: `L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L519) · [Before (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L519)

```diff
-           return "object" === typeof gU.keywords && gU.keywords.$pattern && (gU.keywords = Object.assign({}, gU.keywords), NU = gU.keywords.$pattern, delete gU.keywords.$pattern), NU = NU || /\w+/, gU.keywords && (gU.keywords = mU(gU.keywords, UU.case_insensitive)), nU.keywordPat … [truncated]
+           return "object" === typeof Gs.keywords && Gs.keywords.$pattern && (Gs.keywords = Object.assign({}, Gs.keywords), rs = Gs.keywords.$pattern, delete Gs.keywords.$pattern), rs = rs || /\w+/, Gs.keywords && (Gs.keywords = ts(Gs.keywords, ss.case_insensitive)), Xs.keywordPat … [truncated]
```

#### 40. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L532` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L532) · [Before (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L532)

```diff
-             }("self" === UU ? gU : UU)
+             }("self" === ss ? Gs : ss)
```

#### 41. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L537` → after: `L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L537) · [Before (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L537)

```diff
-             return UU.contains.forEach((UU => uU.addRule(UU.co, {
+             return ss.contains.forEach((ss => ds.addRule(ss.WE, {
```

#### 42. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L539` → after: `L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L539) · [Before (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L539)

```diff
-               type: "co"
+               type: "WE"
```

#### 43. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L692` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L692) · [Before (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L692)

```diff
-             EU.endScope && EU.endScope._wrap ? (oU(), WU(FU, EU.endScope._wrap)) : EU.endScope && EU.endScope._multi ? (oU(), KU(EU.endScope, UU)) : gU.skip ? zU += FU : (gU.returnEnd || gU.excludeEnd || (zU += FU), oU(), gU.excludeEnd && (zU = FU));
+             Ws.endScope && Ws.endScope._wrap ? (Ns(), Ks(xs, Ws.endScope._wrap)) : Ws.endScope && Ws.endScope._multi ? (Ns(), ws(Ws.endScope, ss)) : Gs.skip ? vs += xs : (Gs.returnEnd || Gs.excludeEnd || (vs += xs), Ns(), Gs.excludeEnd && (vs = xs));
```

#### 44. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L703` → after: `L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L703) · [Before (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L703)

```diff
-             if ("co" === vU.type && "end" === gU.type && vU.index === gU.index && "" === nU) {
+             if ("WE" === us.type && "end" === Gs.type && us.index === Gs.index && "" === Xs) {
```

#### 45. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L705` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L705) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L705)

```diff
-                 const uU = new Error(`0 width match regex (${UU})`);
+                 const ds = new Error(`0 width match regex (${ss})`);
```

#### 46. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L710` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L710) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L710)

```diff
-             if (vU = gU, "co" === gU.type) return function(UU) {
+             if (us = Gs, "WE" === Gs.type) return function(ss) {
```

#### 47. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L717` → after: `L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L717) · [Before (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L717)

```diff
-               return tU.skip ? zU += uU : (tU.excludeBegin && (zU += uU), oU(), tU.returnBegin || tU.excludeBegin || (zU = uU)), xU(tU, UU), tU.returnBegin ? 0 : uU.length
+               return fs.skip ? vs += ds : (fs.excludeBegin && (vs += ds), Ns(), fs.returnBegin || fs.excludeBegin || (vs = ds)), Ls(fs, ss), fs.returnBegin ? 0 : ds.length
```

#### 48. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L854` → after: `L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L854) · [Before (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L854)

```diff
-               UU.classList.add("hljs"), UU.classList.add(`language-${tU}`)
+               ss.classList.add("hljs"), ss.classList.add(`language-${fs}`)
```

#### 49. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L974` → after: `L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L974) · [Before (L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L974)

```diff
-   6356: (UU, uU, FU) => {
+   6514: (ss, ds, xs) => {
```

#### 50. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L976` → after: `L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L976) · [Before (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L976)

```diff
-       e: () => tU
+       b: () => fs
```

#### 51. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L978` → after: `L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L978) · [Before (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L978)

```diff
-     const tU = FU(6360)
+     const fs = xs(6521)
```

#### 52. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L980` → after: `L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L980) · [Before (L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L980)

```diff
-   6362: (UU, uU, FU) => {
+   6530: (ss, ds, xs) => {
```

#### 53. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L982` → after: `L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L982) · [Before (L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L982)

```diff
-       c: () => oU
+       b: () => Ns
```

#### 54. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L999` → after: `L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L999) · [Before (L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L999)

```diff
-           co: /<[A-Za-z0-9\\._:-]+/,
+           WE: /<[A-Za-z0-9\\._:-]+/,
```

#### 55. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1027` → after: `L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1027) · [Before (L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1027)

```diff
-         eU = `\\.(${LU})`,
+         Fs = `\\.(${Vs})`,
```

#### 56. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1032` → after: `L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1032) · [Before (L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1032)

```diff
-             co: `(\\b(${bU})((${eU})|\\.)?|(${eU}))[eE][+-]?(${LU})\\b`
+             WE: `(\\b(${is})((${Fs})|\\.)?|(${Fs}))[eE][+-]?(${Vs})\\b`
```

#### 57. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1034` → after: `L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1034) · [Before (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1034)

```diff
-             co: `\\b(${bU})\\b((${eU})\\b|\\.)?|(${eU})\\b`
+             WE: `\\b(${is})\\b((${Fs})\\b|\\.)?|(${Fs})\\b`
```

#### 58. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1036` → after: `L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1036) · [Before (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1036)

```diff
-             co: "\\b(0|[1-9](_?[0-9])*)n\\b"
+             WE: "\\b(0|[1-9](_?[0-9])*)n\\b"
```

#### 59. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1038` → after: `L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1038) · [Before (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1038)

```diff
-             co: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
+             WE: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
```

#### 60. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1040` → after: `L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1040) · [Before (L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1040)

```diff
-             co: "\\b0[bB][0-1](_?[0-1])*n?\\b"
+             WE: "\\b0[bB][0-1](_?[0-1])*n?\\b"
```

#### 61. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1042` → after: `L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1042) · [Before (L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1042)

```diff
-             co: "\\b0[oO][0-7](_?[0-7])*n?\\b"
+             WE: "\\b0[oO][0-7](_?[0-7])*n?\\b"
```

#### 62. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1044` → after: `L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1044) · [Before (L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1044)

```diff
-             co: "\\b0[0-7]+n?\\b"
+             WE: "\\b0[0-7]+n?\\b"
```

#### 63. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1050` → after: `L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1050) · [Before (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1050)

```diff
-           co: "\\$\\{",
+           WE: "\\$\\{",
```

#### 64. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1056` → after: `L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1056) · [Before (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1056)

```diff
-           co: ".?html`",
+           WE: ".?html`",
```

#### 65. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1066` → after: `L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1066) · [Before (L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1066)

```diff
-           co: ".?css`",
+           WE: ".?css`",
```

#### 66. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1076` → after: `L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1076) · [Before (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1076)

```diff
-           co: ".?gql`",
+           WE: ".?gql`",
```

#### 67. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1087` → after: `L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1087) · [Before (L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1087)

```diff
-           co: "`",
+           WE: "`",
```

#### 68. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1096` → after: `L1096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1096) · [Before (L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1096)

```diff
-               co: "(?=@[A-Za-z]+)",
+               WE: "(?=@[A-Za-z]+)",
```

#### 69. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1100` → after: `L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1100) · [Before (L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1100)

```diff
-                 co: "@[A-Za-z]+"
+                 WE: "@[A-Za-z]+"
```

#### 70. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1103` → after: `L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1103) · [Before (L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1103)

```diff
-                 co: "\\{",
+                 WE: "\\{",
```

#### 71. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1110` → after: `L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1110) · [Before (L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1110)

```diff
-                 co: FU + "(?=\\s*(-)|$)",
+                 WE: xs + "(?=\\s*(-)|$)",
```

#### 72. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1114` → after: `L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1114) · [Before (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1114)

```diff
-                 co: /(?=[^\n])\s/,
+                 WE: /(?=[^\n])\s/,
```

#### 73. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1124` → after: `L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1124) · [Before (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1124)

```diff
-         co: /\{/,
+         WE: /\{/,
```

#### 74. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1131` → after: `L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1131) · [Before (L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1131)

```diff
-           co: /(\s*)\(/,
+           WE: /(\s*)\(/,
```

#### 75. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1138` → after: `L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1138) · [Before (L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1138)

```diff
-           co: /(\s*)\(/,
+           WE: /(\s*)\(/,
```

#### 76. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1185` → after: `L1185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1185) · [Before (L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1185)

```diff
-         match: uU.concat(/\b/, (jU = [...NU, "super", "import"].map((UU => `${UU}\\s*\\(`)), uU.concat("(?!", jU.join("|"), ")")), FU, uU.lookahead(/\s*\(/)),
+         match: ds.concat(/\b/, (Zs = [...rs, "super", "import"].map((ss => `${ss}\\s*\\(`)), ds.concat("(?!", Zs.join("|"), ")")), xs, ds.lookahead(/\s*\(/)),
```

#### 77. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1191` → after: `L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1191) · [Before (L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1191)

```diff
-           co: uU.concat(/\./, uU.lookahead(uU.concat(FU, /(?![0-9A-Za-z$_(])/))),
+           WE: ds.concat(/\./, ds.lookahead(ds.concat(xs, /(?![0-9A-Za-z$_(])/))),
```

#### 78. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1205` → after: `L1205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1205) · [Before (L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1205)

```diff
-             co: /\(\)/
+             WE: /\(\)/
```

#### 79. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1209` → after: `L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1209) · [Before (L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1209)

```diff
-         kU = {
+         as = {
```

#### 80. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1235` → after: `L1235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1235) · [Before (L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1235)

```diff
-           co: /^\s*['"]use (strict|asm)['"]/
+           WE: /^\s*['"]use (strict|asm)['"]/
```

#### 81. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1242-L1243` → after: `L1242-L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1242-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1242-L1243) · [Before (L1242-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1242-L1243)

```diff
-         }, kU, {
-           co: "(" + UU.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
+         }, as, {
+           WE: "(" + ss.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
```

#### 82. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1248` → after: `L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1248) · [Before (L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1248)

```diff
-             co: IU,
+             WE: zs,
```

#### 83. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1254` → after: `L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1254) · [Before (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1254)

```diff
-                 co: UU.UNDERSCORE_IDENT_RE,
+                 WE: ss.UNDERSCORE_IDENT_RE,
```

#### 84. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1258` → after: `L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1258) · [Before (L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1258)

```diff
-                 co: /\(\s*\)/,
+                 WE: /\(\s*\)/,
```

#### 85. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1261` → after: `L1261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1261) · [Before (L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1261)

```diff
-                 co: /(\s*)\(/,
+                 WE: /(\s*)\(/,
```

#### 86. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1270` → after: `L1270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1270) · [Before (L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1270)

```diff
-             co: /,/,
+             WE: /,/,
```

#### 87. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1277` → after: `L1277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1277) · [Before (L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1277)

```diff
-               co: oU,
+               WE: Ns,
```

#### 88. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1282` → after: `L1282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1282) · [Before (L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1282)

```diff
-               co: KU.co,
+               WE: ws.WE,
```

#### 89. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1288` → after: `L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1288) · [Before (L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1288)

```diff
-               co: KU.co,
+               WE: ws.WE,
```

#### 90. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1297` → after: `L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1297) · [Before (L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1297)

```diff
-           co: "\\b(?!function)" + UU.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
+           WE: "\\b(?!function)" + ss.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
```

#### 91. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1301` → after: `L1301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1301) · [Before (L1301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1301)

```diff
-             co: FU,
+             WE: xs,
```

#### 92. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1326` → after: `L1326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1326) · [Before (L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1326)

```diff
-   6369: (UU, uU, FU) => {
+   6539: (ss, ds, xs) => {
```

#### 93. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1345` → after: `L1345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1345) · [Before (L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1345)

```diff
-           co: /<[A-Za-z0-9\\._:-]+/,
+           WE: /<[A-Za-z0-9\\._:-]+/,
```

#### 94. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1373` → after: `L1373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1373) · [Before (L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1373)

```diff
-         eU = `\\.(${LU})`,
+         Fs = `\\.(${Vs})`,
```

#### 95. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1378` → after: `L1378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1378) · [Before (L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1378)

```diff
-             co: `(\\b(${bU})((${eU})|\\.)?|(${eU}))[eE][+-]?(${LU})\\b`
+             WE: `(\\b(${is})((${Fs})|\\.)?|(${Fs}))[eE][+-]?(${Vs})\\b`
```

#### 96. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1380` → after: `L1380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1380) · [Before (L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1380)

```diff
-             co: `\\b(${bU})\\b((${eU})\\b|\\.)?|(${eU})\\b`
+             WE: `\\b(${is})\\b((${Fs})\\b|\\.)?|(${Fs})\\b`
```

#### 97. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1382` → after: `L1382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1382) · [Before (L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1382)

```diff
-             co: "\\b(0|[1-9](_?[0-9])*)n\\b"
+             WE: "\\b(0|[1-9](_?[0-9])*)n\\b"
```

#### 98. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1384` → after: `L1384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1384) · [Before (L1384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1384)

```diff
-             co: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
+             WE: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
```

#### 99. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1386` → after: `L1386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1386) · [Before (L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1386)

```diff
-             co: "\\b0[bB][0-1](_?[0-1])*n?\\b"
+             WE: "\\b0[bB][0-1](_?[0-1])*n?\\b"
```

#### 100. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1388` → after: `L1388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1388) · [Before (L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1388)

```diff
-             co: "\\b0[oO][0-7](_?[0-7])*n?\\b"
+             WE: "\\b0[oO][0-7](_?[0-7])*n?\\b"
```

#### 101. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1390` → after: `L1390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1390) · [Before (L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1390)

```diff
-             co: "\\b0[0-7]+n?\\b"
+             WE: "\\b0[0-7]+n?\\b"
```

#### 102. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1396` → after: `L1396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1396) · [Before (L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1396)

```diff
-           co: "\\$\\{",
+           WE: "\\$\\{",
```

#### 103. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1402` → after: `L1402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1402) · [Before (L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1402)

```diff
-           co: ".?html`",
+           WE: ".?html`",
```

#### 104. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1412` → after: `L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1412) · [Before (L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1412)

```diff
-           co: ".?css`",
+           WE: ".?css`",
```

#### 105. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1422` → after: `L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1422) · [Before (L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1422)

```diff
-           co: ".?gql`",
+           WE: ".?gql`",
```

#### 106. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1433` → after: `L1433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1433) · [Before (L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1433)

```diff
-           co: "`",
+           WE: "`",
```

#### 107. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1442` → after: `L1442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1442) · [Before (L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1442)

```diff
-               co: "(?=@[A-Za-z]+)",
+               WE: "(?=@[A-Za-z]+)",
```

#### 108. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1446` → after: `L1446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1446) · [Before (L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1446)

```diff
-                 co: "@[A-Za-z]+"
+                 WE: "@[A-Za-z]+"
```

#### 109. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1449` → after: `L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1449) · [Before (L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1449)

```diff
-                 co: "\\{",
+                 WE: "\\{",
```

#### 110. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1456` → after: `L1456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1456) · [Before (L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1456)

```diff
-                 co: FU + "(?=\\s*(-)|$)",
+                 WE: xs + "(?=\\s*(-)|$)",
```

#### 111. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1460` → after: `L1460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1460) · [Before (L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1460)

```diff
-                 co: /(?=[^\n])\s/,
+                 WE: /(?=[^\n])\s/,
```

#### 112. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1470` → after: `L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1470) · [Before (L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1470)

```diff
-         co: /\{/,
+         WE: /\{/,
```

#### 113. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1477` → after: `L1477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1477) · [Before (L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1477)

```diff
-           co: /(\s*)\(/,
+           WE: /(\s*)\(/,
```

#### 114. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1484` → after: `L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1484) · [Before (L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1484)

```diff
-           co: /(\s*)\(/,
+           WE: /(\s*)\(/,
```

#### 115. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1531` → after: `L1531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1531) · [Before (L1531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1531)

```diff
-         match: uU.concat(/\b/, (jU = [...NU, "super", "import"].map((UU => `${UU}\\s*\\(`)), uU.concat("(?!", jU.join("|"), ")")), FU, uU.lookahead(/\s*\(/)),
+         match: ds.concat(/\b/, (Zs = [...rs, "super", "import"].map((ss => `${ss}\\s*\\(`)), ds.concat("(?!", Zs.join("|"), ")")), xs, ds.lookahead(/\s*\(/)),
```

#### 116. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1537` → after: `L1537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1537) · [Before (L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1537)

```diff
-           co: uU.concat(/\./, uU.lookahead(uU.concat(FU, /(?![0-9A-Za-z$_(])/))),
+           WE: ds.concat(/\./, ds.lookahead(ds.concat(xs, /(?![0-9A-Za-z$_(])/))),
```

#### 117. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1551` → after: `L1551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1551) · [Before (L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1551)

```diff
-             co: /\(\)/
+             WE: /\(\)/
```

#### 118. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1555` → after: `L1555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1555) · [Before (L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1555)

```diff
-         kU = {
+         as = {
```

#### 119. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1581` → after: `L1581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1581) · [Before (L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1581)

```diff
-           co: /^\s*['"]use (strict|asm)['"]/
+           WE: /^\s*['"]use (strict|asm)['"]/
```

#### 120. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1588-L1589` → after: `L1588-L1589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1588-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1588-L1589) · [Before (L1588-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1588-L1589)

```diff
-         }, kU, {
-           co: "(" + UU.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
+         }, as, {
+           WE: "(" + ss.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
```

#### 121. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1594` → after: `L1594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1594) · [Before (L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1594)

```diff
-             co: IU,
+             WE: zs,
```

#### 122. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1600` → after: `L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1600) · [Before (L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1600)

```diff
-                 co: UU.UNDERSCORE_IDENT_RE,
+                 WE: ss.UNDERSCORE_IDENT_RE,
```

#### 123. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1604` → after: `L1604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1604) · [Before (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1604)

```diff
-                 co: /\(\s*\)/,
+                 WE: /\(\s*\)/,
```

#### 124. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1607` → after: `L1607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1607) · [Before (L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1607)

```diff
-                 co: /(\s*)\(/,
+                 WE: /(\s*)\(/,
```

#### 125. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1616` → after: `L1616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1616) · [Before (L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1616)

```diff
-             co: /,/,
+             WE: /,/,
```

#### 126. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1623` → after: `L1623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1623) · [Before (L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1623)

```diff
-               co: oU,
+               WE: Ns,
```

#### 127. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1628` → after: `L1628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1628) · [Before (L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1628)

```diff
-               co: KU.co,
+               WE: ws.WE,
```

#### 128. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1634` → after: `L1634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1634) · [Before (L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1634)

```diff
-               co: KU.co,
+               WE: ws.WE,
```

#### 129. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1643` → after: `L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1643) · [Before (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1643)

```diff
-           co: "\\b(?!function)" + UU.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
+           WE: "\\b(?!function)" + ss.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
```

#### 130. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1647` → after: `L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1647) · [Before (L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1647)

```diff
-             co: FU,
+             WE: xs,
```

#### 131. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1678` → after: `L1678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1678) · [Before (L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1678)

```diff
-           co: [/namespace/, /\s+/, UU.IDENT_RE],
+           WE: [/namespace/, /\s+/, ss.IDENT_RE],
```

#### 132. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1703` → after: `L1703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1703) · [Before (L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1703)

```diff
-           co: "@" + pU
+           WE: "@" + Ys
```

#### 133. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1718` → after: `L1718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R1718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/105.js#L1718) · [Before (L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/105.js#L1718)

```diff
-         co: /^\s*['"]use strict['"]/
+         WE: /^\s*['"]use strict['"]/
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/106.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb)

- **File**: `bundles/bloxd.io/chunks/js/106.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e)

#### 1. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/106.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/106.js#L4)

```diff
-   6373: (UU, uU, FU) => {
+   6547: (ss, ds, xs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/106.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/106.js#L6)

```diff
-       e: () => LU
+       b: () => Vs
```

#### 3. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L13-L15` → after: `L13-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L13-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/106.js#L13-L15) · [Before (L13-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/106.js#L13-L15)

```diff
-       NU = "# API Reference\n\n## addCustomKillfeedMessage\nAdd a custom killfeed message to the killfeed\n\n### Parameters:\n| Parameter | Type | Description |\n|-----------|------|-------------|\n| killer | ` { eId: EntityId } \\| { name: string; colour: string } ` | The entity … [truncated]
-     var dU = FU(6381),
-       AU = FU(6390);
+       rs = "# API Reference\n\n## addCustomKillfeedMessage\nAdd a custom killfeed message to the killfeed\n\n### Parameters:\n| Parameter | Type | Description |\n|-----------|------|-------------|\n| killer | ` { eId: EntityId } \\| { name: string; colour: string } ` | The entity … [truncated]
+     var Es = xs(6551),
+       qs = xs(6558);
```

#### 4. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L93` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/106.js#L93) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/106.js#L93)

```diff
-       content: '# Sounds and Songs\n\nThis document lists all available sound effects and songs that can be used in game modes.\n\n---\n\n## Sound Effects\n\nSound effects are short audio clips (e.g., footsteps, hits, ambient sounds). Use the `playSound`, or `broadcastSound` API  … [truncated]
+       content: '# Sounds and Songs\n\nThis document lists all available sound effects and songs that can be used in game modes.\n\n---\n\n## Sound Effects\n\nSound effects are short audio clips (e.g., footsteps, hits, ambient sounds). Use the `playSound`, or `broadcastSound` API  … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L97` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/106.js#L97) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/106.js#L97)

```diff
-       content: '# Icons\n\nIcons can be used in `CustomTextStyling` arrays with the `StyledIcon` type:\n\n```js\napi.sendMessage(playerId, [{ icon: "fa-solid fa-heart" }, " You gained a life!"])\napi.sendMessage(playerId, [{ icon: "fa-solid fa-star", style: { color: "gold" } }, " … [truncated]
+       content: '# Icons\n\nIcons can be used in `CustomTextStyling` arrays with the `StyledIcon` type:\n\n```js\napi.sendMessage(playerId, [{ icon: "fa-solid fa-heart" }, " You gained a life!"])\napi.sendMessage(playerId, [{ icon: "fa-solid fa-star", style: { color: "gold" } }, " … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/107.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb)

- **File**: `bundles/bloxd.io/chunks/js/107.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa)

#### 1. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/107.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/107.js#L4)

```diff
-   6381: UU => {
+   6551: ss => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/108.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb)

- **File**: `bundles/bloxd.io/chunks/js/108.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141)

#### 1. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/108.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/108.js#L4)

```diff
-   6390: UU => {
+   6558: ss => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/109.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb)

- **File**: `bundles/bloxd.io/chunks/js/109.js` (1247 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df)

#### 1. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L4)

```diff
-   56546: (UU, uU, FU) => {
+   56379: (ss, ds, xs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L8` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L9) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L8)

```diff
-       j: () => oU,
+       g: () => Es,
```

#### 3. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L14-L16` → after: `L14-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L14-L16) · [Before (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L14-L16)

```diff
-     var tU = FU(55),
-       aU = FU(56498),
-       gU = FU(56513);
+     var fs = xs(66),
+       Bs = xs(56343),
+       Gs = xs(56349);
```

#### 4. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L45)

```diff
-       return null === FU ? "" : ` ${FU}.`
+       return null === xs ? "" : ` ${xs}.`
```

#### 5. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L55` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L55) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L55)

```diff
-           return `Bot.xd unlocks in ${(0,gU.e)((null!==(uU=UU.availableFrom)&&void 0!==uU?uU:FU)-FU)}.`;
+           return `Bot.xd unlocks in ${(0,Gs.h)((null!==(ds=ss.availableFrom)&&void 0!==ds?ds:xs)-xs)}.`;
```

#### 6. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L57` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L57) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L57)

```diff
-           return `You've used this week's Bot.xd usage.${NU(UU,FU)}`;
+           return `You've used this week's Bot.xd usage.${rs(ss,xs)}`;
```

#### 7. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L71)

```diff
-           return (null !== (uU = UU.availableFrom) && void 0 !== uU ? uU : 0) > FU;
+           return (null !== (ds = ss.availableFrom) && void 0 !== ds ? ds : 0) > xs;
```

#### 8. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L81) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L81)

```diff
-       return `This needs more Bot.xd usage than you have left. Start a new chat or ask in fewer words.${NU(UU,arguments.length>1&&void 0!==arguments[1]?arguments[1]:Date.now())}`
+       return `This needs more Bot.xd usage than you have left. Start a new chat or ask in fewer words.${rs(ss,arguments.length>1&&void 0!==arguments[1]?arguments[1]:Date.now())}`
```

#### 9. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L90-L91` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L90-L91) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L90-L91)

```diff
-       const tU = null === UU ? "" : null !== (uU = dU(UU)) && void 0 !== uU ? uU : "ok" === UU.availability ? (0, gU.u)(UU) : "";
-       return null !== (FU = WU(UU)) && void 0 !== FU ? FU : `Bloxd's own AI. ${tU}`.trim()
+       const fs = null === ss ? "" : null !== (ds = Es(ss)) && void 0 !== ds ? ds : "ok" === ss.availability ? (0, Gs.v)(ss) : "";
+       return null !== (xs = Ks(ss)) && void 0 !== xs ? xs : `Bloxd's own AI. ${fs}`.trim()
```

#### 10. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L94` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L94) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L94)

```diff
-   56491: (UU, uU, FU) => {
+   56335: (ss, ds, xs) => {
```

#### 11. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L100-L101` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L98) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L100-L101)

```diff
-       i: () => qU,
-       j: () => CU,
+       k: () => Ss,
```

#### 12. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L104-L105` → after: `L101-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L101-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L101-L105) · [Before (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L104-L105)

```diff
-       r: () => xU,
-       s: () => GU
+       t: () => ps,
+       x: () => es,
+       z: () => Fs,
+       B: () => Ls,
+       C: () => Rs
```

#### 13. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L107-L109` → after: `L107-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L107-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L107-L109) · [Before (L107-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L107-L109)

```diff
-     FU(1448);
-     var tU = FU(56457);
-     FU(56494);
+     xs(1446);
+     var fs = xs(56283);
+     xs(56338);
```

#### 14. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L123` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L123) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L123)

```diff
-         this.fullUntil.set(UU, Math.max(null !== (uU = this.fullUntil.get(UU)) && void 0 !== uU ? uU : 0, FU + Math.max(tU, aU)))
+         this.fullUntil.set(ss, Math.max(null !== (ds = this.fullUntil.get(ss)) && void 0 !== ds ? ds : 0, xs + Math.max(fs, Bs)))
```

#### 15. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L133-L134` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L133-L134) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L133-L134)

```diff
-           gU = tU.length < 2 ? FU : tU[tU.length - 2] + aU;
-         return Math.max(gU, null !== (uU = this.fullUntil.get(UU)) && void 0 !== uU ? uU : 0, FU)
+           Gs = fs.length < 2 ? xs : fs[fs.length - 2] + Bs;
+         return Math.max(Gs, null !== (ds = this.fullUntil.get(ss)) && void 0 !== ds ? ds : 0, xs)
```

#### 16. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L145) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L145)

```diff
-         return (null !== (FU = this.calls.get(UU)) && void 0 !== FU ? FU : []).filter((UU => uU - UU < aU))
+         return (null !== (xs = this.calls.get(ss)) && void 0 !== xs ? xs : []).filter((ss => ds - ss < Bs))
```

#### 17. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L161` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L161) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L161)

```diff
-       const FU = null !== (uU = pU(UU, "retry-after")) && void 0 !== uU ? uU : pU(UU, "ratelimit-reset");
+       const xs = null !== (ds = Ys(ss, "retry-after")) && void 0 !== ds ? ds : Ys(ss, "ratelimit-reset");
```

#### 18. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L166` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L166) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L166)

```diff
-       return `${function(UU){var uU;if("string"===typeof UU)return UU;if(429!==UU.status)return`http-${UU.status}`;if(gU(null!==(uU=nU(UU))&&void 0!==uU?uU:0))return"yearly-limit";const FU=pU(UU,"retry-after");return null===FU?"busy":`busy-ra${FU}`}(uU)}__${UU.replace(/[^A-Za-z0- … [truncated]
+       return `${function(ss){var ds;if("string"===typeof ss)return ss;if(429!==ss.status)return`http-${ss.status}`;if(Gs(null!==(ds=Xs(ss))&&void 0!==ds?ds:0))return"yearly-limit";const xs=Ys(ss,"retry-after");return null===xs?"busy":`busy-ra${xs}`}(ds)}__${ss.replace(/[^A-Za-z0- … [truncated]
```

#### 19. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L178` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L178) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L178)

```diff
-           tU("ai_helper_failed", `World Code AI: ${UU} failed`, FU)
+           fs("ai_helper_failed", `World Code AI: ${ss} failed`, xs)
```

#### 20. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L183-L184` → after: `L183-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L183-L184) · [Before (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L183-L184)

```diff
-     }((() => FU.e(236).then((() => FU(36544)))));
-     var dU = FU(56417);
+     }((() => xs.e(236).then((() => xs(36458)))));
+     var Es = xs(56245);
```

#### 21. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L187-L188` → after: `L187-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L187-L188) · [Before (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L187-L188)

```diff
-     var WU = FU(56448),
-       KU = FU(56481);
+     var Ks = xs(56271),
+       ws = xs(56320);
```

#### 22. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L193` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L193) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L193)

```diff
-         format: null !== (uU = UU.callFormat) && void 0 !== uU ? uU : "simple",
+         format: null !== (ds = ss.callFormat) && void 0 !== ds ? ds : "simple",
```

#### 23. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L199) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L199)

```diff
-         super(`World Code AI ${UU}`), this.reason = UU, this.why = uU
+         super(`World Code AI ${ss}`), this.reason = ss, this.why = ds
```

#### 24. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L223` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L223) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L223)

```diff
-       const nU = UU[null !== (FU = uU.index) && void 0 !== FU ? FU : 0] ??= {
+       const Xs = ss[null !== (xs = ds.index) && void 0 !== xs ? xs : 0] ??= {
```

#### 25. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L227` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L227) · [Before (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L227)

```diff
-       nU.name += null !== (tU = null === (aU = uU.function) || void 0 === aU ? void 0 : aU.name) && void 0 !== tU ? tU : "", nU.args += null !== (gU = null === (pU = uU.function) || void 0 === pU ? void 0 : pU.arguments) && void 0 !== gU ? gU : ""
+       Xs.name += null !== (fs = null === (Bs = ds.function) || void 0 === Bs ? void 0 : Bs.name) && void 0 !== fs ? fs : "", Xs.args += null !== (Gs = null === (Ys = ds.function) || void 0 === Ys ? void 0 : Ys.arguments) && void 0 !== Gs ? Gs : ""
```

#### 26. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L241-L242` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L241-L242) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L241-L242)

```diff
-         const uU = (0, WU.h)(UU.name, UU.args);
-         return null === uU ? [] : [(0, KU.n)((0, tU.d)(aU), uU.name, uU.args)]
+         const ds = (0, Ks.k)(ss.name, ss.args);
+         return null === ds ? [] : [(0, ws.h)((0, fs.d)(Bs), ds.name, ds.args)]
```

#### 27. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L245) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L245)

```diff
-       return 0 !== pU.length || 0 !== (0, WU.i)(UU, aU).length || UU.includes("```") || (pU.push(...gU ? [] : (0, WU.b)(uU, aU, dU.x)), nU = pU.length > 0), {
+       return 0 !== Ys.length || 0 !== (0, Ks.n)(ss, Bs).length || ss.includes("```") || (Ys.push(...Gs ? [] : (0, Ks.d)(ds, Bs, Es.s)), Xs = Ys.length > 0), {
```

#### 28. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L303` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L303) · [Before (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L303)

```diff
-       }(nU)) && void 0 !== NU ? NU : nU);
+       }(Xs)) && void 0 !== rs ? rs : Xs);
```

#### 29. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L305` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L305) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L305)

```diff
-       const dU = vU(nU, FU, tU, null !== (gU = UU.callFormat) && void 0 !== gU ? gU : "simple", aU);
+       const Es = us(Xs, xs, fs, null !== (Gs = ss.callFormat) && void 0 !== Gs ? Gs : "simple", Bs);
```

#### 30. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L320` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L320) · [Before (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L320)

```diff
-   56494: (UU, uU, FU) => {
+   56338: (ss, ds, xs) => {
```

#### 31. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L322` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L322) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L322)

```diff
-       c: () => AU
+       b: () => qs
```

#### 32. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L324-L325` → after: `L324-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L324-L325) · [Before (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L324-L325)

```diff
-     var tU = FU(56504),
-       aU = FU(56498);
+     var fs = xs(56347),
+       Bs = xs(56343);
```

#### 33. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L356` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L356) · [Before (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L356)

```diff
-   56498: (UU, uU, FU) => {
+   56343: (ss, ds, xs) => {
```

#### 34. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L361` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L361) · [Before (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L361)

```diff
-     var tU = FU(25);
+     var fs = xs(19);
```

#### 35. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L369` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L369) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L369)

```diff
-       }] = await Promise.all([Promise.resolve().then((() => FU(1437))), Promise.resolve().then((() => FU(1345))), Promise.resolve().then((() => FU(2400)))]), nU = pU.latest("connectedGame").websocketUrl;
+       }] = await Promise.all([Promise.resolve().then((() => xs(1429))), Promise.resolve().then((() => xs(1339))), Promise.resolve().then((() => xs(2367)))]), Xs = Ys.latest("connectedGame").websocketUrl;
```

#### 36. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L371` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L371) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L371)

```diff
-       const NU = `${aU.getHttpUrlFromWebSocketUrl(nU)}${UU}`;
+       const rs = `${Bs.getHttpUrlFromWebSocketUrl(Xs)}${ss}`;
```

#### 37. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L380` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L380) · [Before (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L380)

```diff
-         this.path = UU, this.botName = uU, this.onStatus = FU, this.pending = null, tU.h.subscribe("userContextUpdated", (UU => {
+         this.path = ss, this.botName = ds, this.onStatus = xs, this.pending = null, fs.k.subscribe("userContextUpdated", (ss => {
```

#### 38. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L399` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L399) · [Before (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L399)

```diff
-   56513: (UU, uU, FU) => {
+   56349: (ss, ds, xs) => {
```

#### 39. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L401` → after: `L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L401) · [Before (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L401)

```diff
-       B: () => yU,
+       D: () => rs,
```

#### 40. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L405-L415` → after: `L406-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L406-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L406-L415) · [Before (L405-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L405-L415)

```diff
-       P: () => JU,
-       S: () => eU,
-       T: () => bU,
-       b: () => xU,
-       e: () => jU,
-       g: () => KU,
-       j: () => QU,
-       n: () => EU,
-       p: () => cU,
-       q: () => zU,
-       u: () => SU,
+       N: () => Us,
+       O: () => Fs,
+       R: () => is,
+       d: () => Ls,
+       h: () => Zs,
+       i: () => ws,
+       m: () => Cs,
+       o: () => Ws,
+       r: () => Hs,
+       t: () => vs,
```

#### 41. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L419-L423` → after: `L419-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L419-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L419-L423) · [Before (L419-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L419-L423)

```diff
-     var tU = FU(55),
-       aU = FU(384),
-       gU = FU(56517),
-       pU = FU(4468),
-       nU = FU(56498);
+     var fs = xs(66),
+       Bs = xs(456),
+       Gs = xs(56355),
+       Ys = xs(4391),
+       Xs = xs(56343);
```

#### 42. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L447` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L447) · [Before (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L447)

```diff
-       return dU[null !== UU && void 0 !== UU ? UU : "ovh"]
+       return Es[null !== ss && void 0 !== ss ? ss : "ovh"]
```

#### 43. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L489-L490` → after: `L489-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L489-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L489-L490) · [Before (L489-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L489-L490)

```diff
-         }, gU.p.subscribe((() => {
-           null !== gU.p.getState().selected && this.state.picked && this.update({
+         }, Gs.l.subscribe((() => {
+           null !== Gs.l.getState().selected && this.state.picked && this.update({
```

#### 44. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L500` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L500) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L500)

```diff
-         gU.p.select(null), this.update({
+         Gs.l.select(null), this.update({
```

#### 45. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L571` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L571) · [Before (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L571)

```diff
-           return UU.isSuper ? `You've used this week's Super Bot.xd usage. It comes back ${function(UU,uU){const FU=Math.ceil((UU-uU)/36e5);if(FU<=24)return FU<=1?"within the hour":`in ${FU} hours`;return`in ${jU(UU-uU)}`}(UU.resetsAt,uU)}.` : qU;
+           return ss.isSuper ? `You've used this week's Super Bot.xd usage. It comes back ${function(ss,ds){const xs=Math.ceil((ss-ds)/36e5);if(xs<=24)return xs<=1?"within the hour":`in ${xs} hours`;return`in ${Zs(ss-ds)}`}(ss.resetsAt,ds)}.` : Os;
```

#### 46. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L587` → after: `L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L587) · [Before (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L587)

```diff
-       return (!1 !== tU || !0 === aU) && (null !== (FU = null === UU || void 0 === UU ? void 0 : UU.usagePointsPerGem) && void 0 !== FU ? FU : 0) > 0
+       return (!1 !== fs || !0 === Bs) && (null !== (xs = null === ss || void 0 === ss ? void 0 : ss.usagePointsPerGem) && void 0 !== xs ? xs : 0) > 0
```

#### 47. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L611) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L611)

```diff
-       return null !== uU && void 0 !== uU ? uU : `Bloxd's better AI. ${UU.status?SU(UU.status):""}`.trim()
+       return null !== ds && void 0 !== ds ? ds : `Bloxd's better AI. ${ss.status?Ts(ss.status):""}`.trim()
```

#### 48. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L632` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L632) · [Before (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L632)

```diff
-       return `Usage left: ${JU(UU)}`
+       return `Usage left: ${Us(ss)}`
```

#### 49. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L636` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L636) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L636)

```diff
-       return UU <= uU ? null : `Limit resets in ${(0,pU.b)(Math.ceil((UU-uU)/6e4))}`
+       return ss <= ds ? null : `Limit resets in ${(0,Ys.d)(Math.ceil((ss-ds)/6e4))}`
```

#### 50. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L641` → after: `L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L641) · [Before (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L641)

```diff
-       return 1 === uU ? "1 day" : `${uU} days`
+       return 1 === ds ? "1 day" : `${ds} days`
```

#### 51. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L646` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L646) · [Before (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L646)

```diff
-       if (FU) return `${FU} Bot.xd is answering instead.`;
+       if (xs) return `${xs} Bot.xd is answering instead.`;
```

#### 52. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L659` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L659) · [Before (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L659)

```diff
-   56471: (UU, uU, FU) => {
+   56306: (ss, ds, xs) => {
```

#### 53. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L661-L662` → after: `L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L661) · [Before (L661-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L661-L662)

```diff
-       B: () => dU,
-       E: () => NU,
+       b: () => Ks,
```

#### 54. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L665-L666` → after: `L664-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L664-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L664-L665) · [Before (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L665-L666)

```diff
-       i: () => nU,
-       k: () => oU,
+       j: () => Ns,
+       m: () => Os,
```

#### 55. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L670-L672` → after: `L670-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L670-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L670-L672) · [Before (L670-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L670-L672)

```diff
-       u: () => AU,
-       v: () => CU,
-       z: () => LU
+       w: () => Vs,
+       x: () => Es,
+       y: () => rs
```

#### 56. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L674` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L674) · [Before (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L674)

```diff
-     var tU = FU(56337),
+     var fs = xs(56160),
```

#### 57. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L690` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L690) · [Before (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L690)

```diff
-         aU = null !== (FU = tU.find((UU => "color" === UU.name))) && void 0 !== FU ? FU : tU[0];
+         Bs = null !== (xs = fs.find((ss => "color" === ss.name))) && void 0 !== xs ? xs : fs[0];
```

#### 58. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L694` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/109.js#L694) · [Before (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/109.js#L694)

```diff
-       return `{ ${aU.name}: ${pU} }`
+       return `{ ${Bs.name}: ${Ys} }`
```
