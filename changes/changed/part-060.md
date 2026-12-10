# Changed — Bundle Modifications Report (Part 060 / 148)

- **Updated at**: `2026-12-11T03:19 JST`
- **Part**: `60 / 148` (**432** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 059](part-059.md) · [Part 061 →](part-061.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/299.js` (u5xdw.1043d2f9 → b4ruis.e87503e6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/299.js` (2530 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8)

#### 220. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2388` → after: `L2385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L2385) · [Before (L2388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L2388)

```diff
-         if (15 !== nr.depthTextureFormat && 16 !== nr.depthTextureFormat && 17 !== nr.depthTextureFormat && 13 !== nr.depthTextureFormat && 14 !== nr.depthTextureFormat && 18 !== nr.depthTextureFormat) return xr.c.Error(`Depth texture ${nr.depthTextureFormat} format is not suppor … [truncated]
+         if (15 !== Df.depthTextureFormat && 16 !== Df.depthTextureFormat && 17 !== Df.depthTextureFormat && 13 !== Df.depthTextureFormat && 14 !== Df.depthTextureFormat && 18 !== Df.depthTextureFormat) return ef.c.Error(`Depth texture ${Df.depthTextureFormat} format is not suppor … [truncated]
```

#### 221. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2391` → after: `L2388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L2388) · [Before (L2391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L2391)

```diff
-       const Sr = (0, Zr.c)(Xr.format),
+       const zf = (0, nf.e)(sf.format),
```

#### 222. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2394-L2395` → after: `L2391-L2392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2391-L2392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L2391-L2392) · [Before (L2394-L2395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L2394-L2395)

```diff
-         Nr = this._getInternalFormatFromDepthTextureFormat(Xr.format, !0, Sr);
-       return Xr.is2DArray ? Vr.texImage3D(gr, 0, Nr, Xr.width, Xr.height, dr, 0, Br, Er, null) : Xr.is3D ? Vr.texImage3D(gr, 0, Nr, Xr.width, Xr.height, Rr, 0, Br, Er, null) : Vr.texImage2D(gr, 0, Nr, Xr.width, Xr.height, 0, Br, Er, null), this._bindTextureDirectly(gr, null), thi … [truncated]
+         of = this._getInternalFormatFromDepthTextureFormat(sf.format, !0, zf);
+       return sf.is2DArray ? Lf.texImage3D(df, 0, of, sf.width, sf.height, Ef, 0, Xf, uf, null) : sf.is3D ? Lf.texImage3D(df, 0, of, sf.width, sf.height, af, 0, Xf, uf, null) : Lf.texImage2D(df, 0, of, sf.width, sf.height, 0, Xf, uf, null), this._bindTextureDirectly(df, null), thi … [truncated]
```

#### 223. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2397` → after: `L2394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L2394) · [Before (L2397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L2397)

```diff
-       if (this.Wk < 2 || !rr) return 1;
+       if (this.lK < 2 || !ff) return 1;
```

#### 224. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2423` → after: `L2420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L2420) · [Before (L2423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L2423)

```diff
-       gr.texParameteri(Xr, gr.TEXTURE_MAG_FILTER, nr.mag), gr.texParameteri(Xr, gr.TEXTURE_MIN_FILTER, nr.min), gr.texParameteri(Xr, gr.TEXTURE_WRAP_S, gr.CLAMP_TO_EDGE), gr.texParameteri(Xr, gr.TEXTURE_WRAP_T, gr.CLAMP_TO_EDGE), this.Wk > 1 && (0 === mr ? (gr.texParameteri(Xr, g … [truncated]
+       df.texParameteri(sf, df.TEXTURE_MAG_FILTER, Df.mag), df.texParameteri(sf, df.TEXTURE_MIN_FILTER, Df.min), df.texParameteri(sf, df.TEXTURE_WRAP_S, df.CLAMP_TO_EDGE), df.texParameteri(sf, df.TEXTURE_WRAP_T, df.CLAMP_TO_EDGE), this.lK > 1 && (0 === bf ? (df.texParameteri(sf, d … [truncated]
```

#### 225. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2426` → after: `L2423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L2423) · [Before (L2426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L2426)

```diff
-   41269: (rr, Wr, or) => {
+   41228: (ff, tf, If) => {
```

#### 226. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2432` → after: `L2427-L2429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2427-L2429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L2427-L2429) · [Before (L2432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L2432)

```diff
-       n: () => hr
+       p: () => kf,
+       l: () => Vf,
+       t: () => jf
```

#### 227. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2528` → after: `L2525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L2525) · [Before (L2528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L2528)

```diff
-             Wr.length -= 2, Wr.push(`(${mr}${or}${rr})`)
+             tf.length -= 2, tf.push(`(${bf}${If}${ff})`)
```

#### 228. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2631-L2632` → after: `L2628-L2629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2628-L2629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L2628-L2629) · [Before (L2631-L2632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L2631-L2632)

```diff
-     var Sr = or(41263),
-       Er = or(41261);
+     var zf = If(41225),
+       uf = If(41219);
```

#### 229. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2634` → after: `L2631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L2631) · [Before (L2634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L2634)

```diff
-       Nr = /defined\s*?\[(.+?)\]/g,
+       of = /defined\s*?\[(.+?)\]/g,
```

#### 230. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2652` → after: `L2649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L2649) · [Before (L2652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L2652)

```diff
-             const or = Wr.shouldUseHighPrecisionShader; - 1 === rr.indexOf("precision highp float") ? rr = or ? "precision highp float;\n" + rr : "precision mediump float;\n" + rr : or || (rr = rr.replace("precision highp float", "precision mediump float"));
+             const If = tf.shouldUseHighPrecisionShader; - 1 === ff.indexOf("precision highp float") ? ff = If ? "precision highp float;\n" + ff : "precision mediump float;\n" + ff : If || (ff = ff.replace("precision highp float", "precision mediump float"));
```

#### 231. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2706-L2707` → after: `L2703-L2704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2703-L2704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L2703-L2704) · [Before (L2706-L2707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L2706-L2707)

```diff
-           const mr = "&&" == xr ? new Xr : new gr;
-           "string" === typeof rr && (rr = rr.replace(Nr, "defined($1)")), "string" === typeof Wr && (Wr = Wr.replace(Nr, "defined($1)")), mr.leftOperand = "string" === typeof Wr ? ar(Wr) : Wr, mr.rightOperand = "string" === typeof rr ? ar(rr) : rr, or.push(mr)
+           const bf = "&&" == ef ? new sf : new df;
+           "string" === typeof ff && (ff = ff.replace(of, "defined($1)")), "string" === typeof tf && (tf = tf.replace(of, "defined($1)")), bf.leftOperand = "string" === typeof tf ? lf(tf) : tf, bf.rightOperand = "string" === typeof ff ? lf(ff) : ff, If.push(bf)
```

#### 232. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2710` → after: `L2707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L2707) · [Before (L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L2710)

```diff
-         return "string" === typeof mr && (mr = mr.replace(Nr, "defined($1)")), "string" === typeof mr ? ar(mr) : mr
+         return "string" === typeof bf && (bf = bf.replace(of, "defined($1)")), "string" === typeof bf ? lf(bf) : bf
```

#### 233. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2742` → after: `L2739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L2739) · [Before (L2742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L2742)

```diff
-                 mr.children.push(Zr), Ar(rr, mr, Zr, or);
+                 bf.children.push(nf), Qf(ff, bf, nf, If);
```

#### 234. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2754` → after: `L2751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L2751) · [Before (L2754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L2754)

```diff
-                 mr.children.push(Zr), Ar(rr, mr, Zr, or);
+                 bf.children.push(nf), Qf(ff, bf, nf, If);
```

#### 235. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2760` → after: `L2757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L2757) · [Before (L2760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L2760)

```diff
-                 Wr.children.push(mr), mr.children.push(Zr), Ar(rr, mr, Zr, or);
+                 tf.children.push(bf), bf.children.push(nf), Qf(ff, bf, nf, If);
```

#### 236. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2789` → after: `L2786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L2786) · [Before (L2789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L2789)

```diff
-       return 0 === rr.processor?.shaderLanguage && (mr.GL_ES = "true"), mr.__VERSION__ = rr.version, mr[rr.platformName] = "true", (0, Er.j)(mr, Wr?.isNDCHalfZRange, Wr?.K4, Wr?.useExactSrgbConversions), mr
+       return 0 === ff.processor?.shaderLanguage && (bf.GL_ES = "true"), bf.__VERSION__ = ff.version, bf[ff.platformName] = "true", (0, uf.h)(bf, tf?.isNDCHalfZRange, tf?.Kx, tf?.useExactSrgbConversions), bf
```

#### 237. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2840` → after: `L2837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L2837) · [Before (L2840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L2840)

```diff
-         throw (0, Sr.j)("FileTools")
+         throw (0, zf.h)("FileTools")
```

#### 238. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2844` → after: `L2841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L2841) · [Before (L2844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L2844)

```diff
-   41319: (rr, Wr, or) => {
+   41295: (ff, tf, If) => {
```

#### 239. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2846` → after: `L2843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L2843) · [Before (L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L2846)

```diff
-       b: () => mr
+       c: () => bf
```

#### 240. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2883` → after: `L2880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L2880) · [Before (L2883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L2883)

```diff
-   41261: (rr, Wr, or) => {
+   41219: (ff, tf, If) => {
```

#### 241. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2886-L2887` → after: `L2883-L2884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2883-L2884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L2883-L2884) · [Before (L2886-L2887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L2886-L2887)

```diff
-       f: () => Vr,
-       j: () => dr,
+       g: () => Lf,
+       h: () => Ef,
```

#### 242. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2891` → after: `L2888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L2888) · [Before (L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L2891)

```diff
-     var mr = or(41263);
+     var bf = If(41225);
```

#### 243. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2900` → after: `L2897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L2897) · [Before (L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L2900)

```diff
-       if (!gr) throw (0, mr.j)("FileTools");
+       if (!df) throw (0, bf.h)("FileTools");
```

#### 244. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2918` → after: `L2915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L2915) · [Before (L2918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L2918)

```diff
-           return mr && rr.set(new Int8Array(mr)), rr
+           return bf && ff.set(new Int8Array(bf)), ff
```

#### 245. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2922` → after: `L2919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L2919) · [Before (L2922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L2922)

```diff
-           return mr && rr.set(new Uint8Array(mr)), rr
+           return bf && ff.set(new Uint8Array(bf)), ff
```

#### 246. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2926` → after: `L2923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L2923) · [Before (L2926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L2926)

```diff
-           return mr && rr.set(new Int16Array(mr)), rr
+           return bf && ff.set(new Int16Array(bf)), ff
```

#### 247. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2934` → after: `L2931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L2931) · [Before (L2934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L2934)

```diff
-           return mr && rr.set(new Uint16Array(mr)), rr
+           return bf && ff.set(new Uint16Array(bf)), ff
```

#### 248. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2938` → after: `L2935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L2935) · [Before (L2938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L2938)

```diff
-           return mr && rr.set(new Int32Array(mr)), rr
+           return bf && ff.set(new Int32Array(bf)), ff
```

#### 249. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2947` → after: `L2944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L2944) · [Before (L2947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L2947)

```diff
-           return mr && rr.set(new Uint32Array(mr)), rr
+           return bf && ff.set(new Uint32Array(bf)), ff
```

#### 250. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2951` → after: `L2948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L2948) · [Before (L2951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L2951)

```diff
-           return mr && rr.set(new Float32Array(mr)), rr
+           return bf && ff.set(new Float32Array(bf)), ff
```

#### 251. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2958` → after: `L2955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L2955) · [Before (L2958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L2958)

```diff
-   41277: (rr, Wr, or) => {
+   41242: (ff, tf, If) => {
```

#### 252. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2960` → after: `L2957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L2957) · [Before (L2960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L2960)

```diff
-       b: () => Dr
+       e: () => Uf
```

#### 253. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2962-L2967` → after: `L2959-L2964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2959-L2964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L2959-L2964) · [Before (L2962-L2967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L2962-L2967)

```diff
-     var mr = or(41203),
-       xr = or(41222),
-       Vr = or(41209),
-       Zr = or(41230),
-       dr = or(41284),
-       Rr = or(41291);
+     var bf = If(41167),
+       ef = If(41188),
+       Lf = If(41175),
+       nf = If(41192),
+       Ef = If(41251),
+       af = If(41259);
```

#### 254. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3201-L3205` → after: `L3198-L3202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3198-L3202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3198-L3202) · [Before (L3201-L3205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3201-L3205)

```diff
-     var Sr = or(41300),
-       Er = or(41263),
-       Br = or(41200),
-       Nr = or(41247),
-       Ur = or(41261);
+     var zf = If(41262),
+       uf = If(41225),
+       Xf = If(41162),
+       of = If(41208),
+       Cf = If(41219);
```

#### 255. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3214` → after: `L3211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3211) · [Before (L3214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3214)

```diff
-       if ((0, Nr.k)()) {
+       if ((0, of.i)()) {
```

#### 256. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3266` → after: `L3263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3263) · [Before (L3266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3266)

```diff
-         if (rr) return this.isNDCHalfZRange ? rr.IS_NDC_HALF_ZRANGE = "" : delete rr.IS_NDC_HALF_ZRANGE, this.K4 ? rr.USE_REVERSE_DEPTHBUFFER = "" : delete rr.USE_REVERSE_DEPTHBUFFER, void(this.useExactSrgbConversions ? rr.USE_EXACT_SRGB_CONVERSIONS = "" : delete rr.USE_EXACT_SRG … [truncated]
+         if (ff) return this.isNDCHalfZRange ? ff.IS_NDC_HALF_ZRANGE = "" : delete ff.IS_NDC_HALF_ZRANGE, this.Kx ? ff.USE_REVERSE_DEPTHBUFFER = "" : delete ff.USE_REVERSE_DEPTHBUFFER, void(this.useExactSrgbConversions ? ff.USE_EXACT_SRGB_CONVERSIONS = "" : delete ff.USE_EXACT_SRG … [truncated]
```

#### 257. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3269` → after: `L3266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3266) · [Before (L3269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3269)

```diff
-           return this.isNDCHalfZRange && (rr += "#define IS_NDC_HALF_ZRANGE"), this.K4 && (rr && (rr += "\n"), rr += "#define USE_REVERSE_DEPTHBUFFER"), this.useExactSrgbConversions && (rr && (rr += "\n"), rr += "#define USE_EXACT_SRGB_CONVERSIONS"), rr
+           return this.isNDCHalfZRange && (ff += "#define IS_NDC_HALF_ZRANGE"), this.Kx && (ff && (ff += "\n"), ff += "#define USE_REVERSE_DEPTHBUFFER"), this.useExactSrgbConversions && (ff && (ff += "\n"), ff += "#define USE_EXACT_SRGB_CONVERSIONS"), ff
```

#### 258. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3285` → after: `L3282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3282) · [Before (L3285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3285)

```diff
-         xr.b.ResetCache()
+         ef.d.ResetCache()
```

#### 259. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3291` → after: `L3288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3288) · [Before (L3291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3291)

```diff
-         Zr.c.Warn(this.name + " context successfully restored."), this.xmr.notifyObservers(this), this._contextWasLost = !1
+         nf.c.Warn(this.name + " context successfully restored."), this.Gtf.notifyObservers(this), this._contextWasLost = !1
```

#### 260. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3352` → after: `L3349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3349) · [Before (L3352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3352)

```diff
-             rr && rr(this.customAnimationFrameRequester.Umr), delete this.customAnimationFrameRequester.Umr
+             ff && ff(this.customAnimationFrameRequester.eIf), delete this.customAnimationFrameRequester.eIf
```

#### 261. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3356` → after: `L3353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3353) · [Before (L3356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3356)

```diff
-           if (this._frameHandler = 0, (0, Nr.k)()) {
+           if (this._frameHandler = 0, (0, of.i)()) {
```

#### 262. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3385` → after: `L3382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3382) · [Before (L3385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3385)

```diff
-           (this.i4 || !this.renderEvenInBackground && this._windowIsBackground) && (rr = !1), rr && (this.Xk(), this.skipFrameRender || this._renderViews() || this._renderFrame(), this.Hn())
+           (this.XM || !this.renderEvenInBackground && this._windowIsBackground) && (ff = !1), ff && (this.GK(), this.skipFrameRender || this._renderViews() || this._renderFrame(), this.gs())
```

#### 263. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3403` → after: `L3400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3400) · [Before (L3403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3403)

```diff
-         this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.Umr = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester. … [truncated]
+         this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.eIf = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester. … [truncated]
```

#### 264. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3415` → after: `L3412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3412) · [Before (L3415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3415)

```diff
-         this._depthCullingState.zOffset = this.K4 ? -rr : rr
+         this._depthCullingState.zOffset = this.Kx ? -ff : ff
```

#### 265. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3419` → after: `L3416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3416) · [Before (L3419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3419)

```diff
-         return this.K4 ? -rr : rr
+         return this.Kx ? -ff : ff
```

#### 266. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3422` → after: `L3419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3419) · [Before (L3422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3422)

```diff
-         this._depthCullingState.zOffsetUnits = this.K4 ? -rr : rr
+         this._depthCullingState.zOffsetUnits = this.Kx ? -ff : ff
```

#### 267. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3426` → after: `L3423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3423) · [Before (L3426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3426)

```diff
-         return this.K4 ? -rr : rr
+         return this.Kx ? -ff : ff
```

#### 268. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3429` → after: `L3426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3426) · [Before (L3429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3429)

```diff
-         return (0, Nr.k)() ? this._renderingCanvas && this._renderingCanvas.ownerDocument && this._renderingCanvas.ownerDocument.defaultView ? this._renderingCanvas.ownerDocument.defaultView : window : null
+         return (0, of.i)() ? this._renderingCanvas && this._renderingCanvas.ownerDocument && this._renderingCanvas.ownerDocument.defaultView ? this._renderingCanvas.ownerDocument.defaultView : window : null
```

#### 269. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3473` → after: `L3470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3470) · [Before (L3473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3473)

```diff
-           Nr = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
+           of = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
```

#### 270. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3485` → after: `L3482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3482) · [Before (L3485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3485)

```diff
-         let Cr = Nr || (ar > -1 ? rr.substring(ar).toLowerCase() : "");
+         let Bf = of || (lf > -1 ? ff.substring(lf).toLowerCase() : "");
```

#### 271. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3492` → after: `L3489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3489) · [Before (L3492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3492)

```diff
-           mr && mr.removePendingData(Qr), rr === Fr ? (fr && Qr.onLoadedObservable.remove(fr), Vr.d.UseFallbackTexture && rr !== Vr.d.FallbackTexture && this._createTextureBase(Vr.d.FallbackTexture, Wr, Qr.invertY, mr, xr, null, Rr, gr, Xr, nr, Qr), or = (or || "Unknown error") + … [truncated]
+           bf && bf.removePendingData(kf), ff === Kf ? (Yf && kf.onLoadedObservable.remove(Yf), Lf.c.UseFallbackTexture && ff !== Lf.c.FallbackTexture && this._createTextureBase(Lf.c.FallbackTexture, tf, kf.invertY, bf, ef, null, af, df, sf, Df, kf), If = (If || "Unknown error") + … [truncated]
```

#### 272. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3495` → after: `L3492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3492) · [Before (L3495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3495)

```diff
-           }), Rr && Rr(or, Sr)) : (Zr.c.Warn(`Failed to load ${rr}, falling back to ${Fr}`), this._createTextureBase(Fr, Wr, Qr.invertY, mr, xr, dr, Rr, gr, Xr, nr, Qr, Er, Nr, Ur, zr, pr))
+           }), af && af(If, zf)) : (nf.c.Warn(`Failed to load ${ff}, falling back to ${Kf}`), this._createTextureBase(Kf, tf, kf.invertY, bf, ef, Ef, af, df, sf, Df, kf, uf, of, Cf, wf, Jf))
```

#### 273. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3543` → after: `L3540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3540) · [Before (L3543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3543)

```diff
-         return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, Nr.f)() ? document : null
+         return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, of.e)() ? document : null
```

#### 274. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3598` → after: `L3595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3595) · [Before (L3598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3598)

```diff
-         this._colorWrite = !0, this._colorWriteChanged = !0, this._depthCullingState = new gr, this._stencilStateComposer = new Xr, this._stencilState = new nr, this._alphaState = new Sr.e(!1), this._alphaMode = Array(8).fill(-1), this._alphaEquation = Array(8).fill(-1), this._ac … [truncated]
+         this._colorWrite = !0, this._colorWriteChanged = !0, this._depthCullingState = new df, this._stencilStateComposer = new sf, this._stencilState = new Df, this._alphaState = new zf.b(!1), this._alphaMode = Array(8).fill(-1), this._alphaEquation = Array(8).fill(-1), this._ac … [truncated]
```

#### 275. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3605-L3606` → after: `L3602-L3603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3602-L3603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3602-L3603) · [Before (L3605-L3606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3605-L3606)

```diff
-         }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDep … [truncated]
-         const xr = (0, Nr.k)() && window.devicePixelRatio || 1,
+         }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDep … [truncated]
+         const ef = (0, of.i)() && window.devicePixelRatio || 1,
```

#### 276. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3613` → after: `L3610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3610) · [Before (L3613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3613)

```diff
-           const rr = (0, Nr.k)() && window.devicePixelRatio || 1,
+           const ff = (0, of.i)() && window.devicePixelRatio || 1,
```

#### 277. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3617` → after: `L3614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3614) · [Before (L3617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3617)

```diff
-         if ((0, Nr.k)() && (0, Nr.f)())
+         if ((0, of.i)() && (0, of.e)())
```

#### 278. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3641` → after: `L3638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3638) · [Before (L3641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3641)

```diff
-         throw (0, Er.j)("engine.rawTexture")
+         throw (0, uf.h)("engine.rawTexture")
```

#### 279. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3644` → after: `L3641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3641) · [Before (L3644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3644)

```diff
-         throw (0, Er.j)("engine.rawTexture")
+         throw (0, uf.h)("engine.rawTexture")
```

#### 280. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3647` → after: `L3644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3644) · [Before (L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3647)

```diff
-         throw (0, Er.j)("engine.rawTexture")
+         throw (0, uf.h)("engine.rawTexture")
```

#### 281. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3650` → after: `L3647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3647) · [Before (L3650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3650)

```diff
-         throw (0, Er.j)("engine.rawTexture")
+         throw (0, uf.h)("engine.rawTexture")
```

#### 282. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3658-L3659` → after: `L3655-L3656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3655-L3656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3655-L3656) · [Before (L3658-L3659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3658-L3659)

```diff
-           this.hostInformation.isMobile = -1 !== rr.indexOf("Mobile") || -1 !== rr.indexOf("Mac") && (0, Nr.f)() && "ontouchend" in document
-         }, this._checkForMobile(), (0, Nr.k)() && window.addEventListener("resize", this._checkForMobile))
+           this.hostInformation.isMobile = -1 !== ff.indexOf("Mobile") || -1 !== ff.indexOf("Mac") && (0, of.e)() && "ontouchend" in document
+         }, this._checkForMobile(), (0, of.i)() && window.addEventListener("resize", this._checkForMobile))
```

#### 283. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3704` → after: `L3701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3701) · [Before (L3704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3704)

```diff
-         if (!Ur.d.loadImage) throw (0, Er.j)("FileTools");
+         if (!Cf.d.loadImage) throw (0, uf.h)("FileTools");
```

#### 284. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3715` → after: `L3712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3712) · [Before (L3715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3715)

```diff
-         throw (0, Er.j)("FileTools")
+         throw (0, uf.h)("FileTools")
```

#### 285. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3721` → after: `L3718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3718) · [Before (L3721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3721)

```diff
-         this.releaseComputeEffects?.(), xr.b.ResetCache();
+         this.releaseComputeEffects?.(), ef.d.ResetCache();
```

#### 286. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3723-L3725` → after: `L3720-L3722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3720-L3722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3720-L3722) · [Before (L3723-L3725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3723-L3725)

```diff
-         this._boundRenderFunction = null, this.k_.notifyObservers(this), this.k_.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear(), … [truncated]
-         const rr = Vr.d.Instances.indexOf(this);
-         rr >= 0 && Vr.d.Instances.splice(rr, 1), Vr.d.Instances.length || (Vr.d.OnEnginesDisposedObservable.notifyObservers(this), Vr.d.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservabl … [truncated]
+         this._boundRenderFunction = null, this.mq.notifyObservers(this), this.mq.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear(), … [truncated]
+         const ff = Lf.c.Instances.indexOf(this);
+         ff >= 0 && Lf.c.Instances.splice(ff, 1), Lf.c.Instances.length || (Lf.c.OnEnginesDisposedObservable.notifyObservers(this), Lf.c.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservabl … [truncated]
```

#### 287. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3728` → after: `L3725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3725) · [Before (L3728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3728)

```diff
-         throw (0, Er.j)("LoadingScreen")
+         throw (0, uf.h)("LoadingScreen")
```

#### 288. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3731-L3732` → after: `L3728-L3729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3728-L3729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3728-L3729) · [Before (L3731-L3732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3731-L3732)

```diff
-         for (let or = 0; or < Vr.d.Instances.length; or++) {
-           const mr = Vr.d.Instances[or];
+         for (let If = 0; If < Lf.c.Instances.length; If++) {
+           const bf = Lf.c.Instances[If];
```

#### 289. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3742` → after: `L3739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3739) · [Before (L3742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3742)

```diff
-   41195: (rr, Wr, or) => {
+   41153: (ff, tf, If) => {
```

#### 290. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3744` → after: `L3741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3741) · [Before (L3744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3744)

```diff
-       e: () => lr
+       d: () => Of
```

#### 291. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3746-L3749` → after: `L3743-L3746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3743-L3746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3743-L3746) · [Before (L3746-L3749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3746-L3749)

```diff
-     var mr = or(41200),
-       xr = or(41209),
-       Vr = or(41214),
-       Zr = or(41291);
+     var bf = If(41162),
+       ef = If(41175),
+       Lf = If(41184),
+       nf = If(41259);
```

#### 292. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3825-L3829` → after: `L3822-L3826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3822-L3826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3822-L3826) · [Before (L3825-L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3825-L3829)

```diff
-     var gr = or(41308),
-       Xr = or(41230),
-       nr = or(41319),
-       Sr = or(41277),
-       Er = or(41247);
+     var df = If(41273),
+       sf = If(41192),
+       Df = If(41295),
+       zf = If(41242),
+       uf = If(41208);
```

#### 293. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3833` → after: `L3830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3830) · [Before (L3833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3833)

```diff
-         if (!(0, Er.f)() || !document.body) return null;
+         if (!(0, uf.e)() || !document.body) return null;
```

#### 294. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3851` → after: `L3848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3848) · [Before (L3851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3851)

```diff
-         return Nr(Zr) ? Zr : null
+         return of(nf) ? nf : null
```

#### 295. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3857` → after: `L3854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3854) · [Before (L3857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3857)

```diff
-           "undefined" !== typeof OffscreenCanvas ? Wr = new OffscreenCanvas(64, 64) : (0, Er.f)() && "function" === typeof document.createElement && (Wr = document.createElement("canvas"), Wr.width = 64, Wr.height = 64);
+           "undefined" !== typeof OffscreenCanvas ? tf = new OffscreenCanvas(64, 64) : (0, uf.e)() && "function" === typeof document.createElement && (tf = document.createElement("canvas"), tf.width = 64, tf.height = 64);
```

#### 296. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3869` → after: `L3866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3866) · [Before (L3869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3869)

```diff
-           return Nr(Zr) ? Zr : null
+           return of(nf) ? nf : null
```

#### 297. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3892` → after: `L3889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3889) · [Before (L3892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3892)

```diff
-     function Nr(rr) {
+     function of(ff) {
```

#### 298. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3904-L3905` → after: `L3901-L3902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3901-L3902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3901-L3902) · [Before (L3904-L3905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3904-L3905)

```diff
-     var zr = or(41333),
-       Dr = or(41274);
+     var wf = If(41299),
+       Uf = If(41233);
```

#### 299. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3909` → after: `L3906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3906) · [Before (L3909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3909)

```diff
-       pr || (pr = !0, Sr.b.prototype.getInputElement = function() {
+       Jf || (Jf = !0, zf.e.prototype.getInputElement = function() {
```

#### 300. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3911` → after: `L3908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3908) · [Before (L3911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3911)

```diff
-       }, Sr.b.prototype.getRenderingCanvasClientRect = function() {
+       }, zf.e.prototype.getRenderingCanvasClientRect = function() {
```

#### 301. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3913` → after: `L3910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3910) · [Before (L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3913)

```diff
-       }, Sr.b.prototype.getInputElementClientRect = function() {
+       }, zf.e.prototype.getInputElementClientRect = function() {
```

#### 302. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3915` → after: `L3912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3912) · [Before (L3915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3915)

```diff
-       }, Sr.b.prototype.getAspectRatio = function(rr) {
+       }, zf.e.prototype.getAspectRatio = function(ff) {
```

#### 303. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3919` → after: `L3916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3916) · [Before (L3919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3919)

```diff
-       }, Sr.b.prototype.getScreenAspectRatio = function() {
+       }, zf.e.prototype.getScreenAspectRatio = function() {
```

#### 304. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3921` → after: `L3918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3918) · [Before (L3921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3921)

```diff
-       }, Sr.b.prototype._verifyPointerLock = function() {
+       }, zf.e.prototype._verifyPointerLock = function() {
```

#### 305. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3925` → after: `L3922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3922) · [Before (L3925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3925)

```diff
-     var Lr = or(41342);
+     var Tf = If(41306);
```

#### 306. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3928` → after: `L3925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3925) · [Before (L3928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3928)

```diff
-         return Sr.b.NpmPackage
+         return zf.e.NpmPackage
```

#### 307. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3931` → after: `L3928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3928) · [Before (L3931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3931)

```diff
-         return Sr.b.Version
+         return zf.e.Version
```

#### 308. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3934` → after: `L3931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3931) · [Before (L3934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3934)

```diff
-         return xr.d.Instances
+         return ef.c.Instances
```

#### 309. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3937` → after: `L3934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3934) · [Before (L3937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3937)

```diff
-         return xr.d.LastCreatedEngine
+         return ef.c.LastCreatedEngine
```

#### 310. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3940` → after: `L3937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3937) · [Before (L3940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3940)

```diff
-         return xr.d.LastCreatedScene
+         return ef.c.LastCreatedScene
```

#### 311. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3943` → after: `L3940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3940) · [Before (L3943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3943)

```diff
-         return Sr.b.DefaultLoadingScreenFactory(rr)
+         return zf.e.DefaultLoadingScreenFactory(ff)
```

#### 312. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3956` → after: `L3953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3953) · [Before (L3956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3956)

```diff
-         Kr(), (0, Lr.d)(), super(rr, Wr, or, mr), this._performanceMonitor = new dr, this._drawCalls = new zr.d, rr && (this._features.supportRenderPasses = !0)
+         rf(), (0, Tf.d)(), super(ff, tf, If, bf), this._performanceMonitor = new Ef, this._drawCalls = new wf.e, ff && (this._features.supportRenderPasses = !0)
```

#### 313. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3980` → after: `L3977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3977) · [Before (L3980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3980)

```diff
-             }(Wr), !Sr.b.audioEngine && or.audioEngine && Sr.b.AudioEngineFactory && (Sr.b.audioEngine = Sr.b.AudioEngineFactory(rr.getRenderingCanvas(), rr.getAudioContext(), rr.getAudioDestination())), (0, Er.f)() && (rr._onFullscreenChange = () => {
+             }(tf), !zf.e.audioEngine && If.audioEngine && zf.e.AudioEngineFactory && (zf.e.audioEngine = zf.e.AudioEngineFactory(ff.getRenderingCanvas(), ff.getAudioContext(), ff.getAudioDestination())), (0, uf.e)() && (ff._onFullscreenChange = () => {
```

#### 314. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L3984` → after: `L3981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R3981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L3981) · [Before (L3984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L3984)

```diff
-             }, document.addEventListener("pointerlockchange", rr._onPointerLockChange, !1), document.addEventListener("webkitpointerlockchange", rr._onPointerLockChange, !1)), rr.enableOfflineSupport = void 0 !== Sr.b.OfflineProviderFactory, rr._deterministicLockstep = !!or.deter … [truncated]
+             }, document.addEventListener("pointerlockchange", ff._onPointerLockChange, !1), document.addEventListener("webkitpointerlockchange", ff._onPointerLockChange, !1)), ff.enableOfflineSupport = void 0 !== zf.e.OfflineProviderFactory, ff._deterministicLockstep = !!If.deter … [truncated]
```

#### 315. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4005` → after: `L4002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4002) · [Before (L4005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4005)

```diff
-               xr(`Error loading image ${Vr.src}`)
+               ef(`Error loading image ${Lf.src}`)
```

#### 316. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4064` → after: `L4061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4061) · [Before (L4064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4064)

```diff
-         this._measureFps(), super.Xk()
+         this._measureFps(), super.GK()
```

#### 317. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4080` → after: `L4077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4077) · [Before (L4080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4080)

```diff
-         if (mr.attachShader(Vr, Wr), mr.attachShader(Vr, or), this.Wk > 1 && xr) {
+         if (bf.attachShader(Lf, tf), bf.attachShader(Lf, If), this.lK > 1 && ef) {
```

#### 318. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4084` → after: `L4081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4081) · [Before (L4084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4084)

```diff
-         return mr.linkProgram(Vr), this.Wk > 1 && xr && this.bindTransformFeedback(null), rr.context = mr, rr.vertexShader = Wr, rr.fragmentShader = or, rr.isParallelCompiled || this._finalizePipelineContext(rr), Vr
+         return bf.linkProgram(Lf), this.lK > 1 && ef && this.bindTransformFeedback(null), ff.context = bf, ff.vertexShader = tf, ff.fragmentShader = If, ff.isParallelCompiled || this._finalizePipelineContext(ff), Lf
```

#### 319. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4129` → after: `L4126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4126) · [Before (L4129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4129)

```diff
-         const Zr = new nr.b(rr, this._gl),
+         const nf = new Df.c(ff, this._gl),
```

#### 320. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4139` → after: `L4136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4136) · [Before (L4139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4139)

```diff
-           } rr._hardwareTexture = new nr.b(Wr, this._gl), rr.isReady = !0, rr._cachedCoordinatesMode = null, rr._cachedWrapU = null, rr._cachedWrapV = null, rr._cachedWrapR = null, rr._cachedAnisotropicFilteringLevel = null;
+           } ff._hardwareTexture = new Df.c(tf, this._gl), ff.isReady = !0, ff._cachedCoordinatesMode = null, ff._cachedWrapU = null, ff._cachedWrapV = null, ff._cachedWrapR = null, ff._cachedAnisotropicFilteringLevel = null;
```

#### 321. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4167` → after: `L4164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4164) · [Before (L4167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4167)

```diff
-         if (1 === this.Wk) return void Xr.c.Error("WebGL 1 does not support texture comparison.");
+         if (1 === this.lK) return void sf.c.Error("WebGL 1 does not support texture comparison.");
```

#### 322. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4174` → after: `L4171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4171) · [Before (L4174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4174)

```diff
-         const or = new gr.c(Wr);
+         const If = new df.e(tf);
```

#### 323. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4185` → after: `L4182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4182) · [Before (L4185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4185)

```diff
-           (0, Dr.e)((() => {
+           (0, Uf.i)((() => {
```

#### 324. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4203` → after: `L4200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4200) · [Before (L4203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4203)

```diff
-             1 === xr.d.Instances.length && Sr.b.audioEngine && (Sr.b.audioEngine.dispose(), Sr.b.audioEngine = null);
+             1 === ef.c.Instances.length && zf.e.audioEngine && (zf.e.audioEngine.dispose(), zf.e.audioEngine = null);
```

#### 325. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4205` → after: `L4202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4202) · [Before (L4205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4205)

```diff
-             or && "function" === typeof or.removeEventListener && (or.removeEventListener("blur", rr._onBlur), or.removeEventListener("focus", rr._onFocus)), Wr && (Wr.removeEventListener("focus", rr._onCanvasFocus), Wr.removeEventListener("blur", rr._onCanvasBlur), Wr.removeEven … [truncated]
+             If && "function" === typeof If.removeEventListener && (If.removeEventListener("blur", ff._onBlur), If.removeEventListener("focus", ff._onFocus)), tf && (tf.removeEventListener("focus", ff._onCanvasFocus), tf.removeEventListener("blur", ff._onCanvasBlur), tf.removeEven … [truncated]
```

#### 326. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4209` → after: `L4206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4206) · [Before (L4209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4209)

```diff
-     lr.ALPHA_DISABLE = 0, lr.ALPHA_ADD = 1, lr.ALPHA_COMBINE = 2, lr.ALPHA_SUBTRACT = 3, lr.ALPHA_MULTIPLY = 4, lr.ALPHA_MAXIMIZED = 5, lr.ALPHA_ONEONE = 6, lr.ALPHA_PREMULTIPLIED = 7, lr.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, lr.ALPHA_INTERPOLATE = 9, lr.ALPHA_SCREENMODE = 10, lr.D … [truncated]
+     Of.ALPHA_DISABLE = 0, Of.ALPHA_ADD = 1, Of.ALPHA_COMBINE = 2, Of.ALPHA_SUBTRACT = 3, Of.ALPHA_MULTIPLY = 4, Of.ALPHA_MAXIMIZED = 5, Of.ALPHA_ONEONE = 6, Of.ALPHA_PREMULTIPLIED = 7, Of.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, Of.ALPHA_INTERPOLATE = 9, Of.ALPHA_SCREENMODE = 10, Of.D … [truncated]
```

#### 327. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4230` → after: `L4227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4227) · [Before (L4230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4230)

```diff
-     var Fr = or(41317);
+     var Kf = If(41290);
```

#### 328. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4253-L4254` → after: `L4250-L4251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4250-L4251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4250-L4251) · [Before (L4253-L4254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4253-L4254)

```diff
-           const Nr = this._getSamplingParameters(gr, dr);
-           return this._gl.texParameteri(Sr, this._gl.TEXTURE_MAG_FILTER, Nr.mag), this._gl.texParameteri(Sr, this._gl.TEXTURE_MIN_FILTER, Nr.min), dr && this._gl.generateMipmap(Sr), this._bindTextureDirectly(Sr, null), this._internalTexturesCache.push(Br), Br
+           const of = this._getSamplingParameters(df, Ef);
+           return this._gl.texParameteri(zf, this._gl.TEXTURE_MAG_FILTER, of.mag), this._gl.texParameteri(zf, this._gl.TEXTURE_MIN_FILTER, of.min), Ef && this._gl.generateMipmap(zf), this._bindTextureDirectly(zf, null), this._internalTexturesCache.push(Xf), Xf
```

#### 329. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4295-L4296` → after: `L4292-L4293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4292-L4293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4292-L4293) · [Before (L4295-L4296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4295-L4296)

```diff
-           Nr = Br;
-         nr.width = Br, nr.height = Nr, nr.invertY = Zr, nr._compression = Rr;
+           of = Xf;
+         Df.width = Xf, Df.height = of, Df.invertY = nf, Df._compression = af;
```

#### 330. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4330-L4334` → after: `L4327-L4340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4327-L4340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4327-L4340) · [Before (L4330-L4334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4330-L4334)

```diff
-         const Nr = (rr, Wr) => {
-             or?.removePendingData(Br), Xr && Xr(rr ? rr.status + " " + rr.statusText : "Failed to parse texture data", Wr)
-           },
-           Ur = async Wr => {
-             if (!Br._hardwareTexture) return;
+         const of = (ff, tf) => {
+           If?.removePendingData(Xf), sf && sf(ff ? ff.status + " " + ff.statusText : "Failed to parse texture data", tf)
+         }, Cf = async tf => {
+           if (!Xf._hardwareTexture) return;
+           const bf = Ef(tf);
+           if (!bf) return;
+           const nf = bf instanceof Promise ? await bf : bf,
+             sf = Xf.width;
+           if (af) {
+             const tf = this._getWebGLTextureType(Lf);
+             let If = this._getInternalFormat(ef);
+             const bf = this._getRGBABufferInternalSizedFormat(Lf);
+             let Ef = !1;
+             If === uf.RGB && (If = uf.RGBA, Ef = !0), this._bindTextureDirectly(uf.TEXTURE_CUBE_MAP, Xf, !0), this._unpackFlipY(!1);
```

#### 331. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4336-L4351` → after: `L4342-L4346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4342-L4346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4342-L4346) · [Before (L4336-L4351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4336-L4351)

```diff
-             if (!mr) return;
-             const Zr = mr instanceof Promise ? await mr : mr,
-               Xr = Br.width;
-             if (Rr) {
-               const Wr = this._getWebGLTextureType(Vr);
-               let or = this._getInternalFormat(xr);
-               const mr = this._getRGBABufferInternalSizedFormat(Vr);
-               let dr = !1;
-               or === Er.RGB && (or = Er.RGBA, dr = !0), this._bindTextureDirectly(Er.TEXTURE_CUBE_MAP, Br, !0), this._unpackFlipY(!1);
-               const gr = Rr(Zr);
-               for (let xr = 0; xr < gr.length; xr++) {
-                 const Zr = Xr >> xr;
-                 for (let Rr = 0; Rr < 6; Rr++) {
-                   let Xr = gr[xr][Rr];
-                   dr && (Xr = rr(Xr, Zr, Zr, Vr)), Er.texImage2D(Rr, xr, mr, Zr, Zr, 0, or, Wr, Xr)
-                 }
+             for (let ef = 0; ef < df.length; ef++) {
+               const nf = sf >> ef;
+               for (let af = 0; af < 6; af++) {
+                 let sf = df[ef][af];
+                 Ef && (sf = ff(sf, nf, nf, Lf)), uf.texImage2D(af, ef, bf, nf, nf, 0, If, tf, sf)
```

#### 332. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4353-L4356` → after: `L4348-L4352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4348-L4352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4348-L4352) · [Before (L4353-L4356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4353-L4356)

```diff
-               this._bindTextureDirectly(Er.TEXTURE_CUBE_MAP, null)
-             } else this.updateRawCubeTexture(Br, Zr, xr, Vr, Sr);
-             Br.isReady = !0, or?.removePendingData(Br), Br.onLoadedObservable.notifyObservers(Br), Br.onLoadedObservable.clear(), gr && gr()
-           };
+             }
+             this._bindTextureDirectly(uf.TEXTURE_CUBE_MAP, null)
+           } else this.updateRawCubeTexture(Xf, nf, ef, Lf, zf);
+           Xf.isReady = !0, If?.removePendingData(Xf), Xf.onLoadedObservable.notifyObservers(Xf), Xf.onLoadedObservable.clear(), df && df()
+         };
```

#### 333. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4359` → after: `L4355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4355) · [Before (L4359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4359)

```diff
-             Nr(void 0, rr)
+             of(void 0, ff)
```

#### 334. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4361` → after: `L4357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4357) · [Before (L4361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4361)

```diff
-         }), void 0, or?.offlineProvider, !0, Nr), Br
+         }), void 0, If?.offlineProvider, !0, of), Xf
```

#### 335. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4364` → after: `L4360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4360) · [Before (L4364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4364)

```diff
-     var Cr = or(41261);
+     var Bf = If(41219);
```

#### 336. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4393` → after: `L4389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4389) · [Before (L4393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4393)

```diff
-     }), (0, or(41352).e)();
+     }), (0, If(41319).b)();
```

#### 337. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4397` → after: `L4393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4393) · [Before (L4397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4397)

```diff
-       if (or.isCube = !0, 1 === this.Wk) return Xr.c.Error("Depth cube texture is not supported by WebGL 1."), or;
+       if (If.isCube = !0, 1 === this.lK) return sf.c.Error("Depth cube texture is not supported by WebGL 1."), If;
```

#### 338. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4422-L4423` → after: `L4418-L4419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4418-L4419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4418-L4419) · [Before (L4422-L4423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4422-L4423)

```diff
-       const Nr = this._gl;
-       return this.createCubeTextureBase(rr, Wr, or, !!mr, xr, Vr, Zr, dr, Rr, gr, nr, Sr, (rr => this._bindTextureDirectly(Nr.TEXTURE_CUBE_MAP, rr, !0)), ((rr, Wr) => {
+       const of = this._gl;
+       return this.createCubeTextureBase(ff, tf, If, !!bf, ef, Lf, nf, Ef, af, df, Df, zf, (ff => this._bindTextureDirectly(of.TEXTURE_CUBE_MAP, ff, !0)), ((ff, tf) => {
```

#### 339. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4426-L4430` → after: `L4422-L4426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4422-L4426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4422-L4426) · [Before (L4426-L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4426-L4430)

```diff
-           dr = [Nr.TEXTURE_CUBE_MAP_POSITIVE_X, Nr.TEXTURE_CUBE_MAP_POSITIVE_Y, Nr.TEXTURE_CUBE_MAP_POSITIVE_Z, Nr.TEXTURE_CUBE_MAP_NEGATIVE_X, Nr.TEXTURE_CUBE_MAP_NEGATIVE_Y, Nr.TEXTURE_CUBE_MAP_NEGATIVE_Z];
-         this._bindTextureDirectly(Nr.TEXTURE_CUBE_MAP, rr, !0), this._unpackFlipY(!1);
-         const Rr = Zr ? this._getInternalFormat(Zr, rr._useSRGBBuffer) : rr._useSRGBBuffer ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : Nr.RGBA;
-         let gr = Zr ? this._getInternalFormat(Zr) : Nr.RGBA;
-         rr._useSRGBBuffer && 1 === this.Wk && (gr = Rr);
+           Ef = [of.TEXTURE_CUBE_MAP_POSITIVE_X, of.TEXTURE_CUBE_MAP_POSITIVE_Y, of.TEXTURE_CUBE_MAP_POSITIVE_Z, of.TEXTURE_CUBE_MAP_NEGATIVE_X, of.TEXTURE_CUBE_MAP_NEGATIVE_Y, of.TEXTURE_CUBE_MAP_NEGATIVE_Z];
+         this._bindTextureDirectly(of.TEXTURE_CUBE_MAP, ff, !0), this._unpackFlipY(!1);
+         const af = nf ? this._getInternalFormat(nf, ff._useSRGBBuffer) : ff._useSRGBBuffer ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : of.RGBA;
+         let df = nf ? this._getInternalFormat(nf) : of.RGBA;
+         ff._useSRGBBuffer && 1 === this.lK && (df = af);
```

#### 340. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4434-L4436` → after: `L4430-L4432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4430-L4432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4430-L4432) · [Before (L4434-L4436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4434-L4436)

```diff
-             this._workingCanvas.width = or, this._workingCanvas.height = Vr, this._workingContext.drawImage(Wr[mr], 0, 0, Wr[mr].width, Wr[mr].height, 0, 0, or, Vr), Nr.texImage2D(dr[mr], 0, Rr, gr, Nr.UNSIGNED_BYTE, this._workingCanvas)
-           } else Nr.texImage2D(dr[mr], 0, Rr, gr, Nr.UNSIGNED_BYTE, Wr[mr]);
-         mr || Nr.generateMipmap(Nr.TEXTURE_CUBE_MAP), this._setCubeMapTextureParams(rr, !mr), rr.width = or, rr.height = Vr, rr.isReady = !0, Zr && (rr.format = Zr), rr.onLoadedObservable.notifyObservers(rr), rr.onLoadedObservable.clear(), xr && xr()
+             this._workingCanvas.width = If, this._workingCanvas.height = Lf, this._workingContext.drawImage(tf[bf], 0, 0, tf[bf].width, tf[bf].height, 0, 0, If, Lf), of.texImage2D(Ef[bf], 0, af, df, of.UNSIGNED_BYTE, this._workingCanvas)
+           } else of.texImage2D(Ef[bf], 0, af, df, of.UNSIGNED_BYTE, tf[bf]);
+         bf || of.generateMipmap(of.TEXTURE_CUBE_MAP), this._setCubeMapTextureParams(ff, !bf), ff.width = If, ff.height = Lf, ff.isReady = !0, nf && (ff.format = nf), ff.onLoadedObservable.notifyObservers(ff), ff.onLoadedObservable.clear(), ef && ef()
```

#### 341. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4445` → after: `L4441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4441) · [Before (L4445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4445)

```diff
-     or(41361);
+     If(41323);
```

#### 342. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4472-L4473` → after: `L4468-L4469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4468-L4469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4468-L4469) · [Before (L4472-L4473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4472-L4473)

```diff
-     var kr = or(41368),
-       hr = or(41405);
+     var Vf = If(41327),
+       jf = If(41360);
```

#### 343. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4485` → after: `L4481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4481) · [Before (L4485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4485)

```diff
-         if (nr ? rr.info.sphericalPolynomial && (dr._sphericalPolynomial = rr.info.sphericalPolynomial) : dr._sphericalPolynomial = dr._sphericalPolynomial ?? new kr.d, dr._source = 9, this.getCaps().textureLOD) return void(Zr && Zr(dr));
+         if (Df ? ff.info.sphericalPolynomial && (Ef._sphericalPolynomial = ff.info.sphericalPolynomial) : Ef._sphericalPolynomial = Ef._sphericalPolynomial ?? new Vf.e, Ef._source = 9, this.getCaps().textureLOD) return void(nf && nf(Ef));
```

#### 344. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4491` → after: `L4487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4487) · [Before (L4491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4491)

```diff
-         } = await or.e(332).then((() => or(53783))), Er = [];
+         } = await If.e(332).then((() => If(53768))), uf = [];
```

#### 345. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4496-L4497` → after: `L4492-L4493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4492-L4493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4492-L4493) · [Before (L4496-L4497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4496-L4497)

```diff
-             Nr = nr + (Br - nr) * Zr,
-             Ur = Math.round(Math.min(Math.max(Nr, 0), Br)),
+             of = Df + (Xf - Df) * nf,
+             Cf = Math.round(Math.min(Math.max(of, 0), Xf)),
```

#### 346. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4505` → after: `L4501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4501) · [Before (L4505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4505)

```diff
-           const Dr = new hr.b(Wr);
+           const Uf = new jf.d(tf);
```

#### 347. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4515` → after: `L4511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4511) · [Before (L4515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4515)

```diff
-       const mr = new gr.c(or);
+       const bf = new df.e(If);
```

#### 348. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4520` → after: `L4516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4516) · [Before (L4520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4520)

```diff
-       const mr = new gr.c(or);
+       const bf = new df.e(If);
```

#### 349. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4534-L4535` → after: `L4530-L4531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4530-L4531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4530-L4531) · [Before (L4534-L4535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4534-L4535)

```diff
-     Gr || (Gr = !0, Sr.b.prototype.displayLoadingUI = function() {
-       if (!(0, Er.k)()) return;
+     yf || (yf = !0, zf.e.prototype.displayLoadingUI = function() {
+       if (!(0, uf.i)()) return;
```

#### 350. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4538-L4539` → after: `L4534-L4535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4534-L4535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4534-L4535) · [Before (L4538-L4539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4538-L4539)

```diff
-     }, Sr.b.prototype.hideLoadingUI = function() {
-       if (!(0, Er.k)()) return;
+     }, zf.e.prototype.hideLoadingUI = function() {
+       if (!(0, uf.i)()) return;
```

#### 351. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4542` → after: `L4538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4538) · [Before (L4542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4542)

```diff
-     }, Object.defineProperty(Sr.b.prototype, "loadingScreen", {
+     }, Object.defineProperty(zf.e.prototype, "loadingScreen", {
```

#### 352. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4544` → after: `L4540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4540) · [Before (L4544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4544)

```diff
-         return !this._loadingScreen && this._renderingCanvas && (this._loadingScreen = Sr.b.DefaultLoadingScreenFactory(this._renderingCanvas)), this._loadingScreen
+         return !this._loadingScreen && this._renderingCanvas && (this._loadingScreen = zf.e.DefaultLoadingScreenFactory(this._renderingCanvas)), this._loadingScreen
```

#### 353. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4551` → after: `L4547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4547) · [Before (L4551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4551)

```diff
-     }), Object.defineProperty(Sr.b.prototype, "loadingUIText", {
+     }), Object.defineProperty(zf.e.prototype, "loadingUIText", {
```

#### 354. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4557` → after: `L4553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4553) · [Before (L4557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4557)

```diff
-     }), Object.defineProperty(Sr.b.prototype, "loadingUIBackgroundColor", {
+     }), Object.defineProperty(zf.e.prototype, "loadingUIBackgroundColor", {
```

#### 355. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4565` → after: `L4561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4561) · [Before (L4565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4565)

```diff
-     tr || (tr = !0, Sr.b.prototype.getInputElement = function() {
+     mf || (mf = !0, zf.e.prototype.getInputElement = function() {
```

#### 356. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4567` → after: `L4563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4563) · [Before (L4567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4567)

```diff
-     }, Sr.b.prototype.getDepthFunction = function() {
+     }, zf.e.prototype.getDepthFunction = function() {
```

#### 357. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4569` → after: `L4565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4565) · [Before (L4569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4569)

```diff
-     }, Sr.b.prototype.setDepthFunction = function(rr) {
+     }, zf.e.prototype.setDepthFunction = function(ff) {
```

#### 358. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4571` → after: `L4567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4567) · [Before (L4571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4571)

```diff
-     }, Sr.b.prototype.setDepthFunctionToGreater = function() {
+     }, zf.e.prototype.setDepthFunctionToGreater = function() {
```

#### 359. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4573` → after: `L4569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4569) · [Before (L4573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4573)

```diff
-     }, Sr.b.prototype.setDepthFunctionToGreaterOrEqual = function() {
+     }, zf.e.prototype.setDepthFunctionToGreaterOrEqual = function() {
```

#### 360. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4575` → after: `L4571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4571) · [Before (L4575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4575)

```diff
-     }, Sr.b.prototype.setDepthFunctionToLess = function() {
+     }, zf.e.prototype.setDepthFunctionToLess = function() {
```

#### 361. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4577` → after: `L4573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4573) · [Before (L4577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4577)

```diff
-     }, Sr.b.prototype.setDepthFunctionToLessOrEqual = function() {
+     }, zf.e.prototype.setDepthFunctionToLessOrEqual = function() {
```

#### 362. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4579` → after: `L4575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4575) · [Before (L4579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4579)

```diff
-     }, Sr.b.prototype.getDepthWrite = function() {
+     }, zf.e.prototype.getDepthWrite = function() {
```

#### 363. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4581` → after: `L4577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4577) · [Before (L4581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4581)

```diff
-     }, Sr.b.prototype.setDepthWrite = function(rr) {
+     }, zf.e.prototype.setDepthWrite = function(ff) {
```

#### 364. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4583` → after: `L4579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4579) · [Before (L4583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4583)

```diff
-     }, Sr.b.prototype.setAlphaConstants = function(rr, Wr, or, mr) {
+     }, zf.e.prototype.setAlphaConstants = function(ff, tf, If, bf) {
```

#### 365. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4585` → after: `L4581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4581) · [Before (L4585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4585)

```diff
-     }, Sr.b.prototype.getAlphaMode = function() {
+     }, zf.e.prototype.getAlphaMode = function() {
```

#### 366. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4588` → after: `L4584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4584) · [Before (L4588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4588)

```diff
-     }, Sr.b.prototype.getAlphaEquation = function() {
+     }, zf.e.prototype.getAlphaEquation = function() {
```

#### 367. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4593` → after: `L4589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4589) · [Before (L4593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4593)

```diff
-     er || (er = !0, Sr.b.prototype.getStencilBuffer = function() {
+     hf || (hf = !0, zf.e.prototype.getStencilBuffer = function() {
```

#### 368. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4595` → after: `L4591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4591) · [Before (L4595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4595)

```diff
-     }, Sr.b.prototype.setStencilBuffer = function(rr) {
+     }, zf.e.prototype.setStencilBuffer = function(ff) {
```

#### 369. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4597` → after: `L4593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4593) · [Before (L4597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4597)

```diff
-     }, Sr.b.prototype.getStencilMask = function() {
+     }, zf.e.prototype.getStencilMask = function() {
```

#### 370. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4599` → after: `L4595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4595) · [Before (L4599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4599)

```diff
-     }, Sr.b.prototype.setStencilMask = function(rr) {
+     }, zf.e.prototype.setStencilMask = function(ff) {
```

#### 371. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4601` → after: `L4597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4597) · [Before (L4601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4601)

```diff
-     }, Sr.b.prototype.getStencilFunction = function() {
+     }, zf.e.prototype.getStencilFunction = function() {
```

#### 372. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4603` → after: `L4599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4599) · [Before (L4603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4603)

```diff
-     }, Sr.b.prototype.getStencilBackFunction = function() {
+     }, zf.e.prototype.getStencilBackFunction = function() {
```

#### 373. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4605` → after: `L4601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4601) · [Before (L4605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4605)

```diff
-     }, Sr.b.prototype.getStencilFunctionReference = function() {
+     }, zf.e.prototype.getStencilFunctionReference = function() {
```

#### 374. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4607` → after: `L4603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4603) · [Before (L4607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4607)

```diff
-     }, Sr.b.prototype.getStencilFunctionMask = function() {
+     }, zf.e.prototype.getStencilFunctionMask = function() {
```

#### 375. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4609` → after: `L4605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4605) · [Before (L4609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4609)

```diff
-     }, Sr.b.prototype.setStencilFunction = function(rr) {
+     }, zf.e.prototype.setStencilFunction = function(ff) {
```

#### 376. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4611` → after: `L4607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4607) · [Before (L4611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4611)

```diff
-     }, Sr.b.prototype.setStencilBackFunction = function(rr) {
+     }, zf.e.prototype.setStencilBackFunction = function(ff) {
```

#### 377. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4613` → after: `L4609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4609) · [Before (L4613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4613)

```diff
-     }, Sr.b.prototype.setStencilFunctionReference = function(rr) {
+     }, zf.e.prototype.setStencilFunctionReference = function(ff) {
```

#### 378. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4615` → after: `L4611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4611) · [Before (L4615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4615)

```diff
-     }, Sr.b.prototype.setStencilFunctionMask = function(rr) {
+     }, zf.e.prototype.setStencilFunctionMask = function(ff) {
```

#### 379. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4617` → after: `L4613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4613) · [Before (L4617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4617)

```diff
-     }, Sr.b.prototype.getStencilOperationFail = function() {
+     }, zf.e.prototype.getStencilOperationFail = function() {
```

#### 380. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4619` → after: `L4615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4615) · [Before (L4619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4619)

```diff
-     }, Sr.b.prototype.getStencilBackOperationFail = function() {
+     }, zf.e.prototype.getStencilBackOperationFail = function() {
```

#### 381. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4621` → after: `L4617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4617) · [Before (L4621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4621)

```diff
-     }, Sr.b.prototype.getStencilOperationDepthFail = function() {
+     }, zf.e.prototype.getStencilOperationDepthFail = function() {
```

#### 382. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4623` → after: `L4619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4619) · [Before (L4623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4623)

```diff
-     }, Sr.b.prototype.getStencilBackOperationDepthFail = function() {
+     }, zf.e.prototype.getStencilBackOperationDepthFail = function() {
```

#### 383. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4625` → after: `L4621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4621) · [Before (L4625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4625)

```diff
-     }, Sr.b.prototype.getStencilOperationPass = function() {
+     }, zf.e.prototype.getStencilOperationPass = function() {
```

#### 384. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4627` → after: `L4623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4623) · [Before (L4627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4627)

```diff
-     }, Sr.b.prototype.getStencilBackOperationPass = function() {
+     }, zf.e.prototype.getStencilBackOperationPass = function() {
```

#### 385. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4629` → after: `L4625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4625) · [Before (L4629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4629)

```diff
-     }, Sr.b.prototype.setStencilOperationFail = function(rr) {
+     }, zf.e.prototype.setStencilOperationFail = function(ff) {
```

#### 386. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4631` → after: `L4627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4627) · [Before (L4631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4631)

```diff
-     }, Sr.b.prototype.setStencilBackOperationFail = function(rr) {
+     }, zf.e.prototype.setStencilBackOperationFail = function(ff) {
```

#### 387. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4633` → after: `L4629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4629) · [Before (L4633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4633)

```diff
-     }, Sr.b.prototype.setStencilOperationDepthFail = function(rr) {
+     }, zf.e.prototype.setStencilOperationDepthFail = function(ff) {
```

#### 388. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4635` → after: `L4631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4631) · [Before (L4635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4635)

```diff
-     }, Sr.b.prototype.setStencilBackOperationDepthFail = function(rr) {
+     }, zf.e.prototype.setStencilBackOperationDepthFail = function(ff) {
```

#### 389. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4637` → after: `L4633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4633) · [Before (L4637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4637)

```diff
-     }, Sr.b.prototype.setStencilOperationPass = function(rr) {
+     }, zf.e.prototype.setStencilOperationPass = function(ff) {
```

#### 390. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4639` → after: `L4635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4635) · [Before (L4639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4639)

```diff
-     }, Sr.b.prototype.setStencilBackOperationPass = function(rr) {
+     }, zf.e.prototype.setStencilBackOperationPass = function(ff) {
```

#### 391. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4641` → after: `L4637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4637) · [Before (L4641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4641)

```diff
-     }, Sr.b.prototype.cacheStencilState = function() {
+     }, zf.e.prototype.cacheStencilState = function() {
```

#### 392. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4643` → after: `L4639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4639) · [Before (L4643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4643)

```diff
-     }, Sr.b.prototype.restoreStencilState = function() {
+     }, zf.e.prototype.restoreStencilState = function() {
```

#### 393. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4647` → after: `L4643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4643) · [Before (L4647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4647)

```diff
-     Ir || (Ir = !0, Sr.b.prototype.createDepthStencilTexture = function(rr, Wr, or) {
+     vf || (vf = !0, zf.e.prototype.createDepthStencilTexture = function(ff, tf, If) {
```

#### 394. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4654` → after: `L4650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4650) · [Before (L4654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4654)

```diff
-     var vr = or(41459);
+     var Nf = If(41397);
```

#### 395. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4656` → after: `L4652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4652) · [Before (L4656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4656)

```diff
-     Mr || (Mr = !0, (0, vr.p)(), Sr.b.prototype._loadFileAsync = async function(rr, Wr, or) {
+     Gf || (Gf = !0, (0, Nf.v)(), zf.e.prototype._loadFileAsync = async function(ff, tf, If) {
```

#### 396. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4665` → after: `L4661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4661) · [Before (L4665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4665)

```diff
-     var Jr = or(41497);
+     var Zf = If(41425);
```

#### 397. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4667` → after: `L4663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4663) · [Before (L4667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4667)

```diff
-     qr || (qr = !0, Sr.b.GetCompatibleTextureLoader = Jr.e);
+     xf || (xf = !0, zf.e.GetCompatibleTextureLoader = Zf.e);
```

#### 398. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4677` → after: `L4673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4673) · [Before (L4677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4677)

```diff
-   41209: (rr, Wr, or) => {
+   41175: (ff, tf, If) => {
```

#### 399. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4679` → after: `L4675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4675) · [Before (L4679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4679)

```diff
-       d: () => xr
+       c: () => ef
```

#### 400. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4681` → after: `L4677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4677) · [Before (L4681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4681)

```diff
-     var mr = or(41203);
+     var bf = If(41167);
```

#### 401. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4692` → after: `L4688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4688) · [Before (L4692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4692)

```diff
-   41284: (rr, Wr, or) => {
+   41251: (ff, tf, If) => {
```

#### 402. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4694` → after: `L4690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4690) · [Before (L4694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4694)

```diff
-       d: () => mr
+       c: () => bf
```

#### 403. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4710` → after: `L4706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4706) · [Before (L4710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4710)

```diff
-   41233: (rr, Wr, or) => {
+   41197: (ff, tf, If) => {
```

#### 404. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4727` → after: `L4723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4723) · [Before (L4727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4727)

```diff
-   41255: (rr, Wr, or) => {
+   41216: (ff, tf, If) => {
```

#### 405. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4729-L4730` → after: `L4725-L4726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4725-L4726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4725-L4726) · [Before (L4729-L4730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4729-L4730)

```diff
-       e: () => Sr,
-       i: () => pr,
+       d: () => zf,
+       h: () => Jf,
```

#### 406. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4733-L4735` → after: `L4729-L4731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4729-L4731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4729-L4731) · [Before (L4733-L4735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4733-L4735)

```diff
-       o: () => Nr,
-       p: () => Dr,
-       s: () => nr,
+       n: () => of,
+       q: () => Uf,
+       t: () => Df,
```

#### 407. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4737-L4739` → after: `L4733-L4735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4733-L4735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4733-L4735) · [Before (L4737-L4739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4737-L4739)

```diff
-       w: () => Xr,
-       y: () => Rr,
-       A: () => dr
+       x: () => sf,
+       z: () => af,
+       D: () => Ef
```

#### 408. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4779` → after: `L4775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4775) · [Before (L4779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4779)

```diff
-         const xr = Wr.uor();
+         const ef = tf.Stf();
```

#### 409. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4875` → after: `L4871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4871) · [Before (L4875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4875)

```diff
-         this._cacheMatrix(rr, Wr) && (this.engine.setMatrices(this._uniforms[rr], Wr.uor()) || (this._valueCache[rr] = null))
+         this._cacheMatrix(ff, tf) && (this.engine.setMatrices(this._uniforms[ff], tf.Stf()) || (this._valueCache[ff] = null))
```

#### 410. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4924` → after: `L4920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L4920) · [Before (L4924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L4924)

```diff
-     var xr = or(41261);
+     var ef = If(41219);
```

#### 411. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5011` → after: `L5007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5007) · [Before (L5011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5011)

```diff
-     function Nr(rr, Wr, or, mr, xr, Vr, Zr, Rr, nr) {
+     function of(ff, tf, If, bf, ef, Lf, nf, af, Df) {
```

#### 412. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5015-L5016` → after: `L5011-L5012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5011-L5012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5011-L5012) · [Before (L5015-L5016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5015-L5016)

```diff
-       const Nr = dr(rr.context);
-       Er || (Er = Nr.createRawShaderProgramInjection ?? gr), Br || (Br = Nr.createShaderProgramInjection ?? Xr);
+       const of = Ef(ff.context);
+       uf || (uf = of.createRawShaderProgramInjection ?? df), Xf || (Xf = of.createShaderProgramInjection ?? sf);
```

#### 413. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5022` → after: `L5018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5018) · [Before (L5022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5022)

```diff
-       return zr((0, xr.f)(rr, or, mr), Wr, Vr, Zr)
+       return wf((0, ef.g)(ff, If, bf), tf, Lf, nf)
```

#### 414. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5031` → after: `L5027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5027) · [Before (L5031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5031)

```diff
-         throw new Error(`Something went wrong while creating a gl ${Wr} shader object. gl error=${xr}, gl isContextLost=${or.isContextLost()}, _contextWasLost=${mr}`)
+         throw new Error(`Something went wrong while creating a gl ${tf} shader object. gl error=${ef}, gl isContextLost=${If.isContextLost()}, _contextWasLost=${bf}`)
```

#### 415. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5049` → after: `L5045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5045) · [Before (L5049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5049)

```diff
-   41214: (rr, Wr, or) => {
+   41184: (ff, tf, If) => {
```

#### 416. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5053-L5058` → after: `L5049-L5054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5049-L5054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5049-L5054) · [Before (L5053-L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5053-L5058)

```diff
-     var mr = or(41222),
-       xr = or(41255),
-       Vr = or(41277),
-       Zr = or(41303),
-       dr = or(41230),
-       Rr = or(41247);
+     var bf = If(41188),
+       ef = If(41216),
+       Lf = If(41242),
+       nf = If(41268),
+       Ef = If(41192),
+       af = If(41208);
```

#### 417. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5099-L5106` → after: `L5095-L5102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5095-L5102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5095-L5102) · [Before (L5099-L5106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5099-L5106)

```diff
-     var Sr = or(41308),
-       Er = or(41317),
-       Br = or(41319),
-       Nr = or(41200),
-       Ur = or(41261),
-       zr = or(41241),
-       Dr = or(41328),
-       pr = or(41300);
+     var zf = If(41273),
+       uf = If(41290),
+       Xf = If(41295),
+       of = If(41162),
+       Cf = If(41219),
+       wf = If(41202),
+       Uf = If(41297),
+       Jf = If(41262);
```

#### 418. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5108` → after: `L5104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5104) · [Before (L5108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5108)

```diff
-     class Lr extends Vr.b {
+     class Tf extends Lf.e {
```

#### 419. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5119` → after: `L5115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5115) · [Before (L5119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5119)

```diff
-         return mr.b.ShadersRepository
+         return bf.d.ShadersRepository
```

#### 420. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5122` → after: `L5118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5118) · [Before (L5122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5122)

```diff
-         mr.b.ShadersRepository = rr
+         bf.d.ShadersRepository = ff
```

#### 421. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5125` → after: `L5121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5121) · [Before (L5125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5125)

```diff
-         return this.Wk > 1 && !this.disableUniformBuffers
+         return this.lK > 1 && !this.disableUniformBuffers
```

#### 422. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5172` → after: `L5168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5168) · [Before (L5172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5172)

```diff
-               (0, xr.y)(this._gl)
+               (0, ef.z)(this._gl)
```

#### 423. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5174` → after: `L5170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5170) · [Before (L5174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5174)

```diff
-               rr.preventDefault(), this._contextWasLost = !0, (0, xr.y)(this._gl), dr.c.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
+               ff.preventDefault(), this._contextWasLost = !0, (0, ef.z)(this._gl), Ef.c.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
```

#### 424. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5198-L5199` → after: `L5194-L5195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5194-L5195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5194-L5195) · [Before (L5198-L5199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5198-L5199)

```diff
-         this._shaderProcessor = this.Wk > 1 ? new nr : new gr;
-         const Zr = `Babylon.js v${Lr.Version}`;
+         this._shaderProcessor = this.lK > 1 ? new Df : new df;
+         const nf = `Babylon.js v${Tf.Version}`;
```

#### 425. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5201` → after: `L5197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5197) · [Before (L5201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5201)

```diff
-         const Rr = (0, xr.A)(this._gl);
+         const af = (0, ef.D)(this._gl);
```

#### 426. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5284` → after: `L5280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5280) · [Before (L5284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5284)

```diff
-         if (this._caps.blendParametersPerTarget = !!Wr, this._alphaState = new pr.e(this._caps.blendParametersPerTarget), Wr && (this._gl.blendEquationSeparateIndexed = Wr.blendEquationSeparateiOES.bind(Wr), this._gl.blendEquationIndexed = Wr.blendEquationiOES.bind(Wr), this._gl. … [truncated]
+         if (this._caps.blendParametersPerTarget = !!tf, this._alphaState = new Jf.b(this._caps.blendParametersPerTarget), tf && (this._gl.blendEquationSeparateIndexed = tf.blendEquationSeparateiOES.bind(tf), this._gl.blendEquationIndexed = tf.blendEquationiOES.bind(tf), this._gl. … [truncated]
```

#### 427. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5418` → after: `L5414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5414) · [Before (L5418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5418)

```diff
-             if (void 0 !== or && (0, Dr.i)(or)) {
+             if (void 0 !== If && (0, Uf.h)(If)) {
```

#### 428. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5420` → after: `L5416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5416) · [Before (L5420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5420)

```diff
-               void 0 !== or && (0, Dr.l)(or) ? (Lr._TempClearColorUint32[0] = 255 * rr.r, Lr._TempClearColorUint32[1] = 255 * rr.g, Lr._TempClearColorUint32[2] = 255 * rr.b, Lr._TempClearColorUint32[3] = 255 * rr.a, this._gl.clearBufferuiv(this._gl.COLOR, 0, Lr._TempClearColorUin … [truncated]
+               void 0 !== If && (0, Uf.k)(If) ? (Tf._TempClearColorUint32[0] = 255 * ff.r, Tf._TempClearColorUint32[1] = 255 * ff.g, Tf._TempClearColorUint32[2] = 255 * ff.b, Tf._TempClearColorUint32[3] = 255 * ff.a, this._gl.clearBufferuiv(this._gl.COLOR, 0, Tf._TempClearColorUin … [truncated]
```

#### 429. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5425` → after: `L5421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5421) · [Before (L5425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5425)

```diff
-         or && (this.K4 ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), Zr |= this._gl.DEPTH_BUFFER_BIT), mr && (this._gl.clearStencil(xr), Zr |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(Zr)
+         If && (this.Kx ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), nf |= this._gl.DEPTH_BUFFER_BIT), bf && (this._gl.clearStencil(ef), nf |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(nf)
```

#### 430. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5428-L5429` → after: `L5424-L5425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5424-L5425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5424-L5425) · [Before (L5428-L5429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5428-L5429)

```diff
-         if ((0, Dr.i)(or)) {
-           const or = (0, Dr.l)(mr),
+         if ((0, Uf.h)(If)) {
+           const If = (0, Uf.k)(bf),
```

#### 431. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5439` → after: `L5435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5435) · [Before (L5439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5439)

```diff
-         super.Hn(), this._badOS && this.flushFramebuffer()
+         super.gs(), this._badOS && this.flushFramebuffer()
```

#### 432. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5452` → after: `L5448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5448) · [Before (L5452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5452)

```diff
-         this._currentRenderTarget && this._resolveAndGenerateMipMapsFramebuffer(this._currentRenderTarget), this._currentRenderTarget = rr, this._integerMRTAttachmentsMask = !rr.isMulti && rr.texture && (0, Dr.i)(rr.texture.format) ? 1 : 0, this._bindUnboundFramebuffer(Rr._frameb … [truncated]
+         this._currentRenderTarget && this._resolveAndGenerateMipMapsFramebuffer(this._currentRenderTarget), this._currentRenderTarget = ff, this._integerMRTAttachmentsMask = !ff.isMulti && ff.texture && (0, Uf.h)(ff.texture.format) ? 1 : 0, this._bindUnboundFramebuffer(af._frameb … [truncated]
```

#### 433. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5521` → after: `L5517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5517) · [Before (L5521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5521)

```diff
-         const mr = new Sr.c(or);
+         const bf = new zf.e(If);
```

#### 434. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5532` → after: `L5528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5528) · [Before (L5532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5532)

```diff
-           xr = new Sr.c(mr);
+           ef = new zf.e(bf);
```

#### 435. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5719` → after: `L5715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5715) · [Before (L5719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5719)

```diff
-         Wr && Wr.program && (Wr.program.__SPECTOR_rebuildProgram = null, (0, zr.m)(Wr), this._gl && (this._currentProgram === Wr.program && this._setProgram(null), this._gl.deleteProgram(Wr.program)))
+         tf && tf.program && (tf.program.__SPECTOR_rebuildProgram = null, (0, wf.k)(tf), this._gl && (this._currentProgram === tf.program && this._setProgram(null), this._gl.deleteProgram(tf.program)))
```

#### 436. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5722` → after: `L5718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5718) · [Before (L5722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5722)

```diff
-         return (0, Ur.j)(rr, this.isNDCHalfZRange, this.K4, this.useExactSrgbConversions)
+         return (0, Cf.h)(ff, this.isNDCHalfZRange, this.Kx, this.useExactSrgbConversions)
```

#### 437. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5727-L5729` → after: `L5723-L5725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5723-L5725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5723-L5725) · [Before (L5727-L5729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5727-L5729)

```diff
-         const Er = "string" === typeof rr ? rr : rr.vertexToken || rr.vertexSource || rr.vertexElement || rr.vertex,
-           Br = "string" === typeof rr ? rr : rr.fragmentToken || rr.fragmentSource || rr.fragmentElement || rr.fragment,
-           Nr = this._getGlobalDefines(),
+         const uf = "string" === typeof ff ? ff : ff.vertexToken || ff.vertexSource || ff.vertexElement || ff.vertex,
+           Xf = "string" === typeof ff ? ff : ff.fragmentToken || ff.fragmentSource || ff.fragmentElement || ff.fragment,
+           of = this._getGlobalDefines(),
```

#### 438. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5732` → after: `L5728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5728) · [Before (L5732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5732)

```diff
-         Nr && (zr += Nr);
+         of && (wf += of);
```

#### 439. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5738-L5739` → after: `L5734-L5735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5734-L5735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5734-L5735) · [Before (L5738-L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5738-L5739)

```diff
-         this._gl && (0, xr.A)(this._gl);
-         const pr = new mr.b(rr, Wr, Ur ? this : or, Vr, this, Zr, dr, Rr, gr, Xr, Dr, Wr.shaderLanguage ?? nr, Wr.extraInitializationsAsync ?? Sr);
+         this._gl && (0, ef.D)(this._gl);
+         const Jf = new bf.d(ff, tf, Cf ? this : If, Lf, this, nf, Ef, af, df, sf, Uf, tf.shaderLanguage ?? Df, tf.extraInitializationsAsync ?? zf);
```

#### 440. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5747` → after: `L5743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5743) · [Before (L5747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5747)

```diff
-         const Zr = (0, xr.A)(this._gl);
+         const nf = (0, ef.D)(this._gl);
```

#### 441. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5752-L5753` → after: `L5748-L5749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5748-L5749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5748-L5749) · [Before (L5752-L5753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5752-L5753)

```diff
-         const dr = (0, xr.A)(this._gl);
-         return dr._contextWasLost = this._contextWasLost, dr.validateShaderPrograms = this.validateShaderPrograms, (0, xr.w)(rr, Wr, or, mr, Vr || this._gl, Zr)
+         const Ef = (0, ef.D)(this._gl);
+         return Ef._contextWasLost = this._contextWasLost, Ef.validateShaderPrograms = this.validateShaderPrograms, (0, ef.x)(ff, tf, If, bf, Lf || this._gl, nf)
```

#### 442. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5760` → after: `L5756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5756) · [Before (L5760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5760)

```diff
-           (0, xr.A)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
+           (0, ef.D)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
```

#### 443. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5762` → after: `L5758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5758) · [Before (L5762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5762)

```diff
-         const Wr = (0, xr.s)(this._gl, rr);
+         const tf = (0, ef.t)(this._gl, ff);
```

#### 444. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5771-L5772` → after: `L5767-L5768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5767-L5768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5767-L5768) · [Before (L5771-L5772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5771-L5772)

```diff
-         const Sr = (0, xr.A)(this._gl);
-         return Sr._contextWasLost = this._contextWasLost, Sr.validateShaderPrograms = this.validateShaderPrograms, Sr._createShaderProgramInjection = this._createShaderProgram.bind(this), Sr.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), Sr.createShader … [truncated]
+         const zf = (0, ef.D)(this._gl);
+         return zf._contextWasLost = this._contextWasLost, zf.validateShaderPrograms = this.validateShaderPrograms, zf._createShaderProgramInjection = this._createShaderProgram.bind(this), zf.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), zf.createShader … [truncated]
```

#### 445. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5776` → after: `L5772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5772) · [Before (L5776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5776)

```diff
-         return (0, xr.e)(rr, Wr, or, mr, Vr)
+         return (0, ef.d)(ff, tf, If, bf, Lf)
```

#### 446. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5782` → after: `L5778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5778) · [Before (L5782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5782)

```diff
-         (0, xr.i)(rr, Wr)
+         (0, ef.h)(ff, tf)
```

#### 447. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5951` → after: `L5947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5947) · [Before (L5951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5951)

```diff
-         return new Br.b(this._createTexture(), this._gl)
+         return new Xf.c(this._createTexture(), this._gl)
```

#### 448. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5964-L5966` → after: `L5960-L5962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5960-L5962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5960-L5962) · [Before (L5964-L5966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5964-L5966)

```diff
-         void 0 !== Wr && "object" === typeof Wr ? (or = !!Wr.generateMipMaps, Vr = !!Wr.createMipMaps, Zr = void 0 === Wr.type ? 0 : Wr.type, Rr = void 0 === Wr.samplingMode ? 3 : Wr.samplingMode, gr = void 0 === Wr.format ? 5 : Wr.format, Xr = void 0 !== Wr.useSRGBBuffer && Wr.u … [truncated]
-         const Ur = (0, Dr.e)(gr),
-           zr = (0, Dr.c)(gr),
+         void 0 !== tf && "object" === typeof tf ? (If = !!tf.generateMipMaps, Lf = !!tf.createMipMaps, nf = void 0 === tf.type ? 0 : tf.type, af = void 0 === tf.samplingMode ? 3 : tf.samplingMode, df = void 0 === tf.format ? 5 : tf.format, sf = void 0 !== tf.useSRGBBuffer && tf.u … [truncated]
+         const Cf = (0, Uf.g)(df),
+           wf = (0, Uf.e)(df),
```

#### 449. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5968` → after: `L5964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5964) · [Before (L5968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5968)

```diff
-           Kr = new Nr.e(this, xr),
+           rf = new of.e(this, ef),
```

#### 450. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5984` → after: `L5980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5980) · [Before (L5984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5984)

```diff
-         if (pr.texParameteri(Cr, pr.TEXTURE_MAG_FILTER, ar.mag), pr.texParameteri(Cr, pr.TEXTURE_MIN_FILTER, ar.min), pr.texParameteri(Cr, pr.TEXTURE_WRAP_S, pr.CLAMP_TO_EDGE), pr.texParameteri(Cr, pr.TEXTURE_WRAP_T, pr.CLAMP_TO_EDGE), Ur && this.Wk > 1 && (0 === Er ? (pr.texPara … [truncated]
+         if (Jf.texParameteri(Bf, Jf.TEXTURE_MAG_FILTER, lf.mag), Jf.texParameteri(Bf, Jf.TEXTURE_MIN_FILTER, lf.min), Jf.texParameteri(Bf, Jf.TEXTURE_WRAP_S, Jf.CLAMP_TO_EDGE), Jf.texParameteri(Bf, Jf.TEXTURE_WRAP_T, Jf.CLAMP_TO_EDGE), Cf && this.lK > 1 && (0 === uf ? (Jf.texPara … [truncated]
```

#### 451. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5986` → after: `L5982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5982) · [Before (L5986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5986)

```diff
-           if (rr = (0, Dr.e)(Kr.format) ? this._setupFramebufferDepthAttachments((0, Dr.c)(Kr.format), 19 !== Kr.format, Kr.width, Kr.height, nr, Kr.format, !0) : this._createRenderBuffer(Kr.width, Kr.height, nr, -1, this._getRGBABufferInternalSizedFormat(Kr.type, Kr.format, Kr._ … [truncated]
+           if (ff = (0, Uf.g)(rf.format) ? this._setupFramebufferDepthAttachments((0, Uf.e)(rf.format), 19 !== rf.format, rf.width, rf.height, Df, rf.format, !0) : this._createRenderBuffer(rf.width, rf.height, Df, -1, this._getRGBABufferInternalSizedFormat(rf.type, rf.format, rf._ … [truncated]
```

#### 452. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5994` → after: `L5990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L5990) · [Before (L5994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L5994)

```diff
-         return rr && this._caps.supportSRGBBuffers && (this.Wk > 1 || Wr)
+         return ff && this._caps.supportSRGBBuffers && (this.lK > 1 || tf)
```

#### 453. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6021` → after: `L6017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L6017) · [Before (L6021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L6021)

```diff
-             const rr = new Nr.e(this, 2);
+             const ff = new of.e(this, 2);
```

#### 454. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6031` → after: `L6027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L6027) · [Before (L6031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L6031)

```diff
-         return 1 === this.Wk ? (or = this._getInternalFormat(rr, Wr), mr = or) : (or = this._getInternalFormat(rr, !1), mr = this._getRGBABufferInternalSizedFormat(0, rr, Wr)), {
+         return 1 === this.lK ? (If = this._getInternalFormat(ff, tf), bf = If) : (If = this._getInternalFormat(ff, !1), bf = this._getRGBABufferInternalSizedFormat(0, ff, tf)), {
```

#### 455. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6191` → after: `L6187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L6187) · [Before (L6191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L6191)

```diff
-         return this.Wk > 1 ? 15 === rr ? xr = mr.DEPTH_COMPONENT16 : 16 === rr ? xr = mr.DEPTH_COMPONENT24 : 17 === rr || 13 === rr ? xr = or ? mr.DEPTH24_STENCIL8 : mr.DEPTH_COMPONENT24 : 14 === rr ? xr = mr.DEPTH_COMPONENT32F : 18 === rr && (xr = or ? mr.DEPTH32F_STENCIL8 : mr. … [truncated]
+         return this.lK > 1 ? 15 === ff ? ef = bf.DEPTH_COMPONENT16 : 16 === ff ? ef = bf.DEPTH_COMPONENT24 : 17 === ff || 13 === ff ? ef = If ? bf.DEPTH24_STENCIL8 : bf.DEPTH_COMPONENT24 : 14 === ff ? ef = bf.DEPTH_COMPONENT32F : 18 === ff && (ef = If ? bf.DEPTH32F_STENCIL8 : bf. … [truncated]
```

#### 456. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6225` → after: `L6221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L6221) · [Before (L6225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L6225)

```diff
-         this._currentProgram !== rr && ((0, xr.p)(rr, this._gl), this._currentProgram = rr)
+         this._currentProgram !== ff && ((0, ef.q)(ff, this._gl), this._currentProgram = ff)
```

#### 457. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6259` → after: `L6255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L6255) · [Before (L6259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L6259)

```diff
-         for (let rr = 0; rr < this._maxSimultaneousTextures; rr++) this._activeChannel = rr, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.Wk > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), thi … [truncated]
+         for (let ff = 0; ff < this._maxSimultaneousTextures; ff++) this._activeChannel = ff, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.lK > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), thi … [truncated]
```

#### 458. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6282` → after: `L6278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L6278) · [Before (L6282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L6282)

```diff
-         if (!Wr) return null != this._boundTexturesCache[rr] && (this._activeChannel = rr, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.Wk > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this. … [truncated]
+         if (!tf) return null != this._boundTexturesCache[ff] && (this._activeChannel = ff, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.lK > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this. … [truncated]
```

#### 459. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6334` → after: `L6330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L6330) · [Before (L6334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L6334)

```diff
-         (0, Rr.k)() && this._renderingCanvas && (this._renderingCanvas.removeEventListener("webglcontextlost", this._onContextLost), this._onContextRestored && this._renderingCanvas.removeEventListener("webglcontextrestored", this._onContextRestored)), super.dispose(), this._dumm … [truncated]
+         (0, af.i)() && this._renderingCanvas && (this._renderingCanvas.removeEventListener("webglcontextlost", this._onContextLost), this._onContextRestored && this._renderingCanvas.removeEventListener("webglcontextrestored", this._onContextRestored)), super.dispose(), this._dumm … [truncated]
```

#### 460. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6645` → after: `L6641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L6641) · [Before (L6645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L6645)

```diff
-           if (Zr.length < Xr) return dr.c.Error(`Data buffer is too small to store the read pixels (${Zr.length} should be more than ${Xr})`), Promise.resolve(Zr)
+           if (nf.length < sf) return Ef.c.Error(`Data buffer is too small to store the read pixels (${nf.length} should be more than ${sf})`), Promise.resolve(nf)
```

#### 461. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6658` → after: `L6654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L6654) · [Before (L6658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L6658)

```diff
-           const rr = Vr.b._CreateCanvas(1, 1),
+           const ff = Lf.e._CreateCanvas(1, 1),
```

#### 462. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6668` → after: `L6664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L6664) · [Before (L6668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L6668)

```diff
-           const rr = Vr.b._CreateCanvas(1, 1),
+           const ff = Lf.e._CreateCanvas(1, 1),
```

#### 463. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6741` → after: `L6737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L6737) · [Before (L6741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L6741)

```diff
-     }], Lr._ConcatenateShader = Ur.f, Lr._IsSupported = null, Lr._HasMajorPerformanceCaveat = null
+     }], Tf._ConcatenateShader = Cf.g, Tf._IsSupported = null, Tf._HasMajorPerformanceCaveat = null
```

#### 464. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6743` → after: `L6739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L6739) · [Before (L6743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L6743)

```diff
-   41586: (rr, Wr, or) => {
+   41526: (ff, tf, If) => {
```

#### 465. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6746` → after: `L6742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L6742) · [Before (L6746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L6746)

```diff
-         e: () => xr
+         d: () => ef
```

#### 466. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6754` → after: `L6750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L6750) · [Before (L6754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L6754)

```diff
-   41583: (rr, Wr, or) => {
+   41519: (ff, tf, If) => {
```

#### 467. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6757-L6758` → after: `L6753-L6754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6753-L6754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L6753-L6754) · [Before (L6757-L6758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L6757-L6758)

```diff
-       f: () => Vr,
-       g: () => xr
+       g: () => Lf,
+       k: () => ef
```

#### 468. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6779` → after: `L6775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L6775) · [Before (L6779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L6779)

```diff
-   41580: (rr, Wr, or) => {
+   41514: (ff, tf, If) => {
```

#### 469. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6782-L6783` → after: `L6778-L6779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6778-L6779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L6778-L6779) · [Before (L6782-L6783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L6782-L6783)

```diff
-       g: () => Zr,
-       h: () => dr
+       e: () => nf,
+       i: () => Ef
```

#### 470. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6785` → after: `L6781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L6781) · [Before (L6785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L6785)

```diff
-     var mr = or(41374);
+     var bf = If(41332);
```

#### 471. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6795` → after: `L6791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L6791) · [Before (L6795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L6795)

```diff
-         super(rr, Wr), this.ray = null, this.originalPickingInfo = null, this.skipOnPointerObservable = !1, this.localPosition = new mr.i(or, xr)
+         super(ff, tf), this.ray = null, this.originalPickingInfo = null, this.skipOnPointerObservable = !1, this.localPosition = new bf.m(If, ef)
```

#### 472. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6811` → after: `L6807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L6807) · [Before (L6811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L6811)

```diff
-   41660: (rr, Wr, or) => {
+   41605: (ff, tf, If) => {
```

#### 473. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6815-L6821` → after: `L6811-L6817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6811-L6817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L6811-L6817) · [Before (L6815-L6821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L6815-L6821)

```diff
-     var mr = or(41414),
-       xr = or(41421),
-       Vr = or(41374),
-       Zr = or(41457),
-       dr = or(41664),
-       Rr = or(41633),
-       gr = or(41402);
+     var bf = If(41363),
+       ef = If(41365),
+       Lf = If(41332),
+       nf = If(41393),
+       Ef = If(41607),
+       af = If(41570),
+       df = If(41357);
```

#### 474. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6824` → after: `L6820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L6820) · [Before (L6824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L6824)

```diff
-         let Wr, or, Rr = dr.e,
+         let tf, If, af = Ef.d,
```

#### 475. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6831` → after: `L6827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L6827) · [Before (L6831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L6831)

```diff
-             super(rr, or, xr), this.groundColor = (0, mr.k)(this, gr, new Zr.d(0, 0, 0)), this.direction = ((0, mr.k)(this, Xr), (0, mr.k)(this, nr, void 0)), (0, mr.k)(this, Sr), this.direction = Wr || Vr.j.Up()
+             super(ff, If, ef), this.groundColor = (0, bf.l)(this, df, new nf.e(0, 0, 0)), this.direction = ((0, bf.l)(this, sf), (0, bf.l)(this, Df, void 0)), (0, bf.l)(this, zf), this.direction = tf || Lf.o.Up()
```

#### 476. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6840` → after: `L6836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L6836) · [Before (L6840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L6840)

```diff
-             return this.direction = Vr.j.Normalize(rr.subtract(Vr.j.Zero())), this.direction
+             return this.direction = Lf.o.Normalize(ff.subtract(Lf.o.Zero())), this.direction
```

#### 477. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6846` → after: `L6842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L6842) · [Before (L6846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L6846)

```diff
-             const or = Vr.j.Normalize(this.direction);
+             const If = Lf.o.Normalize(this.direction);
```

#### 478. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6850` → after: `L6846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L6846) · [Before (L6850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L6850)

```diff
-             const or = Vr.j.Normalize(this.direction);
+             const If = Lf.o.Normalize(this.direction);
```

#### 479. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6854` → after: `L6850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L6850) · [Before (L6854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L6854)

```diff
-             return this._worldMatrix || (this._worldMatrix = Vr.b.Identity()), this._worldMatrix
+             return this._worldMatrix || (this._worldMatrix = Lf.e.Identity()), this._worldMatrix
```

#### 480. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6857` → after: `L6853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L6853) · [Before (L6857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L6857)

```diff
-             return dr.e.LIGHTTYPEID_HEMISPHERICLIGHT
+             return Ef.d.LIGHTTYPEID_HEMISPHERICLIGHT
```

#### 481. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6864` → after: `L6860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L6860) · [Before (L6864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L6864)

```diff
-           Wr = [(0, xr.i)()], or = [(0, xr.D)()], (0, mr.g)(null, null, Wr, {
+           tf = [(0, ef.l)()], If = [(0, ef.I)()], (0, bf.j)(null, null, tf, {
```

#### 482. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6877` → after: `L6873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L6873) · [Before (L6877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L6877)

```diff
-           }, gr, Xr), (0, mr.g)(null, null, or, {
+           }, df, sf), (0, bf.j)(null, null, If, {
```

#### 483. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6899` → after: `L6895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L6895) · [Before (L6899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L6899)

```diff
-     nr || (nr = !0, Rr.e.AddNodeConstructor("Light_Type_3", ((rr, Wr) => () => new Xr(rr, Vr.j.Zero(), Wr))), (0, gr.f)("BABYLON.HemisphericLight", Xr))
+     Df || (Df = !0, af.d.AddNodeConstructor("Light_Type_3", ((ff, tf) => () => new sf(ff, Lf.o.Zero(), tf))), (0, df.d)("BABYLON.HemisphericLight", sf))
```

#### 484. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6901` → after: `L6897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L6897) · [Before (L6901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L6901)

```diff
-   41664: (rr, Wr, or) => {
+   41607: (ff, tf, If) => {
```

#### 485. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6903` → after: `L6899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L6899) · [Before (L6903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L6903)

```diff
-       e: () => Sr
+       d: () => zf
```

#### 486. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6905-L6913` → after: `L6901-L6909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6901-L6909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L6901-L6909) · [Before (L6905-L6913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L6905-L6913)

```diff
-     var mr = or(41414),
-       xr = or(41421),
-       Vr = or(41374),
-       Zr = or(41457),
-       dr = or(41633),
-       Rr = or(41536),
-       gr = or(41402),
-       Xr = or(41606),
-       nr = or(41440);
+     var bf = If(41363),
+       ef = If(41365),
+       Lf = If(41332),
+       nf = If(41393),
+       Ef = If(41570),
+       af = If(41467),
+       df = If(41357),
+       sf = If(41549),
+       Df = If(41379);
```

#### 487. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6916` → after: `L6912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L6912) · [Before (L6916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L6916)

```diff
-       let or, Sr, Er, Br, Nr, Ur, zr, Dr, pr, Kr, Lr, lr, Qr, Fr = dr.e,
+       let If, zf, uf, Xf, of, Cf, wf, Uf, Jf, rf, Tf, Of, kf, Kf = Ef.d,
```

#### 488. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6958` → after: `L6954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L6954) · [Before (L6958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L6958)

```diff
-           return (0, mr.b)(this, Wr, "f")
+           return (0, bf.d)(this, tf, "f")
```

#### 489. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6961` → after: `L6957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L6957) · [Before (L6961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L6961)

```diff
-           (0, mr.e)(this, Wr, rr, "f")
+           (0, bf.g)(this, tf, ff, "f")
```

#### 490. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7006` → after: `L7002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7002) · [Before (L7006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7006)

```diff
-           super(or, xr, !1), this.diffuse = ((0, mr.k)(this, ar), (0, mr.k)(this, Cr, new Zr.d(1, 1, 1))), this.specular = ((0, mr.k)(this, Ar), (0, mr.k)(this, fr, new Zr.d(1, 1, 1))), this.falloffType = ((0, mr.k)(this, wr), (0, mr.k)(this, Or, rr.FALLOFF_DEFAULT)), this.intens … [truncated]
+           super(If, ef, !1), this.diffuse = ((0, bf.l)(this, lf), (0, bf.l)(this, Bf, new nf.e(1, 1, 1))), this.specular = ((0, bf.l)(this, Qf), (0, bf.l)(this, Yf, new nf.e(1, 1, 1))), this.falloffType = ((0, bf.l)(this, Af), (0, bf.l)(this, Sf, ff.FALLOFF_DEFAULT)), this.intens … [truncated]
```

#### 491. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7018` → after: `L7014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7014) · [Before (L7018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7018)

```diff
-             this.transferToEffect(or, Vr), this.diffuse.scaleToRef(rr, Zr.k.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", Zr.k.Color3[0], this.range, Vr), mr && (this.specular.scaleToRef(rr, Zr.k.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", Zr.k. … [truncated]
+             this.transferToEffect(If, Lf), this.diffuse.scaleToRef(ff, nf.j.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", nf.j.Color3[0], this.range, Lf), bf && (this.specular.scaleToRef(ff, nf.j.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", nf.j. … [truncated]
```

#### 492. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7036` → after: `L7032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7032) · [Before (L7036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7036)

```diff
-           super._syncParentEnabledState(), this.i4() || this._resyncMeshes()
+           super._syncParentEnabledState(), this.XM() || this._resyncMeshes()
```

#### 493. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7039` → after: `L7035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7035) · [Before (L7039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7039)

```diff
-           super.YF(rr), this._resyncMeshes()
+           super.XT(ff), this._resyncMeshes()
```

#### 494. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7049` → after: `L7045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7045) · [Before (L7049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7049)

```diff
-           return Vr.j.Zero()
+           return Lf.o.Zero()
```

#### 495. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7063` → after: `L7059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7059) · [Before (L7063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7063)

```diff
-           if (this.U_().stopAnimation(this), this._parentContainer) {
+           if (this.pW().stopAnimation(this), this._parentContainer) {
```

#### 496. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7067-L7068` → after: `L7063-L7064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7063-L7064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7063-L7064) · [Before (L7067-L7068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7067-L7068)

```diff
-           for (const or of this.U_().meshes) or._removeLightSource(this, !0);
-           this._uniformBuffer.dispose(), this.U_().removeLight(this), super.dispose(rr, Wr)
+           for (const If of this.pW().meshes) If._removeLightSource(this, !0);
+           this._uniformBuffer.dispose(), this.pW().removeLight(this), super.dispose(ff, tf)
```

#### 497. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7078` → after: `L7074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7074) · [Before (L7078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7078)

```diff
-           const mr = rr.GetConstructorFromName(this.getTypeID(), Wr, this.U_());
+           const bf = ff.GetConstructorFromName(this.getTypeID(), tf, this.pW());
```

#### 498. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7080-L7081` → after: `L7076-L7077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7076-L7077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7076-L7077) · [Before (L7080-L7081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7080-L7081)

```diff
-           const xr = nr.c.Clone(mr, this);
-           return Wr && (xr.name = Wr), or && (xr.parent = or), xr.YF(this.isEnabled()), this.onClonedObservable.notifyObservers(xr), xr
+           const ef = Df.e.Clone(bf, this);
+           return tf && (ef.name = tf), If && (ef.parent = If), ef.XT(this.isEnabled()), this.onClonedObservable.notifyObservers(ef), ef
```

#### 499. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7084` → after: `L7080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7080) · [Before (L7084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7084)

```diff
-           const rr = nr.c.Serialize(this);
+           const ff = Df.e.Serialize(this);
```

#### 500. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7093` → after: `L7089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7089) · [Before (L7093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7093)

```diff
-           return nr.c.AppendSerializedAnimations(this, rr), rr.zS = this.serializeAnimationRanges(), rr.isEnabled = this.isEnabled(), rr
+           return Df.e.AppendSerializedAnimations(this, ff), ff.zD = this.serializeAnimationRanges(), ff.isEnabled = this.isEnabled(), ff
```

#### 501. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7096` → after: `L7092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7092) · [Before (L7096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7096)

```diff
-           const mr = dr.e.Construct("Light_Type_" + rr, Wr, or);
+           const bf = Ef.d.Construct("Light_Type_" + ff, tf, If);
```

#### 502. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7103` → after: `L7099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7099) · [Before (L7103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7103)

```diff
-           const Vr = nr.c.Parse(xr, Wr, or, mr);
+           const Lf = Df.e.Parse(ef, tf, If, bf);
```

#### 503. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7107` → after: `L7103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7103) · [Before (L7107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7107)

```diff
-                 mr = (0, gr.d)("BABYLON.Animation");
+                 bf = (0, df.b)("BABYLON.Animation");
```

#### 504. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7110` → after: `L7106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7106) · [Before (L7110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7110)

```diff
-             dr.e.ParseAnimationRanges(Vr, Wr, or)
+             Ef.d.ParseAnimationRanges(Lf, tf, If)
```

#### 505. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7112` → after: `L7108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7108) · [Before (L7112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7112)

```diff
-           return Wr.autoAnimate && or.beginAnimation(Vr, Wr.autoAnimateFrom, Wr.autoAnimateTo, Wr.autoAnimateLoop, Wr.autoAnimateSpeed || 1), void 0 !== Wr.isEnabled && Vr.YF(Wr.isEnabled), Vr._onParsed(Wr, or, mr), Vr
+           return tf.autoAnimate && If.beginAnimation(Lf, tf.autoAnimateFrom, tf.autoAnimateTo, tf.autoAnimateLoop, tf.autoAnimateSpeed || 1), void 0 !== tf.isEnabled && Lf.XT(tf.isEnabled), Lf._onParsed(tf, If, bf), Lf
```

#### 506. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7149` → after: `L7145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7145) · [Before (L7149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7149)

```diff
-             for (const rr of this.U_().meshes) rr._resyncLightSource(this)
+             for (const ff of this.pW().meshes) ff._resyncLightSource(this)
```

#### 507. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7152` → after: `L7148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7148) · [Before (L7152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7152)

```diff
-           for (const rr of this.U_().meshes) - 1 !== rr.lightSources.indexOf(this) && rr._markSubMeshesAsLightDirty()
+           for (const ff of this.pW().meshes) - 1 !== ff.lightSources.indexOf(this) && ff._markSubMeshesAsLightDirty()
```

#### 508. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7155` → after: `L7151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7151) · [Before (L7155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7155)

```diff
-           this._photometricScale = this._getPhotometricScale(), this.U_().resetCachedMaterial()
+           this._photometricScale = this._getPhotometricScale(), this.pW().resetCachedMaterial()
```

#### 509. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7195-L7196` → after: `L7191-L7192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7191-L7192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7191-L7192) · [Before (L7195-L7196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7195-L7196)

```diff
-           const rr = this.U_();
-           0 != this._renderPriority && (rr.requireLightSorting = !0), this.U_().sortLightsByPriority()
+           const ff = this.pW();
+           0 != this._renderPriority && (ff.requireLightSorting = !0), this.pW().sortLightsByPriority()
```

#### 510. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7206` → after: `L7202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7202) · [Before (L7206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7206)

```diff
-         or = [(0, xr.i)()], Sr = [(0, xr.i)()], Er = [(0, xr.G)()], Br = [(0, xr.G)()], Nr = [(0, xr.G)()], Ur = [(0, xr.G)()], zr = [(0, xr.G)()], Dr = [(0, xr.G)()], pr = [(0, xr.c)("_reorderLightsInScene")], Kr = [(0, xr.G)("shadowEnabled")], Lr = [(0, xr.G)("excludeWithLayerM … [truncated]
+         If = [(0, ef.l)()], zf = [(0, ef.l)()], uf = [(0, ef.J)()], Xf = [(0, ef.J)()], of = [(0, ef.J)()], Cf = [(0, ef.J)()], wf = [(0, ef.J)()], Uf = [(0, ef.J)()], Jf = [(0, ef.d)("_reorderLightsInScene")], rf = [(0, ef.J)("shadowEnabled")], Tf = [(0, ef.J)("excludeWithLayerM … [truncated]
```

#### 511. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7216` → after: `L7212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7212) · [Before (L7216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7216)

```diff
-         }, null, ar), (0, mr.g)(rr, null, Ur, {
+         }, null, lf), (0, bf.j)(ff, null, Cf, {
```

#### 512. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7226` → after: `L7222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7222) · [Before (L7226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7226)

```diff
-         }, null, ar), (0, mr.g)(rr, null, zr, {
+         }, null, lf), (0, bf.j)(ff, null, wf, {
```

#### 513. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7236` → after: `L7232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7232) · [Before (L7236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7236)

```diff
-         }, null, ar), (0, mr.g)(rr, null, pr, {
+         }, null, lf), (0, bf.j)(ff, null, Jf, {
```

#### 514. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7249` → after: `L7245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7245) · [Before (L7249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7249)

```diff
-         }, tr, er), (0, mr.g)(null, null, or, {
+         }, mf, hf), (0, bf.j)(null, null, If, {
```

#### 515. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7262` → after: `L7258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7258) · [Before (L7262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7262)

```diff
-         }, Cr, Ar), (0, mr.g)(null, null, Sr, {
+         }, Bf, Qf), (0, bf.j)(null, null, zf, {
```

#### 516. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7275` → after: `L7271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7271) · [Before (L7275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7275)

```diff
-         }, fr, wr), (0, mr.g)(null, null, Er, {
+         }, Yf, Af), (0, bf.j)(null, null, uf, {
```

#### 517. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7288` → after: `L7284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7284) · [Before (L7288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7288)

```diff
-         }, Or, kr), (0, mr.g)(null, null, Br, {
+         }, Sf, Vf), (0, bf.j)(null, null, Xf, {
```

#### 518. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7301` → after: `L7297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7297) · [Before (L7301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7301)

```diff
-         }, hr, cr), (0, mr.g)(null, null, Dr, {
+         }, jf, Rf), (0, bf.j)(null, null, Uf, {
```

#### 519. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7314` → after: `L7310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7310) · [Before (L7314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7314)

```diff
-         }, br, Gr), (0, mr.g)(null, null, Kr, {
+         }, Pf, yf), (0, bf.j)(null, null, rf, {
```

#### 520. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7327` → after: `L7323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7323) · [Before (L7327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7327)

```diff
-         }, Ir, vr), (0, mr.g)(null, null, Lr, {
+         }, vf, Nf), (0, bf.j)(null, null, Tf, {
```

#### 521. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7340` → after: `L7336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7336) · [Before (L7340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7340)

```diff
-         }, Mr, Jr), (0, mr.g)(null, null, lr, {
+         }, Gf, Zf), (0, bf.j)(null, null, Of, {
```

#### 522. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7353` → after: `L7349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7349) · [Before (L7353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7353)

```diff
-         }, qr, Hr), (0, mr.g)(null, null, Qr, {
+         }, xf, Mf), (0, bf.j)(null, null, kf, {
```

#### 523. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7372` → after: `L7368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7368) · [Before (L7372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7372)

```diff
-       })(), rr.FALLOFF_DEFAULT = Xr.d.FALLOFF_DEFAULT, rr.FALLOFF_PHYSICAL = Xr.d.FALLOFF_PHYSICAL, rr.FALLOFF_GLTF = Xr.d.FALLOFF_GLTF, rr.FALLOFF_STANDARD = Xr.d.FALLOFF_STANDARD, rr.LIGHTMAP_DEFAULT = Xr.d.LIGHTMAP_DEFAULT, rr.LIGHTMAP_SPECULAR = Xr.d.LIGHTMAP_SPECULAR, rr.LIG … [truncated]
+       })(), ff.FALLOFF_DEFAULT = sf.c.FALLOFF_DEFAULT, ff.FALLOFF_PHYSICAL = sf.c.FALLOFF_PHYSICAL, ff.FALLOFF_GLTF = sf.c.FALLOFF_GLTF, ff.FALLOFF_STANDARD = sf.c.FALLOFF_STANDARD, ff.LIGHTMAP_DEFAULT = sf.c.LIGHTMAP_DEFAULT, ff.LIGHTMAP_SPECULAR = sf.c.LIGHTMAP_SPECULAR, ff.LIG … [truncated]
```

#### 524. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7375` → after: `L7371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7371) · [Before (L7375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7375)

```diff
-   41606: (rr, Wr, or) => {
+   41549: (ff, tf, If) => {
```

#### 525. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7377` → after: `L7373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7373) · [Before (L7377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7377)

```diff
-       d: () => mr
+       c: () => bf
```

#### 526. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7386` → after: `L7382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7382) · [Before (L7386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7386)

```diff
-   41814: (rr, Wr, or) => {
+   41763: (ff, tf, If) => {
```

#### 527. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7418` → after: `L7414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7414) · [Before (L7418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7418)

```diff
-   41497: (rr, Wr, or) => {
+   41425: (ff, tf, If) => {
```

#### 528. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7422` → after: `L7418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7418) · [Before (L7422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7422)

```diff
-     var mr = or(41230);
+     var bf = If(41192);
```

#### 529. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7428` → after: `L7424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7424) · [Before (L7428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7428)

```diff
-       })(rr) && mr.c.Warn(`Extension with the name '${rr}' already exists`), xr.set(rr, Wr)
+       })(ff) && bf.c.Warn(`Extension with the name '${ff}' already exists`), ef.set(ff, tf)
```

#### 530. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7432` → after: `L7428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7428) · [Before (L7432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7432)

```diff
-       "image/ktx" !== Wr && "image/ktx2" !== Wr || (rr = ".ktx"), xr.has(rr) || (rr.endsWith(".ies") && Vr(".ies", (async () => await or.e(335).then((() => or(53795))).then((rr => new rr._IESTextureLoader)))), rr.endsWith(".dds") && Vr(".dds", (async () => await or.e(333).then((( … [truncated]
+       "image/ktx" !== tf && "image/ktx2" !== tf || (ff = ".ktx"), ef.has(ff) || (ff.endsWith(".ies") && Lf(".ies", (async () => await If.e(335).then((() => If(53778))).then((ff => new ff._IESTextureLoader)))), ff.endsWith(".dds") && Lf(".dds", (async () => await If.e(333).then((( … [truncated]
```

#### 531. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7437` → after: `L7433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7433) · [Before (L7437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7437)

```diff
-   41405: (rr, Wr, or) => {
+   41360: (ff, tf, If) => {
```

#### 532. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7439` → after: `L7435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7435) · [Before (L7439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7439)

```diff
-       b: () => Br
+       d: () => Xf
```

#### 533. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7441-L7447` → after: `L7437-L7443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7437-L7443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7437-L7443) · [Before (L7441-L7447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7441-L7447)

```diff
-     var mr = or(41414),
-       xr = or(41421),
-       Vr = or(41203),
-       Zr = or(41374),
-       dr = or(41209),
-       Rr = or(41428),
-       gr = or(41437);
+     var bf = If(41363),
+       ef = If(41365),
+       Lf = If(41167),
+       nf = If(41332),
+       Ef = If(41175),
+       af = If(41371),
+       df = If(41373);
```

#### 534. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7489` → after: `L7485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7485) · [Before (L7489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7489)

```diff
-         this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = gr.b.Zero(), this._cachedBaseSize = gr.b.Zero(), this._initialSamplingMode = 2, this._texture = Xr. … [truncated]
+         this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = df.c.Zero(), this._cachedBaseSize = df.c.Zero(), this._initialSamplingMode = 2, this._texture = sf. … [truncated]
```

#### 535. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7522-L7523` → after: `L7518-L7519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7518-L7519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7518-L7519) · [Before (L7522-L7523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7522-L7523)

```diff
-     var nr, Sr = or(41440),
-       Er = or(41263);
+     var Df, zf = If(41379),
+       uf = If(41225);
```

#### 536. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7526` → after: `L7522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7522) · [Before (L7526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7526)

```diff
-       let Wr, or, gr, nr, Er, Br, Nr, Ur, zr, Dr, pr, Kr, Lr, lr, Qr, Fr, ar, Cr, Ar, fr, wr, Or, kr, hr, cr, br = Xr,
+       let tf, If, df, Df, uf, Xf, of, Cf, wf, Uf, Jf, rf, Tf, Of, kf, Kf, lf, Bf, Qf, Yf, Af, Sf, Vf, jf, Rf, Pf = sf,
```

#### 537. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7599` → after: `L7595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7595) · [Before (L7599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7599)

```diff
-           this._texture ? this._texture.isCube = rr : this._isCube = rr
+           this._texture ? this._texture.isCube = ff : this._isCube = ff
```

#### 538. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7624` → after: `L7620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7620) · [Before (L7624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7624)

```diff
-           this.U_()?.markAllMaterialsAsDirty(1, (rr => rr.hasTexture(this)))
+           this.pW()?.markAllMaterialsAsDirty(1, (ff => ff.hasTexture(this)))
```

#### 539. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7630` → after: `L7626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7626) · [Before (L7630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7630)

```diff
-           rr !== this.isRGBD && (this._texture && (this._texture._isRGBD = rr), this.U_()?.markAllMaterialsAsDirty(1, (rr => rr.hasTexture(this))))
+           ff !== this.isRGBD && (this._texture && (this._texture._isRGBD = ff), this.pW()?.markAllMaterialsAsDirty(1, (ff => ff.hasTexture(this))))
```

#### 540. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7669` → after: `L7665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7665) · [Before (L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7669)

```diff
-           this._onDisposeObserver && this.k_.remove(this._onDisposeObserver), this._onDisposeObserver = this.k_.add(rr)
+           this._onDisposeObserver && this.mq.remove(this._onDisposeObserver), this._onDisposeObserver = this.mq.add(ff)
```

#### 541. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7682` → after: `L7678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7678) · [Before (L7682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7682)

```diff
-           super(null), this.uniqueId = ((0, mr.k)(this, Gr), (0, mr.k)(this, tr, void 0)), this.name = ((0, mr.k)(this, er), (0, mr.k)(this, Ir, void 0)), this.displayName = ((0, mr.k)(this, vr), (0, mr.k)(this, Mr, void 0)), this.metadata = ((0, mr.k)(this, Jr), (0, mr.k)(this,  … [truncated]
+           super(null), this.uniqueId = ((0, bf.l)(this, yf), (0, bf.l)(this, mf, void 0)), this.name = ((0, bf.l)(this, hf), (0, bf.l)(this, vf, void 0)), this.displayName = ((0, bf.l)(this, Nf), (0, bf.l)(this, Gf, void 0)), this.metadata = ((0, bf.l)(this, Zf), (0, bf.l)(this,  … [truncated]
```

#### 542. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7691` → after: `L7687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7687) · [Before (L7691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7691)

```diff
-           return Zr.b.IdentityReadOnly
+           return nf.e.IdentityReadOnly
```

#### 543. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7694` → after: `L7690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7690) · [Before (L7694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7694)

```diff
-           return Zr.b.IdentityReadOnly
+           return nf.e.IdentityReadOnly
```

#### 544. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7728` → after: `L7724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7724) · [Before (L7728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7728)

```diff
-           const rr = this.U_();
+           const ff = this.pW();
```

#### 545. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7791` → after: `L7787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7787) · [Before (L7791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7791)

```diff
-           this.k_.notifyObservers(this), this.k_.clear(), this.metadata = null, super.dispose()
+           this.mq.notifyObservers(this), this.mq.clear(), this.metadata = null, super.dispose()
```

#### 546. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7796-L7797` → after: `L7792-L7793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7792-L7793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7792-L7793) · [Before (L7796-L7797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7796-L7797)

```diff
-           const Wr = Sr.c.Serialize(this);
-           return Sr.c.AppendSerializedAnimations(this, Wr), Wr
+           const tf = zf.e.Serialize(this);
+           return zf.e.AppendSerializedAnimations(this, tf), tf
```

#### 547. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7818` → after: `L7814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7814) · [Before (L7818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7818)

```diff
-         Wr = [(0, xr.G)()], or = [(0, xr.G)()], gr = [(0, xr.G)()], nr = [(0, xr.G)()], Er = [(0, xr.G)("hasAlpha")], Br = [(0, xr.G)("getAlphaFromRGB")], Nr = [(0, xr.G)()], Ur = [(0, xr.G)("coordinatesIndex")], zr = [(0, xr.G)()], Dr = [(0, xr.G)("coordinatesMode")], pr = [(0,  … [truncated]
+         tf = [(0, ef.J)()], If = [(0, ef.J)()], df = [(0, ef.J)()], Df = [(0, ef.J)()], uf = [(0, ef.J)("hasAlpha")], Xf = [(0, ef.J)("getAlphaFromRGB")], of = [(0, ef.J)()], Cf = [(0, ef.J)("coordinatesIndex")], wf = [(0, ef.J)()], Uf = [(0, ef.J)("coordinatesMode")], Jf = [(0,  … [truncated]
```

#### 548. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7828` → after: `L7824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7824) · [Before (L7828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7828)

```diff
-         }, null, Gr), (0, mr.g)(rr, null, Kr, {
+         }, null, yf), (0, bf.j)(ff, null, rf, {
```

#### 549. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7838` → after: `L7834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7834) · [Before (L7838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7838)

```diff
-         }, null, Gr), (0, mr.g)(rr, null, Qr, {
+         }, null, yf), (0, bf.j)(ff, null, kf, {
```

#### 550. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7848` → after: `L7844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7844) · [Before (L7848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7848)

```diff
-         }, null, Gr), (0, mr.g)(rr, null, Fr, {
+         }, null, yf), (0, bf.j)(ff, null, Kf, {
```

#### 551. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7858` → after: `L7854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7854) · [Before (L7858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7858)

```diff
-         }, null, Gr), (0, mr.g)(rr, null, ar, {
+         }, null, yf), (0, bf.j)(ff, null, lf, {
```

#### 552. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7868` → after: `L7864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7864) · [Before (L7868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7868)

```diff
-         }, null, Gr), (0, mr.g)(rr, null, Cr, {
+         }, null, yf), (0, bf.j)(ff, null, Bf, {
```

#### 553. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7878` → after: `L7874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7874) · [Before (L7878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7878)

```diff
-         }, null, Gr), (0, mr.g)(rr, null, wr, {
+         }, null, yf), (0, bf.j)(ff, null, Af, {
```

#### 554. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7888` → after: `L7884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7884) · [Before (L7888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7888)

```diff
-         }, null, Gr), (0, mr.g)(rr, null, Or, {
+         }, null, yf), (0, bf.j)(ff, null, Sf, {
```

#### 555. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7898` → after: `L7894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7894) · [Before (L7898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7898)

```diff
-         }, null, Gr), (0, mr.g)(rr, null, kr, {
+         }, null, yf), (0, bf.j)(ff, null, Vf, {
```

#### 556. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7908` → after: `L7904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7904) · [Before (L7908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7908)

```diff
-         }, null, Gr), (0, mr.g)(rr, null, hr, {
+         }, null, yf), (0, bf.j)(ff, null, jf, {
```

#### 557. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7918` → after: `L7914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7914) · [Before (L7918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7918)

```diff
-         }, null, Gr), (0, mr.g)(null, null, Wr, {
+         }, null, yf), (0, bf.j)(null, null, tf, {
```

#### 558. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7931` → after: `L7927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7927) · [Before (L7931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7931)

```diff
-         }, tr, er), (0, mr.g)(null, null, or, {
+         }, mf, hf), (0, bf.j)(null, null, If, {
```

#### 559. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7944` → after: `L7940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7940) · [Before (L7944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7944)

```diff
-         }, Ir, vr), (0, mr.g)(null, null, gr, {
+         }, vf, Nf), (0, bf.j)(null, null, df, {
```

#### 560. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7957` → after: `L7953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7953) · [Before (L7957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7957)

```diff
-         }, Mr, Jr), (0, mr.g)(null, null, nr, {
+         }, Gf, Zf), (0, bf.j)(null, null, Df, {
```

#### 561. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7970` → after: `L7966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7966) · [Before (L7970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7970)

```diff
-         }, qr, Hr), (0, mr.g)(null, null, Er, {
+         }, xf, Mf), (0, bf.j)(null, null, uf, {
```

#### 562. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7983` → after: `L7979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7979) · [Before (L7983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7983)

```diff
-         }, ur, Tr), (0, mr.g)(null, null, Br, {
+         }, Wf, qf), (0, bf.j)(null, null, Xf, {
```

#### 563. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7996` → after: `L7992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L7992) · [Before (L7996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L7996)

```diff
-         }, Yr, sr), (0, mr.g)(null, null, Nr, {
+         }, gf, pf), (0, bf.j)(null, null, of, {
```

#### 564. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8009` → after: `L8005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8005) · [Before (L8009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8009)

```diff
-         }, yr, ir), (0, mr.g)(null, null, Ur, {
+         }, Ff, Hf), (0, bf.j)(null, null, Cf, {
```

#### 565. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8022` → after: `L8018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8018) · [Before (L8022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8022)

```diff
-         }, Pr, jr), (0, mr.g)(null, null, zr, {
+         }, ft, tt), (0, bf.j)(null, null, wf, {
```

#### 566. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8035` → after: `L8031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8031) · [Before (L8035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8035)

```diff
-         }, rW, WW), (0, mr.g)(null, null, Dr, {
+         }, It, bt), (0, bf.j)(null, null, Uf, {
```

#### 567. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8048` → after: `L8044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8044) · [Before (L8048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8048)

```diff
-         }, oW, mW), (0, mr.g)(null, null, Lr, {
+         }, et, Lt), (0, bf.j)(null, null, Tf, {
```

#### 568. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8061` → after: `L8057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8057) · [Before (L8061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8061)

```diff
-         }, xW, VW), (0, mr.g)(null, null, lr, {
+         }, nt, Et), (0, bf.j)(null, null, Of, {
```

#### 569. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8074` → after: `L8070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8070) · [Before (L8074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8074)

```diff
-         }, ZW, dW), (0, mr.g)(null, null, Ar, {
+         }, dt, ct), (0, bf.j)(null, null, Qf, {
```

#### 570. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8087` → after: `L8083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8083) · [Before (L8087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8087)

```diff
-         }, RW, gW), (0, mr.g)(null, null, fr, {
+         }, st, Dt), (0, bf.j)(null, null, Yf, {
```

#### 571. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8100` → after: `L8096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8096) · [Before (L8100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8100)

```diff
-         }, XW, nW), (0, mr.g)(null, null, cr, {
+         }, zt, ut), (0, bf.j)(null, null, Rf, {
```

#### 572. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8121` → after: `L8117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8117) · [Before (L8121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8121)

```diff
-     (nr = Br.prototype).forceSphericalPolynomialsRecompute ?? (nr.forceSphericalPolynomialsRecompute = (0, Er.f)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(Br.prototype, "sphericalPolynomial") || Object.defineProperty(Br.prototype, "sph … [truncated]
+     (Df = Xf.prototype).forceSphericalPolynomialsRecompute ?? (Df.forceSphericalPolynomialsRecompute = (0, uf.f)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(Xf.prototype, "sphericalPolynomial") || Object.defineProperty(Xf.prototype, "sph … [truncated]
```

#### 573. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8123` → after: `L8119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8119) · [Before (L8123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8123)

```diff
-   41200: (rr, Wr, or) => {
+   41162: (ff, tf, If) => {
```

#### 574. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8127` → after: `L8123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8123) · [Before (L8127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8127)

```diff
-     var mr, xr = or(41203);
+     var bf, ef = If(41167);
```

#### 575. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8281` → after: `L8277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8277) · [Before (L8281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8281)

```diff
-   41328: (rr, Wr, or) => {
+   41297: (ff, tf, If) => {
```

#### 576. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8300-L8301` → after: `L8295-L8297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8295-L8297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8295-L8297) · [Before (L8300-L8301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8300-L8301)

```diff
-       i: () => xr,
-       l: () => Vr
+       g: () => bf,
+       h: () => ef,
+       k: () => Lf
```

#### 577. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8304` → after: `L8300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8300) · [Before (L8304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8304)

```diff
-   41740: (rr, Wr, or) => {
+   41679: (ff, tf, If) => {
```

#### 578. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8306` → after: `L8302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8302) · [Before (L8306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8306)

```diff
-       d: () => Vr,
+       c: () => Lf,
```

#### 579. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8308` → after: `L8304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8304) · [Before (L8308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8308)

```diff
-       h: () => dr,
+       i: () => Ef,
```

#### 580. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8311-L8312` → after: `L8307-L8308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8307-L8308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8307-L8308) · [Before (L8311-L8312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8311-L8312)

```diff
-     var mr = or(41555),
-       xr = or(41374);
+     var bf = If(41495),
+       ef = If(41332);
```

#### 581. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8346-L8347` → after: `L8342-L8343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8342-L8343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8342-L8343) · [Before (L8346-L8347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8346-L8347)

```diff
-         const Vr = mr.b.U_()?.floatingOriginOffset || xr.j.ZeroReadOnly;
-         rr.setFloat4(Wr, or.normal.x, or.normal.y, or.normal.z, or.d + xr.j.Dot(or.normal, Vr))
+         const Lf = bf.e.pW()?.floatingOriginOffset || ef.o.ZeroReadOnly;
+         ff.setFloat4(tf, If.normal.x, If.normal.y, If.normal.z, If.d + ef.o.Dot(If.normal, Lf))
```

#### 582. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8351` → after: `L8347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8347) · [Before (L8351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8351)

```diff
-   41531: (rr, Wr, or) => {
+   41460: (ff, tf, If) => {
```

#### 583. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8356` → after: `L8352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8352) · [Before (L8356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8356)

```diff
-       e: () => mr
+       d: () => bf
```

#### 584. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8359` → after: `L8355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8355) · [Before (L8359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8359)

```diff
-   41303: (rr, Wr, or) => {
+   41268: (ff, tf, If) => {
```

#### 585. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8367` → after: `L8363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8363) · [Before (L8367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8367)

```diff
-   41724: (rr, Wr, or) => {
+   41670: (ff, tf, If) => {
```

#### 586. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8369` → after: `L8365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8365) · [Before (L8369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8369)

```diff
-       d: () => xr
+       c: () => ef
```

#### 587. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8371` → after: `L8367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8367) · [Before (L8371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8371)

```diff
-     var mr = or(41274);
+     var bf = If(41233);
```

#### 588. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8388-L8389` → after: `L8384-L8385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8384-L8385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8384-L8385) · [Before (L8388-L8389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8388-L8389)

```diff
-           rr ? Wr.dispose() : mr.c.SetImmediate((() => {
-             Wr.pD().onEndFrameObservable.addOnce((() => {
+           ff ? tf.dispose() : bf.e.SetImmediate((() => {
+             tf.mC().onEndFrameObservable.addOnce((() => {
```

#### 589. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8398` → after: `L8394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8394) · [Before (L8398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8398)

```diff
-   41241: (rr, Wr, or) => {
+   41202: (ff, tf, If) => {
```

#### 590. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8400` → after: `L8396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8396) · [Before (L8400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8400)

```diff
-       d: () => nr,
+       e: () => Df,
```

#### 591. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8402-L8403` → after: `L8398-L8399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8398-L8399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8398-L8399) · [Before (L8402-L8403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8402-L8403)

```diff
-       j: () => gr,
-       m: () => Xr
+       h: () => df,
+       k: () => sf
```

#### 592. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8405-L8410` → after: `L8401-L8406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8401-L8406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8401-L8406) · [Before (L8405-L8410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8405-L8410)

```diff
-     var mr = or(41247),
-       xr = or(41255),
-       Vr = or(41233),
-       Zr = or(41230),
-       dr = or(41269),
-       Rr = or(41261);
+     var bf = If(41208),
+       ef = If(41216),
+       Lf = If(41197),
+       nf = If(41192),
+       Ef = If(41228),
+       af = If(41219);
```

#### 593. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8413` → after: `L8409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8409) · [Before (L8413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8413)

```diff
-       return (0, xr.A)(Wr).cachedPipelines[rr]
+       return (0, ef.D)(tf).cachedPipelines[ff]
```

#### 594. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8420` → after: `L8416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8416) · [Before (L8420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8420)

```diff
-         const rr = (0, xr.A)(or),
+         const ff = (0, ef.D)(If),
```

#### 595. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8428-L8429` → after: `L8424-L8425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8424-L8425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8424-L8425) · [Before (L8428-L8429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8428-L8429)

```diff
-       const nr = (0, mr.k)() ? Zr?.getHostDocument() : null;
-       gr = "string" === typeof Wr ? Wr : "string" === typeof Wr.vertexSource ? "source:" + Wr.vertexSource : "string" === typeof Wr.vertexElement ? nr?.getElementById(Wr.vertexElement) || Wr.vertexElement : Wr.vertex || Wr, Xr = "string" === typeof Wr ? Wr : "string" === typeof W … [truncated]
+       const Df = (0, bf.i)() ? nf?.getHostDocument() : null;
+       df = "string" === typeof tf ? tf : "string" === typeof tf.vertexSource ? "source:" + tf.vertexSource : "string" === typeof tf.vertexElement ? Df?.getElementById(tf.vertexElement) || tf.vertexElement : tf.vertex || tf, sf = "string" === typeof tf ? tf : "string" === typeof t … [truncated]
```

#### 596. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8434-L8435` → after: `L8430-L8431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8430-L8431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8430-L8431) · [Before (L8434-L8435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8434-L8435)

```diff
-             (0, dr.e)(rr), (0, dr.k)(mr, rr, ((mr, Xr) => {
-               Rr && (Rr._vertexSourceCodeBeforeMigration = Xr), or && (mr = or("vertex", mr)), rr.isFragment = !0, (0, dr.k)(gr, rr, ((Zr, gr) => {
+             (0, Ef.i)(ff), (0, Ef.p)(bf, ff, ((bf, sf) => {
+               af && (af._vertexSourceCodeBeforeMigration = sf), If && (bf = If("vertex", bf)), ff.isFragment = !0, (0, Ef.p)(df, ff, ((nf, df) => {
```

#### 597. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8437` → after: `L8433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8433) · [Before (L8437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8437)

```diff
-                 const Xr = (0, dr.d)(mr, Zr, rr);
+                 const sf = (0, Ef.e)(bf, nf, ff);
```

#### 598. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8465` → after: `L8461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8461) · [Before (L8465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8465)

```diff
-         return void xr((0, mr.d)(rr))
+         return void ef((0, bf.c)(ff))
```

#### 599. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8475` → after: `L8471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8471) · [Before (L8475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8475)

```diff
-       if (Xr = "." === rr[0] || "/" === rr[0] || rr.indexOf("http") > -1 ? rr : Vr.b.GetShadersRepository(Zr) + rr, !(dr = dr || Rr.l)) throw new Error("loadFileInjection is not defined");
+       if (sf = "." === ff[0] || "/" === ff[0] || ff.indexOf("http") > -1 ? ff : Lf.b.GetShadersRepository(nf) + ff, !(Ef = Ef || af.l)) throw new Error("loadFileInjection is not defined");
```

#### 600. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8480` → after: `L8476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8476) · [Before (L8480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8480)

```diff
-         const Vr = rr.context ? (0, xr.A)(rr.context) : null;
+         const Lf = ff.context ? (0, ef.D)(ff.context) : null;
```

#### 601. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8493` → after: `L8489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8489) · [Before (L8493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8493)

```diff
-   41222: (rr, Wr, or) => {
+   41188: (ff, tf, If) => {
```

#### 602. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8495` → after: `L8491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8491) · [Before (L8495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8495)

```diff
-       b: () => Rr
+       d: () => af
```

#### 603. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8497-L8501` → after: `L8493-L8497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8493-L8497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8493-L8497) · [Before (L8497-L8501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8497-L8501)

```diff
-     var mr = or(41203),
-       xr = or(41230),
-       Vr = or(41233),
-       Zr = or(41241),
-       dr = or(41274);
+     var bf = If(41167),
+       ef = If(41192),
+       Lf = If(41197),
+       nf = If(41202),
+       Ef = If(41233);
```

#### 604. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8528` → after: `L8524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8524) · [Before (L8528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8528)

```diff
-           Nr = arguments.length > 12 ? arguments[12] : void 0;
+           of = arguments.length > 12 ? arguments[12] : void 0;
```

#### 605. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8538` → after: `L8534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8534) · [Before (L8538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8538)

```diff
-           this._processFinalCode = rr.processFinalCode ?? null, this._processCodeAfterIncludes = rr.processCodeAfterIncludes ?? void 0, Nr = rr.extraInitializationsAsync, zr = rr.existingPipelineContext
+           this._processFinalCode = ff.processFinalCode ?? null, this._processCodeAfterIncludes = ff.processCodeAfterIncludes ?? void 0, of = ff.extraInitializationsAsync, wf = ff.existingPipelineContext
```

#### 606. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8540` → after: `L8536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8536) · [Before (L8540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8540)

```diff
-         "WEBGL2" === this._engine.shaderPlatformName && (zr = (0, Zr.j)(Ur, this._engine._gl) ?? zr), this._attributeLocationByName = {}, this.uniqueId = Rr._UniqueIdSeed++, zr ? (this._pipelineContext = zr, this._pipelineContext.setEngine(this._engine), this._onRenderingStateCom … [truncated]
+         "WEBGL2" === this._engine.shaderPlatformName && (wf = (0, nf.h)(Cf, this._engine._gl) ?? wf), this._attributeLocationByName = {}, this.uniqueId = af._UniqueIdSeed++, wf ? (this._pipelineContext = wf, this._pipelineContext.setEngine(this._engine), this._onRenderingStateCom … [truncated]
```

#### 607. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8542-L8543` → after: `L8538-L8539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8538-L8539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8538-L8539) · [Before (L8542-L8543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8542-L8543)

```diff
-             or = new Error(`Effect async shader preparation failed for "${String(this.name)}": ${Wr}`);
-           rr && "string" === typeof rr.stack && (or.stack = `${or.message}\nCaused by: ${rr.stack}`), this._processCompilationErrors(or)
+             If = new Error(`Effect async shader preparation failed for "${String(this.name)}": ${tf}`);
+           ff && "string" === typeof ff.stack && (If.stack = `${If.message}\nCaused by: ${ff.stack}`), this._processCompilationErrors(If)
```

#### 608. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8545` → after: `L8541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8541) · [Before (L8545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8545)

```diff
-           this._onReleaseEffectsObserver = null, this.i4 || this.dispose(!0)
+           this._onReleaseEffectsObserver = null, this.XM || this.dispose(!0)
```

#### 609. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8567` → after: `L8563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8563) · [Before (L8567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8567)

```diff
-           K4: this._engine.K4,
+           Kx: this._engine.Kx,
```

#### 610. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8570` → after: `L8566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8566) · [Before (L8570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8570)

```diff
-         (0, Zr.d)(xr, this.name, this._processFinalCode, ((rr, or) => {
+         (0, nf.e)(ef, this.name, this._processFinalCode, ((ff, If) => {
```

#### 611. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8585` → after: `L8581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8581) · [Before (L8585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8585)

```diff
-         return !!this._engine.i4 || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
+         return !!this._engine.XM || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
```

#### 612. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8640` → after: `L8636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8636) · [Before (L8640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8640)

```diff
-         (0, dr.e)((() => this._isReadyInternal() || this._isDisposed), (() => {}), (Wr => {
+         (0, Ef.i)((() => this._isReadyInternal() || this._isDisposed), (() => {}), (tf => {
```

#### 613. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8673` → after: `L8669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8669) · [Before (L8673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8673)

```diff
-             K4: this._engine.K4,
+             Kx: this._engine.Kx,
```

#### 614. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8686` → after: `L8682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8682) · [Before (L8686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8686)

```diff
-           const rr = this.pD().scenes;
+           const ff = this.mC().scenes;
```

#### 615. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8711` → after: `L8707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8707) · [Before (L8711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8711)

```diff
-             existingPipelineContext: rr ? Wr : null,
+             existingPipelineContext: ff ? tf : null,
```

#### 616. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8738` → after: `L8734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8734) · [Before (L8738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8738)

```diff
-             mr.length >= Wr && (xr = `Offending line [${Wr}] in ${or?"fragment":"vertex"} code: ${mr[Wr-1]}`)
+             bf.length >= tf && (ef = `Offending line [${tf}] in ${If?"fragment":"vertex"} code: ${bf[tf-1]}`)
```

#### 617. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8748` → after: `L8744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8744) · [Before (L8748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8748)

```diff
-         if (xr.c.Error("Unable to compile effect:"), xr.c.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), xr.c.Error(`Attributes: ${or.join(" ")}`), xr.c.Error("Defines:\n" + this.defines), Rr.LogShaderCodeOnCompilationError) {
+         if (ef.c.Error("Unable to compile effect:"), ef.c.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), ef.c.Error(`Attributes: ${If.join(" ")}`), ef.c.Error("Defines:\n" + this.defines), af.LogShaderCodeOnCompilationError) {
```

#### 618. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8920` → after: `L8916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8916) · [Before (L8920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8920)

```diff
-         this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, Zr.m)(this._pipelineContext), this._engine._r … [truncated]
+         this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, nf.k)(this._pipelineContext), this._engine._r … [truncated]
```

#### 619. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8924` → after: `L8920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8920) · [Before (L8924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8924)

```diff
-         Wr && (Vr.b.GetShadersStore(mr)[`${rr}PixelShader`] = Wr), or && (Vr.b.GetShadersStore(mr)[`${rr}VertexShader`] = or)
+         tf && (Lf.b.GetShadersStore(bf)[`${ff}PixelShader`] = tf), If && (Lf.b.GetShadersStore(bf)[`${ff}VertexShader`] = If)
```

#### 620. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8932` → after: `L8928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8928) · [Before (L8932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8932)

```diff
-   41759: (rr, Wr, or) => {
+   41697: (ff, tf, If) => {
```

#### 621. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8955` → after: `L8951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8951) · [Before (L8955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8955)

```diff
-           const or = this._mesh.U_();
+           const If = this._mesh.pW();
```

#### 622. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8961-L8962` → after: `L8957-L8958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8957-L8958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8957-L8958) · [Before (L8961-L8962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8961-L8962)

```diff
-                 else if (mr.Xw)
-                 for (const rr of mr.Xw) {
+                 else if (bf.sK)
+                 for (const ff of bf.sK) {
```

#### 623. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8980` → after: `L8976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8976) · [Before (L8980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8980)

```diff
-   41555: (rr, Wr, or) => {
+   41495: (ff, tf, If) => {
```

#### 624. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8982-L8984` → after: `L8978-L8980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8978-L8980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8978-L8980) · [Before (L8982-L8984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8982-L8984)

```diff
-       b: () => Xr,
-       d: () => Qr,
-       f: () => lr
+       e: () => sf,
+       f: () => kf,
+       j: () => Of
```

#### 625. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8986-L8992` → after: `L8982-L8988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8982-L8988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8982-L8988) · [Before (L8986-L8992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8986-L8992)

```diff
-     var mr = or(41222),
-       xr = or(41374),
-       Vr = or(41399),
-       Zr = or(41536);
-     const dr = new xr.b,
-       Rr = new xr.b,
-       gr = new xr.b,
+     var bf = If(41188),
+       ef = If(41332),
+       Lf = If(41355),
+       nf = If(41467);
+     const Ef = new ef.e,
+       af = new ef.e,
+       df = new ef.e,
```

#### 626. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8994` → after: `L8990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8990) · [Before (L8994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8994)

```diff
-         U_: () => {},
+         pW: () => {},
```

#### 627. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8999-L9000` → after: `L8995-L8996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8995-L8996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L8995-L8996) · [Before (L8999-L9000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L8999-L9000)

```diff
-       const mr = or.uor(),
-         xr = Wr.uor();
+       const bf = If.Stf(),
+         ef = tf.Stf();
```

#### 628. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9006` → after: `L9002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9002) · [Before (L9006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9006)

```diff
-       return (0, Vr.f)(Wr, Rr), nr(rr, Rr, gr), (0, Vr.f)(gr, or), or
+       return (0, Lf.j)(tf, af), Df(ff, af, df), (0, Lf.j)(df, If), If
```

#### 629. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9011-L9012` → after: `L9007-L9008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9007-L9008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9007-L9008) · [Before (L9011-L9012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9011-L9012)

```diff
-       const mr = or.uor(),
-         xr = Wr.uor();
+       const bf = If.Stf(),
+         ef = tf.Stf();
```

#### 630. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9018` → after: `L9014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9014) · [Before (L9018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9018)

```diff
-       return (0, Vr.n)(Er(rr, Wr, mr), or, mr), mr
+       return (0, Lf.o)(uf(ff, tf, bf), If, bf), bf
```

#### 631. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9021-L9022` → after: `L9017-L9018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9017-L9018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9017-L9018) · [Before (L9021-L9022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9021-L9022)

```diff
-     function Nr(rr, Wr, or, mr) {
-       return (0, Vr.f)(or, Rr), (0, Vr.n)(Wr, Rr, gr), nr(rr, gr, Rr), Er(rr, or, gr), (0, Vr.n)(Rr, gr, mr), mr
+     function of(ff, tf, If, bf) {
+       return (0, Lf.j)(If, af), (0, Lf.o)(tf, af, df), Df(ff, df, af), uf(ff, If, df), (0, Lf.o)(af, df, bf), bf
```

#### 632. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9026` → after: `L9022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9022) · [Before (L9026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9026)

```diff
-       return (0, Vr.f)(or, Rr), (0, Vr.n)(Wr, Rr, gr), nr(rr, gr, Rr), Br(rr, mr, xr, gr), (0, Vr.n)(Rr, gr, Zr), Zr
+       return (0, Lf.j)(If, af), (0, Lf.o)(tf, af, df), Df(ff, df, af), Xf(ff, bf, ef, df), (0, Lf.o)(af, df, nf), nf
```

#### 633. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9030` → after: `L9026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9026) · [Before (L9030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9030)

```diff
-       const or = Xr.U_();
+       const If = sf.pW();
```

#### 634. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9040` → after: `L9036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9036) · [Before (L9040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9040)

```diff
-           return Nr(mr, Wr, or.getViewMatrix(), dr);
+           return of(bf, tf, If.getViewMatrix(), Ef);
```

#### 635. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9050` → after: `L9046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9046) · [Before (L9050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9050)

```diff
-             if (xr.startsWith("u_worldview")) return Nr(mr, Wr, or.getViewMatrix(), dr);
+             if (ef.startsWith("u_worldview")) return of(bf, tf, If.getViewMatrix(), Ef);
```

#### 636. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9057-L9058` → after: `L9053-L9054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9053-L9054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9053-L9054) · [Before (L9057-L9058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9057-L9058)

```diff
-     const Dr = Zr.c,
-       pr = mr.b,
+     const Uf = nf.d,
+       Jf = bf.d,
```

#### 637. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9060` → after: `L9056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9056) · [Before (L9060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9060)

```diff
-       Lr = mr.b.prototype.setMatrix;
+       Tf = bf.d.prototype.setMatrix;
```

#### 638. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9063` → after: `L9059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9059) · [Before (L9063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9063)

```diff
-       mr.b.prototype.setMatrix = Lr, pr._setMatrixOverride = void 0, Dr.prototype._updateMatrixForUniform = Kr, Dr.prototype._updateMatrixForUniformOverride = void 0
+       bf.d.prototype.setMatrix = Tf, Jf._setMatrixOverride = void 0, Uf.prototype._updateMatrixForUniform = rf, Uf.prototype._updateMatrixForUniformOverride = void 0
```

#### 639. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9074` → after: `L9070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9070) · [Before (L9074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9074)

```diff
-   41674: (rr, Wr, or) => {
+   41618: (ff, tf, If) => {
```

#### 640. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9077` → after: `L9073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9073) · [Before (L9077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9077)

```diff
-       g: () => xr
+       f: () => ef
```

#### 641. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9079` → after: `L9075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9075) · [Before (L9079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9079)

```diff
-     var mr = or(41681);
+     var bf = If(41626);
```

#### 642. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9088` → after: `L9084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9084) · [Before (L9088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9088)

```diff
-     class Vr extends mr.c {
+     class Lf extends bf.d {
```

#### 643. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9094` → after: `L9090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9090) · [Before (L9094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9094)

```diff
-   41533: (rr, Wr, or) => {
+   41462: (ff, tf, If) => {
```

#### 644. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9097` → after: `L9093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9093) · [Before (L9097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9097)

```diff
-       e: () => xr
+       d: () => ef
```

#### 645. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9099` → after: `L9095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9095) · [Before (L9099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9099)

```diff
-     var mr = or(41531);
+     var bf = If(41460);
```

#### 646. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9102` → after: `L9098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9098) · [Before (L9102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9102)

```diff
-       Wr.WHITEBALANCE && rr.push("whiteBalanceMatrix"), Wr.EXPOSURE && rr.push("exposureLinear"), Wr.CONTRAST && rr.push("contrast"), Wr.COLORGRADING && rr.push("colorTransformSettings"), (Wr.VIGNETTE || Wr.DITHER) && rr.push("vInverseScreenSize"), Wr.VIGNETTE && (rr.push("vignet … [truncated]
+       tf.WHITEBALANCE && ff.push("whiteBalanceMatrix"), tf.EXPOSURE && ff.push("exposureLinear"), tf.CONTRAST && ff.push("contrast"), tf.COLORGRADING && ff.push("colorTransformSettings"), (tf.VIGNETTE || tf.DITHER) && ff.push("vInverseScreenSize"), tf.VIGNETTE && (ff.push("vignet … [truncated]
```

#### 647. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9109` → after: `L9105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9105) · [Before (L9109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9109)

```diff
-   41529: (rr, Wr, or) => {
+   41457: (ff, tf, If) => {
```

#### 648. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9111-L9112` → after: `L9107-L9108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9107-L9108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9107-L9108) · [Before (L9111-L9112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9111-L9112)

```diff
-       e: () => fr,
-       i: () => kr
+       d: () => Yf,
+       f: () => Vf
```

#### 649. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9114-L9119` → after: `L9110-L9115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9110-L9115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9110-L9115) · [Before (L9114-L9119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9114-L9119)

```diff
-     var mr = or(41414),
-       xr = or(41421),
-       Vr = or(41203),
-       Zr = or(41457),
-       dr = or(41396),
-       Rr = or(41374);
+     var bf = If(41363),
+       ef = If(41365),
+       Lf = If(41167),
+       nf = If(41393),
+       Ef = If(41350),
+       af = If(41332);
```

#### 650. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9157-L9158` → after: `L9153-L9154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9153-L9154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9153-L9154) · [Before (L9157-L9158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9157-L9158)

```diff
-       const or = Number.isNaN(rr) ? Xr : Math.max(rr, Xr),
-         mr = (0, dr.d)(1e6 / or, gr[0][0], gr[gr.length - 1][0]);
+       const If = Number.isNaN(ff) ? sf : Math.max(ff, sf),
+         bf = (0, Ef.b)(1e6 / If, df[0][0], df[df.length - 1][0]);
```

#### 651. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9163` → after: `L9159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9159) · [Before (L9163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9163)

```diff
-         gr[rr][0] <= mr ? xr = rr : Vr = rr
+         df[ff][0] <= bf ? ef = ff : Lf = ff
```
