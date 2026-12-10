# Changed — Bundle Modifications Report (Part 138 / 148)

- **Updated at**: `2026-12-11T03:19 JST`
- **Part**: `138 / 148` (**383** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 137](part-137.md) · [Part 139 →](part-139.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmPlay.js` (u5xdw.1043d2f9 → b4ruis.e87503e6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmPlay.js` (1095 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f)

#### 173. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2185` → after: `L2183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2183) · [Before (L2185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2185)

```diff
-       return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Wr.id, Wr.En];
+       return null === (tf = ff) || "object" !== typeof tf ? tf : [tf.id, tf.Us];
```

#### 174. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2189-L2190` → after: `L2187-L2188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2187-L2188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2187-L2188) · [Before (L2189-L2190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2189-L2190)

```diff
-     function Nr(rr) {
-       return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Wr.po, Zr(Wr.Ko), Wr.Qo, Zr(Wr.Co), Wr.Oo, Wr.ko, Wr.CX, Zr(Wr.AX), Zr(Wr.fX)];
+     function of(ff) {
+       return null === (tf = ff) || "object" !== typeof tf ? tf : [tf.JI, nf(tf.rI), tf.TI, nf(tf.KI), tf.YI, tf.AI, tf.lc, nf(tf.Bc), nf(tf.Qc)];
```

#### 175. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2195` → after: `L2193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2193) · [Before (L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2195)

```diff
-       return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Vr(Wr.cX, gr), Wr.bX];
+       return null === (tf = ff) || "object" !== typeof tf ? tf : [Lf(tf.jc, df), tf.Rc];
```

#### 176. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2200` → after: `L2198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2198) · [Before (L2200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2200)

```diff
-       return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Vr(Wr.PX, (rr => Zr(rr))), Zr(Wr.jX), Wr.rn];
+       return null === (tf = ff) || "object" !== typeof tf ? tf : [Lf(tf.Is, (ff => nf(ff))), nf(tf.bs), tf.es];
```

#### 177. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2205` → after: `L2203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2203) · [Before (L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2205)

```diff
-       return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Vr(Wr.Ug, gr), Zr(Wr.zg), Zr(Wr.Dg), Wr.pg];
+       return null === (tf = ff) || "object" !== typeof tf ? tf : [Lf(tf.zd, df), nf(tf.ud), nf(tf.Xd), tf.od];
```

#### 178. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2210` → after: `L2208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2208) · [Before (L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2210)

```diff
-       return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.OV), Zr(Wr.kV)];
+       return null === (tf = ff) || "object" !== typeof tf ? tf : [nf(tf.JL), nf(tf.rL)];
```

#### 179. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2215` → after: `L2213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2213) · [Before (L2215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2215)

```diff
-       return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.BX)];
+       return null === (tf = ff) || "object" !== typeof tf ? tf : [nf(tf.uc)];
```

#### 180. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2224` → after: `L2222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2222) · [Before (L2224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2224)

```diff
-       return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.NX), Zr(Wr.UX), Zr(Wr.policy), Zr(Wr.eR), Vr(Wr.zX, (rr => Zr(rr)))];
+       return null === (tf = ff) || "object" !== typeof tf ? tf : [nf(tf.Xc), nf(tf.oc), nf(tf.policy), nf(tf.Sa), Lf(tf.Cc, (ff => nf(ff)))];
```

#### 181. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2237` → after: `L2235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2235) · [Before (L2237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2237)

```diff
-       return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.aX)];
+       return null === (tf = ff) || "object" !== typeof tf ? tf : [nf(tf.Kc)];
```

#### 182. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2246` → after: `L2244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2244) · [Before (L2246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2246)

```diff
-       return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.Bn), Zr(Wr.Nn)];
+       return null === (tf = ff) || "object" !== typeof tf ? tf : [nf(tf.rs), nf(tf.Ts)];
```

#### 183. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2263` → after: `L2261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2261) · [Before (L2263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2263)

```diff
-       return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.iX)];
+       return null === (tf = ff) || "object" !== typeof tf ? tf : [nf(tf.Hc)];
```

#### 184. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2268` → after: `L2266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2266) · [Before (L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2268)

```diff
-       return (Xr ??= (0, mr.i)().map((rr => rr.name)), Xr).map((Wr => {
+       return (sf ??= (0, bf.d)().map((ff => ff.name)), sf).map((tf => {
```

#### 185. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2279` → after: `L2277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2277) · [Before (L2279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2279)

```diff
-       return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.QX), Zr(Wr.FX)];
+       return null === (tf = ff) || "object" !== typeof tf ? tf : [nf(tf.Oc), nf(tf.kc)];
```

#### 186. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2284` → after: `L2282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2282) · [Before (L2284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2284)

```diff
-       return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Wr.DX, Wr.pX, Wr.KX];
+       return null === (tf = ff) || "object" !== typeof tf ? tf : [tf.wc, tf.Uc, tf.Jc];
```

#### 187. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2288` → after: `L2286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2286) · [Before (L2288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2288)

```diff
-   7224: (rr, Wr, or) => {
+   7190: (ff, tf, If) => {
```

#### 188. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2291` → after: `L2289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2289) · [Before (L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2291)

```diff
-       e: () => dr
+       d: () => Ef
```

#### 189. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2293-L2294` → after: `L2291-L2292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2291-L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2291-L2292) · [Before (L2293-L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2293-L2294)

```diff
-     var mr = or(2670),
-       xr = or(7232);
+     var bf = If(2759),
+       ef = If(7192);
```

#### 190. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2299` → after: `L2297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2297) · [Before (L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2299)

```diff
-         pack: rr.metaData.id === mr.d ? null : rr
+         pack: ff.metaData.id === bf.b ? null : ff
```

#### 191. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2304` → after: `L2302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2302) · [Before (L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2304)

```diff
-       return !(null === Vr || !(0, xr.c)(Vr.pack, rr)) && (Vr = null, !0)
+       return !(null === Lf || !(0, ef.i)(Lf.pack, ff)) && (Lf = null, !0)
```

#### 192. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2307` → after: `L2305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2305) · [Before (L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2307)

```diff
-   39603: (rr, Wr, or) => {
+   39622: (ff, tf, If) => {
```

#### 193. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2318` → after: `L2316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2316) · [Before (L2318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2318)

```diff
-   37181: (rr, Wr, or) => {
+   37188: (ff, tf, If) => {
```

#### 194. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2320-L2321` → after: `L2318-L2319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2318-L2319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2318-L2319) · [Before (L2320-L2321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2320-L2321)

```diff
-       b: () => xr,
-       f: () => mr
+       c: () => ef,
+       d: () => bf
```

#### 195. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2326` → after: `L2324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2324) · [Before (L2326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2326)

```diff
-   42053: (rr, Wr, or) => {
+   42024: (ff, tf, If) => {
```

#### 196. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2337-L2354` → after: `L2335-L2352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2335-L2352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2335-L2352) · [Before (L2337-L2354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2337-L2354)

```diff
-     var mr = or(860),
-       xr = or(1374),
-       Vr = or(684),
-       Zr = or(42058),
-       dr = or(2321),
-       Rr = or(25),
-       gr = or(6544),
-       Xr = or(1574),
-       nr = or(2067),
-       Sr = or(1587),
-       Er = or(37577),
-       Br = or(1443),
-       Nr = or(11572),
-       Ur = or(852),
-       zr = or(1452),
-       Dr = or(5289),
- ... (2 more removed lines; see GitHub link above)
+     var bf = If(876),
+       ef = If(1425),
+       Lf = If(723),
+       nf = If(42026),
+       Ef = If(2412),
+       af = If(28),
+       df = If(6554),
+       sf = If(1622),
+       Df = If(2121),
+       zf = If(1628),
+       uf = If(37548),
+       Xf = If(1490),
+       of = If(11541),
+       Cf = If(861),
+       wf = If(1494),
+       Uf = If(5256),
+ ... (2 more added lines; see GitHub link above)
```

#### 197. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2373` → after: `L2371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2371) · [Before (L2373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2373)

```diff
-       return null !== (Wr = Ur.c.find((rr => rr === or))) && void 0 !== Wr ? Wr : "other"
+       return null !== (tf = Cf.e.find((ff => ff === If))) && void 0 !== tf ? tf : "other"
```

#### 198. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2391` → after: `L2389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2389) · [Before (L2391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2391)

```diff
-         loadMs: Math.round(Math.max(0, (null !== (Wr = lr) && void 0 !== Wr ? Wr : or) - or)),
+         loadMs: Math.round(Math.max(0, (null !== (tf = Of) && void 0 !== tf ? tf : If) - If)),
```

#### 199. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2396` → after: `L2394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2394) · [Before (L2396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2396)

```diff
-         deviceMemory: (0, Dr.g)()
+         deviceMemory: (0, Uf.m)()
```

#### 200. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2405` → after: `L2403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2403) · [Before (L2405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2405)

```diff
-       null !== lr && null !== Cr && (0, Br.J)("wasm_loaded", lr, `${Cr}:${(0,Dr.g)()}`)
+       null !== Of && null !== Bf && (0, Xf.D)("wasm_loaded", Of, `${Bf}:${(0,Uf.m)()}`)
```

#### 201. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2409` → after: `L2407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2407) · [Before (L2409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2409)

```diff
-         pr.d.markAdmissionAwaited()
+         Jf.e.markAdmissionAwaited()
```

#### 202. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2412` → after: `L2410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2410) · [Before (L2412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2412)

```diff
-         pr.d.markJoinAdEnded()
+         Jf.e.markJoinAdEnded()
```

#### 203. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2415` → after: `L2413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2413) · [Before (L2415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2415)

```diff
-         pr.d.markAdmitted()
+         Jf.e.markAdmitted()
```

#### 204. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2418-L2431` → after: `L2416-L2429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2416-L2429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2416-L2429) · [Before (L2418-L2431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2418-L2431)

```diff
-     var vr = or(42062),
-       Mr = or(412),
-       Jr = or(773),
-       qr = or(37);
-     var Hr = or(40251),
-       ur = or(1793),
-       Tr = or(42070),
-       Yr = or(11519),
-       sr = or(8699),
-       yr = or(40936),
-       ir = or(6985),
-       Pr = or(39879),
-       jr = or(41977),
-       rW = or(41926);
+     var Nf = If(42028),
+       Gf = If(440),
+       Zf = If(799),
+       xf = If(36);
+     var Mf = If(40265),
+       Wf = If(1827),
+       qf = If(42033),
+       gf = If(11489),
+       pf = If(8601),
+       Ff = If(40924),
+       Hf = If(6953),
+       ft = If(39900),
+       tt = If(41945),
+       It = If(41884);
```

#### 205. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2560` → after: `L2558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2558) · [Before (L2560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2560)

```diff
-         ...jr.e[rr]
+         ...tt.b[ff]
```

#### 206. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2573` → after: `L2571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2571) · [Before (L2573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2573)

```diff
-       return null !== (rr = null === (Wr = (0, Pr.i)()) || void 0 === Wr ? void 0 : Wr.localDeaths()) && void 0 !== rr ? rr : null
+       return null !== (ff = null === (tf = (0, ft.i)()) || void 0 === tf ? void 0 : tf.localDeaths()) && void 0 !== ff ? ff : null
```

#### 207. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2580` → after: `L2578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2578) · [Before (L2580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2580)

```diff
-           return (0, ir.E)((() => {
+           return (0, Hf.t)((() => {
```

#### 208. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2607-L2608` → after: `L2605-L2606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2605-L2606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2605-L2606) · [Before (L2607-L2608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2607-L2608)

```diff
-             null === (Wr = (0, Pr.i)()) || void 0 === Wr || Wr.send(rW.d.PlayEmote, (0, rW.D)({
-               BX: rr
+             null === (tf = (0, ft.i)()) || void 0 === tf || tf.send(It.d.PlayEmote, (0, It.M)({
+               uc: ff
```

#### 209. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2632-L2633` → after: `L2630-L2631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2630-L2631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2630-L2631) · [Before (L2632-L2633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2632-L2633)

```diff
-             const Wr = (0, rW.M)({
-                 iX: rr
+             const tf = (0, It.X)({
+                 Hc: ff
```

#### 210. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2640` → after: `L2638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2638) · [Before (L2640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2640)

```diff
-               const rr = (0, ir.E)((() => {
+               const ff = (0, Hf.t)((() => {
```

#### 211. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2655` → after: `L2653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2653) · [Before (L2655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2655)

```diff
-             return null !== (rr = null === (Wr = (0, Pr.i)()) || void 0 === Wr ? void 0 : Wr.cameraZoom()) && void 0 !== rr ? rr : 0
+             return null !== (ff = null === (tf = (0, ft.i)()) || void 0 === tf ? void 0 : tf.cameraZoom()) && void 0 !== ff ? ff : 0
```

#### 212. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2659-L2668` → after: `L2657-L2666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2657-L2666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2657-L2666) · [Before (L2659-L2668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2659-L2668)

```diff
-     var dW = or(39903),
-       RW = or(6477),
-       gW = or(39887),
-       XW = or(39894),
-       nW = or(42075),
-       SW = or(1388),
-       EW = or(113),
-       BW = or(6264),
-       NW = or(3077),
-       UW = or(1303);
+     var ct = If(39915),
+       st = If(6498),
+       Dt = If(39904),
+       zt = If(39907),
+       ut = If(42038),
+       Xt = If(1436),
+       ot = If(109),
+       Ct = If(6259),
+       wt = If(3116),
+       Ut = If(1343);
```

#### 213. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2670` → after: `L2668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2668) · [Before (L2670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2670)

```diff
-       xg: () => (0, SW.d)(),
+       Fa: () => (0, Xt.e)(),
```

#### 214. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2674-L2676` → after: `L2672-L2674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2672-L2674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2672-L2674) · [Before (L2674-L2676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2674-L2676)

```diff
-       emitReplaced: () => (0, Rr.d)(),
-       confirmMesh: () => (0, NW.c)(),
-       confirmMeshHitStack: () => (0, NW.e)()
+       emitReplaced: () => (0, af.c)(),
+       confirmMesh: () => (0, wt.b)(),
+       confirmMeshHitStack: () => (0, wt.f)()
```

#### 215. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2678-L2686` → after: `L2676-L2684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2676-L2684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2676-L2684) · [Before (L2678-L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2678-L2686)

```diff
-     var DW = or(39906),
-       pW = or(42083);
-     var KW = or(20),
-       LW = or(2330),
-       lW = or(2298),
-       QW = or(2381),
-       FW = or(1329),
-       aW = or(1383),
-       CW = or(39689);
+     var rt = If(39917),
+       Tt = If(42046);
+     var Ot = If(22),
+       kt = If(2421),
+       Kt = If(2387),
+       lt = If(2464),
+       Bt = If(1379),
+       Qt = If(1431),
+       Yt = If(39705);
```

#### 216. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2689` → after: `L2687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2687) · [Before (L2689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2689)

```diff
-       return aW.h.get().getCurrentLanguageCode()
+       return Qt.f.get().getCurrentLanguageCode()
```

#### 217. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2695` → after: `L2693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2693) · [Before (L2695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2695)

```diff
-           translate: (rr, Wr) => (0, FW.r)(AW(), rr, Wr),
+           translate: (ff, tf) => (0, Bt.v)(At(), ff, tf),
```

#### 218. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2697-L2698` → after: `L2695-L2696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2695-L2696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2695-L2696) · [Before (L2697-L2698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2697-L2698)

```diff
-             const Wr = (0, lW.y)(rr, KW.d.get("isTouchScreen"));
-             return null !== Wr ? (0, FW.s)(AW(), Wr.translationKey, Wr.params) : (0, lW.r)((0, lW.u)(rr))
+             const tf = (0, Kt.u)(ff, Ot.c.get("isTouchScreen"));
+             return null !== tf ? (0, Bt.w)(At(), tf.translationKey, tf.params) : (0, Kt.o)((0, Kt.q)(ff))
```

#### 219. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2700` → after: `L2698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2698) · [Before (L2700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2700)

```diff
-           socialBadge: QW.j,
+           socialBadge: lt.m,
```

#### 220. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2702` → after: `L2700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2700) · [Before (L2702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2702)

```diff
-           loadsFontRest: (0, CW.c)(AW())
+           loadsFontRest: (0, Yt.d)(At())
```

#### 221. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2708` → after: `L2706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2706) · [Before (L2708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2708)

```diff
-         (0, FW.h)(rr).then((() => {
+         (0, Bt.o)(ff).then((() => {
```

#### 222. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2712` → after: `L2710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2710) · [Before (L2712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2712)

```diff
-       let xr = (0, QW.m)();
+       let ef = (0, lt.q)();
```

#### 223. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2714` → after: `L2712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2712) · [Before (L2714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2714)

```diff
-       const Vr = [(0, aW.j)((() => {
+       const Lf = [(0, Qt.g)((() => {
```

#### 224. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2716-L2717` → after: `L2714-L2715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2714-L2715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2714-L2715) · [Before (L2716-L2717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2716-L2717)

```diff
-       })), (0, Rr.m)("customBindingsChanged", Wr), (0, Rr.m)("appManagerUpdated|isTouchScreen", Wr), (0, QW.b)((() => {
-         const rr = (0, QW.m)();
+       })), (0, af.g)("customBindingsChanged", tf), (0, af.g)("appManagerUpdated|isTouchScreen", tf), (0, lt.e)((() => {
+         const ff = (0, lt.q)();
```

#### 225. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2725-L2726` → after: `L2723-L2724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2723-L2724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2723-L2724) · [Before (L2725-L2726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2725-L2726)

```diff
-     var wW = or(1338),
-       OW = or(41851),
+     var Vt = If(1384),
+       jt = If(41792),
```

#### 226. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2764` → after: `L2762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2762) · [Before (L2764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2764)

```diff
-         const [xr, Vr] = rr.split(":"), Zr = null !== (Wr = null === (or = hW[xr]) || void 0 === or ? void 0 : or[Vr]) && void 0 !== Wr ? Wr : rr;
+         const [ef, Lf] = ff.split(":"), nf = null !== (tf = null === (If = Pt[ef]) || void 0 === If ? void 0 : If[Lf]) && void 0 !== tf ? tf : ff;
```

#### 227. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2767` → after: `L2765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2765) · [Before (L2767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2767)

```diff
-           return null !== (or = mr[Wr]) && void 0 !== or ? or : rr
+           return null !== (If = bf[tf]) && void 0 !== If ? If : ff
```

#### 228. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2805-L2811` → after: `L2803-L2809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2803-L2809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2803-L2809) · [Before (L2805-L2811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2805-L2811)

```diff
-     var tW = or(11511),
-       eW = or(705),
-       IW = or(707),
-       vW = or(2356),
-       MW = or(3042),
-       JW = or(42044),
-       qW = or(3050);
+     var vt = If(11486),
+       Nt = If(736),
+       Gt = If(743),
+       Zt = If(2441),
+       xt = If(3087),
+       it = If(42022),
+       Mt = If(3091);
```

#### 229. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2815` → after: `L2813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2813) · [Before (L2815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2815)

```diff
-       const rr = () => (0, MW.F)();
+       const ff = () => (0, xt.x)();
```

#### 230. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2817-L2819` → after: `L2815-L2817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2815-L2817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2815-L2817) · [Before (L2817-L2819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2817-L2819)

```diff
-         memoryBytes: () => (0, MW.v)().buffer.byteLength,
-         reserveUpFront: Wr => rr().wS(Wr),
-         reserveAhead: Wr => rr().fS(Wr),
+         memoryBytes: () => (0, xt.o)().buffer.byteLength,
+         reserveUpFront: tf => ff().KD(tf),
+         reserveAhead: tf => ff().kD(tf),
```

#### 231. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2821` → after: `L2819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2819) · [Before (L2821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2821)

```diff
-           rr().OS(Wr)
+           ff().lD(tf)
```

#### 232. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2823` → after: `L2821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2821) · [Before (L2823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2823)

```diff
-         lowWater: () => HW[rr().CS()] ?? "none",
+         lowWater: () => Wt[ff().OD()] ?? "none",
```

#### 233. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2825` → after: `L2823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2823) · [Before (L2825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2825)

```diff
-           const Wr = new Uint32Array((0, MW.v)().buffer, rr, 17),
+           const tf = new Uint32Array((0, xt.o)().buffer, ff, 17),
```

#### 234. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2846-L2862` → after: `L2844-L2860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2844-L2860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2844-L2860) · [Before (L2846-L2862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2846-L2862)

```diff
-         }(rr().kS()),
-         takeBallast: () => rr().hS(),
-         takePressure: () => rr().cS()
-       }
-     }
-     var TW = or(6820),
-       YW = or(6260);
-     var sW = or(42011),
-       yW = or(1459),
-       iW = or(2181),
-       PW = or(1465),
-       jW = or(5339),
-       ro = or(2347),
-       Wo = or(3079),
-       oo = or(40260),
-       mo = or(906);
- ... (1 more removed lines; see GitHub link above)
+         }(ff().QD()),
+         takeBallast: () => ff().YD(),
+         takePressure: () => ff().VD()
+       }
+     }
+     var gt = If(6818),
+       pt = If(6256);
+     var Ft = If(41984),
+       Ht = If(1503),
+       fI = If(2256),
+       tI = If(1510),
+       II = If(5296),
+       bI = If(2439),
+       eI = If(3118),
+       LI = If(40272),
+       nI = If(944);
+ ... (1 more added lines; see GitHub link above)
```

#### 235. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2864-L2878` → after: `L2862-L2876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2862-L2876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2862-L2876) · [Before (L2864-L2878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2864-L2878)

```diff
-     var Zo = or(1343),
-       Ro = or(1354),
-       go = or(2208),
-       Xo = or(6176),
-       no = or(6252),
-       So = or(5781),
-       Eo = or(66),
-       Bo = or(964),
-       No = or(2184),
-       Uo = or(958),
-       zo = or(37262),
-       Do = or(949),
-       po = or(42086),
-       Ko = or(6992),
-       Lo = or(6194);
+     var dI = If(1387),
+       cI = If(1404),
+       sI = If(2298),
+       DI = If(6154),
+       zI = If(6238),
+       uI = If(5775),
+       XI = If(70),
+       oI = If(1004),
+       CI = If(2265),
+       wI = If(998),
+       UI = If(37255),
+       JI = If(987),
+       rI = If(42054),
+       TI = If(6955),
+       OI = If(6181);
```

#### 236. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2896` → after: `L2894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2894) · [Before (L2896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2896)

```diff
-     var Fo = or(6203);
+     var KI = If(6197);
```

#### 237. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2909-L2910` → after: `L2907-L2908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2907-L2908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2907-L2908) · [Before (L2909-L2910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2909-L2910)

```diff
-     var Co = or(42037),
-       Ao = or(40241);
+     var BI = If(42005),
+       QI = If(40257);
```

#### 238. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2923` → after: `L2921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2921) · [Before (L2923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2923)

```diff
-             if (!(0, Ao.d)()) return "gate";
+             if (!(0, QI.e)()) return "gate";
```

#### 239. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2932` → after: `L2930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2930) · [Before (L2932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2932)

```diff
-               result: null !== Zr && void 0 !== Zr ? Zr : "filling"
+               result: null !== nf && void 0 !== nf ? nf : "filling"
```

#### 240. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2934` → after: `L2932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2932) · [Before (L2934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2934)

```diff
-             console.info(`${fo} wasm cache fill: downloading ${xr} module(s) for the HTTP cache, ${mr/1e3} s after playable`);
+             console.info(`${YI} wasm cache fill: downloading ${ef} module(s) for the HTTP cache, ${bf/1e3} s after playable`);
```

#### 241. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2936` → after: `L2934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2934) · [Before (L2936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2936)

```diff
-             return void(0, Co.e)().then((Wr => {
+             return void(0, BI.d)().then((tf => {
```

#### 242. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2951` → after: `L2949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2949) · [Before (L2951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2951)

```diff
-               }), console.info(`${fo} wasm cache fill ${Zr}: ${or} downloaded, ${mr} failed, ${xr} still due, ${Vr} ms`)
+               }), console.info(`${YI} wasm cache fill ${nf}: ${If} downloaded, ${bf} failed, ${ef} still due, ${Lf} ms`)
```

#### 243. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2955` → after: `L2953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2953) · [Before (L2955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2955)

```diff
-             Rr = `${fo} wasm cache fill skipped: ${Zr}, ${mr/1e3} s after playable, ${`${xr} module(s) due, ${Vr} filled before`}${void 0===dr?"":"; checking again later"}`;
+             af = `${YI} wasm cache fill skipped: ${nf}, ${bf/1e3} s after playable, ${`${ef} module(s) due, ${Lf} filled before`}${void 0===Ef?"":"; checking again later"}`;
```

#### 244. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2961` → after: `L2959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2959) · [Before (L2961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2961)

```diff
-     var co = or(1079);
+     var RI = If(1128);
```

#### 245. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2969` → after: `L2967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2967) · [Before (L2969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2969)

```diff
-     var Go = or(42093);
+     var yI = If(42061);
```

#### 246. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2975` → after: `L2973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2973) · [Before (L2975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2975)

```diff
-         (0, po.w)()
+         (0, rI.A)()
```

#### 247. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2980` → after: `L2978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2978) · [Before (L2980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2980)

```diff
-           value: String((0, po.n)())
+           value: String((0, rI.l)())
```

#### 248. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2987` → after: `L2985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2985) · [Before (L2987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L2987)

```diff
-         (0, Go.p)(rr)
+         (0, yI.j)(ff)
```

#### 249. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3000` → after: `L2998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2998) · [Before (L3000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3000)

```diff
-             (0, ir.N)().leaveGame(rr)
+             (0, Hf.B)().leaveGame(ff)
```

#### 250. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3002` → after: `L3000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3000) · [Before (L3002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3002)

```diff
-             (0, Sr.q)({
+             (0, zf.t)({
```

#### 251. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3017` → after: `L3015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3015) · [Before (L3017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3017)

```diff
-         return (0, ir.z)(rr)
+         return (0, Hf.p)(ff)
```

#### 252. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3020` → after: `L3018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3018) · [Before (L3020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3020)

```diff
-         return (0, ir.v)(rr)
+         return (0, Hf.m)(ff)
```

#### 253. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3023` → after: `L3021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3021) · [Before (L3023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3023)

```diff
-         return (0, ir.E)(rr)
+         return (0, Hf.t)(ff)
```

#### 254. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3029-L3031` → after: `L3027-L3029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3027-L3029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3027-L3029) · [Before (L3029-L3031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3029-L3031)

```diff
-     var vo = or(39964),
-       Mo = or(1595),
-       Jo = or(42097);
+     var NI = If(39963),
+       GI = If(1632),
+       ZI = If(42065);
```

#### 255. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3079-L3091` → after: `L3077-L3089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3077-L3089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3077-L3089) · [Before (L3079-L3091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3079-L3091)

```diff
-       return uo((await or.e(10).then((() => or(37635)))).averageColors)
-     }
-     var so = or(6995),
-       yo = or(7003),
-       io = or(39841),
-       Po = or(5585),
-       jo = or(39962),
-       rm = or(39812),
-       Wm = or(697),
-       om = or(41114),
-       mm = or(691),
-       xm = or(423),
-       Vm = or(39743);
+       return MI((await If.e(10).then((() => If(37617)))).averageColors)
+     }
+     var gI = If(6959),
+       pI = If(6964),
+       FI = If(39865),
+       HI = If(5532),
+       fb = If(39961),
+       tb = If(39832),
+       Ib = If(728),
+       bb = If(41077),
+       eb = If(726),
+       Lb = If(452),
+       nb = If(39767);
```

#### 256. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3095-L3098` → after: `L3093-L3096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3093-L3096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3093-L3096) · [Before (L3095-L3098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3095-L3098)

```diff
-       mobTypes: Wm.m,
-       vehicleTypes: om.c,
-       mobAiStates: Wm.l,
-       playerPoses: mm.k
+       mobTypes: Ib.j,
+       vehicleTypes: bb.d,
+       mobAiStates: Ib.i,
+       playerPoses: eb.o
```

#### 257. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3100-L3109` → after: `L3098-L3107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3098-L3107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3098-L3107) · [Before (L3100-L3109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3100-L3109)

```diff
-     var gm = or(39731),
-       Xm = or(39747),
-       nm = or(39772),
-       Sm = or(39837),
-       Em = or(5280),
-       Bm = or(1168),
-       Nm = or(42100),
-       Um = or(42109),
-       zm = or(3107),
-       Dm = or(1432);
+     var cb = If(39749),
+       sb = If(39773),
+       Db = If(39794),
+       zb = If(39859),
+       ub = If(5252),
+       Xb = If(1226),
+       ob = If(42071),
+       Cb = If(42078),
+       wb = If(3130),
+       Ub = If(1480);
```

#### 258. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3117` → after: `L3115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3115) · [Before (L3117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3117)

```diff
-         }, this.controller = new zm.c((Wr => rr.reconnect(Wr)), {
+         }, this.controller = new wb.i((tf => ff.reconnect(tf)), {
```

#### 259. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3157` → after: `L3155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3155) · [Before (L3157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3157)

```diff
-         const Wr = (0, zm.z)(rr);
+         const tf = (0, wb.I)(ff);
```

#### 260. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3160` → after: `L3158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3158) · [Before (L3160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3160)

```diff
-         or && !this.frozen ? (0, Dm.u)(pm, {
+         If && !this.frozen ? (0, Ub.q)(Jb, {
```

#### 261. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3162` → after: `L3160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3160) · [Before (L3162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3162)

```diff
-         }) : !or && this.frozen && (0, Dm.t)(pm), this.frozen = or, this.setListening("connected" !== rr), Rr.l.Un(zm.y, or ? "frozen" : rr)
+         }) : !If && this.frozen && (0, Ub.o)(Jb), this.frozen = If, this.setListening("connected" !== ff), af.f.Os(wb.E, If ? "frozen" : ff)
```

#### 262. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3168-L3171` → after: `L3166-L3169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3166-L3169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3166-L3169) · [Before (L3168-L3171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3168-L3171)

```diff
-     var Lm = or(7020),
-       lm = or(3903);
-     const Qm = lm.y.KeysDisabled | lm.y.LookFrozen | lm.y.ClicksSuppressed,
-       Fm = zm.d;
+     var Tb = If(6974),
+       Ob = If(3924);
+     const kb = Ob.x.KeysDisabled | Ob.x.LookFrozen | Ob.x.ClicksSuppressed,
+       Kb = wb.m;
```

#### 263. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3189` → after: `L3187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3187) · [Before (L3189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3189)

```diff
-             rr.gM(Wr), (0, Lm.h)(Qm, Wr ? Qm : 0, "reconnectFreeze")
+             ff.rV(tf), (0, Tb.h)(kb, tf ? kb : 0, "reconnectFreeze")
```

#### 264. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3265` → after: `L3263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3263) · [Before (L3265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3265)

```diff
-         this.abortAttempt(new gW.t), or || this.shell.releaseSeat(rr)
+         this.abortAttempt(new Dt.p), If || this.shell.releaseSeat(ff)
```

#### 265. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3285` → after: `L3283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3283) · [Before (L3285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3285)

```diff
-           !mr || or && this.wasVisible || (this.resumedAt = Wr), this.wasVisible = mr, mr && null !== (rr = bo.serverSilenceExcused) && void 0 !== rr && rr.call(bo) ? this.lastHeardAt = Wr : mr && Wr - this.lastHeardAt > 12e3 && Wr - this.resumedAt > 2e3 && this.onSilent()
+           !bf || If && this.wasVisible || (this.resumedAt = tf), this.wasVisible = bf, bf && null !== (ff = PI.serverSilenceExcused) && void 0 !== ff && ff.call(PI) ? this.lastHeardAt = tf : bf && tf - this.lastHeardAt > 12e3 && tf - this.resumedAt > 2e3 && this.onSilent()
```

#### 266. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3295-L3302` → after: `L3293-L3300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3293-L3300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3293-L3300) · [Before (L3295-L3302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3295-L3302)

```diff
-     var fm = or(42116),
-       wm = or(39786),
-       Om = or(39781),
-       km = or(2670),
-       hm = or(2280),
-       cm = or(6013),
-       bm = or(39816),
-       Gm = or(7224);
+     var Yb = If(42085),
+       Ab = If(39812),
+       Sb = If(39803),
+       Vb = If(2759),
+       jb = If(2364),
+       Rb = If(6007),
+       Pb = If(39841),
+       yb = If(7190);
```

#### 267. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3309` → after: `L3307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3307) · [Before (L3309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3309)

```diff
-       if (null !== or && "" !== or) return `game:${or}`;
+       if (null !== If && "" !== If) return `game:${If}`;
```

#### 268. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3315` → after: `L3313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3313) · [Before (L3315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3315)

```diff
-       if (mr !== km.p.CUSTOM) return `${mr}@${xr}`;
+       if (bf !== Vb.m.CUSTOM) return `${bf}@${ef}`;
```

#### 269. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3318-L3330` → after: `L3316-L3328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3316-L3328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3316-L3328) · [Before (L3318-L3330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3318-L3330)

```diff
-         for (const [rr, Wr] of Object.entries(null !== Zr && void 0 !== Zr ? Zr : {})) Vr.push(`${rr}:${Wr.length}`);
-       return `${mr}:${(0,hm.q)(Vr.join())}`
-     }
-     var em = or(6241),
-       Im = or(5606),
-       Mm = or(42118),
-       Jm = or(1133),
-       qm = or(5611),
-       Hm = or(103),
-       um = or(5387),
-       Tm = or(5348),
-       Ym = or(5373),
-       sm = or(5360),
+         for (const [ff, tf] of Object.entries(null !== nf && void 0 !== nf ? nf : {})) Lf.push(`${ff}:${tf.length}`);
+       return `${bf}:${(0,jb.k)(Lf.join())}`
+     }
+     var hb = If(6227),
+       vb = If(5542),
+       Nb = If(42091),
+       Gb = If(1194),
+       Zb = If(5545),
+       xb = If(99),
+       ib = If(5350),
+       Mb = If(5312),
+       Wb = If(5335),
+       qb = If(5318),
```

#### 270. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3332-L3344` → after: `L3330-L3342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3330-L3342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3330-L3342) · [Before (L3332-L3344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3332-L3344)

```diff
-       im = or(6025),
-       Pm = or(39868),
-       jm = or(39860),
-       rx = or(39870);
-     const Wx = yo.U.ChunkRequested | yo.U.ChunkStored | yo.U.MeshLanded | yo.U.PlayerChunk | yo.U.WorldgenQueued | yo.U.WorldgenGenerated;
-     var ox = or(5765),
-       mx = or(40789),
-       xx = or(3911),
-       Vx = or(1920),
-       Zx = or(2e3),
-       dx = or(4433),
-       Rx = or(742),
-       gx = or(807);
+       pb = If(6022),
+       Fb = If(39896),
+       Hb = If(39887),
+       fe = If(39898);
+     const te = pI.$.ChunkRequested | pI.$.ChunkStored | pI.$.MeshLanded | pI.$.PlayerChunk | pI.$.WorldgenQueued | pI.$.WorldgenGenerated;
+     var Ie = If(5753),
+       be = If(40788),
+       ee = If(3927),
+       Le = If(1975),
+       ne = If(2047),
+       Ee = If(4418),
+       ae = If(766),
+       de = If(821);
```

#### 271. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3362` → after: `L3360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3360) · [Before (L3362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3362)

```diff
-           return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && Ux === rr && !(0, nr.f)()
+           return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && oe === ff && !(0, Df.i)()
```

#### 272. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3366` → after: `L3364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3364) · [Before (L3366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3366)

```diff
-     var px = or(2088);
+     var Ue = If(2149);
```

#### 273. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3369` → after: `L3367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3367) · [Before (L3369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3369)

```diff
-       const Wr = rr instanceof Element && rr !== document.body && rr !== document.documentElement && !(0, Zx.n)(rr) && !rr.closest("#root");
+       const tf = ff instanceof Element && ff !== document.body && ff !== document.documentElement && !(0, ne.m)(ff) && !ff.closest("#root");
```

#### 274. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3375-L3378` → after: `L3373-L3376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3373-L3376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3373-L3376) · [Before (L3375-L3378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3375-L3378)

```diff
-     var Lx = or(3919),
-       lx = or(7016),
-       Qx = or(2763),
-       Fx = or(42124);
+     var re = If(3936),
+       Te = If(6972),
+       Oe = If(2847),
+       ke = If(42098);
```

#### 275. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3424` → after: `L3422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3422) · [Before (L3424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3424)

```diff
-       return null !== (Wr = or[or.length >> 1]) && void 0 !== Wr ? Wr : Number.NaN
+       return null !== (tf = If[If.length >> 1]) && void 0 !== tf ? tf : Number.NaN
```

#### 276. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3446-L3448` → after: `L3444-L3446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3444-L3446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3444-L3446) · [Before (L3446-L3448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3446-L3448)

```diff
-       } = (0, sm.n)();
-       if (!xr.has("transfer")) return console.info(`[mid frames] parts ${[...xr].join(",")||"none"}: no transfer`), rr;
-       Vr && console.info(`[mid frames] parts ${[...xr].join(",")}`);
+       } = (0, qb.j)();
+       if (!ef.has("transfer")) return console.info(`[mid frames] parts ${[...ef].join(",")||"none"}: no transfer`), ff;
+       Lf && console.info(`[mid frames] parts ${[...ef].join(",")}`);
```

#### 277. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3455` → after: `L3453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3453) · [Before (L3455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3455)

```diff
-       return null !== Zr ? (console.info(`[mid frames] none this session: ${Zr}`), rr) : rr.transferControlToOffscreen()
+       return null !== nf ? (console.info(`[mid frames] none this session: ${nf}`), ff) : ff.transferControlToOffscreen()
```

#### 278. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3491` → after: `L3489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3489) · [Before (L3491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3491)

```diff
-         this.arm = rr, this.offscreen = Wr, this.host = or, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new bx, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = … [truncated]
+         this.arm = ff, this.offscreen = tf, this.host = If, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new Re, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = … [truncated]
```

#### 279. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3498` → after: `L3496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3496) · [Before (L3498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3498)

```diff
-         } = (0, sm.n)();
+         } = (0, qb.j)();
```

#### 280. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3534` → after: `L3532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3532) · [Before (L3534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3534)

```diff
-         return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && rr && !(0, Fx.e)(fx, Wr)
+         return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && ff && !(0, ke.f)(Qe, tf)
```

#### 281. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3544` → after: `L3542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3542) · [Before (L3544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3544)

```diff
-         if (null !== Vr && this.fallBack(Vr), this.hold.set(this.holds(xr, mr)), mr - this.since >= 6e4 && this.Cn(mr), !this.drawsMids) return;
+         if (null !== Lf && this.fallBack(Lf), this.hold.set(this.holds(ef, bf)), bf - this.since >= 6e4 && this.Vs(bf), !this.drawsMids) return;
```

#### 282. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3562` → after: `L3560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3560) · [Before (L3562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3562)

```diff
-             }), (0, Br.C)({
+             }), (0, Xf.B)({
```

#### 283. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3569` → after: `L3567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3567) · [Before (L3569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3569)

```diff
-         this.clearTimer(), this.hold.set(!1), kx = !1, this.Cn(performance.now())
+         this.clearTimer(), this.hold.set(!1), Se = !1, this.Vs(performance.now())
```

#### 284. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3572` → after: `L3570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3570) · [Before (L3572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3572)

```diff
-         return rr ? document.hidden ? "hidden" : (0, Fx.e)(fx, xr) ? "projected" : Wr >= ax && Wr <= 20 ? "paced" === or ? "gpu_paced" : Math.max(mr, this.midCostMs) > Wr / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
+         return ff ? document.hidden ? "hidden" : (0, ke.f)(Qe, ef) ? "projected" : tf >= Ke && tf <= 20 ? "paced" === If ? "gpu_paced" : Math.max(bf, this.midCostMs) > tf / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
```

#### 285. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3576` → after: `L3574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3574) · [Before (L3576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3576)

```diff
-         if ((0, Fx.e)(fx, performance.now())) return void this.skip("projected");
+         if ((0, ke.f)(Qe, performance.now())) return void this.skip("projected");
```

#### 286. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3581` → after: `L3579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3579) · [Before (L3581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3581)

```diff
-           case so.$b.Drawn:
+           case gI.Mb.Drawn:
```

#### 287. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3584` → after: `L3582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3582) · [Before (L3584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3584)

```diff
-           case so.$b.Paced:
+           case gI.Mb.Paced:
```

#### 288. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3587` → after: `L3585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3585) · [Before (L3587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3587)

```diff
-           case so.$b.NotDrawn:
+           case gI.Mb.NotDrawn:
```

#### 289. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3590` → after: `L3588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3588) · [Before (L3590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3590)

```diff
-           case so.$b.Refused:
+           case gI.Mb.Refused:
```

#### 290. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3599` → after: `L3597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3597) · [Before (L3599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3599)

```diff
-         this.skips.set(rr, (null !== (Wr = this.skips.get(rr)) && void 0 !== Wr ? Wr : 0) + 1), null !== this.lagSamples && this.count(`skip_${rr}`)
+         this.skips.set(ff, (null !== (tf = this.skips.get(ff)) && void 0 !== tf ? tf : 0) + 1), null !== this.lagSamples && this.count(`skip_${ff}`)
```

#### 291. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3605` → after: `L3603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3603) · [Before (L3605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3605)

```diff
-         for (let or = 0; or < 32; or++) Wr & 1 << or && this.count(`refused_bit_${or}`)
+         for (let If = 0; If < 32; If++) tf & 1 << If && this.count(`refused_bit_${If}`)
```

#### 292. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3609` → after: `L3607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3607) · [Before (L3609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3609)

```diff
-         null !== this.lagSamples && null !== Ox && (Ox[rr] = (null !== (Wr = Ox[rr]) && void 0 !== Wr ? Wr : 0) + 1)
+         null !== this.lagSamples && null !== Ae && (Ae[ff] = (null !== (tf = Ae[ff]) && void 0 !== tf ? tf : 0) + 1)
```

#### 293. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3633` → after: `L3631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3631) · [Before (L3633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3633)

```diff
-         for (const [Zr, dr] of this.skips) Vr[`skip_${Zr}`] = dr;
+         for (const [nf, Ef] of this.skips) Lf[`skip_${nf}`] = Ef;
```

#### 294. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3642` → after: `L3640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3640) · [Before (L3642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3642)

```diff
-           return 0 === Wr.length ? null : null !== (or = Wr[Math.min(Wr.length - 1, Math.ceil(rr * Wr.length) - 1)]) && void 0 !== or ? or : null
+           return 0 === tf.length ? null : null !== (If = tf[Math.min(tf.length - 1, Math.ceil(ff * tf.length) - 1)]) && void 0 !== If ? If : null
```

#### 295. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3651` → after: `L3649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3649) · [Before (L3651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3651)

```diff
-     const Ix = new Set([so.Ib.KeyDown, so.Ib.MouseMove, so.Ib.MouseDown, so.Ib.Wheel, so.Ib.TouchStart, so.Ib.TouchMove]);
+     const he = new Set([gI.ub.KeyDown, gI.ub.MouseMove, gI.ub.MouseDown, gI.ub.Wheel, gI.ub.TouchStart, gI.ub.TouchMove]);
```

#### 296. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3654` → after: `L3652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3652) · [Before (L3654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3654)

```diff
-       return (rr.shiftKey ? so.cc.Shift : 0) | (rr.ctrlKey ? so.cc.Ctrl : 0) | (rr.altKey ? so.cc.Alt : 0) | (rr.metaKey ? so.cc.Meta : 0) | ("repeat" in rr && rr.repeat ? so.cc.Repeat : 0) | (rr.isTrusted ? 0 : so.cc.Untrusted | function(rr) {
+       return (ff.shiftKey ? gI.Nb.Shift : 0) | (ff.ctrlKey ? gI.Nb.Ctrl : 0) | (ff.altKey ? gI.Nb.Alt : 0) | (ff.metaKey ? gI.Nb.Meta : 0) | ("repeat" in ff && ff.repeat ? gI.Nb.Repeat : 0) | (ff.isTrusted ? 0 : gI.Nb.Untrusted | function(ff) {
```

#### 297. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3660` → after: `L3658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3658) · [Before (L3660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3660)

```diff
-           return (Wr ? so.cc.UntrustedEditable : 0) | (or ? so.cc.UntrustedOutsideView : 0)
+           return (tf ? gI.Nb.UntrustedEditable : 0) | (If ? gI.Nb.UntrustedOutsideView : 0)
```

#### 298. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3668` → after: `L3666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3666) · [Before (L3668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3668)

```diff
-       return "touchOnly" !== (0, Rx.e)() && "function" === typeof rr.requestPointerLock && !(0, dx.c)(navigator.userAgent)
+       return "touchOnly" !== (0, ae.e)() && "function" === typeof ff.requestPointerLock && !(0, Ee.g)(navigator.userAgent)
```

#### 299. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3672` → after: `L3670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3670) · [Before (L3672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3672)

```diff
-       return 0 === rr.button ? rr.altKey ? lx.k["Alt+Left Click"] : lx.k.Mouse1 : 1 === rr.button ? lx.k.Mouse2 : lx.k.Mouse3
+       return 0 === ff.button ? ff.altKey ? Te.i["Alt+Left Click"] : Te.i.Mouse1 : 1 === ff.button ? Te.i.Mouse2 : Te.i.Mouse3
```

#### 300. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3700` → after: `L3698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3698) · [Before (L3700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3700)

```diff
-             (0, Zx.r)(rr) || or(rr)
+             (0, ne.t)(ff) || If(ff)
```

#### 301. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3710` → after: `L3708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3708) · [Before (L3710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3710)

```diff
-         Zr = (rr, or, mr, xr, Vr) => (!(0, Lx.b)() || !Ix.has(rr)) && (Wr(rr, or, mr, xr, Vr), !0),
+         nf = (ff, If, bf, ef, Lf) => (!(0, re.c)() || !he.has(ff)) && (tf(ff, If, bf, ef, Lf), !0),
```

#### 302. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3712` → after: `L3710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3710) · [Before (L3712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3712)

```diff
-         Rr = (0, gx.h)(),
+         af = (0, de.g)(),
```

#### 303. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3717` → after: `L3715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3715) · [Before (L3717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3717)

```diff
-           or.inspect(rr, mr, !1), Wr(so.Ib.KeyUp, mr, 0, 0, (0, xx.n)(xr, rr.timeStamp)), or.keyReleased(mr)
+           If.inspect(ff, bf, !1), tf(gI.ub.KeyUp, bf, 0, 0, (0, ee.n)(ef, ff.timeStamp)), If.keyReleased(bf)
```

#### 304. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3725` → after: `L3723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3723) · [Before (L3725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3725)

```diff
-         Nr = rr => {
+         of = ff => {
```

#### 305. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3727` → after: `L3725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3725) · [Before (L3727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3727)

```diff
-             for (const [Wr, or] of Er) Er.delete(Wr), Sr(rr, Wr, or) || (nr.delete(Wr), Xr(rr, lx.k[Wr], vx(rr)))
+             for (const [tf, If] of uf) uf.delete(tf), zf(ff, tf, If) || (Df.delete(tf), sf(ff, Te.i[tf], ve(ff)))
```

#### 306. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3737` → after: `L3735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3735) · [Before (L3737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3737)

```diff
-         Kr = pr && (0, dx.c)(navigator.userAgent);
+         rf = Jf && (0, Ee.g)(navigator.userAgent);
```

#### 307. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3742` → after: `L3740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3740) · [Before (L3742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3742)

```diff
-           Zr(so.Ib.MouseMove, so.fc.Point, Wr, or, mr)
+           nf(gI.ub.MouseMove, gI.Ob.Point, tf, If, bf)
```

#### 308. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3747` → after: `L3745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3745) · [Before (L3747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3747)

```diff
-         Fr && (Fr = !1, or.viewShown() && (0, po.M)())
+         Kf && (Kf = !1, If.viewShown() && (0, rI.P)())
```

#### 309. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3752` → after: `L3750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3750) · [Before (L3752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3752)

```diff
-         "Escape" === rr.key ? (0, po.A)(!0) : rr.repeat || (0, Lm.g)(rr.target) || (Fr = !0, clearTimeout(ar), ar = window.setTimeout(Cr, 0))
+         "Escape" === ff.key ? (0, rI.E)(!0) : ff.repeat || (0, Tb.g)(ff.target) || (Kf = !0, clearTimeout(lf), lf = window.setTimeout(Bf, 0))
```

#### 310. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3754-L3755` → after: `L3752-L3753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3752-L3753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3752-L3753) · [Before (L3754-L3755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3754-L3755)

```diff
-         Cr(), gr(rr), Nr(rr);
-         const Wr = lx.k[rr.code];
+         Bf(), df(ff), of(ff);
+         const tf = Te.i[ff.code];
```

#### 311. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3758` → after: `L3756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3756) · [Before (L3758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3758)

```diff
-         mr || !or.prevents(Wr) && !Hx.has(rr.code) || rr.preventDefault(), rr.repeat || or.inspect(rr, Wr, !0), Zr(so.Ib.KeyDown, Wr, 0, 0, (0, xx.n)(vx(rr), rr.timeStamp)) && nr.set(rr.code, Wr), mr || or.keyPressed(Wr)
+         bf || !If.prevents(tf) && !xe.has(ff.code) || ff.preventDefault(), ff.repeat || If.inspect(ff, tf, !0), nf(gI.ub.KeyDown, tf, 0, 0, (0, ee.n)(ve(ff), ff.timeStamp)) && Df.set(ff.code, tf), bf || If.keyPressed(tf)
```

#### 312. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3763-L3764` → after: `L3761-L3762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3761-L3762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3761-L3762) · [Before (L3763-L3764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3763-L3764)

```diff
-         "Escape" === rr.key && (0, po.A)(!1), gr(rr), nr.delete(rr.code), Er.delete(rr.code), Nr(rr);
-         const Wr = lx.k[rr.code];
+         "Escape" === ff.key && (0, rI.E)(!1), df(ff), Df.delete(ff.code), uf.delete(ff.code), of(ff);
+         const tf = Te.i[ff.code];
```

#### 313. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3770` → after: `L3768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3768) · [Before (L3770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3770)

```diff
-         "mouse" === Lr && lr() ? Qr(rr, rr.movementX, rr.movementY) : dr() ? (hx(rr.timeStamp, !0), Zr(so.Ib.MouseMove, so.fc.Stamped, rr.movementX, rr.movementY, (0, xx.n)(0, rr.timeStamp))) : Zr(so.Ib.MouseMove, 0, rr.movementX, rr.movementY, 0)
+         "mouse" === Tf && Of() ? kf(ff, ff.movementX, ff.movementY) : Ef() ? (Ve(ff.timeStamp, !0), nf(gI.ub.MouseMove, gI.Ob.Stamped, ff.movementX, ff.movementY, (0, ee.n)(0, ff.timeStamp))) : nf(gI.ub.MouseMove, 0, ff.movementX, ff.movementY, 0)
```

#### 314. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3779-L3780` → after: `L3777-L3778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3777-L3778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3777-L3778) · [Before (L3779-L3780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3779-L3780)

```diff
-           const Vr = mr <= 2 ? null !== (xr = wr[mr]) && void 0 !== xr ? xr : Jx(rr) : void 0;
-           void 0 !== Vr && or.inspect(rr, Vr, !1), Wr(so.Ib.MouseUp, mr, rr.clientX, rr.clientY, (0, xx.n)(vx(rr), rr.timeStamp)), void 0 !== Vr && or.keyReleased(Vr)
+           const Lf = bf <= 2 ? null !== (ef = Af[bf]) && void 0 !== ef ? ef : Ge(ff) : void 0;
+           void 0 !== Lf && If.inspect(ff, Lf, !1), tf(gI.ub.MouseUp, bf, ff.clientX, ff.clientY, (0, ee.n)(ve(ff), ff.timeStamp)), void 0 !== Lf && If.keyReleased(Lf)
```

#### 315. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3784` → after: `L3782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3782) · [Before (L3784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3784)

```diff
-           if (or && (Or = mr && 0 !== (rr.buttons & qx(Wr)) ? Or | 1 << Wr : Or & ~(1 << Wr)), !mr) return; - 1 === Wr && 0 !== rr.buttons && (kr = !0);
+           if (If && (Sf = bf && 0 !== (ff.buttons & Ze(tf)) ? Sf | 1 << tf : Sf & ~(1 << tf)), !bf) return; - 1 === tf && 0 !== ff.buttons && (Vf = !0);
```

#### 316. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3795-L3796` → after: `L3793-L3794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3793-L3794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3793-L3794) · [Before (L3795-L3796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3795-L3796)

```diff
-         if ((0, Lx.b)()) return;
-         Nr(rr), cr(rr, rr.button, !0);
+         if ((0, re.c)()) return;
+         of(ff), Rf(ff, ff.button, !0);
```

#### 317. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3798` → after: `L3796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3796) · [Before (L3798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3798)

```diff
-         if (!dr() && (0, po.I)() && (0, po.f)() && (Gr = !0, !br)) return void(Ar |= mr);
+         if (!Ef() && (0, rI.M)() && (0, rI.f)() && (yf = !0, !Pf)) return void(Qf |= bf);
```

#### 318. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3801` → after: `L3799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3799) · [Before (L3801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3801)

```diff
-         void 0 !== xr && (wr[rr.button] = xr, or.inspect(rr, xr, !0)), lr() && Qr(rr, 0, 0), Wr(so.Ib.MouseDown, rr.button, rr.clientX, rr.clientY, (0, xx.n)(vx(rr), rr.timeStamp)), fr |= mr, void 0 !== xr && or.keyPressed(xr)
+         void 0 !== ef && (Af[ff.button] = ef, If.inspect(ff, ef, !0)), Of() && kf(ff, 0, 0), tf(gI.ub.MouseDown, ff.button, ff.clientX, ff.clientY, (0, ee.n)(ve(ff), ff.timeStamp)), Yf |= bf, void 0 !== ef && If.keyPressed(ef)
```

#### 319. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3803` → after: `L3801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3801) · [Before (L3803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3803)

```diff
-         Nr(rr), cr(rr, rr.button, !1);
+         of(ff), Rf(ff, ff.button, !1);
```

#### 320. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3813` → after: `L3811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3811) · [Before (L3813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3813)

```diff
-         (dr() || (0, po.m)() && (0, Dm.x)()) && (rr.ctrlKey || Rr && !document.fullscreenElement) && rr.preventDefault()
+         (Ef() || (0, rI.i)() && (0, Ub.s)()) && (ff.ctrlKey || af && !document.fullscreenElement) && ff.preventDefault()
```

#### 321. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3816` → after: `L3814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3814) · [Before (L3816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3816)

```diff
-         tr(rr), Nr(rr), cr(rr, -1, !1), Zr(so.Ib.Wheel, rr.deltaMode, rr.deltaX, rr.deltaY, 0)
+         mf(ff), of(ff), Rf(ff, -1, !1), nf(gI.ub.Wheel, ff.deltaMode, ff.deltaX, ff.deltaY, 0)
```

#### 322. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3828` → after: `L3826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3826) · [Before (L3828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3828)

```diff
-       Ir((0, po.m)()), mr.push((0, po.t)(Ir)), mr.push((() => {
+       vf((0, rI.i)()), bf.push((0, rI.s)(vf)), bf.push((() => {
```

#### 323. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3842` → after: `L3840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3840) · [Before (L3842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3842)

```diff
-           hx(or.timeStamp, rr === so.Ib.TouchMove);
+           Ve(If.timeStamp, ff === gI.ub.TouchMove);
```

#### 324. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3844` → after: `L3842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3842) · [Before (L3844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3844)

```diff
-           rr !== so.Ib.TouchStart && rr !== so.Ib.TouchMove || ((rr, or) => {
+           ff !== gI.ub.TouchStart && ff !== gI.ub.TouchMove || ((ff, If) => {
```

#### 325. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3850` → after: `L3848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3848) · [Before (L3850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3850)

```diff
-                 rr || (Hr.delete(xr), Wr(so.Ib.TouchCancel, xr, 0, 0, or))
+                 ff || (Mf.delete(ef), tf(gI.ub.TouchCancel, ef, 0, 0, If))
```

#### 326. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3856-L3857` → after: `L3854-L3855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3854-L3855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3854-L3855) · [Before (L3856-L3857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3856-L3857)

```diff
-             if (rr === so.Ib.TouchStart && Jr(or) && Mr.add(or.identifier), Mr.has(or.identifier)) {
-               rr !== so.Ib.TouchEnd && rr !== so.Ib.TouchCancel || Mr.delete(or.identifier);
+             if (ff === gI.ub.TouchStart && Zf(If) && Gf.add(If.identifier), Gf.has(If.identifier)) {
+               ff !== gI.ub.TouchEnd && ff !== gI.ub.TouchCancel || Gf.delete(If.identifier);
```

#### 327. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3862` → after: `L3860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3860) · [Before (L3862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3862)

```diff
-             rr === so.Ib.TouchStart ? dr && Hr.add(Vr) : rr !== so.Ib.TouchMove && Hr.delete(Vr)
+             ff === gI.ub.TouchStart ? Ef && Mf.add(Lf) : ff !== gI.ub.TouchMove && Mf.delete(Lf)
```

#### 328. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3865` → after: `L3863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3863) · [Before (L3865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3865)

```diff
-         Tr = ur(so.Ib.TouchStart);
+         qf = Wf(gI.ub.TouchStart);
```

#### 329. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3867` → after: `L3865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3865) · [Before (L3867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3867)

```diff
-         rr.preventDefault(), (0, Lx.b)() || (or.touchStarting(), Tr(rr))
+         ff.preventDefault(), (0, re.c)() || (If.touchStarting(), qf(ff))
```

#### 330. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3870` → after: `L3868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3868) · [Before (L3870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3870)

```diff
-       }), xr(rr, "touchmove", ur(so.Ib.TouchMove), Vr), xr(rr, "touchend", ur(so.Ib.TouchEnd), Vr), xr(rr, "touchcancel", ur(so.Ib.TouchCancel), Vr);
+       }), ef(ff, "touchmove", Wf(gI.ub.TouchMove), Lf), ef(ff, "touchend", Wf(gI.ub.TouchEnd), Lf), ef(ff, "touchcancel", Wf(gI.ub.TouchCancel), Lf);
```

#### 331. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3876` → after: `L3874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3874) · [Before (L3876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3876)

```diff
-         Lr = Wr.pointerType, "mouse" === Wr.pointerType && Wr.target !== rr && or.viewShown() && (0, po.N)()
+         Tf = tf.pointerType, "mouse" === tf.pointerType && tf.target !== ff && If.viewShown() && (0, rI.S)()
```

#### 332. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3878` → after: `L3876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3876) · [Before (L3878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3878)

```diff
-         "pen" === rr.pointerType && 0 === rr.button && (0, po.m)() && (0, Dm.x)() && (rr.preventDefault(), (0, Lx.b)() || (vr.set(rr.pointerId, {
+         "pen" === ff.pointerType && 0 === ff.button && (0, rI.i)() && (0, Ub.s)() && (ff.preventDefault(), (0, re.c)() || (Nf.set(ff.pointerId, {
```

#### 333. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3882` → after: `L3880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3880) · [Before (L3882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3882)

```diff
-         }), or.touchStarting(), sr(so.Ib.TouchStart, rr)))
+         }), If.touchStarting(), pf(gI.ub.TouchStart, ff)))
```

#### 334. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3886` → after: `L3884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3884) · [Before (L3886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3886)

```diff
-         Lr = (rr => Kr && "touch" === rr.pointerType && 0 === rr.buttons)(rr) ? "mouse" : rr.pointerType, vr.has(rr.pointerId) && sr(so.Ib.TouchMove, rr), "mouse" !== Lr && lr() && Qr(rr, 0, 0)
+         Tf = (ff => rf && "touch" === ff.pointerType && 0 === ff.buttons)(ff) ? "mouse" : ff.pointerType, Nf.has(ff.pointerId) && pf(gI.ub.TouchMove, ff), "mouse" !== Tf && Of() && kf(ff, 0, 0)
```

#### 335. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3891` → after: `L3889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3889) · [Before (L3891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3891)

```diff
-       xr(window, "pointerup", yr(so.Ib.TouchEnd), Vr), xr(window, "pointercancel", yr(so.Ib.TouchCancel), Vr);
+       ef(window, "pointerup", Ff(gI.ub.TouchEnd), Lf), ef(window, "pointercancel", Ff(gI.ub.TouchCancel), Lf);
```

#### 336. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3900` → after: `L3898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3898) · [Before (L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3900)

```diff
-           null !== rr && (Pr = !0, Wr(so.Ib.Resize, 0, rr.cssWidth, rr.cssHeight, (0, xx.g)(rr.renderScale))), Dr(), or.resized(), 0 === ir && (ir = requestAnimationFrame(jr))
+           null !== ff && (ft = !0, tf(gI.ub.Resize, 0, ff.cssWidth, ff.cssHeight, (0, ee.j)(ff.renderScale))), Uf(), If.resized(), 0 === Hf && (Hf = requestAnimationFrame(tt))
```

#### 337. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3905` → after: `L3903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3903) · [Before (L3905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3905)

```diff
-         rr.isTrusted && (Wr(so.Ib.Focus, 0, 0, 0, 0), or.viewShown() && (0, po.N)())
+         ff.isTrusted && (tf(gI.ub.Focus, 0, 0, 0, 0), If.viewShown() && (0, rI.S)())
```

#### 338. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3910` → after: `L3908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3908) · [Before (L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3910)

```diff
-           (0, po.A)(!1), Ar = 0
+           (0, rI.E)(!1), Qf = 0
```

#### 339. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3918` → after: `L3916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3916) · [Before (L3918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3918)

```diff
-         WW(), (0, po.k)();
+         bt(), (0, rI.h)();
```

#### 340. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3924` → after: `L3922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3922) · [Before (L3924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3924)

```diff
-           for (const [or, mr] of vr) Wr(so.Ib.TouchCancel, Yr(or), mr.x, mr.y, (0, xx.n)(0, rr));
+           for (const [If, bf] of Nf) tf(gI.ub.TouchCancel, gf(If), bf.x, bf.y, (0, ee.n)(0, ff));
```

#### 341. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3926` → after: `L3924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3924) · [Before (L3926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3926)

```diff
-         })(mr.timeStamp), Wr(so.Ib.Blur, so.q.KeepTouches, 0, 0, 0)), Rr && mr.isTrusted && (Dx((() => (0, Dm.x)() && or.viewShown()), (() => {
+         })(bf.timeStamp), tf(gI.ub.Blur, gI.p.KeepTouches, 0, 0, 0)), af && bf.isTrusted && (we((() => (0, Ub.s)() && If.viewShown()), (() => {
```

#### 342. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3936` → after: `L3934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3934) · [Before (L3936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3936)

```diff
-           document.activeElement instanceof HTMLIFrameElement && (0, Dm.x)() && or.viewShown() && rr.focus({
+           document.activeElement instanceof HTMLIFrameElement && (0, Ub.s)() && If.viewShown() && ff.focus({
```

#### 343. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3945` → after: `L3943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3943) · [Before (L3945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3945)

```diff
-         Rr && Wr.isTrusted && !document.hasFocus() && (0, Dm.x)() && or.viewShown() && (window.focus(), rr.focus({
+         af && tf.isTrusted && !document.hasFocus() && (0, Ub.s)() && If.viewShown() && (window.focus(), ff.focus({
```

#### 344. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3949` → after: `L3947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3947) · [Before (L3949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3949)

```diff
-         document.hidden ? (Wr(so.Ib.Blur, 0, 0, 0, 0), oW()) : document.hasFocus() && Wr(so.Ib.Focus, 0, 0, 0, 0)
+         document.hidden ? (tf(gI.ub.Blur, 0, 0, 0, 0), et()) : document.hasFocus() && tf(gI.ub.Focus, 0, 0, 0, 0)
```

#### 345. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3952-L3953` → after: `L3950-L3951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3950-L3951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3950-L3951) · [Before (L3952-L3953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3952-L3953)

```diff
-       }), mr.push((0, Lx.g)((() => {
-         WW(), Wr(so.Ib.Blur, so.q.Release, 0, 0, 0), or.keysReleased(), Br(), fr = 0, oW(), Wr(so.Ib.Joystick, 0, 0, 0, 0), document.hasFocus() && Wr(so.Ib.Focus, 0, 0, 0, 0)
+       }), bf.push((0, re.f)((() => {
+         bt(), tf(gI.ub.Blur, gI.p.Release, 0, 0, 0), If.keysReleased(), Xf(), Yf = 0, et(), tf(gI.ub.Joystick, 0, 0, 0, 0), document.hasFocus() && tf(gI.ub.Focus, 0, 0, 0, 0)
```

#### 346. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3955` → after: `L3953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3953) · [Before (L3955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3955)

```diff
-       const VW = () => pr && !(0, po.m)() ? so.Bc.Lockless : so.Bc.Released,
+       const Et = () => Jf && !(0, rI.i)() ? gI.lc.Lockless : gI.lc.Released,
```

#### 347. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3957` → after: `L3955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3955) · [Before (L3957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3957)

```diff
-           dr() && (br = !1, Gr = !1), Wr(so.Ib.PointerLock, dr() ? so.Bc.Locked : VW(), 0, 0, 0), (0, po.H)(dr())
+           Ef() && (Pf = !1, yf = !1), tf(gI.ub.PointerLock, Ef() ? gI.lc.Locked : Et(), 0, 0, 0), (0, rI.K)(Ef())
```

#### 348. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3965-L3967` → after: `L3963-L3965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3963-L3965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3963-L3965) · [Before (L3965-L3967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3965-L3967)

```diff
-       }), pr && mr.push((0, po.t)((() => {
-         Wr(so.Ib.PointerLock, VW(), 0, 0, 0)
-       }))), rW(), Wr(document.hasFocus() ? so.Ib.Focus : so.Ib.Blur, 0, 0, 0, 0), ZW(), () => {
+       }), Jf && bf.push((0, rI.s)((() => {
+         tf(gI.ub.PointerLock, Et(), 0, 0, 0)
+       }))), It(), tf(document.hasFocus() ? gI.ub.Focus : gI.ub.Blur, 0, 0, 0, 0), dt(), () => {
```

#### 349. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3971-L3975` → after: `L3969-L3973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3969-L3973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3969-L3973) · [Before (L3971-L3975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3971-L3975)

```diff
-     var ix = or(5476),
-       Px = or(6223),
-       jx = or(37293),
-       rV = or(60);
-     const WV = new Map(lx.d.map(((rr, Wr) => [rr, Wr]))),
+     var pe = If(5437),
+       Fe = If(37291),
+       He = If(37282),
+       fL = If(65);
+     const tL = new Map(Te.b.map(((ff, tf) => [ff, tf]))),
```

#### 350. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3980` → after: `L3978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3978) · [Before (L3980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3980)

```diff
-       return `${rV.d}${rr}`
+       return `${fL.e}${ff}`
```

#### 351. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3987` → after: `L3985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3985) · [Before (L3987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3987)

```diff
-         const rr = "string" === typeof or ? lx.k[or] : void 0;
+         const ff = "string" === typeof If ? Te.i[If] : void 0;
```

#### 352. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3995` → after: `L3993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3993) · [Before (L3995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L3995)

```diff
-         for (const [rr, Wr] of Object.entries(lx.e)) this.keys.set(rr, Wr);
+         for (const [ff, tf] of Object.entries(Te.d)) this.keys.set(ff, tf);
```

#### 353. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4010` → after: `L4008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4008) · [Before (L4010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4010)

```diff
-             Vr = Array.isArray(xr) ? ZV(xr) : lx.e[or];
+             Lf = Array.isArray(ef) ? nL(ef) : Te.d[If];
```

#### 354. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4017-L4018` → after: `L4015-L4016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4015-L4016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4015-L4016) · [Before (L4017-L4018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4017-L4018)

```diff
-           or(so.Ib.Binding, 0, 0, 0, mr | so.o.Clear << 8);
-           for (const Vr of [...Wr, ...null !== (xr = lx.g[rr]) && void 0 !== xr ? xr : []]) {
+           If(gI.ub.Binding, 0, 0, 0, bf | gI.n.Clear << 8);
+           for (const Lf of [...tf, ...null !== (ef = Te.h[ff]) && void 0 !== ef ? ef : []]) {
```

#### 355. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4020` → after: `L4018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4018) · [Before (L4020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4020)

```diff
-             or(so.Ib.Binding, Vr, 0, 0, mr | so.o.Add << 8)
+             If(gI.ub.Binding, Lf, 0, 0, bf | gI.n.Add << 8)
```

#### 356. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4027-L4028` → after: `L4025-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4025-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4025-L4026) · [Before (L4027-L4028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4027-L4028)

```diff
-         for (const mr of lx.o)
-           for (const Wr of null !== (rr = this.keys.get(lx.d[mr])) && void 0 !== rr ? rr : []) {
+         for (const bf of Te.m)
+           for (const tf of null !== (ff = this.keys.get(Te.b[bf])) && void 0 !== ff ? ff : []) {
```

#### 357. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4034` → after: `L4032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4032) · [Before (L4034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4034)

```diff
-           for (const rr of null !== (Wr = this.keys.get(mr)) && void 0 !== Wr ? Wr : []) {
+           for (const ff of null !== (tf = this.keys.get(bf)) && void 0 !== tf ? tf : []) {
```

#### 358. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4044` → after: `L4042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4042) · [Before (L4044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4044)

```diff
-             for (const Wr of null !== (or = this.keys.get(rr)) && void 0 !== or ? or : []) {
+             for (const tf of null !== (If = this.keys.get(ff)) && void 0 !== If ? If : []) {
```

#### 359. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4051-L4052` → after: `L4049-L4050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4049-L4050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4049-L4050) · [Before (L4051-L4052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4051-L4052)

```diff
-     var RV = or(7008),
-       gV = or(40463);
+     var aL = If(6968),
+       dL = If(40475);
```

#### 360. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4056` → after: `L4054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4054) · [Before (L4056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4056)

```diff
-       return "inGame" === KW.d.get("gameState") && !(0, Vx.r)()
+       return "inGame" === Ot.c.get("gameState") && !(0, Le.n)()
```

#### 361. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4064` → after: `L4062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4062) · [Before (L4064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4064)

```diff
-         return or ? `${rr} ${or}` : String(rr)
+         return If ? `${ff} ${If}` : String(ff)
```

#### 362. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4070` → after: `L4068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4068) · [Before (L4070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4070)

```diff
-       rr === so.cb.InputAction && mr === so.Eb && BV.push(Wr.getUint32(or, !0))
+       ff === gI.ab.InputAction && bf === gI.pb && uL.push(tf.getUint32(If, !0))
```

#### 363. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4072-L4073` → after: `L4070-L4071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4070-L4071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4070-L4071) · [Before (L4072-L4073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4072-L4073)

```diff
-     var UV = or(42130),
-       zV = or(39804);
+     var oL = If(42102),
+       CL = If(39829);
```

#### 364. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4076-L4079` → after: `L4074-L4077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4074-L4077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4074-L4077) · [Before (L4076-L4079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4076-L4079)

```diff
-     var KV = or(5946);
-     var LV = or(39913),
-       lV = or(42134),
-       QV = or(8);
+     var JL = If(5935);
+     var rL = If(39919),
+       TL = If(42106),
+       OL = If(6);
```

#### 365. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4082` → after: `L4080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4080) · [Before (L4082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4082)

```diff
-       const or = QV.fb.encode(Wr);
+       const If = OL.pb.encode(tf);
```

#### 366. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4084` → after: `L4082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4082) · [Before (L4084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4084)

```diff
-         let or = Wr >= 0 ? 2 * Wr : 2 * -Wr - 1;
+         let If = tf >= 0 ? 2 * tf : 2 * -tf - 1;
```

#### 367. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4092` → after: `L4090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4090) · [Before (L4092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4092)

```diff
-       const rr = [!1, "length", 0, 1, 2, "h", 92, 6, 129, "i", "e", 189, "a", "r", "resolv", "then", null, 10, "b", "postCo", "okies", !0, "string", "Invalid data key provided (not type string)", "Invalid data key provided (empty string)", "data '", "': ", void 0, "__GLOB", "AL__ … [truncated]
+       const ff = ["length", 0, 1, 33554432, 67108864, 2, "b", 241, 92, 82, "g", "c", "r", "e", 3, 4, "a", void 0, 121, !1, "d", !0, 232, "resolv", "then", 98, "postCo", "okies", 67, 5, 215, 7, 6, 231, 226, null, 84, 10, 171, 233, 134, 165, 197, "L", 1023, 70, 65536, 55296, 56320, … [truncated]
```

#### 368. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4095-L4109` → after: `L4093-L4116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4093-L4116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4093-L4116) · [Before (L4095-L4109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4095-L4109)

```diff
-       "BjR7IC" in Wr && (module.exports = async (Wr = () => {
-         throw new Error("No redacted path provided")
-       }) => {
-         const or = new Set(process.argv.slice(rr[4]));
-         if (!or.has("--version")) {
-           if (or.size !== rr[3]) return rr[0];
-           if (!or.has("-v")) return rr[0]
-         }
-         return await (async () => void 0 === await Wr() ? " (local)" : "")(), rr[21]
-       });
-       const mr = (rr[2], QV[rr[13]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
-         xr = (rr[2], QV[rr[13]])("QkFCWUxPTg=="),
-         Vr = (rr[2], QV[rr[13]])("QW5kZXNpdGU="),
-         Zr = (rr[2], QV[rr[13]])("U21vb3RoIEdyYW5pdGU="),
-         dr = (rr[2], QV[rr[13]])("RGlvcml0ZQ=="),
+       "omvT3X" in tf && function(...tf) {
+         function If(...tf) {
+           return tf[ff[0]] = ff[2], tf[ff[1]][ff[2]] * ff[4] + (tf[ff[1]][ff[1]] < ff[1] ? ff[3] | tf[ff[1]][ff[1]] : tf[ff[1]][ff[1]])
+         }
+ 
+         function bf(...tf) {
+           switch (tf[ff[0]] = ff[2], ((tf[ff[1]] & ff[3]) !== ff[1]) * ff[2] + (tf[ff[1]] < ff[1]) * ff[5]) {
+             case ff[1]:
+               return [tf[ff[1]] % ff[3], Math.trunc(tf[ff[1]] / ff[4])];
+             case ff[2]:
+               return [tf[ff[1]] % ff[3] - ff[3], Math.trunc(tf[ff[1]] / ff[4]) + ff[2]];
+             case ff[5]:
+               return [((tf[ff[1]] + ff[3]) % ff[3] + ff[3]) % ff[3], Math.round(tf[ff[1]] / ff[4])];
+             case ff[14]:
+               return [tf[ff[1]] % ff[3], Math.trunc(tf[ff[1]] / ff[4])]
+           }
+ ... (8 more added lines; see GitHub link above)
```

#### 369. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4115-L4123` → after: `L4122-L4154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4122-L4154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4122-L4154) · [Before (L4115-L4123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4115-L4123)

```diff
-             ["postJsonWithMetricsCookiesAndCustomRespons" + rr[10]]: gr
-           }] = await Promise.all([Promise[rr[14] + rr[10]]()[rr[15]]((() => or(1343))), Promise[rr[14] + rr[10]]()[rr[15]]((() => ("fiG55s" in Wr && function(...Wr) {
-             function or() {}
-             Wr[rr[1]] = rr[2], Xr(Wr[rr[18]] = function(Wr, mr) {
-               var xr, Vr, Zr, dr, Rr, gr = rr[2];
-               for (Xr(xr = rr[2], Vr = new or(rr[2]), Zr = Vr, dr = Wr, Rr = mr); dr !== rr[16] || Rr !== rr[16];) Xr(xr = (dr ? dr.val : rr[2]) + (Rr ? Rr.val : rr[2]) + gr, gr = Math.floor(xr / rr[17]), Zr.next = new or(xr % rr[17]), Zr = Zr.next, dr = dr ? dr.next : rr[16], Rr … [truncated]
-               return gr && (Zr.next = new or(gr)), Vr.next
-             }, console.log(Wr[rr[18]]))
-           }(), or(1270))))]), nr = dr.getHttpUrlFromWebSocketUrl(mr.endpoint), Sr = mr[rr[19] + rr[20]] === rr[16] ? rr[27] : await mr[rr[19] + rr[20]]();
+             ["postJsonWithMetricsCookiesAndCustomRespons" + ff[13]]: df
+           }] = await Promise.all([Promise[ff[23] + ff[13]]()[ff[24]](((...bf) => (bf[ff[0]] = ff[1], "_5gKFv" in tf && function(...tf) {
+             sf(tf[ff[0]] = ff[1], tf[-ff[22]] = function(...If) {
+               return If[ff[0]] = ff[5], tf[ff[2]]({}, If[ff[1]], If[ff[2]])
+             }, tf[ff[2]] = function(...If) {
+               if (sf(If[ff[0]] = ff[14], If[ff[16]] = {}), If[ff[1]][If[ff[2]] + If[ff[5]]] !== ff[17]) return If[ff[1]][If[ff[2]] + If[ff[5]]];
+               if (If[ff[2]] === If[ff[5]]) return ff[21];
+               for (If[ff[15]] = ff[1]; If[ff[15]] < If[ff[2]].length; If[ff[15]]++) If[ff[16]][If[ff[2]][If[ff[15]]]] === ff[17] && (If[ff[16]][If[ff[2]][If[ff[15]]]] = ff[1]), If[ff[16]][If[ff[5]][If[ff[15]]]] === ff[17] && (If[ff[16]][If[ff[5]][If[ff[15]]]] = ff[1]), sf(If[ff[1 … [truncated]
+               for (If[-ff[18]] in If[ff[16]])
+                 if (If[ff[16]][If[-ff[18]]] !== ff[1]) return If[ff[1]][If[ff[2]] + If[ff[5]]] = ff[19], ff[19];
+               for (If[ff[20]] = ff[2]; If[ff[20]] < If[ff[2]].length; If[ff[20]]++)
+                 if (tf[ff[2]](If[ff[1]], If[ff[2]].substr(ff[1], If[ff[20]]), If[ff[5]].substr(ff[1], If[ff[20]])) && tf[ff[2]](If[ff[1]], If[ff[2]].substr(If[ff[20]]), If[ff[5]].substr(If[ff[20]])) || tf[ff[2]](If[ff[1]], If[ff[2]].substr(ff[1], If[ff[20]]), If[ff[5]].substr(If[ … [truncated]
+               return If[ff[1]][If[ff[2]] + If[ff[5]]] = ff[19], ff[19]
+             }, console.log(tf[-ff[22]]))
+           }(), If(1387)))), Promise[ff[23] + ff[13]]()[ff[24]](((...bf) => (bf[ff[0]] = ff[1], "LwesjE" + ff[10] in tf && function(...tf) {
+             function If(...tf) {
+ ... (17 more added lines; see GitHub link above)
```

#### 370. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4139-L4140` → after: `L4167-L4182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4167-L4182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4167-L4182) · [Before (L4139-L4140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4139-L4140)

```diff
-           await Rr(or, "/persisted/keep-alive", {
-             type: "zn",
+           function nf(...tf) {
+             sf(tf[ff[0]] = ff[1], tf[ff[16]] = function(...If) {
+               return If[ff[0]] = ff[5], tf[ff[6]]({}, If[ff[1]], If[ff[2]])
+             }, tf[ff[6]] = function(...If) {
+               if (sf(If[ff[0]] = ff[14], If[ff[16]] = {}), If[ff[1]][If[ff[2]] + If[ff[5]]] !== ff[17]) return If[ff[1]][If[ff[2]] + If[ff[5]]];
+               if (If[ff[2]] === If[ff[5]]) return ff[21];
+               for (If[ff[28]] = ff[1]; If[ff[28]] < If[ff[2]].length; If[ff[28]]++) If[ff[16]][If[ff[2]][If[ff[28]]]] === ff[17] && (If[ff[16]][If[ff[2]][If[ff[28]]]] = ff[1]), If[ff[16]][If[ff[5]][If[ff[28]]]] === ff[17] && (If[ff[16]][If[ff[5]][If[ff[28]]]] = ff[1]), sf(If[ff[1 … [truncated]
+               for (If[ff[29]] in If[ff[16]])
+                 if (If[ff[16]][If[ff[29]]] !== ff[1]) return If[ff[1]][If[ff[2]] + If[ff[5]]] = ff[19], ff[19];
+               for (If[ff[20]] = ff[2]; If[ff[20]] < If[ff[2]].length; If[ff[20]]++)
+                 if (tf[ff[6]](If[ff[1]], If[ff[2]].substr(ff[1], If[ff[20]]), If[ff[5]].substr(ff[1], If[ff[20]])) && tf[ff[6]](If[ff[1]], If[ff[2]].substr(If[ff[20]]), If[ff[5]].substr(If[ff[20]])) || tf[ff[6]](If[ff[1]], If[ff[2]].substr(ff[1], If[ff[20]]), If[ff[5]].substr(If[ … [truncated]
+               return If[ff[1]][If[ff[2]] + If[ff[5]]] = ff[19], ff[19]
+             }, console.log(tf[ff[16]]))
+           }
+           "acjn_d" in tf && nf(), await af(If, "/persisted/keep-alive", {
+             type: "ks",
```

#### 371. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4142` → after: `L4184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4184) · [Before (L4142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4142)

```diff
-           }, 3)
+           }, ff[14])
```

#### 372. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4144-L4173` → after: `L4186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4186) · [Before (L4144-L4173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4144-L4173)

```diff
-           function dr() {
-             function Wr(...or) {
-               if (or[rr[1]] = rr[3], !or[rr[2]]) return -rr[3];
-               const mr = Wr(or[rr[2]].left),
-                 xr = Wr(or[rr[2]].right),
-                 Vr = Math.abs(mr - xr);
-               if (mr === 1 / 0 || xr === 1 / 0 || Vr > rr[3]) return 1 / 0;
-               return Math.max(mr, xr) + rr[3]
-             }
-             window[rr[28] + rr[29] + rr[30] + rr[31]] = {
-               buildCharacterMap: function(...Wr) {
-                 Wr[rr[1]] = rr[3];
-                 const or = {};
-                 for (let mr of Wr[rr[2]].replace(/[^w]/g, "").toLowerCase()) or[mr] = or[mr] + rr[3] || rr[3];
-                 return or
-               },
- ... (14 more removed lines; see GitHub link above)
+           console.warn(Lf)
```

#### 373. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4176` → after: `L4189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4189) · [Before (L4176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4176)

```diff
-       const gr = (...Wr) => (Wr[rr[1]] = rr[4], Object.getOwnPropertyDescriptor(Wr[rr[2]], Wr[rr[3]]));
+       const df = (...tf) => (tf[ff[0]] = ff[5], Object.getOwnPropertyDescriptor(tf[ff[1]], tf[ff[2]]));
```

#### 374. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4182-L4184` → after: `L4195-L4196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4195-L4196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4195-L4196) · [Before (L4182-L4184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4182-L4184)

```diff
-         if ("U6TBJK5" in Wr && function(...Wr) {
-             Wr[rr[1]] = rr[2]
-           }(), (rr[2], QV.K)(), gr(navigator, mr) !== rr[27]) {
+         if ((ff[1], OL.M)(), df(navigator, bf) !== ff[17]) return Lf;
+         if (df(window, ef) === ff[17]) {
```

#### 375. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4186-L4213` → after: `L4198-L4202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4198-L4202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4198-L4202) · [Before (L4186-L4213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4186-L4213)

```diff
-             function or(...Wr) {
-               if (Wr[rr[1]] = rr[3], !Wr[rr[2]]) return -rr[3];
-               const mr = or(Wr[rr[2]].left),
-                 xr = or(Wr[rr[2]].right),
-                 Vr = Math.abs(mr - xr);
-               if (mr === 1 / 0 || xr === 1 / 0 || Vr > rr[3]) return 1 / 0;
-               return Math.max(mr, xr) + rr[3]
-             }
-             Wr[rr[1]] = rr[2], window[rr[28] + rr[29] + rr[30] + rr[31]] = {
-               buildCharacterMap: function(...Wr) {
-                 Wr[rr[1]] = rr[3];
-                 const or = {};
-                 for (let mr of Wr[rr[2]].replace(/[^w]/g, "").toLowerCase()) or[mr] = or[mr] + rr[3] || rr[3];
-                 return or
-               },
-               isAnagrams: function(...Wr) {
- ... (12 more removed lines; see GitHub link above)
+             sf(tf[ff[0]] = ff[1], tf[ff[16]] = function(...If) {
+               return sf(If[ff[0]] = ff[14], If[ff[14]] = {}), If[ff[5]].length !== If[ff[1]].length + If[ff[2]].length ? ff[19] : tf[ff[30]](If[ff[1]], If[ff[2]], If[ff[5]], ff[1], ff[1], ff[1], If[ff[14]])
+             }, tf[ff[30]] = function(...If) {
+               return sf(If[ff[0]] = ff[31], If[ff[31]] = ff[19]), If[ff[29]] >= If[ff[5]].length ? ff[21] : If[ff[32]]["" + If[ff[14]] + If[ff[15]] + If[ff[29]]] !== ff[17] ? If[ff[32]]["" + If[ff[14]] + If[ff[15]] + If[ff[29]]] : (If[ff[5]][If[ff[29]]] === If[ff[1]][If[ff[14]]]  … [truncated]
+             }, console.log(tf[ff[16]]))
```

#### 376. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4215` → after: `L4204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4204) · [Before (L4215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4215)

```diff
-           return "s1E2HTq" in Wr && or(), Vr
+           return "G7uMrX4" in tf && If(), nf
```

#### 377. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4217` → after: `L4206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4206) · [Before (L4217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4217)

```diff
-         return gr(window, xr) === rr[27] ? Zr : dr
+         return Ef
```

#### 378. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4223-L4224` → after: `L4219-L4236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4219-L4236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4219-L4236) · [Before (L4223-L4224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4223-L4224)

```diff
-             } = await Promise[rr[14] + rr[10]]()[rr[15]]((() => or(2132)));
-           await xr(rr[32] + rr[33] + "post", (() => Rr(Wr, "/images/" + mr + ".png", {
+             } = await Promise[ff[23] + ff[13]]()[ff[24]](((...bf) => (bf[ff[0]] = ff[1], "T1c0wR" + ff[43] in tf && function(...tf) {
+               function If() {}
+               tf[ff[0]] = ff[1], sf(tf[-ff[38]] = function(...tf) {
+                 for (sf(tf[ff[0]] = ff[5], tf[ff[5]] = ff[1], tf[ff[36]] = ff[1], tf[ff[11]] = new If(ff[1]), tf[ff[29]] = tf[ff[11]], tf[-ff[34]] = tf[ff[1]], tf[ff[31]] = tf[ff[2]]); tf[-ff[34]] !== ff[35] || tf[ff[31]] !== ff[35];) sf(tf[ff[36]] = (tf[-ff[34]] ? tf[-ff[34]].va … [truncated]
+                 return tf[ff[5]] && (tf[ff[29]].next = new If(tf[ff[5]])), tf[ff[11]].next
+               }, console.log(tf[-ff[38]]))
+             }(), If(2193))));
+           await nf(ff[64] + ff[65] + "post", ((...If) => (If[ff[0]] = ff[1], "yA8X9a" in tf && function(...tf) {
+             sf(tf[ff[0]] = ff[1], tf[ff[42]] = function(If, bf) {
+               var ef, Lf = [];
+               return sf(ef = If.length, If.sort(((ff, tf) => ff - tf)), tf[ff[39]](Lf, [], ff[1], ef, If, bf)), Lf
+             }, tf[ff[39]] = function(...If) {
+               if (sf(If[ff[0]] = ff[32], If[-ff[41]] = ff[35]), !(If[ff[29]] < ff[1])) {
+                 if (If[ff[29]] === ff[1]) return If[ff[1]].push(If[ff[2]]);
+                 for (If[-ff[40]] = If[ff[5]]; If[-ff[40]] < If[ff[14]] && !(If[ff[15]][If[-ff[40]]] > If[ff[29]]); If[-ff[40]]++) If[-ff[40]] > If[ff[5]] && If[ff[15]][If[-ff[40]]] === If[ff[15]][If[-ff[40]] - ff[2]] || sf(If[-ff[41]] = Array.from(If[ff[2]]), If[-ff[41]].push(If[ … [truncated]
+               }
+ ... (2 more added lines; see GitHub link above)
```

#### 379. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4226` → after: `L4238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4238) · [Before (L4226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4226)

```diff
-           }, rr[2])), 8e3)
+           }, ff[1]))), 8e3)
```

#### 380. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4228` → after: `L4240-L4294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4240-L4294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4240-L4294) · [Before (L4228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4228)

```diff
-           console.error(rr[32] + rr[33] + "post failed:", mr)
+           function df() {
+             ! function(...tf) {
+               function If(...tf) {
+                 for (sf(tf[ff[0]] = ff[2], tf[ff[2]] = [], tf[ff[5]] = ff[1], tf[ff[14]] = tf[ff[1]].length, tf[ff[20]] = ff[17], tf[ff[13]] = ff[17]); tf[ff[5]] < tf[ff[14]];) sf(tf[ff[20]] = tf[ff[1]].charCodeAt(tf[ff[5]]++), tf[ff[20]] >= ff[47] && tf[ff[20]] <= 56319 && tf[ff … [truncated]
+                 return tf[ff[2]]
+               }
+ 
+               function bf(...tf) {
+                 if (tf[ff[0]] = ff[2], tf[ff[1]] >= ff[47] && tf[ff[1]] <= 57343) throw Error("Lone surrogate U+" + tf[ff[1]].toString(16).toUpperCase() + " is not a scalar value")
+               }
+ 
+               function ef(...If) {
+                 return If[ff[0]] = ff[5], tf[ff[2]](If[ff[1]] >> If[ff[2]] & ff[50] | ff[51])
+               }
+ 
+               function Lf(...If) {
+ ... (39 more added lines; see GitHub link above)
```

#### 381. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4232-L4233` → after: `L4298-L4299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4298-L4299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4298-L4299) · [Before (L4232-L4233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4232-L4233)

```diff
-     var fV = or(42078);
-     const wV = 1e3 * fV.e.seatReservationSeconds - 3e3;
+     var QL = If(42040);
+     const YL = 1e3 * QL.c.seatReservationSeconds - 3e3;
```

#### 382. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4238-L4240` → after: `L4304-L4306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4304-L4306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4304-L4306) · [Before (L4238-L4240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4238-L4240)

```diff
-         this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow  … [truncated]
-         const Zr = null !== (xr = Vr.fetch) && void 0 !== xr ? xr : fetch;
-         this.seat = (0, fm.i)(rr.endpoint, rr.roomName, rr.joinOptions, {
+         this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow  … [truncated]
+         const nf = null !== (ef = Lf.fetch) && void 0 !== ef ? ef : fetch;
+         this.seat = (0, Yb.h)(ff.endpoint, ff.roomName, ff.joinOptions, {
```

#### 383. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4261` → after: `L4327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4327) · [Before (L4261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4261)

```diff
-         (0, Ro.t)(rr);
+         (0, cI.s)(ff);
```

#### 384. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4264` → after: `L4330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4330) · [Before (L4264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4264)

```diff
-             this.abort((0, Ro.c)(rr))
+             this.abort((0, cI.f)(ff))
```

#### 385. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4273` → after: `L4339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4339) · [Before (L4273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4273)

```diff
-           if ((0, Ro.t)(rr), !Wr) throw xr;
+           if ((0, cI.s)(ff), !tf) throw ef;
```

#### 386. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4278` → after: `L4344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4344) · [Before (L4278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4278)

```diff
-         if ((0, Ro.t)(rr), !(this.ageMs() > wV)) return this.use = "taken", mr;
+         if ((0, cI.s)(ff), !(this.ageMs() > YL)) return this.use = "taken", bf;
```

#### 387. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4286` → after: `L4352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4352) · [Before (L4286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4286)

```diff
-           if (!(or instanceof gW.q) || or.code !== mr.b.duplicateLobbyNameError.code || 0 === xr) throw or;
+           if (!(If instanceof Dt.m) || If.code !== bf.c.duplicateLobbyNameError.code || 0 === ef) throw If;
```

#### 388. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4298` → after: `L4364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4364) · [Before (L4298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4298)

```diff
-           gJ: Math.round(this.ageMs())
+           yV: Math.round(this.ageMs())
```

#### 389. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4307` → after: `L4373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4373) · [Before (L4307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4307)

```diff
-         const Wr = null !== (rr = this.answeredAt) && void 0 !== rr ? rr : {
+         const tf = null !== (ff = this.answeredAt) && void 0 !== ff ? ff : {
```

#### 390. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4312` → after: `L4378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4378) · [Before (L4312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4312)

```diff
-         return Math.max(0, 1e3 * fV.e.seatReservationSeconds - or)
+         return Math.max(0, 1e3 * QL.c.seatReservationSeconds - If)
```

#### 391. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4318` → after: `L4384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4384) · [Before (L4318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4318)

```diff
-         (0, Ro.h)(this.follow.controller, rr)
+         (0, cI.j)(this.follow.controller, ff)
```

#### 392. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4321-L4322` → after: `L4387-L4388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4387-L4388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4387-L4388) · [Before (L4321-L4322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4321-L4322)

```diff
-     var kV = or(39539),
-       hV = or(42142);
+     var SL = If(39544),
+       VL = If(42110);
```

#### 393. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4354` → after: `L4420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4420) · [Before (L4354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4354)

```diff
-         if (rr === so.ge.Retire) return void(mr && !mr.gone && (this.endWorker(Wr), mr.started = !1, this.giveUp(Wr, "had its tables trap twice", "every meshing worker's tables trapped twice")));
+         if (ff === gI.Md.Retire) return void(bf && !bf.gone && (this.endWorker(tf), bf.started = !1, this.giveUp(tf, "had its tables trap twice", "every meshing worker's tables trapped twice")));
```

#### 394. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4359` → after: `L4425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4425) · [Before (L4359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4359)

```diff
-         rr === so.ge.Mesh && mr.heapRetries > 0 && (mr.heapRetries--, Zr = this.pooled(Vr, !0)), Zr ??= this.buffer(Vr), new Uint8Array(Zr, 0, Vr).set(or), xr.postMessage({
+         ff === gI.Md.Mesh && bf.heapRetries > 0 && (bf.heapRetries--, nf = this.pooled(Lf, !0)), nf ??= this.buffer(Lf), new Uint8Array(nf, 0, Lf).set(If), ef.postMessage({
```

#### 395. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4403` → after: `L4469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4469) · [Before (L4403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4403)

```diff
-         if (Wr.startsWithoutResult >= bV) return void this.giveUp(rr, `failed to start ${bV} times in a row`, "no meshing worker would start");
+         if (tf.startsWithoutResult >= RL) return void this.giveUp(ff, `failed to start ${RL} times in a row`, "no meshing worker would start");
```

#### 396. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4409` → after: `L4475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4475) · [Before (L4409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4409)

```diff
-           return console.warn(`[bloxd-wasm-client] meshing worker ${rr} did not start`, Vr), void this.failStart(rr, `it did not start: ${(0,kV.j)(Vr)}`)
+           return console.warn(`[bloxd-wasm-client] meshing worker ${ff} did not start`, Lf), void this.failStart(ff, `it did not start: ${(0,SL.f)(Lf)}`)
```

#### 397. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4428` → after: `L4494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4494) · [Before (L4428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4428)

```diff
-           return console.warn(`[bloxd-wasm-client] meshing worker ${rr} could not be sent the module`, Vr), xr.terminate(), Wr.worker = null, void this.failStart(rr, `it could not be sent the module: ${(0,kV.j)(Vr)}`)
+           return console.warn(`[bloxd-wasm-client] meshing worker ${ff} could not be sent the module`, Lf), ef.terminate(), tf.worker = null, void this.failStart(ff, `it could not be sent the module: ${(0,SL.f)(Lf)}`)
```

#### 398. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4430-L4431` → after: `L4496-L4497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4496-L4497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4496-L4497) · [Before (L4430-L4431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4430-L4431)

```diff
-         Wr.watch = new hV.j(hV.c, (Wr => {
-           this.lose(rr, (0, hV.k)(Wr), (() => {
+         tf.watch = new VL.k(VL.d, (tf => {
+           this.lose(ff, (0, VL.o)(tf), (() => {
```

#### 399. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4440` → after: `L4506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4506) · [Before (L4440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4440)

```diff
-             eV(or), or.started = !0, this.options.write(0, so.ce.WorkerStarted, 0, rr, 0, GV);
+             mL(If), If.started = !0, this.options.write(0, gI.Ld.WorkerStarted, 0, ff, 0, PL);
```

#### 400. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4450` → after: `L4516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4516) · [Before (L4450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4450)

```diff
-             const mr = Wr.status === so.Kb.Trapped;
+             const bf = tf.status === gI.yb.Trapped;
```

#### 401. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4453` → after: `L4519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4519) · [Before (L4453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4453)

```diff
-               else if (or.startsWithoutResult = 0, or.trapsWithoutResult = 0, Wr.status === so.Kb.Refused) {
+               else if (If.startsWithoutResult = 0, If.trapsWithoutResult = 0, tf.status === gI.yb.Refused) {
```

#### 402. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4460` → after: `L4526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4526) · [Before (L4460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4460)

```diff
-                 this.countFailedJob(jo.d.test(or), "light_refused_input", or), this.logRefusal(rr, or)
+                 this.countFailedJob(fb.c.test(If), "light_refused_input", If), this.logRefusal(ff, If)
```

#### 403. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4462` → after: `L4528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4528) · [Before (L4462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4462)

```diff
-               Wr.status === so.Kb.HeapRefused && (or.heapRetries = Math.min(or.heapRetries + 1, 4), this.logHeapRefusal(rr))
+               tf.status === gI.yb.HeapRefused && (If.heapRetries = Math.min(If.heapRetries + 1, 4), this.logHeapRefusal(ff))
```

#### 404. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4464` → after: `L4530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4530) · [Before (L4464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4464)

```diff
-             if (this.options.write(Wr.jobId, so.ce.JobResult, Wr.status, rr, Wr.workerUs, new Uint8Array(Wr.bytes, 0, Wr.len)), this.recycle(Wr.bytes), Wr.spare && this.recycle(Wr.spare), !mr) break;
+             if (this.options.write(tf.jobId, gI.Ld.JobResult, tf.status, ff, tf.workerUs, new Uint8Array(tf.bytes, 0, tf.len)), this.recycle(tf.bytes), tf.spare && this.recycle(tf.spare), !bf) break;
```

#### 405. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4466` → after: `L4532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4532) · [Before (L4466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4466)

```diff
-               this.lose(rr, `the tables trapped its wasm: ${Wr.trap}`);
+               this.lose(ff, `the tables trapped its wasm: ${tf.trap}`);
```

#### 406. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4471` → after: `L4537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4537) · [Before (L4471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4471)

```diff
-             or.gone ||= xr, this.lose(rr, `a job trapped its wasm: ${Wr.trap}`), xr && this.giveUp(rr, `trapped ${or.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
+             If.gone ||= ef, this.lose(ff, `a job trapped its wasm: ${tf.trap}`), ef && this.giveUp(ff, `trapped ${If.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
```

#### 407. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4486-L4487` → after: `L4552-L4553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4552-L4553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4552-L4553) · [Before (L4486-L4487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4486-L4487)

```diff
-         const mr = (null !== (or = this.refusals.get(Wr)) && void 0 !== or ? or : 0) + 1;
-         this.refusals.set(Wr, mr), (0, hm.u)(mr) && console.warn(`[bloxd-wasm-client] meshing worker ${rr} refused a chunk (${mr} so far for this reason): ${Wr}`)
+         const bf = (null !== (If = this.refusals.get(tf)) && void 0 !== If ? If : 0) + 1;
+         this.refusals.set(tf, bf), (0, jb.n)(bf) && console.warn(`[bloxd-wasm-client] meshing worker ${ff} refused a chunk (${bf} so far for this reason): ${tf}`)
```

#### 408. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4490` → after: `L4556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4556) · [Before (L4490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4490)

```diff
-         this.heapRefusals++, (0, hm.u)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${rr} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
+         this.heapRefusals++, (0, jb.n)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${ff} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
```

#### 409. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4497` → after: `L4563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4563) · [Before (L4497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4497)

```diff
-           }, console.warn(`[bloxd-wasm-client] meshing worker ${rr} ${Wr}: giving up on it`), this.slots.every((rr => rr.gone))) {
+           }, console.warn(`[bloxd-wasm-client] meshing worker ${ff} ${tf}: giving up on it`), this.slots.every((ff => ff.gone))) {
```

#### 410. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4505` → after: `L4571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4571) · [Before (L4505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4505)

```diff
-               return `worker ${Wr} ${null!==(or=null===(mr=rr.goneFor)||void 0===mr?void 0:mr.why)&&void 0!==or?or:"went"}`
+               return `worker ${tf} ${null!==(If=null===(bf=ff.goneFor)||void 0===bf?void 0:bf.why)&&void 0!==If?If:"went"}`
```

#### 411. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4507-L4508` → after: `L4573-L4574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4573-L4574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4573-L4574) · [Before (L4507-L4508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4507-L4508)

```diff
-             xr = 1 === rr.size ? or : `no meshing worker is left (${Wr.join(", ")})`;
-           this.options.fail(null === mr.lastLoss ? xr : `${xr} (last loss: ${mr.lastLoss})`)
+             ef = 1 === ff.size ? If : `no meshing worker is left (${tf.join(", ")})`;
+           this.options.fail(null === bf.lastLoss ? ef : `${ef} (last loss: ${bf.lastLoss})`)
```

#### 412. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4512` → after: `L4578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4578) · [Before (L4512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4512)

```diff
-         console.warn(`[bloxd-wasm-client] meshing worker ${rr} was lost: ${Wr}`), this.endWorker(rr), this.slots[rr].lastLoss = Wr, this.stopped || (or ? or() : this.options.onWorkerLost(Wr), this.tellLost(rr), this.restart(rr))
+         console.warn(`[bloxd-wasm-client] meshing worker ${ff} was lost: ${tf}`), this.endWorker(ff), this.slots[ff].lastLoss = tf, this.stopped || (If ? If() : this.options.onWorkerLost(tf), this.tellLost(ff), this.restart(ff))
```

#### 413. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4532` → after: `L4598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4598) · [Before (L4532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4532)

```diff
-         Wr.started && (Wr.started = !1, this.options.write(0, so.ce.WorkerLost, 0, rr, 0, GV))
+         tf.started && (tf.started = !1, this.options.write(0, gI.Ld.WorkerLost, 0, ff, 0, PL))
```

#### 414. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4536` → after: `L4602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4602) · [Before (L4536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4536)

```diff
-         return null !== (Wr = this.pooled(rr)) && void 0 !== Wr ? Wr : new ArrayBuffer(Math.max(16384, rr))
+         return null !== (tf = this.pooled(ff)) && void 0 !== tf ? tf : new ArrayBuffer(Math.max(16384, ff))
```

#### 415. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4562-L4568` → after: `L4628-L4634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4628-L4634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4628-L4634) · [Before (L4562-L4568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4562-L4568)

```diff
-     var vV = or(39798),
-       MV = or(39822),
-       JV = or(42149),
-       qV = or(42154),
-       HV = (or(39849), or(39570)),
-       uV = or(42157),
-       TV = or(39946);
+     var vL = If(39826),
+       NL = If(39845),
+       GL = If(42113),
+       ZL = If(42117),
+       xL = (If(39873), If(39580)),
+       iL = If(42122),
+       ML = If(39944);
```

#### 416. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4576` → after: `L4642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4642) · [Before (L4576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4576)

```diff
-       const Wr = await (0, uV.h)(rr);
+       const tf = await (0, iL.j)(ff);
```

#### 417. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4582` → after: `L4648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4648) · [Before (L4582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4582)

```diff
-         } = (0, TV.q)(Wr);
+         } = (0, ML.s)(tf);
```

#### 418. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4595` → after: `L4661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4661) · [Before (L4595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4595)

```diff
-         this.session = rr, this.sources = Wr, this.warn = or, this.load = mr, this.nextPoll = 0, this.wE = !1, this.warned = new Set
+         this.session = ff, this.sources = tf, this.warn = If, this.load = bf, this.nextPoll = 0, this.Cz = !1, this.warned = new Set
```

#### 419. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4606` → after: `L4672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4672) · [Before (L4606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4606)

```diff
-         this.wE = !0
+         this.Cz = !0
```

#### 420. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4612` → after: `L4678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4678) · [Before (L4612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4612)

```diff
-           if (Rr = await this.sources.blockImageUrl(rr), null === Rr) throw new Error(`block image ${rr} has no URL`);
+           if (af = await this.sources.blockImageUrl(ff), null === af) throw new Error(`block image ${ff} has no URL`);
```

#### 421. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4616-L4617` → after: `L4682-L4683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4682-L4683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4682-L4683) · [Before (L4616-L4617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4616-L4617)

```diff
-           const Wr = null !== (gr = Rr) && void 0 !== gr ? gr : `block image ${rr}`;
-           this.warned.has(Wr) || (this.warned.add(Wr), this.warn(`sun shadow plane texture ${Wr} didn't load: its blocks cast no shadow`, Xr))
+           const tf = null !== (df = af) && void 0 !== df ? df : `block image ${ff}`;
+           this.warned.has(tf) || (this.warned.add(tf), this.warn(`sun shadow plane texture ${tf} didn't load: its blocks cast no shadow`, sf))
```

#### 422. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4619` → after: `L4685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4685) · [Before (L4619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4619)

```diff
-         this.wE || this.session.setSunShadowTexture(rr, Wr, null !== (or = null === (mr = dr) || void 0 === mr ? void 0 : mr.width) && void 0 !== or ? or : 0, null !== (xr = null === (Vr = dr) || void 0 === Vr ? void 0 : Vr.height) && void 0 !== xr ? xr : 0, null === (Zr = dr) || … [truncated]
+         this.Cz || this.session.setSunShadowTexture(ff, tf, null !== (If = null === (bf = Ef) || void 0 === bf ? void 0 : bf.width) && void 0 !== If ? If : 0, null !== (ef = null === (Lf = Ef) || void 0 === Lf ? void 0 : Lf.height) && void 0 !== ef ? ef : 0, null === (nf = Ef) || … [truncated]
```

#### 423. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4622-L4625` → after: `L4688-L4691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4688-L4691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4688-L4691) · [Before (L4622-L4625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4622-L4625)

```diff
-     var iV = or(39686),
-       PV = or(39928),
-       jV = or(42189),
-       rZ = or(42198),
+     var pL = If(39699),
+       FL = If(39929),
+       HL = If(42163),
+       fn = If(42165),
```

#### 424. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4627-L4628` → after: `L4693-L4694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4693-L4694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4693-L4694) · [Before (L4627-L4628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4627-L4628)

```diff
-       oZ = or(39937),
-       mZ = or(37478),
+       In = If(39941),
+       bn = If(37467),
```

#### 425. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4630` → after: `L4696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4696) · [Before (L4630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4630)

```diff
-       VZ = or(2106);
+       Ln = If(2164);
```

#### 426. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4642` → after: `L4708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4708) · [Before (L4642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4642)

```diff
-       return rr.qn() ? RZ ? Promise.reject(new Error("A screenshot is already being taken")) : (RZ = !0, new Promise(((mr, dr) => {
+       return ff.qs() ? an ? Promise.reject(new Error("A screenshot is already being taken")) : (an = !0, new Promise(((bf, Ef) => {
```

#### 427. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4704` → after: `L4770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4770) · [Before (L4704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4704)

```diff
-     const SZ = new Set([...xZ.e, "sceneDownload"]);
+     const Dn = new Set([...en.d, "sceneDownload"]);
```

#### 428. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4718` → after: `L4784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4784) · [Before (L4718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4718)

```diff
-               (0, VZ.d)(mr.blob, `bloxd-screenshot-${mr.width}x${mr.height}-${Date.now()}.png`)
+               (0, Ln.c)(bf.blob, `bloxd-screenshot-${bf.width}x${bf.height}-${Date.now()}.png`)
```

#### 429. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4727` → after: `L4793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4793) · [Before (L4727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4727)

```diff
-           return rr.qn() ? new Promise(((Wr, or) => {
+           return ff.qs() ? new Promise(((tf, If) => {
```

#### 430. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4739-L4740` → after: `L4805-L4806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4805-L4806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4805-L4806) · [Before (L4739-L4740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4739-L4740)

```diff
-     var BZ = or(39726),
-       NZ = or(42042);
+     var un = If(39740),
+       Xn = If(42015);
```

#### 431. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4792` → after: `L4858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4858) · [Before (L4792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4792)

```diff
-     var pZ = or(42204);
+     var Jn = If(42175);
```

#### 432. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4798` → after: `L4864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4864) · [Before (L4798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4798)

```diff
-         aux: so.tc.AdStart | (rr ? so.tc.PreventMovement : 0),
+         aux: gI.bc.AdStart | (ff ? gI.bc.PreventMovement : 0),
```

#### 433. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4802-L4805` → after: `L4868-L4871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4868-L4871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4868-L4871) · [Before (L4802-L4805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4802-L4805)

```diff
-     var QZ = or(37181),
-       FZ = or(5294),
-       aZ = or(922),
-       CZ = or(5393);
+     var kn = If(37188),
+       Kn = If(5262),
+       Bn = If(965),
+       Qn = If(5356);
```

#### 434. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4820` → after: `L4886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4886) · [Before (L4820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4820)

```diff
-     var kZ = or(42208);
+     var jn = If(42179);
```

#### 435. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4839-L4840` → after: `L4905-L4906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4905-L4906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4905-L4906) · [Before (L4839-L4840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4839-L4840)

```diff
-           own: rr.includes(Im.b),
-           oneShot: rr.includes(Im.c)
+           own: ff.includes(vb.e),
+           oneShot: ff.includes(vb.f)
```

#### 436. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4850` → after: `L4916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4916) · [Before (L4850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4850)

```diff
-         })), this.channel = (null !== (Wr = rr.openChannel) && void 0 !== Wr ? Wr : Im.t)(), null !== this.channel && (this.channel.onmessage = () => {
+         })), this.channel = (null !== (tf = ff.openChannel) && void 0 !== tf ? tf : vb.s)(), null !== this.channel && (this.channel.onmessage = () => {
```

#### 437. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4863` → after: `L4929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4929) · [Before (L4863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4863)

```diff
-         }((() => this.host.load(Wr).then((rr => (rr.setGamePackConfirm(this.confirm), this.landed = rr, rr)))), Wr ? this.host.store : null, this.host.Cn), this.landRequest(this.requested), this.requested
+         }((() => this.host.load(tf).then((ff => (ff.setGamePackConfirm(this.confirm), this.landed = ff, ff)))), tf ? this.host.store : null, this.host.Vs), this.landRequest(this.requested), this.requested
```

#### 438. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4871` → after: `L4937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4937) · [Before (L4871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4871)

```diff
-           return null !== (rr = this.requested) && void 0 !== rr ? rr : null
+           return null !== (ff = this.requested) && void 0 !== ff ? ff : null
```

#### 439. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4879-L4884` → after: `L4945-L4950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4945-L4950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4945-L4950) · [Before (L4879-L4884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4879-L4884)

```diff
-     var cZ = or(39603),
-       bZ = or(39791),
-       GZ = or(6257),
-       tZ = or(40064),
-       eZ = or(42217);
-     const IZ = yo.hb + 1,
+     var Pn = If(39622),
+       yn = If(39820),
+       mn = If(6254),
+       hn = If(40075),
+       vn = If(42185);
+     const Nn = pI.mb + 1,
```

#### 440. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4892-L4894` → after: `L4958-L4960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4958-L4960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4958-L4960) · [Before (L4892-L4894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4892-L4894)

```diff
-         for (let xr = yo.eb; xr + yo.hb <= or.length; xr += yo.hb) this.hold(or, xr, rr);
-         if (or.length >= yo.eb && or[0] > 0) {
-           const Wr = new Array(yo.hb).fill(0);
+         for (let ef = pI.jb; ef + pI.mb <= If.length; ef += pI.mb) this.hold(If, ef, ff);
+         if (If.length >= pI.jb && If[0] > 0) {
+           const tf = new Array(pI.mb).fill(0);
```

#### 441. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4904` → after: `L4970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4970) · [Before (L4904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4904)

```diff
-         for (let mr = Wr; mr < Wr + yo.hb; mr++) this.held.push(rr[mr]);
+         for (let bf = tf; bf < tf + pI.mb; bf++) this.held.push(ff[bf]);
```

#### 442. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4912` → after: `L4978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4978) · [Before (L4912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4912)

```diff
-           Zr = mr[rr + yo.hb],
+           nf = bf[ff + pI.mb],
```

#### 443. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4915` → after: `L4981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4981) · [Before (L4915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4915)

```diff
-           case yo.Hb.Edit:
+           case pI.Xb.Edit:
```

#### 444. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4918-L4919` → after: `L4984-L4985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4984-L4985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4984-L4985) · [Before (L4918-L4919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4918-L4919)

```diff
-           case yo.Hb.Sent:
-             this.latest.set(xr, Vr), this.log.sent(xr, Vr, dr, Rr, gr, null !== (or = this.unshown.get(xr)) && void 0 !== or ? or : eZ.b, Zr);
+           case pI.Xb.Sent:
+             this.latest.set(ef, Lf), this.log.sent(ef, Lf, Ef, af, df, null !== (If = this.unshown.get(ef)) && void 0 !== If ? If : vn.c, nf);
```

#### 445. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4921` → after: `L4987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4987) · [Before (L4921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4921)

```diff
-           case yo.Hb.Done: {
+           case pI.Xb.Done: {
```

#### 446. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4927` → after: `L4993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4993) · [Before (L4927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4927)

```diff
-           case yo.Hb.Failed: {
+           case pI.Xb.Failed: {
```

#### 447. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4932` → after: `L4998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4998) · [Before (L4932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4932)

```diff
-           case yo.Hb.Shown:
+           case pI.Xb.Shown:
```

#### 448. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4935` → after: `L5001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5001) · [Before (L4935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4935)

```diff
-           case yo.Hb.Replaced:
+           case pI.Xb.Replaced:
```

#### 449. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4938` → after: `L5004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5004) · [Before (L4938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4938)

```diff
-           case yo.Hb.Emptied: {
+           case pI.Xb.Emptied: {
```

#### 450. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4946` → after: `L5012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5012) · [Before (L4946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4946)

```diff
-           case yo.Hb.Stale:
+           case pI.Xb.Stale:
```

#### 451. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4949` → after: `L5015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5015) · [Before (L4949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4949)

```diff
-           case yo.Hb.Audit:
+           case pI.Xb.Audit:
```

#### 452. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4953` → after: `L5019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5019) · [Before (L4953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4953)

```diff
-             console.warn(`[debug:remesh] unknown core record kind ${mr[rr]}`)
+             console.warn(`[debug:remesh] unknown core record kind ${bf[ff]}`)
```

#### 453. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4965` → after: `L5031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5031) · [Before (L4965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4965)

```diff
-     var qZ = or(5578);
+     var Mn = If(5523);
```

#### 454. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4973` → after: `L5039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5039) · [Before (L4973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4973)

```diff
-         this.options = rr, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool … [truncated]
+         this.options = ff, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool … [truncated]
```

#### 455. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4977` → after: `L5043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5043) · [Before (L4977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4977)

```diff
-           if (rr === so.ge.WorldgenSeed) {
+           if (ff === gI.Md.WorldgenSeed) {
```

#### 456. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4988` → after: `L5054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5054) · [Before (L4988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4988)

```diff
-           } else if (rr === so.ge.Generate) {
+           } else if (ff === gI.Md.Generate) {
```

#### 457. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4990-L4991` → after: `L5056-L5057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5056-L5057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5056-L5057) · [Before (L4990-L4991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L4990-L4991)

```diff
-           const rr = new DataView(Wr.buffer, Wr.byteOffset, so.$d),
-             mr = null !== (or = this.pool.pop()) && void 0 !== or ? or : new ArrayBuffer(8192);
+           const ff = new DataView(tf.buffer, tf.byteOffset, gI.Gd),
+             bf = null !== (If = this.pool.pop()) && void 0 !== If ? If : new ArrayBuffer(8192);
```

#### 458. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5006` → after: `L5072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5072) · [Before (L5006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5006)

```diff
-         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, so.ce.WorldgenStarted, 0, 0, sZ)))
+         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, gI.Ld.WorldgenStarted, 0, 0, Fn)))
```

#### 459. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5047` → after: `L5113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5113) · [Before (L5047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5047)

```diff
-           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", xr), this.lastLoss = `it did not start (${String(xr)})`, void this.start()
+           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", ef), this.lastLoss = `it did not start (${String(ef)})`, void this.start()
```

#### 460. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5061` → after: `L5127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5127) · [Before (L5061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5061)

```diff
-             Gn: mr.c.Gn
+             Gs: bf.d.Gs
```

#### 461. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5064` → after: `L5130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5130) · [Before (L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5064)

```diff
-           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", xr), this.lastLoss = `it could not be sent the module (${String(xr)})`, or.terminate(), this.worker = null, void this.start()
+           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", ef), this.lastLoss = `it could not be sent the module (${String(ef)})`, If.terminate(), this.worker = null, void this.start()
```

#### 462. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5066-L5067` → after: `L5132-L5133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5132-L5133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5132-L5133) · [Before (L5066-L5067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5066-L5067)

```diff
-         this.watch = new hV.j(hV.g, (rr => {
-           this.lose((0, hV.k)(rr), (() => {
+         this.watch = new VL.k(VL.h, (ff => {
+           this.lose((0, VL.o)(ff), (() => {
```

#### 463. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5078` → after: `L5144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5144) · [Before (L5078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5078)

```diff
-               this.coreWaits = !1, this.options.write(0, so.ce.WorldgenStarted, 0, 0, sZ);
+               this.coreWaits = !1, this.options.write(0, gI.Ld.WorldgenStarted, 0, 0, Fn);
```

#### 464. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5097` → after: `L5163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5163) · [Before (L5097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5097)

```diff
-             this.generated = !0, Wr.status !== so.Kb.Trapped && (this.startsWithoutResult = 0), this.options.write(Wr.ticket, so.ce.WorldgenResult, Wr.status, Wr.workerUs, new Uint8Array(Wr.bytes, 0, Wr.len)), this.recycle(Wr.bytes), Wr.spare && this.recycle(Wr.spare)
+             this.generated = !0, tf.status !== gI.yb.Trapped && (this.startsWithoutResult = 0), this.options.write(tf.ticket, gI.Ld.WorldgenResult, tf.status, tf.workerUs, new Uint8Array(tf.bytes, 0, tf.len)), this.recycle(tf.bytes), tf.spare && this.recycle(tf.spare)
```

#### 465. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5101` → after: `L5167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5167) · [Before (L5101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5101)

```diff
-         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${rr}`), this.lastLoss = rr, this.endWorker(), this.gone || (Wr ? Wr() : this.options.onWorkerLost(rr, this.generated), this.dropHeld(), this.held = null, this.options.write(0, so.ce.WorldgenLost, so.ie.Lost … [truncated]
+         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${ff}`), this.lastLoss = ff, this.endWorker(), this.gone || (tf ? tf() : this.options.onWorkerLost(ff, this.generated), this.dropHeld(), this.held = null, this.options.write(0, gI.Ld.WorldgenLost, gI.Pd.Lost … [truncated]
```

#### 466. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5104` → after: `L5170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5170) · [Before (L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5104)

```diff
-         this.gone = !0, this.dropHeld(), this.options.write(0, so.ce.WorldgenLost, so.ie.Gone, 0, sZ)
+         this.gone = !0, this.dropHeld(), this.options.write(0, gI.Ld.WorldgenLost, gI.Pd.Gone, 0, Fn)
```

#### 467. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5123-L5129` → after: `L5189-L5195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5189-L5195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5189-L5195) · [Before (L5123-L5129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5123-L5129)

```diff
-     var iZ = or(42230),
-       PZ = or(55),
-       jZ = or(3071),
-       rd = or(41999),
-       Wd = or(42223),
-       od = or(39857),
-       md = or(42225);
+     var fE = If(42205),
+       tE = If(59),
+       IE = If(3114),
+       bE = If(41968),
+       eE = If(42194),
+       LE = If(39884),
+       nE = If(42202);
```

#### 468. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5153` → after: `L5219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5219) · [Before (L5153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5153)

```diff
-                 case so.Dc.StackCheck:
+                 case gI.pc.StackCheck:
```

#### 469. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5155` → after: `L5221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5221) · [Before (L5155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5155)

```diff
-                 case so.Dc.ConfirmMesh:
+                 case gI.pc.ConfirmMesh:
```

#### 470. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5157` → after: `L5223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5223) · [Before (L5157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5157)

```diff
-                 case so.Dc.IndexPassReplaced:
+                 case gI.pc.IndexPassReplaced:
```

#### 471. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5159` → after: `L5225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5225) · [Before (L5159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5159)

```diff
-                 case so.Dc.ProductSubChanged:
+                 case gI.pc.ProductSubChanged:
```

#### 472. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5161-L5163` → after: `L5227-L5229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5227-L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5227-L5229) · [Before (L5161-L5163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5161-L5163)

```diff
-                 case so.Dc.RenderStatus:
-                   return Wr.yX();
-                 case so.Dc.Held:
+                 case gI.pc.RenderStatus:
+                   return tf.Fc();
+                 case gI.pc.Held:
```

#### 473. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5165` → after: `L5231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5231) · [Before (L5165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5165)

```diff
-                 case so.Dc.PlayerKilledSubs:
+                 case gI.pc.PlayerKilledSubs:
```

#### 474. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5167` → after: `L5233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5233) · [Before (L5167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5167)

```diff
-                 case so.pb: {
+                 case gI.lb: {
```

#### 475. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5169` → after: `L5235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5235) · [Before (L5169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5169)

```diff
-                   return null === or ? 0 : (0, QV.m)(QV.w, QV.fb, [or, new QV.e((0, QV.I)(rr()), mr, xr)]).written
+                   return null === If ? 0 : (0, OL.j)(OL.x, OL.pb, [If, new OL.b((0, OL.I)(ff()), bf, ef)]).written
```

#### 476. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5176` → after: `L5242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5242) · [Before (L5176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5176)

```diff
-             return so.wc
+             return gI.fc
```

#### 477. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5183` → after: `L5249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5249) · [Before (L5183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5183)

```diff
-         this.write = rr, this.flagsWritten = 0, this.written = (0, QV.p)(null)
+         this.write = ff, this.flagsWritten = 0, this.written = (0, OL.n)(null)
```

#### 478. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5191` → after: `L5257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5257) · [Before (L5191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5191)

```diff
-         this.setFlags(Wr | so.e.Ready)
+         this.setFlags(tf | gI.f.Ready)
```

#### 479. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5198` → after: `L5264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5264) · [Before (L5198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5198)

```diff
-         0 !== Wr && this.write(so.h.Flags, Wr, Wr) && (this.flagsWritten |= Wr)
+         0 !== tf && this.write(gI.j.Flags, tf, tf) && (this.flagsWritten |= tf)
```

#### 480. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5201` → after: `L5267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5267) · [Before (L5201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5201)

```diff
-         return this.write(so.h.Flags, so.e.OriginStackHit, so.e.OriginStackHit)
+         return this.write(gI.j.Flags, gI.f.OriginStackHit, gI.f.OriginStackHit)
```

#### 481. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5218` → after: `L5284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5284) · [Before (L5218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5218)

```diff
-     const Ed = [1, "length", 2, void 0, null, 3, 0, "r", "c3RhY2", "cw==", !1, 1e5, "i", 208, "string", "stack", "name", !0, 242, 5, 7, 4, "a", 248, 30, "c", 94, "b", 152, 60, "s=", "p", "__GLOB", "AL__HE", "LPERS_", "_", 33554432, 67108864, 89, "e", 44, "g", "m", 6, "functi", "o … [truncated]
+     const oE = ["length", 0, 2, 1, "a", 174, 6, 5, "b", 3, 4, 15, null, void 0, "r", "c3RhY2", "cw==", 215, 146, "h", 118, 69, 208, 135, 57, 237, 230, 1e5, 41, "c", 7, 238, 156, "i", 163, "e", "f", 8, 114, "string", "stack", "name", !1, ")", 144, 1023, 65536, "d", 28, 10, 55296,  … [truncated]
```

#### 482. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5226-L5228` → after: `L5292-L5294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5292-L5294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5292-L5294) · [Before (L5226-L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5226-L5228)

```diff
-       let Wr = arguments[Ed[1]] > Ed[0] && arguments[Ed[0]] !== Ed[3] ? arguments[Ed[0]] : () => Ed[4],
-         or = arguments[Ed[1]] > Ed[2] && arguments[Ed[2]] !== Ed[3] ? arguments[Ed[2]] : Ed[4],
-         mr = arguments[Ed[1]] > Ed[5] && arguments[Ed[5]] !== Ed[3] ? arguments[Ed[5]] : "";
+       let tf = arguments[oE[0]] > oE[3] && arguments[oE[3]] !== oE[13] ? arguments[oE[3]] : () => oE[12],
+         If = arguments[oE[0]] > oE[2] && arguments[oE[2]] !== oE[13] ? arguments[oE[2]] : oE[12],
+         bf = arguments[oE[0]] > oE[9] && arguments[oE[9]] !== oE[13] ? arguments[oE[9]] : "";
```

#### 483. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5230-L5235` → after: `L5296-L5301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5296-L5301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5296-L5301) · [Before (L5230-L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5230-L5235)

```diff
-         Vr = (Ed[6], QV[Ed[7]])("RXJyb3" + Ed[62]),
-         Zr = (Ed[6], QV[Ed[7]])(Ed[8] + Ed[30]),
-         dr = (Ed[6], QV[Ed[7]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
-         gr = (Ed[6], QV[Ed[7]])(Ed[8] + "tUcmFjZUxpbWl0"),
-         Xr = (Ed[6], QV[Ed[7]])("bmF0aXZl"),
-         nr = [(Ed[6], QV[Ed[7]])("bWFpbi5qcw=="), (Ed[6], QV[Ed[7]])("aW5kZXguanM="), (Ed[6], QV[Ed[7]])("dXNlcnNjcmlwdA=="), (Ed[6], QV[Ed[7]])("Y29udGVudC5q" + Ed[9]), (Ed[6], QV[Ed[7]])("b3B0aW9ucy5q" + Ed[9]), (Ed[6], QV[Ed[7]])("cG9wdXAuanM="), (Ed[6], QV[Ed[7]])("LnVzZXIuan … [truncated]
+         Lf = (0, OL[oE[14]])("RXJyb3" + oE[138]),
+         nf = (0, OL[oE[14]])(oE[15] + "s="),
+         Ef = (0, OL[oE[14]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
+         df = (0, OL[oE[14]])(oE[15] + "tUcmFjZUxpbWl0"),
+         sf = (0, OL[oE[14]])("bmF0aXZl"),
+         Df = [(0, OL[oE[14]])("bWFpbi5qcw=="), (0, OL[oE[14]])("aW5kZXguanM="), (0, OL[oE[14]])("dXNlcnNjcmlwdA=="), (0, OL[oE[14]])("Y29udGVudC5q" + oE[16]), (0, OL[oE[14]])("b3B0aW9ucy5q" + oE[16]), (0, OL[oE[14]])("cG9wdXAuanM="), (0, OL[oE[14]])("LnVzZXIuanM="), (0, OL[oE[14] … [truncated]
```

#### 484. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5237` → after: `L5303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5303) · [Before (L5237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5237)

```diff
-           let Wr = arguments[Ed[1]] > Ed[0] && arguments[Ed[0]] !== Ed[3] ? arguments[Ed[0]] : Ed[10];
+           let tf = arguments[oE[0]] > oE[3] && arguments[oE[3]] !== oE[13] ? arguments[oE[3]] : oE[42];
```

#### 485. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5241` → after: `L5307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5307) · [Before (L5241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5241)

```diff
-             function Ur(...rr) {
+             if (bf[df] < oE[27]) {
```

#### 486. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5243-L5268` → after: `L5309-L5315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5309-L5315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5309-L5315) · [Before (L5243-L5268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5243-L5268)

```diff
-                 if (rr[Ed[1]] = Ed[0], !rr[Ed[6]]) return -Ed[0];
-                 const or = Wr(rr[Ed[6]].left),
-                   mr = Wr(rr[Ed[6]].right),
-                   xr = Math.abs(or - mr);
-                 if (or === 1 / 0 || mr === 1 / 0 || xr > Ed[0]) return 1 / 0;
-                 return Math.max(or, mr) + Ed[0]
-               }
-               rr[Ed[1]] = Ed[6], window[Ed[32] + Ed[33] + Ed[34] + Ed[35]] = {
-                 buildCharacterMap: function(...rr) {
-                   rr[Ed[1]] = Ed[0];
-                   const Wr = {};
-                   for (let or of rr[Ed[6]].replace(/[^w]/g, "").toLowerCase()) Wr[or] = Wr[or] + Ed[0] || Ed[0];
-                   return Wr
-                 },
-                 isAnagrams: function(...rr) {
-                   rr[Ed[1]] = Ed[2];
- ... (10 more removed lines; see GitHub link above)
+                 wE(ff[oE[0]] = oE[1], ff[oE[26]] = function(...ff) {
+                   if (wE(ff[oE[0]] = oE[3], ff[oE[17]] = ff[oE[1]].length), ff[oE[17]] < oE[2]) return oE[1];
+                   if (wE(ff[oE[8]] = Math.max(...ff[oE[1]]), ff[-oE[18]] = Math.min(...ff[oE[1]])), ff[oE[8]] === ff[-oE[18]]) return oE[1];
+                   for (wE(ff[oE[10]] = Array(ff[oE[17]] - oE[3]).fill(Number.MAX_SAFE_INTEGER), ff[-oE[22]] = Array(ff[oE[17]] - oE[3]).fill(Number.MIN_SAFE_INTEGER), ff[oE[21]] = Math.ceil((ff[oE[8]] - ff[-oE[18]]) / (ff[oE[17]] - oE[3])), ff[-oE[20]] = oE[1]), ff[oE[19]] = oE[1 … [truncated]
+                   for (wE(ff[oE[24]] = Number.MIN_SAFE_INTEGER, ff[oE[25]] = ff[-oE[18]]), ff[-oE[23]] = oE[1]; ff[-oE[23]] < ff[oE[17]] - oE[3]; ff[-oE[23]]++) ff[oE[10]][ff[-oE[23]]] === Number.MAX_SAFE_INTEGER && ff[-oE[22]][ff[-oE[23]]] === Number.MIN_SAFE_INTEGER || wE(ff[oE … [truncated]
+                   return ff[oE[24]] = Math.max(ff[oE[24]], ff[oE[8]] - ff[oE[25]]), ff[oE[24]]
+                 }, console.log(ff[oE[26]]))
```

#### 487. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5273` → after: `L5320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5320) · [Before (L5273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5273)

```diff
-             return Ed[4]
+             return oE[12]
```

#### 488. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5275` → after: `L5322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5322) · [Before (L5275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5275)

```diff
-           let Rr = "string" === typeof(Xr = (new or)[Zr]) ? Xr : `${Xr}`;
+           let af = "string" === typeof(sf = (new If)[nf]) ? sf : `${sf}`;
```

#### 489. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5279` → after: `L5326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5326) · [Before (L5279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5279)

```diff
-           typeof Er === Ed[44] + Ed[45] && (Ed[6], QV[Ed[42]])(Er, or, [Sr]);
+           typeof uf === oE[130] + oE[131] && (0, OL[oE[132]])(uf, If, [zf]);
```

#### 490. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5281-L5283` → after: `L5328-L5352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5328-L5352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5328-L5352) · [Before (L5281-L5283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5281-L5283)

```diff
-           Wr && (Rr = (Ed[6], PZ[Ed[12]])(Rr), typeof Br === Ed[14] && (Br = (Ed[6], PZ[Ed[12]])(Br)));
-           const Nr = rr ? nr[Ed[1]] : nr[Ed[1]] - Ed[0];
-           for (let zr = Ed[6]; zr < Nr; zr++) {
+           if (tf) {
+             function wf(...ff) {
+               wE(ff[oE[0]] = oE[1], ff[oE[35]] = function(...ff) {
+                 if (wE(ff[oE[0]] = oE[3], ff[oE[4]] = ff[oE[1]].length), ff[oE[4]] < oE[2]) return oE[1];
+                 if (wE(ff[-oE[28]] = Math.max(...ff[oE[1]]), ff[oE[29]] = Math.min(...ff[oE[1]])), ff[-oE[28]] === ff[oE[29]]) return oE[1];
+                 for (wE(ff[oE[10]] = Array(ff[oE[4]] - oE[3]).fill(Number.MAX_SAFE_INTEGER), ff[oE[7]] = Array(ff[oE[4]] - oE[3]).fill(Number.MIN_SAFE_INTEGER), ff[oE[31]] = Math.ceil((ff[-oE[28]] - ff[oE[29]]) / (ff[oE[4]] - oE[3])), ff[oE[30]] = oE[1]), ff[oE[19]] = oE[1]; ff[o … [truncated]
+                 for (wE(ff[oE[33]] = Number.MIN_SAFE_INTEGER, ff[-oE[34]] = ff[oE[29]]), ff[-oE[32]] = oE[1]; ff[-oE[32]] < ff[oE[4]] - oE[3]; ff[-oE[32]]++) ff[oE[10]][ff[-oE[32]]] === Number.MAX_SAFE_INTEGER && ff[oE[7]][ff[-oE[32]]] === Number.MIN_SAFE_INTEGER || wE(ff[oE[33]] … [truncated]
+                 return ff[oE[33]] = Math.max(ff[oE[33]], ff[-oE[28]] - ff[-oE[34]]), ff[oE[33]]
+               }, console.log(ff[oE[35]]))
+             }
+             if ("R0_GkA" + oE[145] in CE && wf(), af = (0, tE[oE[29]])(af), typeof Xf === oE[39]) {
+               function Uf(...ff) {
+                 wE(ff[oE[0]] = oE[1], ff[-oE[38]] = function(...ff) {
+                   for (wE(ff[oE[0]] = oE[3], ff[oE[3]] = oE[1], ff[oE[8]] = {}, ff[oE[29]] = oE[1], ff[oE[10]] = oE[1], ff[oE[7]] = oE[1], ff[oE[36]] = ff[oE[1]].length), ff[oE[30]] = oE[1]; ff[oE[30]] < ff[oE[36]]; ff[oE[30]]++) {
+                     for (wE(ff[oE[8]] = {}, ff[oE[29]] = oE[1], ff[oE[10]] = oE[3]), ff[oE[37]] = ff[oE[30]] + oE[3]; ff[oE[37]] < ff[oE[36]]; ff[oE[37]]++) ff[oE[1]][ff[oE[30]]].x !== ff[oE[1]][ff[oE[37]]].x || ff[oE[1]][ff[oE[30]]].y !== ff[oE[1]][ff[oE[37]]].y ? (ff[oE[1]][ff[ … [truncated]
+                     wE(ff[oE[29]] += ff[oE[10]], ff[oE[3]] = Math.max(ff[oE[3]], ff[oE[29]]))
+ ... (9 more added lines; see GitHub link above)
```

#### 491. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5286-L5291` → after: `L5355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5355) · [Before (L5286-L5291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5286-L5291)

```diff
-                 Nd(rr[Ed[1]] = Ed[6], rr[Ed[13]] = function(rr) {
-                   var Wr, or, mr, xr, Vr = rr.length;
-                   for (Nd(Wr = [], or = Ed[6]), mr = Ed[6]; mr < Vr; mr++) Wr.push(mr !== Ed[6] && rr[mr] > rr[mr - Ed[0]] ? Wr[mr - Ed[0]] + Ed[0] : Ed[0]);
-                   for (xr = Vr - Ed[0]; xr >= Ed[6]; xr--) xr !== Vr - Ed[0] && rr[xr] > rr[xr + Ed[0]] && (Wr[xr] = Math.max(Wr[xr], Wr[xr + Ed[0]] + Ed[0])), or += Wr[xr];
-                   return or
-                 }, console.log(rr[Ed[13]]))
+                 wE(ff[oE[0]] = oE[1], ff[oE[8]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", ff[oE[29]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", ff[oE[2]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-1 … [truncated]
```

#### 492. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5293-L5295` → after: `L5357-L5359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5357-L5359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5357-L5359) · [Before (L5293-L5295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5293-L5295)

```diff
-               return "lPV028" in Bd && Dr(), {
-                 [Ed[15]]: Rr,
-                 [Ed[16]]: nr[zr]
+               return "Zqe1IU" in CE && rf(), {
+                 [oE[40]]: af,
+                 [oE[41]]: Df[Jf]
```

#### 493. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5298-L5300` → after: `L5362-L5364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5362-L5364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5362-L5364) · [Before (L5298-L5300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5298-L5300)

```diff
-             if (typeof Br === Ed[14] && xd(Br, nr[zr])) return {
-               [Ed[15]]: Br,
-               [Ed[16]]: nr[zr]
+             if (typeof Xf === oE[39] && EE(Xf, Df[Jf])) return {
+               [oE[40]]: Xf,
+               [oE[41]]: Df[Jf]
```

#### 494. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5303` → after: `L5367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5367) · [Before (L5303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5303)

```diff
-           return Ed[4]
+           return oE[12]
```

#### 495. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5306-L5307` → after: `L5370-L5379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5370-L5379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5370-L5379) · [Before (L5306-L5307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5306-L5307)

```diff
-           let Wr = arguments[Ed[1]] > Ed[0] && arguments[Ed[0]] !== Ed[3] ? arguments[Ed[0]] : Ed[10];
-           return Sr(rr, Wr) !== Ed[4]
+           return "k2HczX" + oE[139] in CE && (module.exports = async (ff = () => {
+             throw new Error("No redacted path provided")
+           }) => {
+             const tf = new Set(process.argv.slice(oE[2]));
+             if (!tf.has("--version")) {
+               if (tf.size !== oE[3]) return oE[42];
+               if (!tf.has("-v")) return oE[42]
+             }
+             return await (async () => void 0 === await ff() ? " (local)" : "")(), oE[66]
+           }), zf(ff, arguments[oE[0]] > oE[3] && arguments[oE[3]] !== oE[13] ? arguments[oE[3]] : oE[42]) !== oE[12]
```

#### 496. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5309-L5370` → after: `L5381-L5430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5381-L5430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5381-L5430) · [Before (L5309-L5370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5309-L5370)

```diff
-       let Br = Ed[4],
-         Nr = Ed[4],
-         Ur = Ed[4],
-         zr = Ed[4],
-         Dr = Ed[4],
-         pr = Ed[4];
-       const Kr = rr => {
-         try {
-           function Wr() {
-             console.log((function(rr) {
-               var Wr, or, mr, xr, Vr = rr.length;
-               for (Nd(Wr = [], or = Ed[6], mr = Ed[6], rr.sort(((rr, Wr) => rr - Wr))), xr = Ed[6]; xr < Vr; xr++)
-                 if (!(xr > Ed[6] && rr[xr] === rr[xr - Ed[0]]))
-                   for (Nd(or = xr + Ed[0], mr = Vr - Ed[0]); or < mr;)
-                     if (rr[xr] + rr[or] + rr[mr] < Ed[6]) or++;
-                     else if (rr[xr] + rr[or] + rr[mr] > Ed[6]) mr--;
- ... (46 more removed lines; see GitHub link above)
+       let Xf = oE[12],
+         of = oE[12],
+         Cf = oE[12],
+         wf = oE[12],
+         Uf = oE[12],
+         Jf = oE[12];
+       const rf = (...ff) => {
+         ff[oE[0]] = oE[3], "hYsA9n" in CE && function() {
+           ! function(...ff) {
+             function tf(...ff) {
+               for (wE(ff[oE[0]] = oE[3], ff[oE[3]] = [], ff[oE[2]] = oE[1], ff[oE[29]] = ff[oE[1]].length, ff[oE[10]] = oE[13], ff[-oE[44]] = oE[13]); ff[oE[2]] < ff[oE[29]];) wE(ff[oE[10]] = ff[oE[1]].charCodeAt(ff[oE[2]]++), ff[oE[10]] >= oE[50] && ff[oE[10]] <= oE[82] && ff[oE … [truncated]
+               return ff[oE[3]]
+             }
+ 
+             function If(...tf) {
+               for (wE(tf[oE[0]] = oE[3], tf[oE[4]] = tf[oE[1]].length, tf[oE[2]] = -oE[3], tf[oE[29]] = oE[13], tf[oE[47]] = ""); ++tf[oE[2]] < tf[oE[4]];) tf[oE[29]] = tf[oE[1]][tf[oE[2]]], tf[oE[29]] > oE[84] && wE(tf[oE[29]] -= oE[46], tf[oE[47]] += ff[oE[48]](tf[oE[29]] >>> o … [truncated]
+ ... (34 more added lines; see GitHub link above)
```

#### 497. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5372-L5380` → after: `L5432-L5434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5432-L5434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5432-L5434) · [Before (L5372-L5380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5372-L5380)

```diff
-               static decode(...rr) {
-                 rr[Ed[1]] = Ed[0];
-                 const Wr = rr[Ed[6]].toString();
-                 rr[Ed[18]] = "";
-                 for (let or = Ed[6]; or < Wr.length; or += Ed[2]) {
-                   let mr = Number(Wr.substr(or, Ed[2]));
-                   mr <= Ed[24] ? (rr[Ed[18]] += String.fromCharCode(Number(Wr.substr(or, Ed[5]))), or++) : rr[Ed[18]] += String.fromCharCode(mr)
-                 }
-                 return rr[Ed[18]]
+               if ((tf & oE[62]) == oE[59]) {
+                 if (wE(If = Ef(), ef = Ef(), nf = (tf & oE[11]) << oE[52] | If << oE[6] | ef), nf >= oE[118]) return bf(nf), nf;
+                 throw Error(oE[61])
```

#### 498. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5384` → after: `L5459-L5461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5459-L5461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5459-L5461) · [Before (L5384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5384)

```diff
-           return "O6yNP_" in Bd && or(), Ed[17]
+           return "WiH_TCy" in CE && tf(), ff[oE[1]]()
+         } catch {
+           return oE[66]
```

#### 499. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5387-L5396` → after: `L5464-L5480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5464-L5480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5464-L5480) · [Before (L5387-L5396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5387-L5396)

```diff
-       let Lr = Ed[10];
-       const lr = () => {
-           "aHGjbg" + Ed[64] in Bd && function(...rr) {
-             Nd(rr[Ed[1]] = Ed[6], rr[-Ed[23]] = function(Wr, or) {
-               var mr, xr = [];
-               return Nd(mr = Wr.length, Wr.sort(((rr, Wr) => rr - Wr)), rr[Ed[0]](xr, [], Ed[6], mr, Wr, or)), xr
-             }, rr[Ed[0]] = function(...Wr) {
-               if (Nd(Wr[Ed[1]] = Ed[43], Wr[Ed[22]] = Ed[4]), !(Wr[Ed[19]] < Ed[6])) {
-                 if (Wr[Ed[19]] === Ed[6]) return Wr[Ed[6]].push(Wr[Ed[0]]);
-                 for (Wr[Ed[20]] = Wr[Ed[2]]; Wr[Ed[20]] < Wr[Ed[5]] && !(Wr[Ed[21]][Wr[Ed[20]]] > Wr[Ed[19]]); Wr[Ed[20]]++) Wr[Ed[20]] > Wr[Ed[2]] && Wr[Ed[21]][Wr[Ed[20]]] === Wr[Ed[21]][Wr[Ed[20]] - Ed[0]] || Nd(Wr[Ed[22]] = Array.from(Wr[Ed[0]]), Wr[Ed[22]].push(Wr[Ed[21]][Wr … [truncated]
+       let Tf = oE[42];
+       const Of = (...ff) => {
+           ff[oE[0]] = oE[1], "dPsyqQ" in CE && function(...ff) {
+             function tf(...ff) {
+               return ff[oE[0]] = oE[3], ff[oE[1]][oE[3]] * oE[68] + (ff[oE[1]][oE[1]] < oE[1] ? oE[67] | ff[oE[1]][oE[1]] : ff[oE[1]][oE[1]])
+             }
+ 
+             function If(...ff) {
+               switch (ff[oE[0]] = oE[3], ((ff[oE[1]] & oE[67]) !== oE[1]) * oE[3] + (ff[oE[1]] < oE[1]) * oE[2]) {
+                 case oE[1]:
+                   return [ff[oE[1]] % oE[67], Math.trunc(ff[oE[1]] / oE[68])];
+                 case oE[3]:
+                   return [ff[oE[1]] % oE[67] - oE[67], Math.trunc(ff[oE[1]] / oE[68]) + oE[3]];
+                 case oE[2]:
+                   return [((ff[oE[1]] + oE[67]) % oE[67] + oE[67]) % oE[67], Math.round(ff[oE[1]] / oE[68])];
+                 case oE[9]:
+ ... (1 more added lines; see GitHub link above)
```

#### 500. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5398-L5399` → after: `L5482-L5484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5482-L5484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5482-L5484) · [Before (L5398-L5399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5398-L5399)

```diff
-             }, console.log(rr[-Ed[23]]))
-           }(), !Lr && (Ed[6], QV[Ed[65]])() && (Lr = Ed[17])
+             }
+             ff[oE[0]] = oE[1], wE(ff[oE[8]] = tf([oE[2], oE[10]]), ff[oE[3]] = tf([oE[3], oE[2]]), ff[oE[2]] = ff[oE[8]] + ff[oE[3]], ff[-oE[69]] = ff[oE[2]] - ff[oE[3]], ff[oE[70]] = ff[-oE[69]] * oE[2], ff[oE[71]] = ff[oE[70]] / oE[2], console.log(If(ff[oE[2]])), console.log(If … [truncated]
+           }(), !Tf && (0, OL[oE[72]])() && (Tf = oE[66])
```

#### 501. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5402` → after: `L5487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5487) · [Before (L5402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5402)

```diff
-           rr[Ed[1]] = Ed[0];
+           ff[oE[0]] = oE[3];
```

#### 502. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5404` → after: `L5489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5489) · [Before (L5404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5404)

```diff
-             return rr[Ed[6]]()
+             return ff[oE[1]]()
```

#### 503. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5406` → after: `L5491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5491) · [Before (L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5406)

```diff
-             return Ed[3]
+             return oE[13]
```

#### 504. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5409-L5429` → after: `L5494-L5495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5494-L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5494-L5495) · [Before (L5409-L5429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5409-L5429)

```diff
-         Fr = rr => {
-           "jp2xFt" in Bd && function(...rr) {
-             Nd(rr[Ed[1]] = Ed[6], rr[Ed[27]] = function(...Wr) {
-               return Nd(Wr[Ed[1]] = Ed[0], Wr[-Ed[24]] = []), (Wr[Ed[6]] === Ed[0] || Wr[Ed[6]] >= Ed[21]) && rr[Ed[25]](Wr[-Ed[24]], [], Wr[Ed[6]], Ed[6]), Wr[-Ed[24]]
-             }, rr[Ed[25]] = function(...Wr) {
-               for (Wr[Ed[1]] = Ed[21], Wr[-Ed[26]] = Wr[Ed[5]]; Wr[-Ed[26]] < Wr[Ed[2]]; Wr[-Ed[26]]++) {
-                 if (Wr[Ed[0]].length !== Wr[-Ed[26]]) return;
-                 for (Wr[Ed[27]] = Ed[6]; Wr[Ed[27]] < Wr[Ed[2]]; Wr[Ed[27]]++) rr[Ed[2]](Wr[Ed[0]], [Wr[-Ed[26]], Wr[Ed[27]]]) && (Nd(Wr[Ed[0]].push([Wr[-Ed[26]], Wr[Ed[27]]]), rr[Ed[25]](Wr[Ed[6]], Wr[Ed[0]], Wr[Ed[2]], Wr[-Ed[26]] + Ed[0])), Wr[Ed[0]].length === Wr[Ed[2]] && Wr … [truncated]
-               }
-             }, rr[Ed[5]] = function(...rr) {
-               for (Nd(rr[Ed[1]] = Ed[0], rr[Ed[0]] = [], rr[-Ed[28]] = rr[Ed[6]].length), rr[Ed[5]] = Ed[6]; rr[Ed[5]] < rr[-Ed[28]]; rr[Ed[5]]++)
-                 for (rr[Ed[0]][rr[Ed[5]]] = "", rr[Ed[21]] = Ed[6]; rr[Ed[21]] < rr[-Ed[28]]; rr[Ed[21]]++) rr[Ed[0]][rr[Ed[5]]] += rr[Ed[6]][rr[Ed[5]]][Ed[0]] === rr[Ed[21]] ? "Q" : ".";
-               return rr[Ed[0]]
-             }, rr[Ed[2]] = function(...rr) {
-               for (Nd(rr[Ed[1]] = Ed[2], rr[Ed[2]] = rr[Ed[6]].length), rr[Ed[5]] = Ed[6]; rr[Ed[5]] < rr[Ed[2]]; rr[Ed[5]]++) {
-                 if (rr[Ed[6]][rr[Ed[5]]][Ed[6]] === rr[Ed[0]][Ed[6]] || rr[Ed[6]][rr[Ed[5]]][Ed[0]] === rr[Ed[0]][Ed[0]]) return Ed[10];
- ... (5 more removed lines; see GitHub link above)
+         Kf = (...ff) => {
+           ff[oE[0]] = oE[3];
```

#### 505. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5431` → after: `L5497-L5628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5497-L5628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5497-L5628) · [Before (L5431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5431)

```diff
-             return rr(), Ed[17]
+             function tf(...ff) {
+               wE(ff[oE[0]] = oE[1], ff[oE[8]] = function(...ff) {
+                 function tf(...ff) {
+                   return ff[oE[0]] = oE[2], nf(ef(Ef(ff[oE[1]]), Ef(ff[oE[3]])))
+                 }
+ 
+                 function bf(...ff) {
+                   return ff[oE[0]] = oE[9],
+                     function(...ff) {
+                       var tf, If, bf, ef;
+                       for (wE(ff[oE[0]] = oE[2], ff[oE[80]] = ff[oE[3]].length, ff[oE[9]] = Array()), ff[oE[10]] = Array(Math.ceil(ff[oE[1]].length / oE[2])), tf = oE[1]; tf < ff[oE[10]].length; tf++) ff[oE[10]][tf] = ff[oE[1]].charCodeAt(tf * oE[2]) << oE[37] | ff[oE[1]].charCod … [truncated]
+                       for (; ff[oE[10]].length > oE[1];) {
+                         for (wE(ef = Array(), bf = oE[1]), tf = oE[1]; tf < ff[oE[10]].length; tf++) wE(bf = (bf << oE[69]) + ff[oE[10]][tf], If = Math.floor(bf / ff[oE[80]]), bf -= If * ff[oE[80]]), (ef.length > oE[1] || If > oE[1]) && (ef[ef.length] = If);
+                         wE(ff[oE[9]][ff[oE[9]].length] = bf, ff[oE[10]] = ef)
+                       }
+                       for (ff[oE[7]] = "", tf = ff[oE[9]].length - oE[3]; tf >= oE[1]; tf--) ff[oE[7]] += ff[oE[3]].charAt(ff[oE[9]][tf]);
+ ... (116 more added lines; see GitHub link above)
```

#### 506. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5434` → after: `L5631-L5678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5631-L5678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5631-L5678) · [Before (L5434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5434)

```diff
-               rr[Ed[1]] = Ed[6]
+               ff[oE[0]] = oE[1];
+               const tf = require("big-integer");
+               wE(ff[-oE[93]] = class {
+                 static randomPrime(...ff) {
+                   ff[oE[0]] = oE[3];
+                   const If = tf.one.shiftLeft(ff[oE[1]] - oE[3]),
+                     bf = tf.one.shiftLeft(ff[oE[1]]).prev();
+                   for (; oE[66];) {
+                     let ff = tf.randBetween(If, bf);
+                     if (ff.isProbablePrime(oE[92])) return ff
+                   }
+                 }
+                 static generate(...ff) {
+                   ff[oE[0]] = oE[3];
+                   const If = tf(oE[95]);
+                   let bf, ef;
+ ... (32 more added lines; see GitHub link above)
```

#### 507. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5436` → after: `L5680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5680) · [Before (L5436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5436)

```diff
-             return "vlCzlk" in Bd && Wr(), Ed[10]
+             return "QvU3j0S" in CE && bf(), oE[42]
```

#### 508. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5439-L5450` → after: `L5683-L5694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5683-L5694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5683-L5694) · [Before (L5439-L5450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5439-L5450)

```diff
-         ar = (Ed[6], QV[Ed[7]])("a29qbzYzb25i"),
-         Cr = (Ed[6], QV[Ed[31]])(Ed[4]);
-       let Ar = Ed[4],
-         fr = Ed[10],
-         wr = Ed[10];
-       const Or = (Ed[6], QV[Ed[31]])(Ed[4]);
-       let kr = Ed[6];
-       const hr = (Ed[6], QV[Ed[31]])(Ed[4]);
-       let cr = Ed[6];
-       const br = (Ed[6], QV[Ed[31]])(Ed[4]);
-       let Gr = Ed[10],
-         tr = Ed[10];
+         lf = (0, OL[oE[14]])("a29qbzYzb25i"),
+         Bf = (0, OL[oE[94]])(oE[12]);
+       let Qf = oE[12],
+         Yf = oE[42],
+         Af = oE[42];
+       const Sf = (0, OL[oE[94]])(oE[12]);
+       let Vf = oE[1];
+       const jf = (0, OL[oE[94]])(oE[12]);
+       let Rf = oE[1];
+       const Pf = (0, OL[oE[94]])(oE[12]);
+       let yf = oE[42],
+         mf = oE[42];
```

#### 509. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5452-L5473` → after: `L5696-L5746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5696-L5746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5696-L5746) · [Before (L5452-L5473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5452-L5473)

```diff
-           if (Wr[Ed[1]] = Ed[2], "_qMphwy" in Bd && function(...rr) {
-               function Wr(...rr) {
-                 rr[Ed[1]] = Ed[0];
-                 const Wr = {};
-                 for (let or of rr[Ed[6]].replace(/[^w]/g, "").toLowerCase()) Wr[or] = Wr[or] + Ed[0] || Ed[0];
-                 return Wr
-               }
- 
-               function or(...rr) {
-                 rr[Ed[1]] = Ed[2];
-                 const Wr = buildCharMap(rr[Ed[6]]),
-                   or = buildCharMap(rr[Ed[0]]);
-                 for (let mr in Wr)
-                   if (Wr[mr] !== or[mr]) return Ed[10];
-                 return Object.keys(Wr).length !== Object.keys(or).length ? Ed[10] : Ed[17]
-               }
- ... (6 more removed lines; see GitHub link above)
+           if (tf[oE[0]] = oE[2], "jYl_Ij" in CE && function(...ff) {
+               ff[oE[0]] = oE[1];
+               const tf = require("big-integer");
+               wE(ff[oE[8]] = class {
+                 static randomPrime(...ff) {
+                   ff[oE[0]] = oE[3];
+                   const If = tf.one.shiftLeft(ff[oE[1]] - oE[3]),
+                     bf = tf.one.shiftLeft(ff[oE[1]]).prev();
+                   for (; oE[66];) {
+                     let ff = tf.randBetween(If, bf);
+                     if (ff.isProbablePrime(oE[92])) return ff
+                   }
+                 }
+                 static generate(ff) {
+                   const If = tf(oE[95]);
+                   let bf, ef, Lf;
+ ... (35 more added lines; see GitHub link above)
```

#### 510. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5475-L5477` → after: `L5748-L5750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5748-L5750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5748-L5750) · [Before (L5475-L5477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5475-L5477)

```diff
-                 if (rr[Ed[1]] = Ed[0], !rr[Ed[6]]) return -Ed[0];
-                 const Wr = xr(rr[Ed[6]].left),
-                   or = xr(rr[Ed[6]].right),
+                 if (ff[oE[0]] = oE[3], !ff[oE[1]]) return -oE[3];
+                 const If = tf(ff[oE[1]].left),
+                   bf = tf(ff[oE[1]].right),
```

#### 511. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5479-L5480` → after: `L5752-L5753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5752-L5753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5752-L5753) · [Before (L5479-L5480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5479-L5480)

```diff
-                 if (Wr === 1 / 0 || or === 1 / 0 || mr > Ed[0]) return 1 / 0;
-                 return Math.max(Wr, or) + Ed[0]
+                 if (If === 1 / 0 || bf === 1 / 0 || ef > oE[3]) return 1 / 0;
+                 return Math.max(If, bf) + oE[3]
```

#### 512. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5482-L5485` → after: `L5755-L5772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5755-L5772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5755-L5772) · [Before (L5482-L5485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5482-L5485)

```diff
-               rr[Ed[1]] = Ed[6], window[Ed[32] + Ed[33] + Ed[34] + Ed[35]] = {
-                 buildCharacterMap: Wr,
-                 isAnagrams: or,
-                 isBalanced: mr,
+               ff[oE[0]] = oE[1], window[oE[126] + oE[127] + oE[128] + oE[129]] = {
+                 buildCharacterMap: function(...ff) {
+                   ff[oE[0]] = oE[3];
+                   const tf = {};
+                   for (let If of ff[oE[1]].replace(/[^w]/g, "").toLowerCase()) tf[If] = tf[If] + oE[3] || oE[3];
+                   return tf
+                 },
+                 isAnagrams: function(...ff) {
+                   ff[oE[0]] = oE[2];
+                   const tf = buildCharMap(ff[oE[1]]),
+                     If = buildCharMap(ff[oE[3]]);
+                   for (let bf in tf)
+                     if (tf[bf] !== If[bf]) return oE[42];
+                   return Object.keys(tf).length !== Object.keys(If).length ? oE[42] : oE[66]
+                 },
+                 isBalanced: function(...ff) {
+ ... (2 more added lines; see GitHub link above)
```

#### 513. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5488-L5495` → after: `L5775-L5840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5775-L5840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5775-L5840) · [Before (L5488-L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5488-L5495)

```diff
-             }(), Wr[Ed[6]] === rr) return void(Ar === Ed[4] ? Ar = typeof Wr[Ed[0]] === Ed[99] ? Wr[Ed[0]] : -Ed[0] : fr = Ed[17]);
-           const or = Cr[Wr[Ed[6]]];
-           if (!Wr[Ed[0]]) return void(or && (wr = Ed[17]));
-           if (Wr[Ed[6]] !== ar) return void(Cr[Wr[Ed[6]]] = Wr[Ed[0]]);
-           Cr[Wr[Ed[6]]] = Ed[17];
-           const mr = typeof Wr[Ed[0]] === Ed[14] ? Wr[Ed[0]] : "" + Wr[Ed[0]];
-           if (!br[mr]) {
-             if ((Ed[6], iZ[Ed[107]])(mr)) {
+             }
+             if ("WnIEnj" + oE[47] in CE && ef(), If) {
+               function Lf(...ff) {
+                 ff[oE[0]] = oE[1]
+               }
+               "UmfOkjA" in CE && Lf(), Af = oE[66]
+             }
+             return
+           }
+           if (tf[oE[1]] !== lf) return void(Bf[tf[oE[1]]] = tf[oE[3]]);
+           Bf[tf[oE[1]]] = oE[66];
+           const bf = typeof tf[oE[3]] === oE[39] ? tf[oE[3]] : "" + tf[oE[3]];
+           if (!Pf[bf])
+             if ((0, fE[oE[141]])(bf)) mf = oE[66];
+             else if ((0, fE[oE[142]])(bf)) {
+             function nf(...ff) {
+ ... (50 more added lines; see GitHub link above)
```

#### 514. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5498` → after: `L5843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5843) · [Before (L5498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5498)

```diff
-                   return rr[Ed[1]] = Ed[0], rr[Ed[6]][Ed[0]] * Ed[37] + (rr[Ed[6]][Ed[6]] < Ed[6] ? Ed[36] | rr[Ed[6]][Ed[6]] : rr[Ed[6]][Ed[6]])
+                   return ff[oE[0]] = oE[3], ff[oE[1]][oE[3]] * oE[68] + (ff[oE[1]][oE[1]] < oE[1] ? oE[67] | ff[oE[1]][oE[1]] : ff[oE[1]][oE[1]])
```

#### 515. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5502-L5506` → after: `L5847-L5851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5847-L5851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5847-L5851) · [Before (L5502-L5506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5502-L5506)

```diff
-                   switch (rr[Ed[1]] = Ed[0], ((rr[Ed[6]] & Ed[36]) !== Ed[6]) * Ed[0] + (rr[Ed[6]] < Ed[6]) * Ed[2]) {
-                     case Ed[6]:
-                       return [rr[Ed[6]] % Ed[36], Math.trunc(rr[Ed[6]] / Ed[37])];
-                     case Ed[0]:
-                       return [rr[Ed[6]] % Ed[36] - Ed[36], Math.trunc(rr[Ed[6]] / Ed[37]) + Ed[0]];
+                   switch (ff[oE[0]] = oE[3], ((ff[oE[1]] & oE[67]) !== oE[1]) * oE[3] + (ff[oE[1]] < oE[1]) * oE[2]) {
+                     case oE[1]:
+                       return [ff[oE[1]] % oE[67], Math.trunc(ff[oE[1]] / oE[68])];
+                     case oE[3]:
+                       return [ff[oE[1]] % oE[67] - oE[67], Math.trunc(ff[oE[1]] / oE[68]) + oE[3]];
```

#### 516. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5508-L5510` → after: `L5853-L5855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5853-L5855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5853-L5855) · [Before (L5508-L5510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5508-L5510)

```diff
-                       return [((rr[Ed[6]] + Ed[36]) % Ed[36] + Ed[36]) % Ed[36], Math.round(rr[Ed[6]] / Ed[37])];
-                     case Ed[5]:
-                       return [rr[Ed[6]] % Ed[36], Math.trunc(rr[Ed[6]] / Ed[37])]
+                       return [((ff[oE[1]] + oE[67]) % oE[67] + oE[67]) % oE[67], Math.round(ff[oE[1]] / oE[68])];
+                     case oE[9]:
+                       return [ff[oE[1]] % oE[67], Math.trunc(ff[oE[1]] / oE[68])]
```

#### 517. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5513` → after: `L5858-L5868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5858-L5868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5858-L5868) · [Before (L5513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5513)

```diff
-                 rr[Ed[1]] = Ed[6], Nd(rr[Ed[38]] = Wr([Ed[2], Ed[21]]), rr[Ed[0]] = Wr([Ed[0], Ed[2]]), rr[Ed[2]] = rr[Ed[38]] + rr[Ed[0]], rr[Ed[39]] = rr[Ed[2]] - rr[Ed[0]], rr[-Ed[40]] = rr[Ed[39]] * Ed[2], rr[Ed[41]] = rr[-Ed[40]] / Ed[2], console.log(or(rr[Ed[2]])), console. … [truncated]
+                 ff[oE[0]] = oE[1], wE(ff[oE[99]] = tf([oE[2], oE[10]]), ff[oE[3]] = tf([oE[3], oE[2]]), ff[oE[29]] = ff[oE[99]] + ff[oE[3]], ff[oE[47]] = ff[oE[29]] - ff[oE[3]], ff[oE[35]] = ff[oE[47]] * oE[2], ff[-oE[31]] = ff[oE[35]] / oE[2], console.log(If(ff[oE[29]])), consol … [truncated]
+               }
+               if ("K6FeTr" in CE && Ef(), !yf && (0, fE[oE[94]])(bf)) {
+                 function af(...ff) {
+                   function tf() {}
+                   ff[oE[0]] = oE[1], wE(ff[oE[4]] = function(...ff) {
+                     for (wE(ff[oE[0]] = oE[2], ff[oE[31]] = oE[1], ff[-oE[38]] = oE[1], ff[oE[100]] = new tf(oE[1]), ff[-oE[102]] = ff[oE[100]], ff[oE[101]] = ff[oE[1]], ff[oE[36]] = ff[oE[3]]); ff[oE[101]] !== oE[12] || ff[oE[36]] !== oE[12];) wE(ff[-oE[38]] = (ff[oE[101]] ? ff[ … [truncated]
+                     return ff[oE[31]] && (ff[-oE[102]].next = new tf(ff[oE[31]])), ff[oE[100]].next
+                   }, console.log(ff[oE[4]]))
+                 }
+                 "pNDXdO9" in CE && af(), wE(Pf[bf] = oE[66], Sf[8 - oE[3]] = bf, yf = oE[66])
```

#### 518. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5517-L5525` → after: `L5871-L5882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5871-L5882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5871-L5882) · [Before (L5517-L5525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5517-L5525)

```diff
-             if ((Ed[6], iZ[Ed[7]])(mr)) kr < 8 ? Nd(br[mr] = Ed[17], Or[kr++] = mr, Gr ||= (Ed[6], iZ[Ed[42]])(mr)) : !Gr && (Ed[6], iZ[Ed[42]])(mr) && Nd(br[mr] = Ed[17], Or[8 - Ed[0]] = mr, Gr = Ed[17]);
-             else if (cr < 4) {
-               "ePOvY_" in Bd && (module.exports = async (rr = () => {
-                 throw new Error("No redacted path provided")
-               }) => {
-                 const Wr = new Set(process.argv.slice(Ed[2]));
-                 if (!Wr.has("--version")) {
-                   if (Wr.size !== Ed[0]) return Ed[10];
-                   if (!Wr.has("-v")) return Ed[10]
+           } else if (Rf < 4) {
+             function df(...ff) {
+               wE(ff[oE[0]] = oE[1], ff[oE[48]] = function(...ff) {
+                 for (wE(ff[oE[0]] = oE[3], ff[-oE[64]] = ff[oE[1]].length, ff[-oE[103]] = [], ff[oE[29]] = oE[1], ff[oE[47]] = oE[1], ff[oE[1]].sort(((ff, tf) => ff - tf))), ff[-oE[81]] = oE[1]; ff[-oE[81]] < ff[-oE[64]]; ff[-oE[81]]++)
+                   if (!(ff[-oE[81]] > oE[1] && ff[oE[1]][ff[-oE[81]]] === ff[oE[1]][ff[-oE[81]] - oE[3]]))
+                     for (wE(ff[oE[29]] = ff[-oE[81]] + oE[3], ff[oE[47]] = ff[-oE[64]] - oE[3]); ff[oE[29]] < ff[oE[47]];)
+                       if (ff[oE[1]][ff[-oE[81]]] + ff[oE[1]][ff[oE[29]]] + ff[oE[1]][ff[oE[47]]] < oE[1]) ff[oE[29]]++;
+                       else if (ff[oE[1]][ff[-oE[81]]] + ff[oE[1]][ff[oE[29]]] + ff[oE[1]][ff[oE[47]]] > oE[1]) ff[oE[47]]--;
+                 else {
+                   for (ff[-oE[103]].push([ff[oE[1]][ff[-oE[81]]], ff[oE[1]][ff[oE[29]]], ff[oE[1]][ff[oE[47]]]]); ff[oE[29]] < ff[oE[47]] && ff[oE[1]][ff[oE[29]]] === ff[oE[1]][ff[oE[29]] + oE[3]];) ff[oE[29]]++;
+                   for (; ff[oE[29]] < ff[oE[47]] && ff[oE[1]][ff[oE[47]]] === ff[oE[1]][ff[oE[47]] - oE[3]];) ff[oE[47]]--;
+                   wE(ff[oE[29]]++, ff[oE[47]]--)
```

#### 519. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5527-L5528` → after: `L5884-L5885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5884-L5885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5884-L5885) · [Before (L5527-L5528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5527-L5528)

```diff
-                 return await (async () => void 0 === await rr() ? " (local)" : "")(), Ed[17]
-               }), Nd(br[mr] = Ed[17], hr[cr++] = mr)
+                 return ff[-oE[103]]
+               }, console.log(ff[oE[48]]))
```

#### 520. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5532` → after: `L5890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5890) · [Before (L5532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5532)

```diff
-         Ir = (Ed[6], jZ[Ed[105]])(rr),
+         vf = (0, IE[oE[35]])(ff),
```

#### 521. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5535` → after: `L5952-L5982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5952-L5982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5952-L5982) · [Before (L5535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5535)

```diff
-             return xr[rr]
+             function tf(...ff) {
+               function tf(...ff) {
+                 if (ff[oE[0]] = oE[3], !ff[oE[1]]) return -oE[3];
+                 const If = tf(ff[oE[1]].left),
+                   bf = tf(ff[oE[1]].right),
+                   ef = Math.abs(If - bf);
+                 if (If === 1 / 0 || bf === 1 / 0 || ef > oE[3]) return 1 / 0;
+                 return Math.max(If, bf) + oE[3]
+               }
+               ff[oE[0]] = oE[1], window[oE[126] + oE[127] + oE[128] + oE[129]] = {
+                 buildCharacterMap: function(...ff) {
+                   ff[oE[0]] = oE[3];
+                   const tf = {};
+                   for (let If of ff[oE[1]].replace(/[^w]/g, "").toLowerCase()) tf[If] = tf[If] + oE[3] || oE[3];
+                   return tf
+                 },
+ ... (15 more added lines; see GitHub link above)
```

#### 522. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5537` → after: `L5984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5984) · [Before (L5537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5537)

```diff
-             return Ed[3]
+             return oE[13]
```

#### 523. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5540-L5552` → after: `L5987-L5989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5987-L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5987-L5989) · [Before (L5540-L5552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5540-L5552)

```diff
-       if (Fr(((...Wr) => {
-           Wr[Ed[1]] = Ed[6], "ln7uEe" in Bd && function(...rr) {
-             Nd(rr[Ed[1]] = Ed[6], rr[Ed[22]] = function(Wr, or) {
-               var mr, xr = [];
-               return Nd(mr = Wr.length, Wr.sort(((rr, Wr) => rr - Wr)), rr[Ed[27]](xr, [], Ed[6], mr, Wr, or)), xr
-             }, rr[Ed[27]] = function(...Wr) {
-               if (Nd(Wr[Ed[1]] = Ed[43], Wr[Ed[22]] = Ed[4]), !(Wr[Ed[19]] < Ed[6])) {
-                 if (Wr[Ed[19]] === Ed[6]) return Wr[Ed[6]].push(Wr[Ed[0]]);
-                 for (Wr[Ed[27]] = Wr[Ed[2]]; Wr[Ed[27]] < Wr[Ed[5]] && !(Wr[Ed[21]][Wr[Ed[27]]] > Wr[Ed[19]]); Wr[Ed[27]]++) Wr[Ed[27]] > Wr[Ed[2]] && Wr[Ed[21]][Wr[Ed[27]]] === Wr[Ed[21]][Wr[Ed[27]] - Ed[0]] || Nd(Wr[Ed[22]] = Array.from(Wr[Ed[0]]), Wr[Ed[22]].push(Wr[Ed[21]][Wr … [truncated]
-               }
-             }, console.log(rr[Ed[22]]))
-           }(), xr[rr] = er
-         })), typeof vr === Ed[44] + Ed[45]) {
+       if (Kf((() => {
+           ef[ff] = hf
+         })), typeof Nf === oE[130] + oE[131]) {
```

#### 524. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5554-L5557` → after: `L5991-L5992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5991-L5992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5991-L5992) · [Before (L5554-L5557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5554-L5557)

```diff
-         Fr(((...Wr) => {
-           Wr[Ed[1]] = Ed[6], "yFA1Ntz" in Bd && function(...rr) {
-             rr[Ed[1]] = Ed[6]
-           }(), rr(er)
+         Kf((() => {
+           ff(hf)
```

#### 525. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5563` → after: `L5998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5998) · [Before (L5563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5563)

```diff
-           for (const or in Wr)(Ed[6], QV[Ed[42]])(QV[Ed[86]], Wr, [or]) && or !== rr && er(or, Wr[or])
+           for (const If in tf)(0, OL[oE[132]])(OL[oE[144]], tf, [If]) && If !== ff && hf(If, tf[If])
```

#### 526. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5566-L5590` → after: `L6001-L6005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6001-L6005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6001-L6005) · [Before (L5566-L5590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5566-L5590)

```diff
-       const Mr = Ir ? Ed[2] : Ed[0];
-       let Jr = Ed[10];
-       const qr = (...Wr) => {
-           if (Wr[Ed[1]] = Ed[6], fr) {
-             function or() {
-               var rr;
-               Nd(rr = function(...Wr) {
-                 if (Nd(Wr[Ed[1]] = Ed[5], Wr[Ed[5]] = {}), Wr[Ed[6]][Wr[Ed[0]] + Wr[Ed[2]]] !== Ed[3]) return Wr[Ed[6]][Wr[Ed[0]] + Wr[Ed[2]]];
-                 if (Wr[Ed[0]] === Wr[Ed[2]]) return Ed[17];
-                 for (Wr[Ed[46]] = Ed[6]; Wr[Ed[46]] < Wr[Ed[0]].length; Wr[Ed[46]]++) Wr[Ed[5]][Wr[Ed[0]][Wr[Ed[46]]]] === Ed[3] && (Wr[Ed[5]][Wr[Ed[0]][Wr[Ed[46]]]] = Ed[6]), Wr[Ed[5]][Wr[Ed[2]][Wr[Ed[46]]]] === Ed[3] && (Wr[Ed[5]][Wr[Ed[2]][Wr[Ed[46]]]] = Ed[6]), Nd(Wr[Ed[5]][W … [truncated]
-                 for (Wr[Ed[25]] in Wr[Ed[5]])
-                   if (Wr[Ed[5]][Wr[Ed[25]]] !== Ed[6]) return Wr[Ed[6]][Wr[Ed[0]] + Wr[Ed[2]]] = Ed[10], Ed[10];
-                 for (Wr[Ed[47]] = Ed[0]; Wr[Ed[47]] < Wr[Ed[0]].length; Wr[Ed[47]]++)
-                   if (rr(Wr[Ed[6]], Wr[Ed[0]].substr(Ed[6], Wr[Ed[47]]), Wr[Ed[2]].substr(Ed[6], Wr[Ed[47]])) && rr(Wr[Ed[6]], Wr[Ed[0]].substr(Wr[Ed[47]]), Wr[Ed[2]].substr(Wr[Ed[47]])) || rr(Wr[Ed[6]], Wr[Ed[0]].substr(Ed[6], Wr[Ed[47]]), Wr[Ed[2]].substr(Wr[Ed[2]].length - Wr[ … [truncated]
-                 return Wr[Ed[6]][Wr[Ed[0]] + Wr[Ed[2]]] = Ed[10], Ed[10]
-               }, console.log((function(...Wr) {
- ... (9 more removed lines; see GitHub link above)
+       const Gf = vf ? oE[2] : oE[3];
+       let Zf = oE[42];
+       const xf = (...tf) => (tf[oE[0]] = oE[1], Yf ? oE[66] : (wE(tf[oE[133]] = oE[42], Zf = !Kf((() => {
+           tf[oE[133]] = ef[ff] !== hf
+         }))), tf[oE[133]])),
```

#### 527. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5592-L5594` → after: `L6007-L6009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6007-L6009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6007-L6009) · [Before (L5592-L5594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5592-L5594)

```diff
-           Wr[Ed[1]] = Ed[6];
-           const or = (Ed[6], QV.O)(xr, rr);
-           return (or === Ed[4] || or === void Ed[6] ? void Ed[6] : or.configurable) !== Ed[10] || typeof or[Ed[102]] !== Ed[44] + Ed[45] || Ar !== Mr
+           tf[oE[0]] = oE[1];
+           const If = (0, OL.N)(ef, ff);
+           return (If === oE[12] || void 0 === If ? void 0 : If.configurable) !== oE[42] || typeof If[oE[158]] !== oE[130] + oE[131] || Qf !== Gf
```

#### 528. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5599` → after: `L6014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6014) · [Before (L5599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5599)

```diff
-             return navigator[Ed[96] + "tSub"]
+             return navigator[oE[153] + "tSub"]
```

#### 529. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5606-L5610` → after: `L6021-L6024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6021-L6024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6021-L6024) · [Before (L5606-L5610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5606-L5610)

```diff
-         yr = sr === Ed[4] ? ((...rr) => {
-           rr[Ed[1]] = Ed[6];
-           const Wr = Ed[29];
-           Nd(rr[Ed[49]] = Ed[10], rr[Ed[39]] = Wr - Ed[0]);
-           const or = TextDecoder[Ed[50] + Ed[51]][Ed[52]],
+         Ff = pf === oE[12] ? ((...ff) => {
+           ff[oE[0]] = oE[1];
+           wE(ff[oE[4]] = oE[42], ff[-oE[134]] = 60 - oE[3]);
+           const tf = TextDecoder[oE[135] + oE[136]][oE[137]],
```

#### 530. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5612-L5614` → after: `L6026-L6028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6026-L6028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6026-L6028) · [Before (L5612-L5614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5612-L5614)

```diff
-               rr[Ed[39]]++, rr[Ed[39]] === Wr && (Vd((() => Er(Ed[10], Ed[17]))) && (rr[Ed[49]] = Ed[17]), rr[Ed[39]] = Ed[6]);
-               for (var mr = arguments[Ed[1]], xr = new Array(mr), Vr = Ed[6]; Vr < mr; Vr++) xr[Vr] = arguments[Vr];
-               return (Ed[6], QV[Ed[42]])(or, this, xr)
+               ff[-oE[134]]++, 60 === ff[-oE[134]] && (aE((() => uf(oE[42], oE[66]))) && (ff[oE[4]] = oE[66]), ff[-oE[134]] = oE[1]);
+               for (var If = arguments[oE[0]], bf = new Array(If), ef = oE[1]; ef < If; ef++) bf[ef] = arguments[ef];
+               return (0, OL[oE[132]])(tf, this, bf)
```

#### 531. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5617-L5655` → after: `L6031-L6043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6031-L6043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6031-L6043) · [Before (L5617-L5655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5617-L5655)

```diff
-             TextDecoder[Ed[50] + Ed[51]][Ed[52]] = mr
-           })), () => {
-             if ("myCLuO" + Ed[61] in Bd && function(...rr) {
-                 rr[Ed[1]] = Ed[6]
-               }(), rr[Ed[49]]) {
-               function Wr(...rr) {
-                 Nd(rr[Ed[1]] = Ed[6], rr[Ed[59]] = function(...Wr) {
-                   return Nd(Wr[Ed[1]] = Ed[2], Wr[-Ed[57]] = [], Wr[Ed[58]] = Wr[Ed[6]].length, Wr[Ed[6]].sort(((rr, Wr) => rr - Wr)), rr[Ed[27]](Wr[-Ed[57]], [], Ed[6], Wr[Ed[58]], Wr[Ed[6]], Wr[Ed[0]])), Wr[-Ed[57]]
-                 }, rr[Ed[27]] = function(...Wr) {
-                   if (Nd(Wr[Ed[1]] = Ed[43], Wr[Ed[43]] = Ed[4]), !(Wr[Ed[19]] < Ed[6])) {
-                     if (Wr[Ed[19]] === Ed[6]) return Wr[Ed[6]].push(Wr[Ed[0]]);
-                     for (Wr[Ed[20]] = Wr[Ed[2]]; Wr[Ed[20]] < Wr[Ed[5]] && !(Wr[Ed[21]][Wr[Ed[20]]] > Wr[Ed[19]]); Wr[Ed[20]]++) Wr[Ed[20]] > Wr[Ed[2]] && Wr[Ed[21]][Wr[Ed[20]]] === Wr[Ed[21]][Wr[Ed[20]] - Ed[0]] || Nd(Wr[Ed[43]] = Array.from(Wr[Ed[0]]), Wr[Ed[43]].push(Wr[Ed[21] … [truncated]
-                   }
-                 }, console.log(rr[Ed[59]]))
-               }
-               return "FxCrAI" in Bd && Wr(), Ed[2]
- ... (23 more removed lines; see GitHub link above)
+             TextDecoder[oE[135] + oE[136]][oE[137]] = If
+           })), () => ff[oE[4]] ? oE[2] : cE((() => TextDecoder[oE[135] + oE[136]][oE[137]] !== If ? oE[6] : oE[1]))
+         })() : () => cE((() => pf[oE[151] + oE[152]]())),
+         Hf = (0, uI[oE[132]])(),
+         ft = (0, OL[oE[94]])(oE[12]),
+         tt = (0, OL[oE[94]])(oE[12]);
+       let It = oE[1],
+         bt = oE[1],
+         et = oE[1];
+       const Lt = (0, OL[oE[94]])(oE[12]),
+         nt = (0, OL[oE[94]])(oE[12]);
+       let Et = oE[12],
+         dt = (0, OL[oE[94]])(oE[12]);
```

#### 532. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5657` → after: `L6045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6045) · [Before (L5657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5657)

```diff
-           Nd(rr[Ed[1]] = Ed[2], Pr[rW] = rr[Ed[6]], jr[rW] = rr[Ed[0]], rW++)
+           wE(ff[oE[0]] = oE[2], ft[It] = ff[oE[1]], tt[It] = ff[oE[3]], It++)
```

#### 533. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5659-L5663` → after: `L6047-L6049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6047-L6049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6047-L6049) · [Before (L5659-L5663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5659-L5663)

```diff
-         RW = (...rr) => (rr[Ed[1]] = Ed[0], "THvkbr" in Bd && function(...rr) {
-           rr[Ed[1]] = Ed[6]
-         }(), rr[Ed[22]] = Ed[3], (rr[Ed[22]] = (jr[rr[Ed[6]]] ? xW : mW)[Pr[rr[Ed[6]]]]) !== Ed[4] && rr[Ed[22]] !== void Ed[6] ? rr[Ed[22]] : -Ed[0]),
-         gW = (Ed[6], QV[Ed[7]])("d2lvNjQz"),
-         XW = (Ed[6], QV[Ed[7]])("amtsa2plZndu"),
+         st = (...ff) => (wE(ff[oE[0]] = oE[3], ff[oE[4]] = oE[13]), (ff[oE[4]] = (tt[ff[oE[1]]] ? nt : Lt)[ft[ff[oE[1]]]]) !== oE[12] && void 0 !== ff[oE[4]] ? ff[oE[4]] : -oE[3]),
+         Dt = (0, OL[oE[14]])("d2lvNjQz"),
+         zt = (0, OL[oE[14]])("amtsa2plZndu"),
```

#### 534. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5665-L5667` → after: `L6051-L6053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6051-L6053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6051-L6053) · [Before (L5665-L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5665-L5667)

```diff
-           [(Ed[6], QV[Ed[7]])("aW9qZndlODNq"), "2"],
-           [(Ed[6], QV[Ed[7]])("a3Bq"), Ed[61]],
-           [(Ed[6], QV[Ed[7]])("dXJocmZm"), "5"]
+           [(0, OL[oE[14]])("aW9qZndlODNq"), "2"],
+           [(0, OL[oE[14]])("a3Bq"), "4"],
+           [(0, OL[oE[14]])("dXJocmZm"), "5"]
```

#### 535. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5670-L5671` → after: `L6056-L6057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6056-L6057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6056-L6057) · [Before (L5670-L5671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5670-L5671)

```diff
-           [(Ed[6], QV[Ed[7]])(Ed[63] + Ed[62]), Ed[31]],
-           [(Ed[6], QV[Ed[7]])(Ed[63] + "w="), Ed[64]]
+           [(0, OL[oE[14]])(oE[140] + oE[138]), oE[139]],
+           [(0, OL[oE[14]])(oE[140] + "w="), oE[141]]
```

#### 536. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5673-L5675` → after: `L6059-L6061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6059-L6061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6059-L6061) · [Before (L5673-L5675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5673-L5675)

```diff
-         EW = (Ed[6], QV[Ed[7]])("eTR5bnM="),
-         BW = (Ed[6], QV[Ed[7]])("aHRleWpldA=="),
-         NW = (Ed[6], QV[Ed[7]])("c2RmbGpneGxmY2pr"),
+         ot = (0, OL[oE[14]])("eTR5bnM="),
+         Ct = (0, OL[oE[14]])("aHRleWpldA=="),
+         wt = (0, OL[oE[14]])("c2RmbGpneGxmY2pr"),
```

#### 537. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5677-L5681` → after: `L6063-L6067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6063-L6067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6063-L6067) · [Before (L5677-L5681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5677-L5681)

```diff
-           [(Ed[6], QV[Ed[7]])("a3NhZmR1"), Ed[7]],
-           [(Ed[6], QV[Ed[7]])("ZGZnYWFzZGFz"), Ed[88]],
-           [NW, Ed[65]],
-           [(Ed[6], QV[Ed[7]])("bGFzZWRraGFz"), "u"],
-           [(Ed[6], QV[Ed[7]])("cW16ZjhrM24="), Ed[22]]
+           [(0, OL[oE[14]])("a3NhZmR1"), oE[14]],
+           [(0, OL[oE[14]])("ZGZnYWFzZGFz"), oE[142]],
+           [wt, oE[72]],
+           [(0, OL[oE[14]])("bGFzZWRraGFz"), "u"],
+           [(0, OL[oE[14]])("cW16ZjhrM24="), oE[4]]
```

#### 538. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5684-L5686` → after: `L6070-L6072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6070-L6072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6070-L6072) · [Before (L5684-L5686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5684-L5686)

```diff
-           [EW, Ed[103]],
-           [BW, Ed[104]],
-           [(Ed[6], QV[Ed[7]])("bmI3ZnEy"), Ed[27]]
+           [ot, oE[159]],
+           [Ct, oE[160]],
+           [(0, OL[oE[14]])("bmI3ZnEy"), oE[8]]
```

#### 539. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5688-L5689` → after: `L6074-L6075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6074-L6075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6074-L6075) · [Before (L5688-L5689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5688-L5689)

```diff
-         DW = (Ed[6], QV[Ed[7]])("bGtxM20="),
-         pW = (Ed[6], QV[Ed[7]])("bWtxN3" + Ed[62]),
+         rt = (0, OL[oE[14]])("bGtxM20="),
+         Tt = (0, OL[oE[14]])("bWtxN3" + oE[138]),
```

#### 540. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5692` → after: `L6078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6078) · [Before (L5692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5692)

```diff
-           rr[Ed[1]] = Ed[6];
+           ff[oE[0]] = oE[1];
```

#### 541. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5694` → after: `L6080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6080) · [Before (L5694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5694)

```diff
-             return rr[Ed[22]] = Ed[3], (rr[Ed[22]] = xr[(Ed[6], QV[Ed[7]])("V2ViU29ja2V0")]) === Ed[4] || rr[Ed[22]] === void Ed[6] ? void Ed[6] : rr[Ed[22]][Ed[50] + Ed[51]]
+             return ff[oE[143]] = oE[13], (ff[oE[143]] = ef[(0, OL[oE[14]])("V2ViU29ja2V0")]) === oE[12] || void 0 === ff[oE[143]] ? void 0 : ff[oE[143]][oE[135] + oE[136]]
```

#### 542. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5696` → after: `L6082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6082) · [Before (L5696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5696)

```diff
-             return Ed[3]
+             return oE[13]
```

#### 543. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5699-L5701` → after: `L6085-L6087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6085-L6087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6085-L6087) · [Before (L5699-L5701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5699-L5701)

```diff
-         lW = ["send", "close", "addEventListener", "removeEventListener", Ed[90] + Ed[89] + Ed[65]],
-         QW = ["onmessage", "onopen", "onclos" + Ed[39], "onerro" + Ed[7]];
-       let FW = Ed[10];
+         Kt = ["send", "close", "addEventListener", "removeEventListener", oE[148] + oE[147] + oE[72]],
+         lt = ["onmessage", "onopen", "onclos" + oE[35], "onerro" + oE[14]];
+       let Bt = oE[42];
```

#### 544. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5703-L5705` → after: `L6089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6089) · [Before (L5703-L5705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5703-L5705)

```diff
-           rr[Ed[1]] = Ed[6], "yoMqId" + Ed[65] in Bd && function(...rr) {
-             rr[Ed[1]] = Ed[6]
-           }();
+           ff[oE[0]] = oE[1];
```

#### 545. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5707-L5776` → after: `L6091-L6097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6091-L6097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6091-L6097) · [Before (L5707-L5776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5707-L5776)

```diff
-           or === Ed[4] || FW || (FW = Kr(((...rr) => {
-             if (rr[Ed[1]] = Ed[6], "GZiX2pV" in Bd && function() {
-                 var rr, Wr = function(...Wr) {
-                   return Nd(Wr[Ed[1]] = Ed[5], Wr[Ed[22]] = {}), Wr[Ed[2]].length !== Wr[Ed[6]].length + Wr[Ed[0]].length ? Ed[10] : rr(Wr[Ed[6]], Wr[Ed[0]], Wr[Ed[2]], Ed[6], Ed[6], Ed[6], Wr[Ed[22]])
-                 };
-                 Nd(rr = function(...Wr) {
-                   return Nd(Wr[Ed[1]] = Ed[20], Wr[Ed[22]] = Ed[10]), Wr[Ed[19]] >= Wr[Ed[2]].length ? Ed[17] : Wr[Ed[43]]["" + Wr[Ed[5]] + Wr[Ed[21]] + Wr[Ed[19]]] !== Ed[3] ? Wr[Ed[43]]["" + Wr[Ed[5]] + Wr[Ed[21]] + Wr[Ed[19]]] : (Wr[Ed[2]][Wr[Ed[19]]] === Wr[Ed[6]][Wr[Ed[5]]]  … [truncated]
-                 }, console.log(Wr))
-               }(), LW !== Ed[3] && (Ed[6], QV.P)(or) !== LW) return Ed[17];
-             for (let Wr = Ed[6]; Wr < lW[Ed[1]]; Wr++) {
-               function mr() {
-                 ! function(...rr) {
-                   function Wr(...rr) {
-                     for (Nd(rr[Ed[1]] = Ed[0], rr[-Ed[66]] = [], rr[Ed[2]] = Ed[6], rr[Ed[25]] = rr[Ed[6]].length, rr[Ed[47]] = Ed[3], rr[Ed[19]] = Ed[3]); rr[Ed[2]] < rr[Ed[25]];) Nd(rr[Ed[47]] = rr[Ed[6]].charCodeAt(rr[Ed[2]]++), rr[Ed[47]] >= Ed[70] && rr[Ed[47]] <= 56319 && r … [truncated]
-                     return rr[-Ed[66]]
-                   }
- ... (54 more removed lines; see GitHub link above)
+           If === oE[12] || Bt || (Bt = rf((() => {
+             if (kt !== oE[13] && (0, OL.R)(If) !== kt) return oE[66];
+             for (let ff = oE[1]; ff < Kt[oE[0]]; ff++)
+               if ((0, OL[oE[132]])(OL[oE[144]], If, [Kt[ff]])) return oE[66];
+             for (let ff = oE[1]; ff < lt[oE[0]]; ff++)
+               if (If[lt[ff]] !== oE[12] && If[lt[ff]] !== oE[13]) return oE[66];
+             return oE[42]
```

#### 546. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5779-L5787` → after: `L6100-L6108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6100-L6108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6100-L6108) · [Before (L5779-L5787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5779-L5787)

```diff
-         CW = (Ed[6], QV[Ed[7]])("RXZlbnQ=");
-       let AW = so[Ed[87]][Ed[112]],
-         fW = Ed[6];
-       const wW = () => fW++ === Ed[19] ? (fW = Ed[6], Er(Ed[10]) ? so[Ed[39]].CheckFuncHit : Ed[6]) : Ed[6],
-         OW = (Ed[6], QV[Ed[31]])(Ed[4]),
-         kW = mr[Ed[1]];
-       for (let Rr = Ed[6]; Rr < kW; Rr++) {
-         const rr = (Ed[6], QV[Ed[42]])(QV.cb, mr, [Rr]);
-         OW[Rr] = rr >= 99 && rr <= 122 ? rr : Ed[6]
+         Yt = (0, OL[oE[14]])("RXZlbnQ=");
+       let At = gI[oE[146]][oE[166]],
+         St = oE[1];
+       const Vt = () => St++ === oE[7] ? (St = oE[1], uf(oE[42]) ? gI[oE[36]].CheckFuncHit : oE[1]) : oE[1],
+         jt = (0, OL[oE[94]])(oE[12]),
+         Rt = bf[oE[0]];
+       for (let af = oE[1]; af < Rt; af++) {
+         const ff = (0, OL[oE[132]])(OL.jb, bf, [af]);
+         jt[af] = ff >= 99 && ff <= oE[65] ? ff : oE[1]
```

#### 547. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5790` → after: `L6111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6111) · [Before (L5790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5790)

```diff
-           return rr[Ed[1]] = Ed[2], typeof rr[Ed[6]] === Ed[44] + Ed[45] && (Ed[6], QV[Ed[42]])(QV.U, rr[Ed[0]], [(Wr = rr[Ed[6]], (0, QV.m)(QV.A, Wr, []))]) !== Ed[4];
+           return ff[oE[0]] = oE[2], typeof ff[oE[1]] === oE[130] + oE[131] && (0, OL[oE[132]])(OL.Z, ff[oE[3]], [(tf = ff[oE[1]], (0, OL.j)(OL.A, tf, []))]) !== oE[12];
```

#### 548. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5796-L5798` → after: `L6117-L6119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6117-L6119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6117-L6119) · [Before (L5796-L5798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5796-L5798)

```diff
-           [Xd["Dispat" + Ed[89] + Ed[65]], () => !hW(EventTarget[Ed[50] + Ed[51]][Ed[90] + Ed[89] + Ed[65]], cW)],
-           [Xd.PerformanceNow, () => !hW(performance[Ed[91]], bW)],
-           [Xd["DateNo" + Ed[111]], () => !hW(Date[Ed[91]], bW)]
+           [zE["Dispat" + oE[147] + oE[72]], () => !Pt(EventTarget[oE[135] + oE[136]][oE[148] + oE[147] + oE[72]], yt)],
+           [zE.PerformanceNow, () => !Pt(performance[oE[149]], mt)],
+           [zE.DateNow, () => !Pt(Date[oE[149]], mt)]
```

#### 549. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5800-L5802` → after: `L6121-L6123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6121-L6123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6121-L6123) · [Before (L5800-L5802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5800-L5802)

```diff
-         tW = (Ed[6], QV[Ed[31]])(Ed[4]);
-       let eW = Ed[6];
-       const IW = (Ed[6], QV[Ed[31]])(Ed[4]),
+         vt = (0, OL[oE[94]])(oE[12]);
+       let Nt = oE[1];
+       const Gt = (0, OL[oE[94]])(oE[12]),
```

#### 550. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5805-L5807` → after: `L6126-L6128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6126-L6128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6126-L6128) · [Before (L5805-L5807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5805-L5807)

```diff
-             Nd(rr[Ed[1]] = Ed[6], rr[-Ed[93]] = Ed[4]);
-             const Wr = Vd((() => (rr[-Ed[93]] = Sr(Ed[17]), rr[-Ed[93]] !== Ed[4])));
-             return rr[-Ed[93]] !== Ed[4] && Br === Ed[4] && (Br = (Ed[6], md[Ed[7]])(rr[-Ed[93]][Ed[15]], rr[-Ed[93]][Ed[16]])), Wr
+             wE(ff[oE[0]] = oE[1], ff[oE[4]] = oE[12]);
+             const tf = aE((() => (ff[oE[4]] = zf(oE[66]), ff[oE[4]] !== oE[12])));
+             return ff[oE[4]] !== oE[12] && Xf === oE[12] && (Xf = (0, nE[oE[141]])(ff[oE[4]][oE[40]], ff[oE[4]][oE[41]])), tf
```

#### 551. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5809-L5810` → after: `L6130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6130) · [Before (L5809-L5810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5809-L5810)

```diff
-           [Ed[94] + Ed[95]]: (...rr) => {
-             rr[Ed[1]] = Ed[6];
+           [oE[151] + oE[152]]: () => {
```

#### 552. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5813-L5815` → after: `L6133-L6135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6133-L6135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6133-L6135) · [Before (L5813-L5815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5813-L5815)

```diff
-             if (Cr[gW]) return Ed[5];
-             const or = dd((() => xr[XW] ? Ed[21] : Ed[6]));
-             return or !== Ed[6] ? or === Ed[21] ? Ed[21] : Ed[6] : Wr === Zd ? Ed[6] : Wr === Ed[43] ? Ed[43] : (lr(), mr = Function[Ed[50] + Ed[51]], Vr = Ed[101], Zr = rr => rr.writable !== Ed[17], Vd((() => {
+             if (Bf[Dt]) return oE[9];
+             const tf = cE((() => ef[zt] ? oE[10] : oE[1]));
+             return tf !== oE[1] ? tf === oE[10] ? oE[10] : oE[1] : ff === dE ? oE[1] : ff === oE[6] ? oE[6] : (Of(), If = Function[oE[135] + oE[136]], bf = oE[157], Lf = (...ff) => (ff[oE[0]] = oE[3], ff[oE[1]].writable !== oE[66]), aE((() => {
```

#### 553. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5818` → after: `L6138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6138) · [Before (L5818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5818)

```diff
-             })) ? Ed[20] : Ed[6]);
+             })) ? oE[30] : oE[1]);
```

#### 554. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5822-L5823` → after: `L6142-L6143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6142-L6143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6142-L6143) · [Before (L5822-L5823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5822-L5823)

```diff
-           [Ed[96] + "tSubChanged"]: () => {
-             if (Yr === ur || Jr) return Ed[10];
+           [oE[153] + "tSubChanged"]: (...ff) => {
+             if (ff[oE[0]] = oE[1], gf === Wf || Zf) return oE[42];
```

#### 555. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5828-L5831` → after: `L6148-L6151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6148-L6151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6148-L6151) · [Before (L5828-L5831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/wasmPlay.js#L5828-L5831)

```diff
-             Nd(rr[Ed[1]] = Ed[6], rr[Ed[92]] = kW);
-             for (let Wr = Ed[6]; Wr < GW[Ed[1]] + eW; Wr++) {
-               const or = Wr < GW[Ed[1]] ? GW[Wr] : tW[Wr - GW[Ed[1]]];
-               or[Ed[6]] < rr[Ed[92]] && Kr(or[Ed[0]]) && (rr[Ed[92]] = or[Ed[6]])
+             wE(ff[oE[0]] = oE[1], ff[-oE[150]] = Rt);
+             for (let tf = oE[1]; tf < ht[oE[0]] + Nt; tf++) {
+               const If = tf < ht[oE[0]] ? ht[tf] : vt[tf - ht[oE[0]]];
+               If[oE[1]] < ff[-oE[150]] && rf(If[oE[3]]) && (ff[-oE[150]] = If[oE[1]])
```
