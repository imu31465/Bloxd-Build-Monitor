# Changed — Bundle Modifications Report (Part 015 / 117)

- **Updated at**: `2026-12-12T01:36 JST`
- **Part**: `15 / 117` (**423** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 014](part-014.md) · [Part 016 →](part-016.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/114.js` (b4ruis.e87503e6 → bvbs3a.145410a6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/114.js` (1357 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731)

#### 1171. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15592-L15607` → after: `L15793-L15808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15793-L15808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L15793-L15808) · [Before (L15592-L15607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L15592-L15607)

```diff
-     const Jf = "deepseek" === Xf.format,
-       rf = Object.values(tf.files).join("\n"),
-       Of = tf.history.slice(-2).map((ff => ff.text)).join("\n"),
-       kf = `${tf.request}\n${Of}\n${tf.errors.join("\n")}`,
-       Kf = !0 === tf.looksUpDocs,
-       lf = Kf && !0 === tf.canLookUp ? [] : ff.find(kf, rf, zf),
-       Vf = ff.matchItemAndBlockNames(kf, uf),
-       jf = !0 === tf.codeBlock,
-       Rf = jf ? "myId" : "playerId",
-       Pf = Af(tf, Xf.format),
-       yf = Pf.some((ff => "use_prefab" === ff.name)),
-       mf = !yf || Jf && !0 !== Qf(tf).offersPrefabs ? [] : (0, df.q)(tf.request, tf.files, Yf(tf)),
-       hf = yf ? (0, df.o)(mf, Yf(tf).categories, (0, sf.p)(tf.request, 1)[0]) : "",
-       vf = jf || !0 !== Yf(tf).inlineCode ? "" : (0, df.m)(tf.request),
-       Nf = [lf.length > 0 ? `## Docs for this request\n${lf.map((ff=>ff.text)).join("\n\n")}` : "", Vf.length > 0 ? `## Exact item and block names that match the request\n${Vf.join(", ")}` : ""].filter((ff => "" !== ff)),
-       Gf = [jf ? wf(Kf) : of(Kf), ...Kf ? [] : [jf ? `## World Code callbacks (all of them; only for World Code, never in the code block)\n${ff.index("callback")}` : `## Callbacks (all of them)\n${ff.index("callback")}`, `## API methods (all of them, call as api.name(...))\n${ff. … [truncated]
+     const Gx = "deepseek" === Zx.format,
+       ux = Object.values(Ex.files).join("\n"),
+       Rx = Ex.history.slice(-2).map((xx => xx.text)).join("\n"),
+       tx = `${Ex.request}\n${Rx}\n${Ex.errors.join("\n")}`,
+       Ax = !0 === Ex.looksUpDocs,
+       bx = Ax && !0 === Ex.canLookUp ? [] : xx.find(tx, ux, hx),
+       Xx = xx.matchItemAndBlockNames(tx, Px),
+       qx = !0 === Ex.codeBlock,
+       gx = qx ? "myId" : "playerId",
+       Vx = Dx(Ex, Zx.format),
+       Ix = Vx.some((xx => "use_prefab" === xx.name)),
+       lx = !Ix || Gx && !0 !== nx(Ex).offersPrefabs ? [] : (0, cx.q)(Ex.request, Ex.files, wx(Ex)),
+       yx = Ix ? (0, cx.n)(lx, wx(Ex).categories, (0, Tx.p)(Ex.request, 1)[0]) : "",
+       Ux = qx || !0 !== wx(Ex).inlineCode ? "" : (0, cx.l)(Ex.request),
+       kx = [bx.length > 0 ? `## Docs for this request\n${bx.map((xx=>xx.text)).join("\n\n")}` : "", Xx.length > 0 ? `## Exact item and block names that match the request\n${Xx.join(", ")}` : ""].filter((xx => "" !== xx)),
+       Mx = [qx ? Sx(Ax) : jx(Ax), ...Ax ? [] : [qx ? `## World Code callbacks (all of them; only for World Code, never in the code block)\n${xx.index("callback")}` : `## Callbacks (all of them)\n${xx.index("callback")}`, `## API methods (all of them, call as api.name(...))\n${xx. … [truncated]
```

#### 1172. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15614-L15620` → after: `L15815-L15821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15815-L15821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L15815-L15821) · [Before (L15614-L15620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L15614-L15620)

```diff
-         hasWorldCodeFiles: !0 === Qf(tf).hasWorldCodeFiles,
-         hasLookedUp: (null !== (If = null === (bf = tf.lookups) || void 0 === bf ? void 0 : bf.length) && void 0 !== If ? If : 0) > 0,
-         movesToWorldCode: !0 === tf.canChangeWorldCode,
-         listedPrefabs: mf,
-         guidesToPrefabs: !0 === Yf(tf).guide
-       })].filter((ff => "" !== ff)).join("\n\n"),
-       Zf = [{
+         hasWorldCodeFiles: !0 === nx(Ex).hasWorldCodeFiles,
+         hasLookedUp: (null !== (Hx = null === (Kx = Ex.lookups) || void 0 === Kx ? void 0 : Kx.length) && void 0 !== Hx ? Hx : 0) > 0,
+         movesToWorldCode: !0 === Ex.canChangeWorldCode,
+         listedPrefabs: lx,
+         guidesToPrefabs: !0 === wx(Ex).guide
+       })].filter((xx => "" !== xx)).join("\n\n"),
+       Jx = [{
```

#### 1173. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15622` → after: `L15823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L15823) · [Before (L15622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L15622)

```diff
-         content: (0, Ef.e)(Gf, Pf, Xf.format, Xf.nativeTools)
+         content: (0, ox.d)(Mx, Vx, Zx.format, Zx.nativeTools)
```

#### 1174. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15624-L15627` → after: `L15825-L15828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15825-L15828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L15825-L15828) · [Before (L15624-L15627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L15624-L15627)

```diff
-     if (!Jf)
-       for (const Ef of tf.history) Zf.push({
-         role: Ef.role,
-         content: Ef.text
+     if (!Gx)
+       for (const ox of Ex.history) Jx.push({
+         role: ox.role,
+         content: ox.text
```

#### 1175. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15629-L15636` → after: `L15830-L15837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15830-L15837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L15830-L15837) · [Before (L15629-L15636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L15629-L15636)

```diff
-     const xf = Jf && !Uf && tf.history.length > 0 ? `Earlier in this chat:\n${tf.history.map((ff=>`${"user"===ff.role?"They asked":"You answered"}: ${ff.text}`)).join("\n")}\n\n` : "",
-       Mf = null !== (ef = tf.about) && void 0 !== ef && ef.notes.length ? `AI notes (notes they kept):\n${tf.about.notes.map((ff=>`- ${ff}`)).join("\n")}\n\n` : "",
-       Wf = null !== (Lf = tf.about) && void 0 !== Lf && Lf.outline ? `Outline of their code:\n${tf.about.outline}\n\n` : "",
-       qf = tf.errors.length > 0 ? `\n\nErrors their world showed recently:\n${tf.errors.slice(-5).join("\n")}` : "",
-       gf = null === (nf = tf.failedEdits) || void 0 === nf || !nf.length || Jf && Uf ? "" : `\n\nWhat happened to your last answer's changes:\n${(0,Ef.p)(tf.failedEdits,Xf.format)}`,
-       pf = [...Cf ? Nf : [], ...Jf ? [hf, vf] : []].filter((ff => "" !== ff)).map((ff => `${ff}\n\n`)).join(""),
-       Ff = null === (af = tf.lookups) || void 0 === af || !af.length || Jf && Uf ? "" : `\n\nWhat you looked up for this request:\n${(0,Ef.v)(tf.lookups,Xf.format)}`;
-     return Zf.push({
+     const ex = Gx && !dx && Ex.history.length > 0 ? `Earlier in this chat:\n${Ex.history.map((xx=>`${"user"===xx.role?"They asked":"You answered"}: ${xx.text}`)).join("\n")}\n\n` : "",
+       mx = null !== (rx = Ex.about) && void 0 !== rx && rx.notes.length ? `AI notes (notes they kept):\n${Ex.about.notes.map((xx=>`- ${xx}`)).join("\n")}\n\n` : "",
+       Lx = null !== (vx = Ex.about) && void 0 !== vx && vx.outline ? `Outline of their code:\n${Ex.about.outline}\n\n` : "",
+       Ox = Ex.errors.length > 0 ? `\n\nErrors their world showed recently:\n${Ex.errors.slice(-5).join("\n")}` : "",
+       Wx = null === (Bx = Ex.failedEdits) || void 0 === Bx || !Bx.length || Gx && dx ? "" : `\n\nWhat happened to your last answer's changes:\n${(0,ox.l)(Ex.failedEdits,Zx.format)}`,
+       ix = [...Yx ? kx : [], ...Gx ? [yx, Ux] : []].filter((xx => "" !== xx)).map((xx => `${xx}\n\n`)).join(""),
+       zx = null === (fx = Ex.lookups) || void 0 === fx || !fx.length || Gx && dx ? "" : `\n\nWhat you looked up for this request:\n${(0,ox.p)(Ex.lookups,Zx.format)}`;
+     return Jx.push({
```

#### 1176. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15639-L15652` → after: `L15840-L15853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15840-L15853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L15840-L15853) · [Before (L15639-L15652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L15639-L15652)

```diff
-     }), Zf
-   }
- }, 53519: (ff, tf, If) => {
-   If.d(tf, {
-     D: () => Xf,
-     e: () => uf,
-     i: () => Df,
-     k: () => wf,
-     n: () => zf,
-     p: () => Uf,
-     t: () => Cf,
-     v: () => of,
-     w: () => df,
-     z: () => af
+     }), Jx
+   }
+ }, 53693: (xx, Ex, Hx) => {
+   Hx.d(Ex, {
+     d: () => Px,
+     e: () => px,
+     g: () => Sx,
+     k: () => hx,
+     l: () => dx,
+     o: () => Yx,
+     p: () => jx,
+     t: () => cx,
+     v: () => fx,
+     y: () => Zx
```

#### 1177. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15654-L15658` → after: `L15855-L15859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15855-L15859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L15855-L15859) · [Before (L15654-L15658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L15654-L15658)

```diff
-   var bf = If(53498),
-     ef = If(40739),
-     Lf = If(53483);
-   const nf = 7,
-     Ef = /\b(?:publish|export)\b|\bsave\b.{0,20}\b(?:game|world|map|it|this|work)\b/i;
+   var Kx = Hx(53673),
+     rx = Hx(40917),
+     vx = Hx(53652);
+   const Bx = 7,
+     ox = /\b(?:publish|export)\b|\bsave\b.{0,20}\b(?:game|world|map|it|this|work)\b/i;
```

#### 1178. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15660-L15661` → after: `L15861-L15862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15861-L15862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L15861-L15862) · [Before (L15660-L15661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L15660-L15661)

```diff
-   function af(ff) {
-     return Ef.test(ff)
+   function fx(xx) {
+     return ox.test(xx)
```

#### 1179. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15664-L15668` → after: `L15865-L15869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15865-L15869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L15865-L15869) · [Before (L15664-L15668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L15664-L15668)

```diff
-   function df(ff) {
-     const tf = (ff.hasCode || ff.hasBigFile) && !ff.codeBlock || !0 === ff.hasWorldCodeFiles || !0 === ff.addsToEntryFile,
-       If = !0 === ff.canLookUp,
-       bf = ff.codeBlock && !0 === ff.canChangeWorldCode && !0 !== ff.hasWorldCodeFiles && If,
-       ef = {
+   function cx(xx) {
+     const Ex = (xx.hasCode || xx.hasBigFile) && !xx.codeBlock || !0 === xx.hasWorldCodeFiles || !0 === xx.addsToEntryFile,
+       Hx = !0 === xx.canLookUp,
+       Kx = xx.codeBlock && !0 === xx.canChangeWorldCode && !0 !== xx.hasWorldCodeFiles && Hx,
+       rx = {
```

#### 1180. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15670-L15671` → after: `L15871-L15872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15871-L15872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L15871-L15872) · [Before (L15670-L15671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L15670-L15671)

```diff
-         edit_file: ff.hasBigFile,
-         replace_function: tf,
+         edit_file: xx.hasBigFile,
+         replace_function: Ex,
```

#### 1181. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15673-L15690` → after: `L15874-L15891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15874-L15891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L15874-L15891) · [Before (L15673-L15690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L15673-L15690)

```diff
-         add_world_code: ff.codeBlock && !0 !== ff.hasWorldCodeFiles,
-         edit_code_in_place: ff.hasCode,
-         export_game: ff.wantsExport,
-         switch_to_world_code: ff.codeBlock,
-         ask_creator: ff.canAsk,
-         remember: !0 === ff.canRemember && !ff.codeBlock,
-         plan: !0 === ff.isBigRequest && ff.canAsk && !ff.codeBlock,
-         view_file: If && !0 === ff.hasOtherFiles && !ff.codeBlock,
-         view_world_code: bf,
-         view_chunk: If,
-         view_game_state: If,
-         get_docs: If,
-         fetch_url: If && !0 === ff.looksUpDocs,
-         find_names: If,
-         view_errors: If && !0 === ff.hasErrors,
-         use_prefab: !0 === ff.offersPrefabs && !ff.codeBlock,
- ... (2 more removed lines; see GitHub link above)
+         add_world_code: xx.codeBlock && !0 !== xx.hasWorldCodeFiles,
+         edit_code_in_place: xx.hasCode,
+         export_game: xx.wantsExport,
+         switch_to_world_code: xx.codeBlock,
+         ask_creator: xx.canAsk,
+         remember: !0 === xx.canRemember && !xx.codeBlock,
+         plan: !0 === xx.isBigRequest && xx.canAsk && !xx.codeBlock,
+         view_file: Hx && !0 === xx.hasOtherFiles && !xx.codeBlock,
+         view_world_code: Kx,
+         view_chunk: Hx,
+         view_game_state: Hx,
+         get_docs: Hx,
+         fetch_url: Hx && !0 === xx.looksUpDocs,
+         find_names: Hx,
+         view_errors: Hx && !0 === xx.hasErrors,
+         use_prefab: !0 === xx.offersPrefabs && !xx.codeBlock,
+ ... (2 more added lines; see GitHub link above)
```

#### 1182. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15692-L15694` → after: `L15893-L15895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15893-L15895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L15893-L15895) · [Before (L15692-L15694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L15692-L15694)

```diff
-     let Ef = Lf.p.filter((ff => ef[ff.name]));
-     for (const af of ["remember", "plan"]) Ef.filter((ff => !(0, Lf.f)(ff.name))).length > nf && (Ef = Ef.filter((ff => ff.name !== af)));
-     return Ef
+     let ox = vx.o.filter((xx => rx[xx.name]));
+     for (const fx of ["remember", "plan"]) ox.filter((xx => !(0, vx.g)(xx.name))).length > Bx && (ox = ox.filter((xx => xx.name !== fx)));
+     return ox
```

#### 1183. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15696` → after: `L15897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L15897) · [Before (L15696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L15696)

```diff
-   const sf = {
+   const Tx = {
```

#### 1184. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15701-L15703` → after: `L15902-L15904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15902-L15904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L15902-L15904) · [Before (L15701-L15703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L15701-L15703)

```diff
-   function Df(ff) {
-     const tf = sf[ff ? "codeBlock" : "worldCode"];
-     return Lf.p.filter((ff => tf.has(ff.name)))
+   function px(xx) {
+     const Ex = Tx[xx ? "codeBlock" : "worldCode"];
+     return vx.o.filter((xx => Ex.has(xx.name)))
```

#### 1185. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15706-L15707` → after: `L15907-L15908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15907-L15908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L15907-L15908) · [Before (L15706-L15707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L15706-L15707)

```diff
-   function zf(ff, tf, If) {
-     return bf.h[ff].formatCall(tf, If)
+   function hx(xx, Ex, Hx) {
+     return Kx.h[xx].formatCall(Ex, Hx)
```

#### 1186. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15710-L15711` → after: `L15911-L15912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15911-L15912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L15911-L15912) · [Before (L15710-L15711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L15710-L15711)

```diff
-   function uf(ff, tf, If, ef) {
-     return bf.h[If].declareTools(ff, tf, ef)
+   function Px(xx, Ex, Hx, rx) {
+     return Kx.h[Hx].declareTools(xx, Ex, rx)
```

#### 1187. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15714-L15715` → after: `L15915-L15916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15915-L15916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L15915-L15916) · [Before (L15714-L15715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L15714-L15715)

```diff
-   function Xf(ff) {
-     return bf.h[ff].callStyle
+   function Zx(xx) {
+     return Kx.h[xx].callStyle
```

#### 1188. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15718-L15719` → after: `L15919-L15920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15919-L15920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L15919-L15920) · [Before (L15718-L15719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L15718-L15719)

```diff
-   function of(ff, tf) {
-     return ff.map((ff => bf.h[tf].lookupResult(ff.tool, ff.about, ff.text))).join("\n\n")
+   function jx(xx, Ex) {
+     return xx.map((xx => Kx.h[Ex].lookupResult(xx.tool, xx.about, xx.text))).join("\n\n")
```

#### 1189. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15722-L15723` → after: `L15923-L15924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15923-L15924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L15923-L15924) · [Before (L15722-L15723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L15722-L15723)

```diff
-   function Cf(ff, tf, If, ef) {
-     return tf.map((tf => bf.h[ef].fileResult(tf, ff[tf], tf === If))).join("\n\n")
+   function Yx(xx, Ex, Hx, rx) {
+     return Ex.map((Ex => Kx.h[rx].fileResult(Ex, xx[Ex], Ex === Hx))).join("\n\n")
```

#### 1190. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15726-L15734` → after: `L15927-L15935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15927-L15935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L15927-L15935) · [Before (L15726-L15734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L15726-L15734)

```diff
-   function wf(ff) {
-     const tf = null === ff.path ? ff.tool : `${ff.tool} ${ff.path}`;
-     var If;
-     if ("prefab" === ff.reason) return `${tf}: ${null!==(If=ff.detail)&&void 0!==If?If:"the prefab couldn't go in."} Nothing changed.`;
-     if ("missingArgs" === ff.reason) return `${tf}: the call was missing an argument it needs, so nothing changed.`;
-     if ("placeholder" === ff.reason) return "write_file" === ff.tool ? `${tf}: the content was only "..." or had a line standing in for the rest, so nothing changed. Send the whole file, every line of it.` : `${tf}: the code had a line standing in for code left out ("// ... exist … [truncated]
-     if ("unread" === ff.reason) return `${tf}: you hadn't seen this code, so writing it whole could have lost what it has, and nothing changed. Make the change from its code, which ${null!==ff.path&&(0,ef.d)(ff.path)?"view_world_code":"view_file"} shows.`;
-     if ("brokenCode" === ff.reason) return `${tf}: the code around that function doesn't parse (a bracket is likely missing), so where it ends isn't clear and nothing changed. Send the whole fixed file with write_file instead.`;
-     return `${tf}: search matched nothing in the file, so nothing changed. ${ff.closest?`The closest lines (${ff.closest.line}-${ff.closest.lastLine}) are:\n${ff.closest.text}`:"No lines in the file are like it."}\nCopy the lines exactly${ff.functions.length>0?`, or use replace_f … [truncated]
+   function Sx(xx) {
+     const Ex = null === xx.path ? xx.tool : `${xx.tool} ${xx.path}`;
+     var Hx;
+     if ("prefab" === xx.reason) return `${Ex}: ${null!==(Hx=xx.detail)&&void 0!==Hx?Hx:"the prefab couldn't go in."} Nothing changed.`;
+     if ("missingArgs" === xx.reason) return `${Ex}: the call was missing an argument it needs, so nothing changed.`;
+     if ("placeholder" === xx.reason) return "write_file" === xx.tool ? `${Ex}: the content was only "..." or had a line standing in for the rest, so nothing changed. Send the whole file, every line of it.` : `${Ex}: the code had a line standing in for code left out ("// ... exist … [truncated]
+     if ("unread" === xx.reason) return `${Ex}: you hadn't seen this code, so writing it whole could have lost what it has, and nothing changed. Make the change from its code, which ${null!==xx.path&&(0,rx.d)(xx.path)?"view_world_code":"view_file"} shows.`;
+     if ("brokenCode" === xx.reason) return `${Ex}: the code around that function doesn't parse (a bracket is likely missing), so where it ends isn't clear and nothing changed. Send the whole fixed file with write_file instead.`;
+     return `${Ex}: search matched nothing in the file, so nothing changed. ${xx.closest?`The closest lines (${xx.closest.line}-${xx.closest.lastLine}) are:\n${xx.closest.text}`:"No lines in the file are like it."}\nCopy the lines exactly${xx.functions.length>0?`, or use replace_f … [truncated]
```

#### 1191. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15737-L15738` → after: `L15938-L15939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15938-L15939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L15938-L15939) · [Before (L15737-L15738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L15737-L15738)

```diff
-   function Uf(ff, tf) {
-     return ff.map((ff => bf.h[tf].editFailure(ff.tool, wf(ff)))).join("\n\n")
+   function dx(xx, Ex) {
+     return xx.map((xx => Kx.h[Ex].editFailure(xx.tool, Sx(xx)))).join("\n\n")
```

#### 1192. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15740-L15747` → after: `L15941-L15948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15941-L15948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L15941-L15948) · [Before (L15740-L15747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L15740-L15747)

```diff
- }, 53483: (ff, tf, If) => {
-   If.d(tf, {
-     d: () => Df,
-     f: () => sf,
-     h: () => df,
-     j: () => Lf,
-     n: () => ef,
-     p: () => af
+ }, 53652: (xx, Ex, Hx) => {
+   Hx.d(Ex, {
+     c: () => px,
+     g: () => Tx,
+     h: () => cx,
+     j: () => vx,
+     n: () => rx,
+     o: () => fx
```

#### 1193. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15749-L15750` → after: `L15950-L15951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15950-L15951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L15950-L15951) · [Before (L15749-L15750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L15749-L15750)

```diff
-   var bf = If(6980);
-   const ef = {
+   var Kx = Hx(7172);
+   const rx = {
```

#### 1194. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15755-L15756` → after: `L15956-L15957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15956-L15957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L15956-L15957) · [Before (L15755-L15756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L15755-L15756)

```diff
-     Lf = Object.keys(ef).map((ff => `"${ff}"`)).join(", ").replace(/, ([^,]*)$/, " or $1"),
-     nf = {
+     vx = Object.keys(rx).map((xx => `"${xx}"`)).join(", ").replace(/, ([^,]*)$/, " or $1"),
+     Bx = {
```

#### 1195. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15760` → after: `L15961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L15961) · [Before (L15760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L15760)

```diff
-     Ef = {
+     ox = {
```

#### 1196. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15766` → after: `L15967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L15967) · [Before (L15766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L15766)

```diff
-     af = [{
+     fx = [{
```

#### 1197. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15777` → after: `L15978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L15978) · [Before (L15777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L15777)

```diff
-           why: nf,
+           why: Bx,
```

#### 1198. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15802` → after: `L16003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16003) · [Before (L15802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L15802)

```diff
-           why: nf,
+           why: Bx,
```

#### 1199. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15835` → after: `L16036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16036) · [Before (L15835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L15835)

```diff
-           why: nf,
+           why: Bx,
```

#### 1200. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15864` → after: `L16065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16065) · [Before (L15864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L15864)

```diff
-           why: nf,
+           why: Bx,
```

#### 1201. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15897` → after: `L16098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16098) · [Before (L15897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L15897)

```diff
-           why: nf
+           why: Bx
```

#### 1202. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15934` → after: `L16135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16135) · [Before (L15934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L15934)

```diff
-           why: nf,
+           why: Bx,
```

#### 1203. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16123` → after: `L16324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16324) · [Before (L16123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16123)

```diff
-       description: `Reads a page of Bloxd's docs as Markdown. ${bf.k} lists every page with its link; then read the page, or the part of a long page, you need`,
+       description: `Reads a page of Bloxd's docs as Markdown. ${Kx.j} lists every page with its link; then read the page, or the part of a long page, you need`,
```

#### 1204. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16129` → after: `L16330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16330) · [Before (L16129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16129)

```diff
-             description: `${bf.k}, or a page it links to`
+             description: `${Kx.j}, or a page it links to`
```

#### 1205. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16147` → after: `L16348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16348) · [Before (L16147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16147)

```diff
-             description: `${Lf}, to list every one of them`
+             description: `${vx}, to list every one of them`
```

#### 1206. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16240` → after: `L16441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16441) · [Before (L16240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16240)

```diff
-     if (!tf) throw new Error(`No AI Helper tool ${ff}`);
+     if (!Ex) throw new Error(`No AI Helper tool ${xx}`);
```

#### 1207. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16243` → after: `L16444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16444) · [Before (L16243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16243)

```diff
- }, 53570: (ff, tf, If) => {
+ }, 53739: (xx, Ex, Hx) => {
```

#### 1208. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16245-L16252` → after: `L16446-L16453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16446-L16453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16446-L16453) · [Before (L16245-L16252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16245-L16252)

```diff
-     B: () => af,
-     d: () => Ef,
-     f: () => uf,
-     i: () => Tf,
-     k: () => Of,
-     m: () => Cf,
-     o: () => of,
-     q: () => Uf,
+     D: () => Sx,
+     E: () => cx,
+     I: () => Gx,
+     M: () => fx,
+     e: () => ox,
+     h: () => Px,
+     l: () => ax,
+     o: () => Rx,
```

#### 1209. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16255` → after: `L16456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16456) · [Before (L16255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16255)

```diff
-     x: () => Jf
+     z: () => dx
```

#### 1210. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16257-L16260` → after: `L16458-L16461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16458-L16461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16458-L16461) · [Before (L16257-L16260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16257-L16260)

```diff
-   var bf = If(1404),
-     ef = If(53532),
-     Lf = If(53572),
-     nf = If(53491);
+   var Kx = Hx(1415),
+     rx = Hx(53700),
+     vx = Hx(53744),
+     Bx = Hx(53657);
```

#### 1211. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16263` → after: `L16464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16464) · [Before (L16263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16263)

```diff
-       super(`AI key request: ${ff}`), this.problem = ff, this.retryAfterMs = tf, this.status = If, this.detail = bf
+       super(`AI key request: ${xx}`), this.problem = xx, this.retryAfterMs = Ex, this.status = Hx, this.detail = Kx
```

#### 1212. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16268` → after: `L16469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16469) · [Before (L16268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16268)

```diff
-     return ("" === tf ? ff : ff.split(tf).join("\u2026")).replace(/[\w-]{24,}/g, "\u2026")
+     return ("" === Ex ? xx : xx.split(Ex).join("\u2026")).replace(/[\w-]{24,}/g, "\u2026")
```

#### 1213. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16272` → after: `L16473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16473) · [Before (L16272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16272)

```diff
-     const If = "custom" === tf ? "That server" : Lf.D[tf].shortName;
+     const Hx = "custom" === Ex ? "That server" : vx.w[Ex].shortName;
```

#### 1214. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16275` → after: `L16476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16476) · [Before (L16275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16275)

```diff
-         return `${If} didn't accept your key: it may be wrong or deleted. Check you copied all of it.`;
+         return `${Hx} didn't accept your key: it may be wrong or deleted. Check you copied all of it.`;
```

#### 1215. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16279` → after: `L16480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16480) · [Before (L16279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16279)

```diff
-         return `${If} can't find that model. Check its name.`;
+         return `${Hx} can't find that model. Check its name.`;
```

#### 1216. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16281` → after: `L16482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16482) · [Before (L16281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16281)

```diff
-         return "anthropic" === tf ? "Claude didn't accept your key: check it, or make a new one." : "custom" === tf ? "Couldn't reach that address. Check it's typed right and the server is running. Your server must allow web pages to use it. In LM Studio turn on CORS; for Ollama  … [truncated]
+         return "anthropic" === Ex ? "Claude didn't accept your key: check it, or make a new one." : "custom" === Ex ? "Couldn't reach that address. Check it's typed right and the server is running. Your server must allow web pages to use it. In LM Studio turn on CORS; for Ollama  … [truncated]
```

#### 1217. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16283` → after: `L16484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16484) · [Before (L16283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16283)

```diff
-         return "custom" === tf ? "That server stopped your key for now: it has used all it can." : `${If} stopped your key for now: it has used all it can. Check it on ${If}'s website.`;
+         return "custom" === Ex ? "That server stopped your key for now: it has used all it can." : `${Hx} stopped your key for now: it has used all it can. Check it on ${Hx}'s website.`;
```

#### 1218. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16285` → after: `L16486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16486) · [Before (L16285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16285)

```diff
-         return `${If} doesn't work from where you are.`;
+         return `${Hx} doesn't work from where you are.`;
```

#### 1219. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16289` → after: `L16490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16490) · [Before (L16289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16289)

```diff
-         return `${If} had a problem with that. Try again in a minute.`
+         return `${Hx} had a problem with that. Try again in a minute.`
```

#### 1220. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16297` → after: `L16498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16498) · [Before (L16297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16297)

```diff
-     return `Your answer was cut short. Continue exactly where you stopped, from the next character: don't repeat anything or start again, and add nothing before it.${ff?` Your ${ff.name} call${ff.path?` for ${ff.path}`:""} was cut off part way and didn't come through: make that c … [truncated]
+     return `Your answer was cut short. Continue exactly where you stopped, from the next character: don't repeat anything or start again, and add nothing before it.${xx?` Your ${xx.name} call${xx.path?` for ${xx.path}`:""} was cut off part way and didn't come through: make that c … [truncated]
```

#### 1221. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16300-L16303` → after: `L16501-L16504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16501-L16504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16501-L16504) · [Before (L16300-L16303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16300-L16303)

```diff
-   function Xf(ff) {
-     var tf;
-     const If = ff.at(-1);
-     if (!If || null !== (0, nf.g)(If.name, If.args) || function(ff) {
+   function Zx(xx) {
+     var Ex;
+     const Hx = xx.at(-1);
+     if (!Hx || null !== (0, Bx.h)(Hx.name, Hx.args) || function(xx) {
```

#### 1222. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16305` → after: `L16506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16506) · [Before (L16305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16305)

```diff
-           return JSON.parse(ff), !0
+           return JSON.parse(xx), !0
```

#### 1223. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16309-L16310` → after: `L16510-L16511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16510-L16511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16510-L16511) · [Before (L16309-L16310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16309-L16310)

```diff
-       }(If.args)) return;
-     const bf = null === (tf = /"path"\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(If.args)) || void 0 === tf ? void 0 : tf[1];
+       }(Hx.args)) return;
+     const Kx = null === (Ex = /"path"\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(Hx.args)) || void 0 === Ex ? void 0 : Ex[1];
```

#### 1224. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16312-L16313` → after: `L16513-L16514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16513-L16514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16513-L16514) · [Before (L16312-L16313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16312-L16313)

```diff
-       name: If.name || "write_file",
-       path: bf
+       name: Hx.name || "write_file",
+       path: Kx
```

#### 1225. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16316-L16320` → after: `L16517-L16523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16517-L16523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16517-L16523) · [Before (L16316-L16320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16316-L16320)

```diff
-   const of = 1e4, Cf = 3e5, wf = 16e3;
-   async function Uf(ff, tf, If, bf) {
-     if ("custom" !== ff && !(0, Lf.k)(tf)) throw new Error(`AI key request to an unknown host for ${ff}`);
-     const ef = await fetch(tf, {
-       ...If,
+   const jx = 1e4,
+     Yx = 3e5,
+     Sx = 16e3;
+   async function dx(xx, Ex, Hx, Kx) {
+     if ("custom" !== xx && !(0, vx.l)(Ex)) throw new Error(`AI key request to an unknown host for ${xx}`);
+     const rx = await fetch(Ex, {
+       ...Hx,
```

#### 1226. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16323` → after: `L16526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16526) · [Before (L16323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16323)

```diff
-       signal: bf
+       signal: Kx
```

#### 1227. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16325-L16336` → after: `L16528-L16539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16528-L16539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16528-L16539) · [Before (L16325-L16336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16325-L16336)

```diff
-     if (!ef.ok) {
-       const tf = await ef.text().catch((() => ""));
-       throw console.warn(`AI key request: ${ff} answered ${ef.status}`), new Ef(function(ff, tf, If) {
-         const bf = !("gemini" === ff && 429 === tf) && /credit|quota|billing|balance|payment|spend|budget|limit[ _]exceeded|key limit/i.test(If);
-         return 401 === tf ? "badKey" : 404 !== tf && 400 !== tf || !/model_not_found|not_found_error[^\n]{0,80}model:|models?\b[^\n]{0,80}?(does not exist|not found)|no such model|unknown model|(invalid|not a valid) model/i.test(If) ? 402 === tf || (400 === tf || 403 === tf || 42 … [truncated]
-       }(ff, ef.status, tf), function(ff) {
-         const tf = ff.headers.get("retry-after");
-         if (!tf) return;
-         const If = Number(tf);
-         return Number.isFinite(If) ? 1e3 * If : Math.max(0, Date.parse(tf) - Date.now()) || void 0
-       }(ef), ef.status, function(ff, tf) {
-         let If = ff;
+     if (!rx.ok) {
+       const Ex = await rx.text().catch((() => ""));
+       throw console.warn(`AI key request: ${xx} answered ${rx.status}`), new ox(function(xx, Ex, Hx) {
+         const Kx = !("gemini" === xx && 429 === Ex) && /credit|quota|billing|balance|payment|spend|budget|limit[ _]exceeded|key limit/i.test(Hx);
+         return 401 === Ex ? "badKey" : 404 !== Ex && 400 !== Ex || !/model_not_found|not_found_error[^\n]{0,80}model:|models?\b[^\n]{0,80}?(does not exist|not found)|no such model|unknown model|(invalid|not a valid) model/i.test(Hx) ? 402 === Ex || (400 === Ex || 403 === Ex || 42 … [truncated]
+       }(xx, rx.status, Ex), function(xx) {
+         const Ex = xx.headers.get("retry-after");
+         if (!Ex) return;
+         const Hx = Number(Ex);
+         return Number.isFinite(Hx) ? 1e3 * Hx : Math.max(0, Date.parse(Ex) - Date.now()) || void 0
+       }(rx), rx.status, function(xx, Ex) {
+         let Hx = xx;
```

#### 1228. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16338-L16341` → after: `L16541-L16544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16541-L16544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16541-L16544) · [Before (L16338-L16341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16338-L16341)

```diff
-           const tf = JSON.parse(ff),
-             bf = tf.error && "object" === typeof tf.error ? tf.error.message : void 0,
-             ef = [tf.error, bf, tf.message].find((ff => "string" === typeof ff));
-           If = "string" === typeof ef ? ef : ff
+           const Ex = JSON.parse(xx),
+             Kx = Ex.error && "object" === typeof Ex.error ? Ex.error.message : void 0,
+             rx = [Ex.error, Kx, Ex.message].find((xx => "string" === typeof xx));
+           Hx = "string" === typeof rx ? rx : xx
```

#### 1229. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16343-L16355` → after: `L16546-L16558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16546-L16558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16546-L16558) · [Before (L16343-L16355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16343-L16355)

```diff
-         const bf = tf.reduce(((ff, tf) => af(ff, tf)), If.replace(/\s+/g, " ").trim()).slice(0, 200);
-         return "" === bf ? void 0 : bf
-       }(tf, function(ff) {
-         const tf = [];
-         return new Headers(ff.headers).forEach(((ff, If) => {
-           /authorization|key/i.test(If) && tf.push(ff, ff.replace(/^Bearer\s+/i, ""))
-         })), tf.filter((ff => ff.length >= 6))
-       }(If)))
-     }
-     return ef
-   }
-   async function Jf(ff, tf, If) {
-     const ef = (0, bf.i)(ff, tf);
+         const Kx = Ex.reduce(((xx, Ex) => fx(xx, Ex)), Hx.replace(/\s+/g, " ").trim()).slice(0, 200);
+         return "" === Kx ? void 0 : Kx
+       }(Ex, function(xx) {
+         const Ex = [];
+         return new Headers(xx.headers).forEach(((xx, Hx) => {
+           /authorization|key/i.test(Hx) && Ex.push(xx, xx.replace(/^Bearer\s+/i, ""))
+         })), Ex.filter((xx => xx.length >= 6))
+       }(Hx)))
+     }
+     return rx
+   }
+   async function Gx(xx, Ex, Hx) {
+     const rx = (0, Kx.l)(xx, Ex);
```

#### 1230. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16357-L16360` → after: `L16560-L16563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16560-L16563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16560-L16563) · [Before (L16357-L16360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16357-L16360)

```diff
-       return await If(ef.signal)
-     } catch (Lf) {
-       if (Lf instanceof Ef || null !== tf && void 0 !== tf && tf.aborted) throw Lf;
-       throw ef.signal.aborted || console.warn("AI key request couldn't be read", Lf), new Ef(ef.signal.aborted ? "timeout" : "unreachable")
+       return await Hx(rx.signal)
+     } catch (vx) {
+       if (vx instanceof ox || null !== Ex && void 0 !== Ex && Ex.aborted) throw vx;
+       throw rx.signal.aborted || console.warn("AI key request couldn't be read", vx), new ox(rx.signal.aborted ? "timeout" : "unreachable")
```

#### 1231. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16362` → after: `L16565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16565) · [Before (L16362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16362)

```diff
-       ef.clear()
+       rx.clear()
```

#### 1232. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16366-L16368` → after: `L16569-L16571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16569-L16571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16569-L16571) · [Before (L16366-L16368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16366-L16368)

```diff
-   function rf(ff) {
-     let tf = ff.length;
-     const If = ff.lastIndexOf("<tool_call"); - 1 === If || ff.includes("</tool_call>", If) || (tf = If);
+   function ux(xx) {
+     let Ex = xx.length;
+     const Hx = xx.lastIndexOf("<tool_call"); - 1 === Hx || xx.includes("</tool_call>", Hx) || (Ex = Hx);
```

#### 1233. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16390` → after: `L16593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16593) · [Before (L16390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16390)

```diff
-       Atf: af,
+       cHx: fx,
```

#### 1234. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16393` → after: `L16596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16596) · [Before (L16393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16393)

```diff
-     } = tf, of = Lf.replace(/<think>[\s\S]*?<\/think>/g, ""), Cf = "" === bf ? of.trim() : function(ff, tf) {
+     } = Ex, jx = vx.replace(/<think>[\s\S]*?<\/think>/g, ""), Yx = "" === Kx ? jx.trim() : function(xx, Ex) {
```

#### 1235. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16398-L16399` → after: `L16601-L16602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16601-L16602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16601-L16602) · [Before (L16398-L16399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16398-L16399)

```diff
-       const nf = null !== (If = null === (bf = ff.match(/```/g)) || void 0 === bf ? void 0 : bf.length) && void 0 !== If ? If : 0,
-         Ef = rf(ff) !== ff.trim() || nf % 2 === 1 ? Df : sf;
+       const Bx = null !== (Hx = null === (Kx = xx.match(/```/g)) || void 0 === Kx ? void 0 : Kx.length) && void 0 !== Hx ? Hx : 0,
+         ox = ux(xx) !== xx.trim() || Bx % 2 === 1 ? px : Tx;
```

#### 1236. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16403` → after: `L16606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16606) · [Before (L16403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16403)

```diff
-     }(bf, of).trim(), wf = (0, ef.q)(Cf, "", uf, If), Uf = (0, ef.q)(df ? rf(Cf) : Cf, nf, uf, If, df), Jf = df ? Xf(uf) : void 0;
+     }(Kx, jx).trim(), Sx = (0, rx.p)(Yx, "", Px, Hx), dx = (0, rx.p)(cx ? ux(Yx) : Yx, Bx, Px, Hx, cx), Gx = cx ? Zx(Px) : void 0;
```

#### 1237. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16411` → after: `L16614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16614) · [Before (L16411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16411)

```diff
-       written: df ? wf : void 0,
+       written: cx ? Sx : void 0,
```

#### 1238. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16420` → after: `L16623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16623) · [Before (L16420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16420)

```diff
- }, 53575: (ff, tf, If) => {
+ }, 53751: (xx, Ex, Hx) => {
```

#### 1239. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16423-L16425` → after: `L16628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16628) · [Before (L16423-L16425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16423-L16425)

```diff
-     h: () => af,
-     l: () => df,
-     p: () => bf
+     f: () => Kx
```

#### 1240. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16553` → after: `L16756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16756) · [Before (L16553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16553)

```diff
-       name: null !== (bf = null === ef || void 0 === ef ? void 0 : ef.name) && void 0 !== bf ? bf : tf,
+       name: null !== (Kx = null === rx || void 0 === rx ? void 0 : rx.name) && void 0 !== Kx ? Kx : Ex,
```

#### 1241. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16577` → after: `L16780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16780) · [Before (L16577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16577)

```diff
-     return null !== (tf = ff.find((ff => "smart" === ff.tier))) && void 0 !== tf ? tf : ff[0]
+     return null !== (Ex = xx.find((xx => "smart" === xx.tier))) && void 0 !== Ex ? Ex : xx[0]
```

#### 1242. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16579` → after: `L16782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16782) · [Before (L16579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16579)

```diff
- }, 53572: (ff, tf, If) => {
+ }, 53744: (xx, Ex, Hx) => {
```

#### 1243. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16584-L16587` → after: `L16785-L16790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16785-L16790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16785-L16790) · [Before (L16584-L16587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16584-L16587)

```diff
-     g: () => af,
-     k: () => nf,
-     o: () => Df,
-     s: () => df,
+     i: () => fx,
+     l: () => Bx,
+     m: () => px,
+     p: () => cx,
+     r: () => Tx,
+     v: () => rx,
```

#### 1244. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16646-L16647` → after: `L16849-L16850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16849-L16850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16849-L16850) · [Before (L16646-L16647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16646-L16647)

```diff
-     if ("custom" === tf) return `key \u2026${ff.slice(-4)}`;
-     return `${(null!==(If=null===(bf=/^[a-zA-Z]+-/.exec(ff))||void 0===bf?void 0:bf[0])&&void 0!==If?If:ff.slice(0,4)).slice(0,6)}\u2026${ff.slice(-4)}`
+     if ("custom" === Ex) return `key \u2026${xx.slice(-4)}`;
+     return `${(null!==(Hx=null===(Kx=/^[a-zA-Z]+-/.exec(xx))||void 0===Kx?void 0:Kx[0])&&void 0!==Hx?Hx:xx.slice(0,4)).slice(0,6)}\u2026${xx.slice(-4)}`
```

#### 1245. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16658` → after: `L16861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16861) · [Before (L16658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16658)

```diff
-     return "https:" !== tf.protocol && ("http:" !== tf.protocol || !If) || tf.username || tf.password || tf.search ? null : `${tf.origin}${tf.pathname}`.replace(/\/chat\/completions\/?$/, "").replace(/\/+$/, "")
+     return "https:" !== Ex.protocol && ("http:" !== Ex.protocol || !Hx) || Ex.username || Ex.password || Ex.search ? null : `${Ex.origin}${Ex.pathname}`.replace(/\/chat\/completions\/?$/, "").replace(/\/+$/, "")
```

#### 1246. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16665` → after: `L16868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16868) · [Before (L16665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16665)

```diff
- }, 53567: (ff, tf, If) => {
+ }, 53731: (xx, Ex, Hx) => {
```

#### 1247. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16667-L16672` → after: `L16870-L16875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16870-L16875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16870-L16875) · [Before (L16667-L16672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16667-L16672)

```diff
-     e: () => lf,
-     i: () => Xf,
-     k: () => of,
-     l: () => kf,
-     m: () => Of,
-     p: () => Tf
+     b: () => bx,
+     f: () => Zx,
+     j: () => jx,
+     n: () => tx,
+     q: () => Rx,
+     s: () => ax
```

#### 1248. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16674-L16677` → after: `L16877-L16880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16877-L16880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16877-L16880) · [Before (L16674-L16677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16674-L16677)

```diff
-   var bf = If(77),
-     ef = If(53532),
-     Lf = If(53570),
-     nf = If(53572);
+   var Kx = Hx(76),
+     rx = Hx(53700),
+     vx = Hx(53739),
+     Bx = Hx(53744);
```

#### 1249. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16681` → after: `L16884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16884) · [Before (L16681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16681)

```diff
-     const bf = null !== (If = tf.tools) && void 0 !== If ? If : [];
+     const Kx = null !== (Hx = Ex.tools) && void 0 !== Hx ? Hx : [];
```

#### 1250. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16686` → after: `L16889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16889) · [Before (L16686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16686)

```diff
-           tools: (0, ef.r)(bf)
+           tools: (0, rx.s)(Kx)
```

#### 1251. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16726` → after: `L16929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16929) · [Before (L16726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16726)

```diff
-       return (0, Lf.x)(Lf.o, ff, (async ff => {
+       return (0, vx.I)(vx.v, xx, (async xx => {
```

#### 1252. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16728` → after: `L16931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16931) · [Before (L16728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16728)

```diff
-         const If = await (0, Lf.q)(this.provider, `${this.baseUrl}/models`, {
+         const Hx = await (0, vx.z)(this.provider, `${this.baseUrl}/models`, {
```

#### 1253. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16732` → after: `L16935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16935) · [Before (L16732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16732)

```diff
-           models: (null !== (tf = (await If.json()).data) && void 0 !== tf ? tf : []).map((ff => ({
+           models: (null !== (Ex = (await Hx.json()).data) && void 0 !== Ex ? Ex : []).map((xx => ({
```

#### 1254. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16741` → after: `L16944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16944) · [Before (L16741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16741)

```diff
-       return (0, Lf.x)(Lf.m, If.signal, (async bf => {
+       return (0, vx.I)(vx.r, Hx.signal, (async Kx => {
```

#### 1255. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16743` → after: `L16946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16946) · [Before (L16743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16743)

```diff
-         const af = await (0, Lf.q)(this.provider, `${this.baseUrl}/chat/completions`, {
+         const fx = await (0, vx.z)(this.provider, `${this.baseUrl}/chat/completions`, {
```

#### 1256. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16749` → after: `L16952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16952) · [Before (L16749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16749)

```diff
-             ["openai" === this.provider ? "max_completion_tokens" : "max_tokens"]: Lf.r,
+             ["openai" === this.provider ? "max_completion_tokens" : "max_tokens"]: vx.D,
```

#### 1257. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16759-L16760` → after: `L16962-L16963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16962-L16963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16962-L16963) · [Before (L16759-L16760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16759-L16760)

```diff
-         return await (0, ef.l)(null !== (nf = af.body) && void 0 !== nf ? nf : new ReadableStream, (tf => {
-           var bf, nf, Ef, af, Xf, of, Cf, wf;
+         return await (0, rx.k)(null !== (Bx = fx.body) && void 0 !== Bx ? Bx : new ReadableStream, (Ex => {
+           var Kx, Bx, ox, fx, Zx, jx, Yx, Sx;
```

#### 1258. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16762` → after: `L16965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16965) · [Before (L16762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16762)

```diff
-           if (Uf.error) throw new Lf.d(402 === Number(Uf.error.code) ? "noCredit" : "failed");
+           if (dx.error) throw new vx.e(402 === Number(dx.error.code) ? "noCredit" : "failed");
```

#### 1259. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16764-L16765` → after: `L16967-L16968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16967-L16968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16967-L16968) · [Before (L16764-L16765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16764-L16765)

```diff
-           sf += null !== (nf = null !== (Ef = null === Jf || void 0 === Jf || null === (af = Jf.delta) || void 0 === af ? void 0 : af.reasoning) && void 0 !== Ef ? Ef : null === Jf || void 0 === Jf || null === (Xf = Jf.delta) || void 0 === Xf ? void 0 : Xf.reasoning_content) && v … [truncated]
-           for (const ff of null !== (rf = null === Jf || void 0 === Jf || null === (Tf = Jf.delta) || void 0 === Tf ? void 0 : Tf.tool_calls) && void 0 !== rf ? rf : []) {
+           Tx += null !== (Bx = null !== (ox = null === Gx || void 0 === Gx || null === (fx = Gx.delta) || void 0 === fx ? void 0 : fx.reasoning) && void 0 !== ox ? ox : null === Gx || void 0 === Gx || null === (Zx = Gx.delta) || void 0 === Zx ? void 0 : Zx.reasoning_content) && v … [truncated]
+           for (const xx of null !== (ux = null === Gx || void 0 === Gx || null === (ax = Gx.delta) || void 0 === ax ? void 0 : ax.tool_calls) && void 0 !== ux ? ux : []) {
```

#### 1260. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16767` → after: `L16970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16970) · [Before (L16767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16767)

```diff
-             (0, ef.f)(uf, ff)
+             (0, rx.e)(Px, xx)
```

#### 1261. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16774` → after: `L16977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16977) · [Before (L16774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16774)

```diff
-         })), (0, Lf.i)(ff, {
+         })), (0, vx.l)(xx, {
```

#### 1262. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16777` → after: `L16980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16980) · [Before (L16777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16777)

```diff
-           Atf: Df,
+           cHx: px,
```

#### 1263. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16794` → after: `L16997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L16997) · [Before (L16794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16794)

```diff
-       this.key = ff, this.chat = void 0, this.chat = new af("openrouter", nf.D.openrouter.baseUrl, ff)
+       this.key = xx, this.chat = void 0, this.chat = new fx("openrouter", Bx.w.openrouter.baseUrl, xx)
```

#### 1264. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16797` → after: `L17000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17000) · [Before (L16797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16797)

```diff
-       return await (0, Lf.x)(Lf.o, ff, (async ff => (0, Lf.q)("openrouter", `${nf.D.openrouter.baseUrl}/key`, {
+       return await (0, vx.I)(vx.v, xx, (async xx => (0, vx.z)("openrouter", `${Bx.w.openrouter.baseUrl}/key`, {
```

#### 1265. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16809` → after: `L17012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17012) · [Before (L16809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16809)

```diff
-       this.key = ff, this.baseUrl = nf.D.anthropic.baseUrl
+       this.key = xx, this.baseUrl = Bx.w.anthropic.baseUrl
```

#### 1266. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16812` → after: `L17015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17015) · [Before (L16812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16812)

```diff
-       return (0, Lf.x)(Lf.o, ff, (async ff => {
+       return (0, vx.I)(vx.v, xx, (async xx => {
```

#### 1267. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16814` → after: `L17017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17017) · [Before (L16814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16814)

```diff
-         const If = await (0, Lf.q)("anthropic", `${this.baseUrl}/models?limit=1000`, {
+         const Hx = await (0, vx.z)("anthropic", `${this.baseUrl}/models?limit=1000`, {
```

#### 1268. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16818` → after: `L17021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17021) · [Before (L16818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16818)

```diff
-           models: (null !== (tf = (await If.json()).data) && void 0 !== tf ? tf : []).map((ff => ({
+           models: (null !== (Ex = (await Hx.json()).data) && void 0 !== Ex ? Ex : []).map((xx => ({
```

#### 1269. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16828` → after: `L17031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17031) · [Before (L16828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16828)

```diff
-         nf = (0, Lf.k)(tf).map((ff => ({
+         Bx = (0, vx.o)(Ex).map((xx => ({
```

#### 1270. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16832` → after: `L17035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17035) · [Before (L16832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16832)

```diff
-       return (0, Lf.x)(Lf.m, If.signal, (async tf => {
+       return (0, vx.I)(vx.r, Hx.signal, (async Ex => {
```

#### 1271. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16834` → after: `L17037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17037) · [Before (L16834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16834)

```diff
-         const df = await (0, Lf.q)("anthropic", `${this.baseUrl}/messages`, {
+         const cx = await (0, vx.z)("anthropic", `${this.baseUrl}/messages`, {
```

#### 1272. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16839` → after: `L17042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17042) · [Before (L16839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16839)

```diff
-             max_tokens: Lf.r,
+             max_tokens: vx.D,
```

#### 1273. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16851` → after: `L17054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17054) · [Before (L16851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16851)

```diff
-         await (0, ef.l)(null !== (af = df.body) && void 0 !== af ? af : new ReadableStream, (tf => {
+         await (0, rx.k)(null !== (fx = cx.body) && void 0 !== fx ? fx : new ReadableStream, (Ex => {
```

#### 1274. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16854-L16857` → after: `L17057-L17060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17057-L17060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17057-L17060) · [Before (L16854-L16857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16854-L16857)

```diff
-           var Ef, af, df, of;
-           if ("error" === nf.type) throw new Lf.d("overloaded_error" === (null === (Ef = nf.error) || void 0 === Ef ? void 0 : Ef.type) || "rate_limit_error" === (null === (af = nf.error) || void 0 === af ? void 0 : af.type) ? "busy" : "failed");
-           if ("content_block_start" === nf.type && "tool_use" === (null === (bf = nf.content_block) || void 0 === bf ? void 0 : bf.type)) Xf.set(null !== (df = nf.index) && void 0 !== df ? df : Xf.size, {
-             name: null !== (of = nf.content_block.name) && void 0 !== of ? of : "",
+           var ox, fx, cx, jx;
+           if ("error" === Bx.type) throw new vx.e("overloaded_error" === (null === (ox = Bx.error) || void 0 === ox ? void 0 : ox.type) || "rate_limit_error" === (null === (fx = Bx.error) || void 0 === fx ? void 0 : fx.type) ? "busy" : "failed");
+           if ("content_block_start" === Bx.type && "tool_use" === (null === (Kx = Bx.content_block) || void 0 === Kx ? void 0 : Kx.type)) Zx.set(null !== (cx = Bx.index) && void 0 !== cx ? cx : Zx.size, {
+             name: null !== (jx = Bx.content_block.name) && void 0 !== jx ? jx : "",
```

#### 1275. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16862-L16863` → after: `L17065-L17066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17065-L17066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17065-L17066) · [Before (L16862-L16863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16862-L16863)

```diff
-             sf += null !== (Cf = null === (wf = nf.delta) || void 0 === wf ? void 0 : wf.text) && void 0 !== Cf ? Cf : "", Df += null !== (Uf = null === (Jf = nf.delta) || void 0 === Jf ? void 0 : Jf.thinking) && void 0 !== Uf ? Uf : "";
-             const ff = Xf.get(null !== (rf = nf.index) && void 0 !== rf ? rf : -1);
+             Tx += null !== (Yx = null === (Sx = Bx.delta) || void 0 === Sx ? void 0 : Sx.text) && void 0 !== Yx ? Yx : "", px += null !== (dx = null === (Gx = Bx.delta) || void 0 === Gx ? void 0 : Gx.thinking) && void 0 !== dx ? dx : "";
+             const xx = Zx.get(null !== (ux = Bx.index) && void 0 !== ux ? ux : -1);
```

#### 1276. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16865` → after: `L17068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17068) · [Before (L16865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16865)

```diff
-             if (ff && "input_json_delta" === (null === (Tf = nf.delta) || void 0 === Tf ? void 0 : Tf.type)) ff.args += null !== (Of = nf.delta.partial_json) && void 0 !== Of ? Of : ""
+             if (xx && "input_json_delta" === (null === (ax = Bx.delta) || void 0 === ax ? void 0 : ax.type)) xx.args += null !== (Rx = Bx.delta.partial_json) && void 0 !== Rx ? Rx : ""
```

#### 1277. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16876-L16877` → after: `L17079-L17080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17079-L17080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17079-L17080) · [Before (L16876-L16877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16876-L16877)

```diff
-         const of = [...Xf.values()];
-         return (0, Lf.i)(ff, {
+         const jx = [...Zx.values()];
+         return (0, vx.l)(xx, {
```

#### 1278. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16880` → after: `L17083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17083) · [Before (L16880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16880)

```diff
-           Atf: zf,
+           cHx: hx,
```

#### 1279. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16882` → after: `L17085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17085) · [Before (L16882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16882)

```diff
-           nativeCalls: of
+           nativeCalls: jx
```

#### 1280. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16897` → after: `L17100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17100) · [Before (L16897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16897)

```diff
-       this.key = ff, this.baseUrl = nf.D.gemini.baseUrl
+       this.key = xx, this.baseUrl = Bx.w.gemini.baseUrl
```

#### 1281. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16900` → after: `L17103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17103) · [Before (L16900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16900)

```diff
-       return (0, Lf.x)(Lf.o, ff, (async ff => {
+       return (0, vx.I)(vx.v, xx, (async xx => {
```

#### 1282. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16902` → after: `L17105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17105) · [Before (L16902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16902)

```diff
-         const If = await (0, Lf.q)("gemini", `${this.baseUrl}/models?pageSize=1000`, {
+         const Hx = await (0, vx.z)("gemini", `${this.baseUrl}/models?pageSize=1000`, {
```

#### 1283. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16906` → after: `L17109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17109) · [Before (L16906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16906)

```diff
-           models: (null !== (tf = (await If.json()).models) && void 0 !== tf ? tf : []).filter((ff => {
+           models: (null !== (Ex = (await Hx.json()).models) && void 0 !== Ex ? Ex : []).filter((xx => {
```

#### 1284. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16921` → after: `L17124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17124) · [Before (L16921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16921)

```diff
-         nf = (0, Lf.k)(tf).map((ff => ({
+         Bx = (0, vx.o)(Ex).map((xx => ({
```

#### 1285. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16927` → after: `L17130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17130) · [Before (L16927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16927)

```diff
-       return (0, Lf.x)(Lf.m, If.signal, (async tf => {
+       return (0, vx.I)(vx.r, Hx.signal, (async Ex => {
```

#### 1286. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16929` → after: `L17132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17132) · [Before (L16929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16929)

```diff
-         const df = await (0, Lf.q)("gemini", `${this.baseUrl}/models/${encodeURIComponent(ff)}:streamGenerateContent?alt=sse`, {
+         const cx = await (0, vx.z)("gemini", `${this.baseUrl}/models/${encodeURIComponent(xx)}:streamGenerateContent?alt=sse`, {
```

#### 1287. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16938` → after: `L17141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17141) · [Before (L16938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16938)

```diff
-               maxOutputTokens: Lf.r
+               maxOutputTokens: vx.D
```

#### 1288. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16948` → after: `L17151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17151) · [Before (L16948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16948)

```diff
-         return await (0, ef.l)(null !== (af = df.body) && void 0 !== af ? af : new ReadableStream, (tf => {
+         return await (0, rx.k)(null !== (fx = cx.body) && void 0 !== fx ? fx : new ReadableStream, (Ex => {
```

#### 1289. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16952-L16953` → after: `L17155-L17156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17155-L17156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17155-L17156) · [Before (L16952-L16953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16952-L16953)

```diff
-           for (const ff of null !== (af = null === Ef || void 0 === Ef || null === (df = Ef.content) || void 0 === df ? void 0 : df.parts) && void 0 !== af ? af : []) {
-             var af, df, of, Cf;
+           for (const xx of null !== (fx = null === ox || void 0 === ox || null === (cx = ox.content) || void 0 === cx ? void 0 : cx.parts) && void 0 !== fx ? fx : []) {
+             var fx, cx, jx, Yx;
```

#### 1290. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16955-L16956` → after: `L17158-L17159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17158-L17159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17158-L17159) · [Before (L16955-L16956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16955-L16956)

```diff
-               name: null !== (of = ff.functionCall.name) && void 0 !== of ? of : "",
-               args: JSON.stringify(null !== (Cf = ff.functionCall.args) && void 0 !== Cf ? Cf : {})
+               name: null !== (jx = xx.functionCall.name) && void 0 !== jx ? jx : "",
+               args: JSON.stringify(null !== (Yx = xx.functionCall.args) && void 0 !== Yx ? Yx : {})
```

#### 1291. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16960` → after: `L17163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17163) · [Before (L16960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16960)

```diff
-               Df += null !== (wf = ff.text) && void 0 !== wf ? wf : ""
+               px += null !== (Sx = xx.text) && void 0 !== Sx ? Sx : ""
```

#### 1292. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16963` → after: `L17166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17166) · [Before (L16963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16963)

```diff
-               sf += null !== (Uf = ff.text) && void 0 !== Uf ? Uf : ""
+               Tx += null !== (dx = xx.text) && void 0 !== dx ? dx : ""
```

#### 1293. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16971` → after: `L17174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17174) · [Before (L16971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16971)

```diff
-         })), (0, Lf.i)(ff, {
+         })), (0, vx.l)(xx, {
```

#### 1294. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16974` → after: `L17177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17177) · [Before (L16974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16974)

```diff
-           Atf: zf,
+           cHx: hx,
```

#### 1295. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16997` → after: `L17200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17200) · [Before (L16997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16997)

```diff
-         return new af("openai", nf.D.openai.baseUrl, tf);
+         return new fx("openai", Bx.w.openai.baseUrl, Ex);
```

#### 1296. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16999` → after: `L17202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17202) · [Before (L16999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L16999)

```diff
-         return new af("custom", null !== If && void 0 !== If ? If : "", tf)
+         return new fx("custom", null !== Hx && void 0 !== Hx ? Hx : "", Ex)
```

#### 1297. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17002` → after: `L17205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17205) · [Before (L17002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17002)

```diff
-   var uf = If(53575);
+   var Px = Hx(53751);
```

#### 1298. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17005` → after: `L17208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17208) · [Before (L17005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17005)

```diff
-   function of(ff) {
+   function jx(xx) {
```

#### 1299. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17008` → after: `L17211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17211) · [Before (L17008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17008)

```diff
-     return null !== (tf = ff.name) && void 0 !== tf ? tf : (0, nf.o)(ff.provider, ff.baseUrl, If)
+     return null !== (Ex = xx.name) && void 0 !== Ex ? Ex : (0, Bx.m)(xx.provider, xx.baseUrl, Hx)
```

#### 1300. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17025` → after: `L17228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17228) · [Before (L17025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17025)

```diff
-       return new URL(null !== (tf = ff.baseUrl) && void 0 !== tf ? tf : "").protocol.startsWith("http")
+       return new URL(null !== (Ex = xx.baseUrl) && void 0 !== Ex ? Ex : "").protocol.startsWith("http")
```

#### 1301. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17035` → after: `L17238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17238) · [Before (L17035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17035)

```diff
-       return console.warn(`AI Helper: no ${ff}`, tf), null
+       return console.warn(`AI Helper: no ${xx}`, Ex), null
```

#### 1302. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17047` → after: `L17250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17250) · [Before (L17047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17047)

```diff
-       this.state = null !== bf && void 0 !== bf && bf.remember ? null !== ef && void 0 !== ef && ef.remember ? ef : {
+       this.state = null !== Kx && void 0 !== Kx && Kx.remember ? null !== rx && void 0 !== rx && rx.remember ? rx : {
```

#### 1303. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17050` → after: `L17253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17253) · [Before (L17050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17050)

```diff
-       } : null !== (If = null !== bf && void 0 !== bf ? bf : ef) && void 0 !== If ? If : wf, this.ownsRemembered = this.state.remember && null !== ef
+       } : null !== (Hx = null !== Kx && void 0 !== Kx ? Kx : rx) && void 0 !== Hx ? Hx : Sx, this.ownsRemembered = this.state.remember && null !== rx
```

#### 1304. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17067-L17068` → after: `L17270-L17271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17270-L17271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17270-L17271) · [Before (L17067-L17068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17067-L17068)

```diff
-         Ef = "custom" !== ff.provider ? ff.provider : null !== (bf = null === nf || void 0 === nf ? void 0 : nf.id) && void 0 !== bf ? bf : `custom-${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,
-         af = void 0 === tf ? (0, uf.d)(ff.models) : null !== (ef = ff.models.find((ff => ff.id === tf))) && void 0 !== ef ? ef : ff.models[0],
+         ox = "custom" !== xx.provider ? xx.provider : null !== (Kx = null === Bx || void 0 === Bx ? void 0 : Bx.id) && void 0 !== Kx ? Kx : `custom-${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,
+         fx = void 0 === Ex ? (0, Px.b)(xx.models) : null !== (rx = xx.models.find((xx => xx.id === Ex))) && void 0 !== rx ? rx : xx.models[0],
```

#### 1305. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17083-L17084` → after: `L17286-L17287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17286-L17287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17286-L17287) · [Before (L17083-L17084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17083-L17084)

```diff
-         Xf = zf ? this.state.keys.filter((ff => ff.id !== Ef)).map((ff => ff.id === If ? sf : ff)) : Df ? [...this.state.keys, sf] : this.state.keys.map((ff => ff.id === Ef ? sf : ff)),
-         of = af ? {
+         Zx = hx ? this.state.keys.filter((xx => xx.id !== ox)).map((xx => xx.id === Hx ? Tx : xx)) : px ? [...this.state.keys, Tx] : this.state.keys.map((xx => xx.id === ox ? Tx : xx)),
+         jx = fx ? {
```

#### 1306. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17090` → after: `L17293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17293) · [Before (L17090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17090)

```diff
-         selected: of
+         selected: jx
```

#### 1307. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17102` → after: `L17305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17305) · [Before (L17102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17102)

```diff
-           return "" === If ? ef : {
+           return "" === Hx ? rx : {
```

#### 1308. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17138` → after: `L17341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17341) · [Before (L17138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17138)

```diff
-         Ef = (0, uf.d)(ef);
+         ox = (0, Px.b)(rx);
```

#### 1309. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17196` → after: `L17399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17399) · [Before (L17196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17196)

```diff
-         bf = (null !== (tf = null === If || void 0 === If ? void 0 : If.keys) && void 0 !== tf ? tf : []).filter((ff => this.state.keys.every((tf => !Uf(tf, ff)))));
+         Kx = (null !== (Ex = null === Hx || void 0 === Hx ? void 0 : Hx.keys) && void 0 !== Ex ? Ex : []).filter((xx => this.state.keys.every((Ex => !dx(Ex, xx)))));
```

#### 1310. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17240` → after: `L17443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17443) · [Before (L17240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17240)

```diff
-         return Array.isArray(tf.keys) && tf.keys.every(Jf) ? tf : (console.warn("AI Helper: saved keys are in a form this version doesn't read"), null)
+         return Array.isArray(Ex.keys) && Ex.keys.every(Gx) ? Ex : (console.warn("AI Helper: saved keys are in a form this version doesn't read"), null)
```

#### 1311. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17282` → after: `L17485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17485) · [Before (L17282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17282)

```diff
-     const af = null !== (If = null === Ef || void 0 === Ef ? void 0 : Ef.trim()) && void 0 !== If ? If : "";
+     const fx = null !== (Hx = null === ox || void 0 === ox ? void 0 : ox.trim()) && void 0 !== Hx ? Hx : "";
```

#### 1312. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17287` → after: `L17490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17490) · [Before (L17287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17287)

```diff
-       if (!("custom" === bf && sf instanceof Lf.d && ("failed" === sf.problem || "noModel" === sf.problem))) throw sf
+       if (!("custom" === Kx && Tx instanceof vx.e && ("failed" === Tx.problem || "noModel" === Tx.problem))) throw Tx
```

#### 1313. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17291` → after: `L17494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17494) · [Before (L17291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17291)

```diff
-       ...(0, uf.h)(bf, af, df),
+       ...(0, Px.c)(Kx, fx, cx),
```

#### 1314. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17293` → after: `L17496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17496) · [Before (L17293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17293)

```diff
-     }] : (0, uf.l)(bf, df)
+     }] : (0, Px.d)(Kx, cx)
```

#### 1315. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17313` → after: `L17516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17516) · [Before (L17313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17313)

```diff
-             return 0 !== (null !== (If = null === (bf = tf.tools) || void 0 === bf ? void 0 : bf.length) && void 0 !== If ? If : 0) && ff instanceof Lf.d && "failed" === ff.problem && (400 === ff.status || 404 === ff.status && /\btool/i.test(null !== (ef = ff.detail) && void 0 != … [truncated]
+             return 0 !== (null !== (Hx = null === (Kx = Ex.tools) || void 0 === Kx ? void 0 : Kx.length) && void 0 !== Hx ? Hx : 0) && xx instanceof vx.e && "failed" === xx.problem && (400 === xx.status || 404 === xx.status && /\btool/i.test(null !== (rx = xx.detail) && void 0 != … [truncated]
```

#### 1316. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17327-L17328` → after: `L17530-L17531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17530-L17531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17530-L17531) · [Before (L17327-L17328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17327-L17328)

```diff
-       if (!((Df = uf) instanceof Lf.d && void 0 !== Df.status && "noCredit" !== Df.problem && (429 === Df.status || 408 === Df.status || Df.status >= 500))) throw uf;
-       return await (df = Math.min(null !== (Ef = null !== (af = uf.retryAfterMs) && void 0 !== af ? af : If.retryWaitMs) && void 0 !== Ef ? Ef : 3e3, Kf), sf = If.signal, new Promise(((ff, tf) => {
+       if (!((px = Px) instanceof vx.e && void 0 !== px.status && "noCredit" !== px.problem && (429 === px.status || 408 === px.status || px.status >= 500))) throw Px;
+       return await (cx = Math.min(null !== (ox = null !== (fx = Px.retryAfterMs) && void 0 !== fx ? fx : Hx.retryWaitMs) && void 0 !== ox ? ox : 3e3, Ax), Tx = Hx.signal, new Promise(((xx, Ex) => {
```

#### 1317. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17340` → after: `L17543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17543) · [Before (L17340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17340)

```diff
- }, 8590: (ff, tf, If) => {
+ }, 8858: (xx, Ex, Hx) => {
```

#### 1318. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17343-L17344` → after: `L17546-L17547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17546-L17547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17546-L17547) · [Before (L17343-L17344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17343-L17344)

```diff
-     e: () => nf,
-     f: () => Ef
+     h: () => Bx,
+     k: () => ox
```

#### 1319. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17346-L17349` → after: `L17549-L17552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17549-L17552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17549-L17552) · [Before (L17346-L17349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17346-L17349)

```diff
-   If(8587);
-   var bf = If(77),
-     ef = If(6922),
-     Lf = If(1474);
+   Hx(8855);
+   var Kx = Hx(76),
+     rx = Hx(7122),
+     vx = Hx(1482);
```

#### 1320. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17353` → after: `L17556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17556) · [Before (L17353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17353)

```diff
-     return ff === tf ? ff : `${ff} (${tf})`
+     return xx === Ex ? xx : `${xx} (${Ex})`
```

#### 1321. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17363` → after: `L17566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17566) · [Before (L17363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17363)

```diff
-         children: null !== af && void 0 !== af ? af : df
+         children: null !== fx && void 0 !== fx ? fx : cx
```

#### 1322. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17439` → after: `L17642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17642) · [Before (L17439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17439)

```diff
-       children: (0, ef.B)(tf).map(((ff, tf) => {
+       children: (0, rx.v)(Ex).map(((xx, Ex) => {
```

#### 1323. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17448` → after: `L17651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17651) · [Before (L17448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17448)

```diff
- }, 6985: (ff, tf, If) => {
+ }, 7181: (xx, Ex, Hx) => {
```

#### 1324. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17450-L17452` → after: `L17653-L17654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17653-L17654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17653-L17654) · [Before (L17450-L17452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17450-L17452)

```diff
-     c: () => Ef,
-     g: () => ef,
-     i: () => af,
+     d: () => ox,
+     h: () => rx,
```

#### 1325. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17454` → after: `L17656-L17657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17656-L17657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17656-L17657) · [Before (L17454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17454)

```diff
-     p: () => Lf
+     p: () => Bx,
+     r: () => vx
```

#### 1326. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17456` → after: `L17659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17659) · [Before (L17456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17456)

```diff
-   var bf = If(6980);
+   var Kx = Hx(7172);
```

#### 1327. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17465` → after: `L17668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17668) · [Before (L17465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17465)

```diff
-     nf = `${bf.k} lists every page of the Bloxd Code API docs.`;
+     Bx = `${Kx.j} lists every page of the Bloxd Code API docs.`;
```

#### 1328. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17468` → after: `L17671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17671) · [Before (L17468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17468)

```diff
-     return `${ff.url}${encodeURIComponent(tf.toWellFormed())}`
+     return `${xx.url}${encodeURIComponent(Ex.toWellFormed())}`
```

#### 1329. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17481` → after: `L17684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17684) · [Before (L17481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17481)

```diff
- }, 6922: (ff, tf, If) => {
+ }, 7122: (xx, Ex, Hx) => {
```

#### 1330. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17485-L17492` → after: `L17687-L17695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17687-L17695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17687-L17695) · [Before (L17485-L17492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17485-L17492)

```diff
-     c: () => nf,
-     f: () => Cf,
-     j: () => of,
-     m: () => Ef,
-     p: () => ef,
-     t: () => Lf,
-     w: () => Xf,
-     y: () => uf
+     e: () => Bx,
+     g: () => Yx,
+     h: () => jx,
+     i: () => ox,
+     j: () => rx,
+     l: () => vx,
+     o: () => Zx,
+     s: () => Px,
+     v: () => hx
```

#### 1331. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17507` → after: `L17710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17710) · [Before (L17507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17507)

```diff
-   const nf = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${bf.source}`, "g");
+   const Bx = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${Kx.source}`, "g");
```

#### 1332. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17519` → after: `L17722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17722) · [Before (L17519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17519)

```diff
-     for (const If of ff.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) tf.length > 0 && tf[tf.length - 1].endsWith("\\") ? tf[tf.length - 1] += `|${If}` : tf.push(If);
+     for (const Hx of xx.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) Ex.length > 0 && Ex[Ex.length - 1].endsWith("\\") ? Ex[Ex.length - 1] += `|${Hx}` : Ex.push(Hx);
```

#### 1333. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17534` → after: `L17737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17737) · [Before (L17534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17534)

```diff
-         bf && (bf.text += ` ${ef.trim()}`);
+         Kx && (Kx.text += ` ${rx.trim()}`);
```

#### 1334. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17639-L17640` → after: `L17842-L17843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17842-L17843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17842-L17843) · [Before (L17639-L17640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17639-L17640)

```diff
-         const ff = (null !== (Ef = nf.get(df.anchor)) && void 0 !== Ef ? Ef : 0) + 1;
-         nf.set(df.anchor, ff), ff > 1 && (df.anchor = `${df.anchor}-${ff}`)
+         const xx = (null !== (ox = Bx.get(cx.anchor)) && void 0 !== ox ? ox : 0) + 1;
+         Bx.set(cx.anchor, xx), xx > 1 && (cx.anchor = `${cx.anchor}-${xx}`)
```

#### 1335. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17682-L17683` → after: `L17885-L17886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17885-L17886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17885-L17886) · [Before (L17682-L17683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17682-L17683)

```diff
-   function of(ff) {
-     return ff.flatMap((ff => "code" === ff.kind ? [ff] : "quote" === ff.kind ? of(ff.blocks) : []))
+   function jx(xx) {
+     return xx.flatMap((xx => "code" === xx.kind ? [xx] : "quote" === xx.kind ? jx(xx.blocks) : []))
```

#### 1336. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17696` → after: `L17899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17899) · [Before (L17696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17696)

```diff
-         const tf = ff => ff.map((ff => `${ff.text} ${tf(ff.children)}`)).join(" ");
+         const Ex = xx => xx.map((xx => `${xx.text} ${Ex(xx.children)}`)).join(" ");
```

#### 1337. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17705` → after: `L17908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17908) · [Before (L17705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17705)

```diff
- }, 6980: (ff, tf, If) => {
+ }, 7172: (xx, Ex, Hx) => {
```

#### 1338. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17709-L17710` → after: `L17911-L17913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17911-L17913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17911-L17913) · [Before (L17709-L17710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17709-L17710)

```diff
-     g: () => Lf,
-     k: () => nf,
+     h: () => fx,
+     i: () => vx,
+     j: () => Bx,
```

#### 1339. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17714-L17715` → after: `L17917-L17918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17917-L17918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17917-L17918) · [Before (L17714-L17715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17714-L17715)

```diff
-     r: () => Df,
-     s: () => of,
+     o: () => px,
+     p: () => jx,
```

#### 1340. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17718` → after: `L17921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17921) · [Before (L17718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17718)

```diff
-   var bf = If(761);
+   var Kx = Hx(764);
```

#### 1341. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17721` → after: `L17924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17924) · [Before (L17721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17721)

```diff
-     nf = `${bf.e}${Lf}`,
+     Bx = `${Kx.d}${vx}`,
```

#### 1342. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17730` → after: `L17933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17933) · [Before (L17730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17730)

```diff
-     return `/docs/${df(ff)}.md`
+     return `/docs/${cx(xx)}.md`
```

#### 1343. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17734` → after: `L17937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17937) · [Before (L17734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17734)

```diff
-     return `/docs/${df(ff)}/${tf+1}.md`
+     return `/docs/${cx(xx)}/${Ex+1}.md`
```

#### 1344. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17747` → after: `L17950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17950) · [Before (L17747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17747)

```diff
-   function of(ff) {
+   function jx(xx) {
```

#### 1345. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17755` → after: `L17958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17958) · [Before (L17755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17755)

```diff
-     return `/docsHtml/${df(ff)}.html`
+     return `/docsHtml/${cx(xx)}.html`
```

#### 1346. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17757` → after: `L17960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17960) · [Before (L17757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17757)

```diff
- }, 7044: (ff, tf, If) => {
+ }, 7250: (xx, Ex, Hx) => {
```

#### 1347. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17764-L17766` → after: `L17967-L17968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17967-L17968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17967-L17968) · [Before (L17764-L17766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17764-L17766)

```diff
-     A: () => Df,
-     d: () => af,
-     g: () => df,
+     b: () => fx,
+     f: () => cx,
```

#### 1348. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17771` → after: `L17972-L17974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17972-L17974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17972-L17974) · [Before (L17771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17771)

```diff
-     s: () => nf,
+     r: () => vx,
+     u: () => Bx,
+     v: () => Tx,
```

#### 1349. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17786` → after: `L17989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17989) · [Before (L17786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17786)

```diff
-     return ff.index > 0 && new RegExp(`[${tf}]`).test(ff.input[ff.index - 1])
+     return xx.index > 0 && new RegExp(`[${Ex}]`).test(xx.input[xx.index - 1])
```

#### 1350. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17794` → after: `L17997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L17997) · [Before (L17794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17794)

```diff
-         ef = new RegExp(`[^${If}](?:${tf.source})`, `${bf}g`),
+         rx = new RegExp(`[^${Hx}](?:${Ex.source})`, `${Kx}g`),
```

#### 1351. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17800` → after: `L18003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R18003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L18003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L18003) · [Before (L17800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17800)

```diff
-         Ef = new RegExp(`(?:${tf.source})`, `${bf}y`).exec(ff);
+         ox = new RegExp(`(?:${Ex.source})`, `${Kx}y`).exec(xx);
```

#### 1352. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17812` → after: `L18015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R18015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L18015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L18015) · [Before (L17812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17812)

```diff
-       const bf = new RegExp(tf.source, `${tf.flags.replace(/[gy]/g,"")}g`),
+       const Kx = new RegExp(Ex.source, `${Ex.flags.replace(/[gy]/g,"")}g`),
```

#### 1353. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17839` → after: `L18042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R18042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L18042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L18042) · [Before (L17839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17839)

```diff
-     return If + (tf.unicode && (null !== (bf = ff.codePointAt(If)) && void 0 !== bf ? bf : 0) > 65535 ? 2 : 1)
+     return Hx + (Ex.unicode && (null !== (Kx = xx.codePointAt(Hx)) && void 0 !== Kx ? Kx : 0) > 65535 ? 2 : 1)
```

#### 1354. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17841` → after: `L18044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R18044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L18044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L18044) · [Before (L17841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17841)

```diff
- }, 53554: (ff, tf, If) => {
+ }, 53716: (xx, Ex, Hx) => {
```

#### 1355. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17846-L17847` → after: `L18049-L18050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R18049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L18049-L18050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L18049-L18050) · [Before (L17846-L17847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17846-L17847)

```diff
-     g: () => bf,
-     k: () => df
+     j: () => Kx,
+     m: () => cx
```

#### 1356. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17858` → after: `L18061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R18061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L18061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L18061) · [Before (L17858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17858)

```diff
-     return ff.messages.length > nf || ff.messages.some((ff => ff.content.length > Ef)) || (null !== (tf = null === (If = ff.toolsJson) || void 0 === If ? void 0 : If.length) && void 0 !== tf ? tf : 0) > af || (null !== (bf = null === (ef = ff.request) || void 0 === ef ? void 0 :  … [truncated]
+     return xx.messages.length > Bx || xx.messages.some((xx => xx.content.length > ox)) || (null !== (Ex = null === (Hx = xx.toolsJson) || void 0 === Hx ? void 0 : Hx.length) && void 0 !== Ex ? Ex : 0) > fx || (null !== (Kx = null === (rx = xx.request) || void 0 === rx ? void 0 :  … [truncated]
```

#### 1357. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17861` → after: `L18064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R18064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L18064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/114.js#L18064) · [Before (L17861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/114.js#L17861)

```diff
- }, 53605: () => {}, 8587: () => {}
+ }, 53778: () => {}, 8855: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/115.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/115.js` (2945 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387)

#### 1. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L4)

```diff
-     8617: (ff, tf, If) => {
+     8882: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L8-L16` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L8-L16) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L8-L16)

```diff
-       var bf = If(77),
-         ef = If(1768),
-         Lf = If(1827),
-         nf = If(2728),
-         Ef = If(1299),
-         af = If(1776),
-         df = If(1651),
-         sf = If(1686),
-         Df = If(1293),
+       var Kx = Hx(76),
+         rx = Hx(1772),
+         vx = Hx(1834),
+         Bx = Hx(2764),
+         ox = Hx(1326),
+         fx = Hx(1781),
+         cx = Hx(1670),
+         Tx = Hx(1700),
+         px = Hx(1311),
```

#### 3. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L18-L19)

```diff
-         uf = If(8614),
-         Xf = If(1474);
+         Px = Hx(8878),
+         Zx = Hx(1482);
```

#### 4. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L21)

```diff
-       function of(ff) {
+       function jx(xx) {
```

#### 5. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L29) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L29)

```diff
-         } = (0, uf.h)();
+         } = (0, Px.i)();
```

#### 6. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L34)

```diff
-             children: [(0, Xf.jsx)(sf.b, {
+             children: [(0, Zx.jsx)(Tx.c, {
```

#### 7. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L48` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L48) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L48)

```diff
-                 children: [(0, Xf.jsx)(sf.b, {
+                 children: [(0, Zx.jsx)(Tx.c, {
```

#### 8. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L65-L66` → after: `L65-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L65-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L65-L67) · [Before (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L65-L66)

```diff
-       var Cf = If(1379),
-         wf = If(1641);
+       var Yx = Hx(1391),
+         Sx = Hx(1662),
+         dx = Hx(1505);
```

#### 9. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L87` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L88) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L87)

```diff
-         } = (0, Cf.B)(), {
+         } = (0, Yx.J)(), {
```

#### 10. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L110-L111` → after: `L111-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L111-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L111-L113) · [Before (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L110-L111)

```diff
-           children: [(0, Xf.jsx)("h1", {
-             className: "ApprovalInfoPopupTitle",
+           children: [(0, Zx.jsx)(dx.e, {
+             role: "heading",
+             "aria-level": 1,
```

#### 11. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L120` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L122) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L120)

```diff
-             children: [(0, Xf.jsx)(of, {
+             children: [(0, Zx.jsx)(jx, {
```

#### 12. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L124` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L126) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L124)

```diff
-               children: [!0 !== Uf.manualOverride && (0, Xf.jsx)(df.c, {
+               children: [!0 !== Gx.manualOverride && (0, Zx.jsx)(cx.g, {
```

#### 13. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L128` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L130) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L128)

```diff
-                 children: (0, Xf.jsxs)(ef.q, {
+                 children: (0, Zx.jsxs)(rx.m, {
```

#### 14. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L134` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L136) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L134)

```diff
-                   children: [(0, Xf.jsx)(sf.b, {
+                   children: [(0, Zx.jsx)(Tx.c, {
```

#### 15. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L138` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L140) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L138)

```diff
-               }), !1 !== Uf.manualOverride && (0, Xf.jsx)(df.c, {
+               }), !1 !== Gx.manualOverride && (0, Zx.jsx)(cx.g, {
```

#### 16. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L142` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L144) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L142)

```diff
-                 children: (0, Xf.jsxs)(ef.V, {
+                 children: (0, Zx.jsxs)(rx.W, {
```

#### 17. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L148` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L150) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L148)

```diff
-                   children: [(0, Xf.jsx)(sf.b, {
+                   children: [(0, Zx.jsx)(Tx.c, {
```

#### 18. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L152` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L154) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L152)

```diff
-               }), null !== Uf.manualOverride && (0, Xf.jsx)(df.c, {
+               }), null !== Gx.manualOverride && (0, Zx.jsx)(cx.g, {
```

#### 19. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L156` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L158) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L156)

```diff
-                 children: (0, Xf.jsxs)(ef.i, {
+                 children: (0, Zx.jsxs)(rx.f, {
```

#### 20. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L162` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L164) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L162)

```diff
-                   children: [(0, Xf.jsx)(sf.b, {
+                   children: [(0, Zx.jsx)(Tx.c, {
```

#### 21. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L172` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L174) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L172)

```diff
-     8614: (ff, tf, If) => {
+     8878: (xx, Ex, Hx) => {
```

#### 22. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L174-L175` → after: `L176-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L176-L177) · [Before (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L174-L175)

```diff
-         d: () => Ef,
-         h: () => nf
+         e: () => ox,
+         i: () => Bx
```

#### 23. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L177-L178` → after: `L179-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L179-L180) · [Before (L177-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L177-L178)

```diff
-       var bf = If(452),
-         ef = If(1379);
+       var Kx = Hx(468),
+         rx = Hx(1391);
```

#### 24. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L192` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L194) · [Before (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L192)

```diff
-         } = (0, ef.B)();
+         } = (0, rx.J)();
```

#### 25. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L196-L197` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L198-L199) · [Before (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L196-L197)

```diff
-             const Lf = (ff, If) => (0, bf.cb)((0, ef.q)(tf.code, ff), 0, If),
-               nf = (tf, If) => null === If ? tf : ff("studio:approvalWithMinDays", {
+             const vx = (xx, Hx) => (0, Kx.cb)((0, rx.r)(Ex.code, xx), 0, Hx),
+               Bx = (Ex, Hx) => null === Hx ? Ex : xx("studio:approvalWithMinDays", {
```

#### 26. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L254` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L256) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L254)

```diff
-     8590: (ff, tf, If) => {
+     8858: (xx, Ex, Hx) => {
```

#### 27. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L257-L258` → after: `L259-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L259-L260) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L257-L258)

```diff
-         e: () => nf,
-         f: () => Ef
+         h: () => Bx,
+         k: () => ox
```

#### 28. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L260-L263` → after: `L262-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L262-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L262-L265) · [Before (L260-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L260-L263)

```diff
-       If(8587);
-       var bf = If(77),
-         ef = If(6922),
-         Lf = If(1474);
+       Hx(8855);
+       var Kx = Hx(76),
+         rx = Hx(7122),
+         vx = Hx(1482);
```

#### 29. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L267` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L269) · [Before (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L267)

```diff
-         return ff === tf ? ff : `${ff} (${tf})`
+         return xx === Ex ? xx : `${xx} (${Ex})`
```

#### 30. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L277` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L279) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L277)

```diff
-             children: null !== af && void 0 !== af ? af : df
+             children: null !== fx && void 0 !== fx ? fx : cx
```

#### 31. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L353` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L355) · [Before (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L353)

```diff
-           children: (0, ef.B)(tf).map(((ff, tf) => {
+           children: (0, rx.v)(Ex).map(((xx, Ex) => {
```

#### 32. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L363` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L365) · [Before (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L363)

```diff
-     7082: (ff, tf, If) => {
+     7291: (xx, Ex, Hx) => {
```

#### 33. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L367-L369` → after: `L369-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L369-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L369-L371) · [Before (L367-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L367-L369)

```diff
-         var bf = If(77),
-           ef = If(1853),
-           Lf = If(1293),
+         var Kx = Hx(76),
+           rx = Hx(1857),
+           vx = Hx(1311),
```

#### 34. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L372-L374` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L374) · [Before (L372-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L372-L374)

```diff
-           af = If(429),
-           df = If(440),
-           sf = If(743),
+           fx = Hx(444),
```

#### 35. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L376` → after: `L376-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L376-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L376-L378) · [Before (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L376)

```diff
-           zf = If(1879),
+           Tx = Hx(742),
+           px = Hx(468),
+           hx = Hx(1873),
```

#### 36. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L378-L393` → after: `L380-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L380-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L380-L395) · [Before (L378-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L378-L393)

```diff
-           Xf = If(1379),
-           of = If(1299),
-           Cf = If(1827),
-           wf = If(22),
-           Uf = If(2412),
-           Jf = If(1768),
-           rf = If(1686),
-           Tf = If(1776),
-           Of = If(7069),
-           kf = If(7090),
-           Kf = If(7106),
-           lf = If(7197),
-           Bf = If(3673),
-           Qf = If(2061),
-           Yf = If(3867),
-           Af = If(1474);
+           Zx = Hx(1391),
+           jx = Hx(1326),
+           Yx = Hx(1834),
+           Sx = Hx(25),
+           dx = Hx(2437),
+           Gx = Hx(1772),
+           ux = Hx(1700),
+           ax = Hx(1781),
+           Rx = Hx(7273),
+           tx = Hx(7298),
+           Ax = Hx(7330),
+           bx = Hx(7420),
+           Qx = Hx(3728),
+           nx = Hx(2105),
+           wx = Hx(3928),
+           Dx = Hx(1482);
```

#### 37. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L402` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L404) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L402)

```diff
-           } = (0, Xf.B)(), {
+           } = (0, Zx.J)(), {
```

#### 38. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L404` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L406) · [Before (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L404)

```diff
-           } = (0, of.c)(), [nf, Ef] = (0, bf.useState)(function(ff) {
+           } = (0, jx.c)(), [Bx, ox] = (0, Kx.useState)(function(xx) {
```

#### 39. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L415` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L417) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L415)

```diff
-             policyName: (0, Yf.d)(ef, If.policyId)
+             policyName: (0, wx.i)(rx, Hx.policyId)
```

#### 40. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L427` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L429) · [Before (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L427)

```diff
-               children: (0, Yf.c)(ef, If.policyId)
+               children: (0, wx.e)(rx, Hx.policyId)
```

#### 41. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L434` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L436) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L434)

```diff
-             }), "closed" === nf && (0, Af.jsx)(Jf.i, {
+             }), "closed" === Bx && (0, Dx.jsx)(Gx.f, {
```

#### 42. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L442` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L444) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L442)

```diff
-               children: [(0, Af.jsx)(Qf.d, {
+               children: [(0, Dx.jsx)(nx.b, {
```

#### 43. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L445` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L447) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L445)

```diff
-                 maxLength: Bf.S,
+                 maxLength: Qx.Q,
```

#### 44. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L448` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L450) · [Before (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L448)

```diff
-               }), (0, Af.jsx)(Jf.i, {
+               }), (0, Dx.jsx)(Gx.f, {
```

#### 45. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L455` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L457) · [Before (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L455)

```diff
-                     Df(ef("creatorModeration:reviewUnavailable" === tf ? tf : "creatorModeration:reviewFailed")), Ef("writing")
+                     px(rx("creatorModeration:reviewUnavailable" === Ex ? Ex : "creatorModeration:reviewFailed")), ox("writing")
```

#### 46. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L470-L471` → after: `L472-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L472-L473) · [Before (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L470-L471)

```diff
-           jf = If(6313),
-           Rf = If(4172);
+           qx = Hx(6455),
+           gx = Hx(4235);
```

#### 47. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L504-L519` → after: `L506-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L506-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L506-L521) · [Before (L504-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L504-L519)

```diff
-         var vf = If(5883),
-           Nf = If(7205),
-           Gf = If(1651),
-           Zf = If(7217),
-           xf = If(7610),
-           Mf = If(8525),
-           Wf = If(8506),
-           qf = If(8520),
-           gf = If(8126),
-           pf = If(8495),
-           Ff = If(8501),
-           Hf = If(8449),
-           ft = If(5414),
-           tt = If(8530),
-           It = If(8406),
-           bt = If(8413);
+         var Ux = Hx(6033),
+           kx = Hx(7425),
+           Mx = Hx(1670),
+           Jx = Hx(7437),
+           ex = Hx(7821),
+           mx = Hx(8768),
+           Lx = Hx(8750),
+           Ox = Hx(8759),
+           Wx = Hx(8338),
+           ix = Hx(8734),
+           zx = Hx(8741),
+           Nx = Hx(8677),
+           Cx = Hx(5038),
+           sx = Hx(8777),
+           xE = Hx(8623),
+           EE = Hx(8628);
```

#### 48. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L524` → after: `L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L526) · [Before (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L524)

```diff
-             ccu: "#ad50e3",
+             ccu: "#a54dd9",
```

#### 49. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L529` → after: `L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L531) · [Before (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L529)

```diff
-             comparison: "#cfcfcf",
+             comparison: "#d2d2d2",
```

#### 50. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L533` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L535) · [Before (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L533)

```diff
-         var nt = If(7212);
+         var rE = Hx(7433);
```

#### 51. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L539-L540` → after: `L541-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L541-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L541-L542) · [Before (L539-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L539-L540)

```diff
-           const tf = Et.test(ff) ? `'${ff}` : ff;
-           return /[",\r\n]/.test(tf) ? `"${tf.replace(/"/g,'""')}"` : tf
+           const Ex = vE.test(xx) ? `'${xx}` : xx;
+           return /[",\r\n]/.test(Ex) ? `"${Ex.replace(/"/g,'""')}"` : Ex
```

#### 52. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L552` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L554) · [Before (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L552)

```diff
-         var zt = If(2142);
+         var TE = Hx(2185);
```

#### 53. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L563` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L565) · [Before (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L563)

```diff
-           return (0, Af.jsx)(Gf.c, {
+           return (0, Dx.jsx)(Mx.g, {
```

#### 54. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L567` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L569) · [Before (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L567)

```diff
-             children: (0, Af.jsxs)(Jf.db, {
+             children: (0, Dx.jsxs)(Gx.ab, {
```

#### 55. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L572` → after: `L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L574) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L572)

```diff
-               children: [(0, Af.jsx)(rf.b, {
+               children: [(0, Dx.jsx)(ux.c, {
```

#### 56. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L591` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L593) · [Before (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L591)

```diff
-           } = (0, Xf.B)();
+           } = (0, Zx.J)();
```

#### 57. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L599` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L601) · [Before (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L599)

```diff
-               (0, zt.downloadBlob)(new Blob([`${Xt}${ff}`], {
+               (0, TE.downloadBlob)(new Blob([`${hE}${xx}`], {
```

#### 58. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L603` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L605) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L603)

```diff
-                 return `${""===tf?"export":tf}.csv`
+                 return `${""===Ex?"export":Ex}.csv`
```

#### 59. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L629` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L632) · [Before (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L629)

```diff
-           return "1d" === tf ? wt(ff, !0) : `${wt(ff)}, ${Ut(ff)}`
+           return "1d" === Ex ? jE(xx, !0) : `${jE(xx)}, ${YE(xx)}`
```

#### 60. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L641` → after: `L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L644) · [Before (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L641)

```diff
-           } = (0, Xf.B)(), nf = ff => null === ff || void 0 === ff ? ef : bf(ff), Ef = tf.comparisonBand;
+           } = (0, Zx.J)(), Bx = xx => null === xx || void 0 === xx ? rx : Kx(xx), ox = Ex.comparisonBand;
```

#### 61. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L663` → after: `L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L666) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L663)

```diff
-           return If ? [`${tf}: ${ff("studio:comparisonPercentile20")}`, `${tf}: ${ff("studio:comparisonPercentile50")}`, `${tf}: ${ff("studio:comparisonPercentile80")}`] : [tf]
+           return Hx ? [`${Ex}: ${xx("studio:comparisonPercentile20")}`, `${Ex}: ${xx("studio:comparisonPercentile50")}`, `${Ex}: ${xx("studio:comparisonPercentile80")}`] : [Ex]
```

#### 62. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L668` → after: `L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L671) · [Before (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L668)

```diff
-           return tf ? [null !== (If = null === (bf = ff.comparisonBand) || void 0 === bf ? void 0 : bf[0]) && void 0 !== If ? If : null, null !== (ef = ff.comparisonValue) && void 0 !== ef ? ef : null, null !== (Lf = null === (nf = ff.comparisonBand) || void 0 === nf ? void 0 : n … [truncated]
+           return Ex ? [null !== (Hx = null === (Kx = xx.comparisonBand) || void 0 === Kx ? void 0 : Kx[0]) && void 0 !== Hx ? Hx : null, null !== (rx = xx.comparisonValue) && void 0 !== rx ? rx : null, null !== (vx = null === (Bx = xx.comparisonBand) || void 0 === Bx ? void 0 : B … [truncated]
```

#### 63. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L685` → after: `L688-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L688-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L688-L690) · [Before (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L685)

```diff
-           return (0, Af.jsxs)("div", {
+           return (0, Dx.jsxs)(SE.b, {
+             level: 3,
+             surface: "raised",
```

#### 64. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L692` → after: `L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L697) · [Before (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L692)

```diff
-               children: null === sf.value ? nf : Lf(sf.value)
+               children: null === Tx.value ? Bx : vx(Tx.value)
```

#### 65. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L703-L704` → after: `L708-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L708-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L708-L709) · [Before (L703-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L703-L704)

```diff
-                 }), ff.label, ": ", null === bf || void 0 === bf ? nf : Lf(bf)]
-               }, `StudioStatsChartTooltipLine-${tf}`)
+                 }), xx.label, ": ", null === Kx || void 0 === Kx ? Bx : vx(Kx)]
+               }, `StudioStatsChartTooltipLine-${Ex}`)
```

#### 66. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L758` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L763) · [Before (L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L758)

```diff
-             QV: Lf
+             pI: vx
```

#### 67. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L762` → after: `L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L767) · [Before (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L762)

```diff
-           } = (0, Xf.B)();
+           } = (0, Zx.J)();
```

#### 68. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L773` → after: `L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L778) · [Before (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L773)

```diff
-               ...(0, Jf.mb)(),
+               ...(0, Gx.hb)(),
```

#### 69. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L778` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L783) · [Before (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L778)

```diff
-               children: (0, Af.jsx)(rf.b, {
+               children: (0, Dx.jsx)(ux.c, {
```

#### 70. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L795` → after: `L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L800) · [Before (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L795)

```diff
-           } = (0, Xf.B)();
+           } = (0, Zx.J)();
```

#### 71. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L806-L807` → after: `L811-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L811-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L811-L812) · [Before (L806-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L806-L807)

```diff
-               QV: ff.QV
-             }, `StudioChartLegendLine-${tf}`))), void 0 !== bf && ef && (0, Af.jsxs)(Af.Fragment, {
+               pI: xx.pI
+             }, `StudioChartLegendLine-${Ex}`))), void 0 !== Kx && rx && (0, Dx.jsxs)(Dx.Fragment, {
```

#### 72. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L844` → after: `L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L849) · [Before (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L844)

```diff
-             children: of
+             children: jx
```

#### 73. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L848-L849` → after: `L853-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L853-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L853-L856) · [Before (L848-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L848-L849)

```diff
-           } = (0, Xf.B)(), wf = void 0 !== sf || void 0 !== Df;
-           return (0, Af.jsxs)("div", {
+           } = (0, Zx.J)(), Sx = void 0 !== Tx || void 0 !== px;
+           return (0, Dx.jsxs)(SE.b, {
+             level: 2,
+             surface: "card",
```

#### 74. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L857` → after: `L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L864) · [Before (L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L857)

```diff
-                 children: [tf, (0, Af.jsx)(Gf.b, {
+                 children: [Ex, (0, Dx.jsx)(Mx.d, {
```

#### 75. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L879` → after: `L886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L886) · [Before (L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L879)

```diff
-               children: of
+               children: jx
```

#### 76. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L907` → after: `L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L914) · [Before (L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L907)

```diff
-             lines: of,
+             lines: jx,
```

#### 77. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L912` → after: `L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L919) · [Before (L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L912)

```diff
-           } = (0, Xf.B)(), Uf = null !== of && void 0 !== of ? of : [], Jf = Lf.filter((ff => null !== ff.value)).length, rf = Uf.some((ff => ff.values.some((ff => null !== ff)))), Tf = void 0 !== Df && Lf.some((ff => null !== ff.comparisonValue && void 0 !== ff.comparisonValue)) … [truncated]
+           } = (0, Zx.J)(), dx = null !== jx && void 0 !== jx ? jx : [], Gx = vx.filter((xx => null !== xx.value)).length, ux = dx.some((xx => xx.values.some((xx => null !== xx)))), ax = void 0 !== px && vx.some((xx => null !== xx.comparisonValue && void 0 !== xx.comparisonValue)) … [truncated]
```

#### 78. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L916` → after: `L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L923) · [Before (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L916)

```diff
-                 dateMs: null !== (If = null === (bf = Lf[tf]) || void 0 === bf ? void 0 : bf.dateMs) && void 0 !== If ? If : 0,
+                 dateMs: null !== (Hx = null === (Kx = vx[Ex]) || void 0 === Kx ? void 0 : Kx.dateMs) && void 0 !== Hx ? Hx : 0,
```

#### 79. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L920-L921` → after: `L927-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L927-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L927-L928) · [Before (L920-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L920-L921)

```diff
-             return Math.max(ff, (0, nt.C)(If, af, uf))
-           }), (0, nt.C)(Lf, af, uf));
+             return Math.max(xx, (0, rE.D)(Hx, fx, Px))
+           }), (0, rE.D)(vx, fx, Px));
```

#### 80. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L927` → after: `L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L934) · [Before (L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L927)

```diff
-               return null !== (If = ff.values[tf]) && void 0 !== If ? If : null
+               return null !== (Hx = xx.values[Ex]) && void 0 !== Hx ? Hx : null
```

#### 81. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L931` → after: `L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L938) · [Before (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L931)

```diff
-             const ef = (null !== ff && void 0 !== ff ? ff : []).map((ff => Bt(ff, tf, If, bf))).filter((ff => null !== ff)),
+             const rx = (null !== xx && void 0 !== xx ? xx : []).map((xx => bE(xx, Ex, Hx, Kx))).filter((xx => null !== xx)),
```

#### 82. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L934` → after: `L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L941) · [Before (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L934)

```diff
-               const tf = `${ff.dateMs}-${ff.label}`;
+               const Ex = `${xx.dateMs}-${xx.label}`;
```

#### 83. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L940` → after: `L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L947) · [Before (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L940)

```diff
-             seriesLabel: Jf > 0 ? zf : void 0,
+             seriesLabel: Gx > 0 ? hx : void 0,
```

#### 84. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L942` → after: `L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L949) · [Before (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L942)

```diff
-             comparisonLabel: Tf ? Df : void 0,
+             comparisonLabel: ax ? px : void 0,
```

#### 85. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L956` → after: `L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L963) · [Before (L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L956)

```diff
-                 [wf("Date"), ...Jf > 0 ? [null !== zf && void 0 !== zf ? zf : tf] : [], ...Uf.map((ff => ff.label)), ...ff], ...Lf.map(((ff, tf) => [ct(ff.dateMs, nf), ...Jf > 0 ? [ff.value] : [], ...Uf.map((ff => {
+                 [Sx("Date"), ...Gx > 0 ? [null !== hx && void 0 !== hx ? hx : Ex] : [], ...dx.map((xx => xx.label)), ...xx], ...vx.map(((xx, Ex) => [oE(xx.dateMs, Bx), ...Gx > 0 ? [xx.value] : [], ...dx.map((xx => {
```

#### 86. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L958` → after: `L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L965) · [Before (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L958)

```diff
-                   return null !== (If = ff.values[tf]) && void 0 !== If ? If : null
+                   return null !== (Hx = xx.values[Ex]) && void 0 !== Hx ? Hx : null
```

#### 87. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L973` → after: `L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L980) · [Before (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L973)

```diff
-             children: (0, Af.jsx)(Zf.c, {
+             children: (0, Dx.jsx)(Jx.e, {
```

#### 88. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L976` → after: `L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L983) · [Before (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L976)

```diff
-               children: (0, Af.jsxs)(xf.e, {
+               children: (0, Dx.jsxs)(ex.b, {
```

#### 89. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L984` → after: `L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L991) · [Before (L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L984)

```diff
-                 children: [(0, Af.jsx)(Mf.b, {
+                 children: [(0, Dx.jsx)(mx.c, {
```

#### 90. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L989` → after: `L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L996) · [Before (L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L989)

```diff
-                 }), (0, Af.jsx)(Wf.d, {
+                 }), (0, Dx.jsx)(Lx.e, {
```

#### 91. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L998` → after: `L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1005) · [Before (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L998)

```diff
-                   tD: {
+                   zp: {
```

#### 92. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1004` → after: `L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1011) · [Before (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1004)

```diff
-                   tD: {
+                   zp: {
```

#### 93. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1010` → after: `L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1017) · [Before (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1010)

```diff
-                 }), (0, Af.jsx)(gf.d, {
+                 }), (0, Dx.jsx)(Wx.c, {
```

#### 94. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1015` → after: `L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1022) · [Before (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1015)

```diff
-                     comparisonLabel: Tf ? Df : void 0,
+                     comparisonLabel: ax ? px : void 0,
```

#### 95. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1023` → after: `L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1030) · [Before (L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1023)

```diff
-                 }), Of && (0, Af.jsx)(pf.c, {
+                 }), Rx && (0, Dx.jsx)(ix.b, {
```

#### 96. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1033` → after: `L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1040) · [Before (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1033)

```diff
-                 }), (0, Af.jsx)(Ff.b, {
+                 }), (0, Dx.jsx)(zx.c, {
```

#### 97. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1050` → after: `L1057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1057) · [Before (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1050)

```diff
-                     }, `StudioStatsChartDot-${bf}`) : (0, Af.jsx)("g", {}, `StudioStatsChartDot-${bf}`)
+                     }, `StudioStatsChartDot-${Kx}`) : (0, Dx.jsx)("g", {}, `StudioStatsChartDot-${Kx}`)
```

#### 98. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1057` → after: `L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1064) · [Before (L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1057)

```diff
-                 }), Uf.map(((ff, tf) => (0, Af.jsx)(Ff.b, {
+                 }), dx.map(((xx, Ex) => (0, Dx.jsx)(zx.c, {
```

#### 99. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1061` → after: `L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1068) · [Before (L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1061)

```diff
-                     return null !== (If = null === (bf = ff.lineValues) || void 0 === bf ? void 0 : bf[tf]) && void 0 !== If ? If : null
+                     return null !== (Hx = null === (Kx = xx.lineValues) || void 0 === Kx ? void 0 : Kx[Ex]) && void 0 !== Hx ? Hx : null
```

#### 100. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1079` → after: `L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1086) · [Before (L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1079)

```diff
-                     }, `StudioStatsChartLineDot-${tf}-${nf}`) : (0, Af.jsx)("g", {}, `StudioStatsChartLineDot-${tf}-${nf}`)
+                     }, `StudioStatsChartLineDot-${Ex}-${Bx}`) : (0, Dx.jsx)("g", {}, `StudioStatsChartLineDot-${Ex}-${Bx}`)
```

#### 101. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1086` → after: `L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1093) · [Before (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1086)

```diff
-                 }, `StudioStatsChartLine-${tf}`))), Tf && (0, Af.jsx)(Ff.b, {
+                 }, `StudioStatsChartLine-${Ex}`))), ax && (0, Dx.jsx)(zx.c, {
```

#### 102. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1099` → after: `L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1106) · [Before (L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1099)

```diff
-                 }), Yf.map((ff => (0, Af.jsx)(Hf.d, {
+                 }), wx.map((xx => (0, Dx.jsx)(Nx.e, {
```

#### 103. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1109` → after: `L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1116) · [Before (L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1109)

```diff
-                 }, `${ff.dateMs}-${ff.label}`)))]
+                 }, `${xx.dateMs}-${xx.label}`)))]
```

#### 104. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1139` → after: `L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1146) · [Before (L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1139)

```diff
-           return ff.map((ff => null === ef ? ff.length * Pt * .65 : (ef.font = `${If.fontStyle} ${If.fontWeight} ${Pt}px ${If.fontFamily}`, ef.measureText(ff).width + bf * ff.length)))
+           return xx.map((xx => null === rx ? xx.length * gE * .65 : (rx.font = `${Hx.fontStyle} ${Hx.fontWeight} ${gE}px ${Hx.fontFamily}`, rx.measureText(xx).width + Kx * xx.length)))
```

#### 105. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1155` → after: `L1162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1162) · [Before (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1155)

```diff
-                 Mt([`${ff.slice(0,Lf)}\u2026`], If)[0] <= tf ? bf = Lf : ef = Lf
+                 mE([`${xx.slice(0,vx)}\u2026`], Hx)[0] <= Ex ? Kx = vx : rx = vx
```

#### 106. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1157` → after: `L1164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1164) · [Before (L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1157)

```diff
-               return `${ff.slice(0,bf)}\u2026`
+               return `${xx.slice(0,Kx)}\u2026`
```

#### 107. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1178-L1179` → after: `L1185-L1186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1185-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1185-L1186) · [Before (L1178-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1178-L1179)

```diff
-           const sf = null !== (tf = Ef.texts[Lf]) && void 0 !== tf ? tf : "",
-             Df = null !== (If = af[Lf]) && void 0 !== If ? If : "",
+           const Tx = null !== (Ex = ox.texts[vx]) && void 0 !== Ex ? Ex : "",
+             px = null !== (Hx = fx[vx]) && void 0 !== Hx ? Hx : "",
```

#### 108. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1185` → after: `L1192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1192) · [Before (L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1185)

```diff
-             transform: `translate(${bf},${ef})`,
+             transform: `translate(${Kx},${rx})`,
```

#### 109. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1221` → after: `L1228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1228) · [Before (L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1221)

```diff
-             of = (0, bf.useCallback)((() => {
+             jx = (0, Kx.useCallback)((() => {
```

#### 110. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1223` → after: `L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1230) · [Before (L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1223)

```diff
-               null !== ff && Xf((tf => null !== tf && tf.width === ff.clientWidth && tf.height === ff.clientHeight ? tf : {
+               null !== xx && Zx((Ex => null !== Ex && Ex.width === xx.clientWidth && Ex.height === xx.clientHeight ? Ex : {
```

#### 111. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1228` → after: `L1235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1235) · [Before (L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1228)

```diff
-           (0, bf.useLayoutEffect)(of), (0, bf.useLayoutEffect)((() => {
+           (0, Kx.useLayoutEffect)(jx), (0, Kx.useLayoutEffect)((() => {
```

#### 112. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1231` → after: `L1238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1238) · [Before (L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1231)

```diff
-             const tf = new ResizeObserver(of);
+             const Ex = new ResizeObserver(jx);
```

#### 113. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1235` → after: `L1242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1242) · [Before (L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1235)

```diff
-           }), [of]);
+           }), [jx]);
```

#### 114. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1238` → after: `L1245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1245) · [Before (L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1238)

```diff
-             Uf = Math.max(null !== (tf = null === uf || void 0 === uf ? void 0 : uf.width) && void 0 !== tf ? tf : 0, wf),
+             dx = Math.max(null !== (Ex = null === Px || void 0 === Px ? void 0 : Px.width) && void 0 !== Ex ? Ex : 0, Sx),
```

#### 115. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1241` → after: `L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1248) · [Before (L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1241)

```diff
-             Tf = (null !== (If = null === rf || void 0 === rf ? void 0 : rf.xAxisHeight) && void 0 !== If ? If : ht) - ht,
+             ax = (null !== (Hx = null === ux || void 0 === ux ? void 0 : ux.xAxisHeight) && void 0 !== Hx ? Hx : lE) - lE,
```

#### 116. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1255` → after: `L1262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1262) · [Before (L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1255)

```diff
-               height: `calc(var(--studio-chart-height, 14rem) + ${Tf}px)`,
+               height: `calc(var(--studio-chart-height, 14rem) + ${ax}px)`,
```

#### 117. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1258` → after: `L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1265) · [Before (L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1258)

```diff
-             children: null !== rf && null !== uf && (0, Af.jsxs)(tt.c, {
+             children: null !== ux && null !== Px && (0, Dx.jsxs)(sx.d, {
```

#### 118. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1264` → after: `L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1271) · [Before (L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1264)

```diff
-               children: [(0, Af.jsx)(Mf.b, {
+               children: [(0, Dx.jsx)(mx.c, {
```

#### 119. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1269` → after: `L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1276) · [Before (L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1269)

```diff
-               }), (0, Af.jsx)(Wf.d, {
+               }), (0, Dx.jsx)(Lx.e, {
```

#### 120. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1274` → after: `L1281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1281) · [Before (L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1274)

```diff
-                 tD: ff => (0, Af.jsx)(qt, {
+                 zp: xx => (0, Dx.jsx)(OE, {
```

#### 121. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1282` → after: `L1289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1289) · [Before (L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1282)

```diff
-                 tD: {
+                 zp: {
```

#### 122. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1291` → after: `L1298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1298) · [Before (L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1291)

```diff
-               }), (0, Af.jsx)(gf.d, {
+               }), (0, Dx.jsx)(Wx.c, {
```

#### 123. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1297` → after: `L1304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1304) · [Before (L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1297)

```diff
-               }), (0, Af.jsx)(It.b, {
+               }), (0, Dx.jsx)(xE.e, {
```

#### 124. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1302` → after: `L1309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1309) · [Before (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1302)

```diff
-                 children: ef.map(((ff, tf) => (0, Af.jsx)(bt.c, {
+                 children: rx.map(((xx, Ex) => (0, Dx.jsx)(EE.d, {
```

#### 125. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1318` → after: `L1325-L1327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1325-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1325-L1327) · [Before (L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1318)

```diff
-           return (0, Af.jsxs)("div", {
+           return (0, Dx.jsxs)(SE.b, {
+             level: 3,
+             surface: "raised",
```

#### 126. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1365` → after: `L1374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1374) · [Before (L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1365)

```diff
-             openedId: of = 0
+             openedId: jx = 0
```

#### 127. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1369` → after: `L1378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1378) · [Before (L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1369)

```diff
-           } = (0, Xf.B)(), [wf, Uf] = (0, bf.useState)(""), Jf = (0, bf.useMemo)((() => nf.map((ff => function(ff, tf) {
+           } = (0, Zx.J)(), [Sx, dx] = (0, Kx.useState)(""), Gx = (0, Kx.useMemo)((() => Bx.map((xx => function(xx, Ex) {
```

#### 128. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1379-L1380` → after: `L1388-L1389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1388-L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1388-L1389) · [Before (L1379-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1379-L1380)

```diff
-               return null !== (If = null !== bf && void 0 !== bf ? bf : ff[0]) && void 0 !== If ? If : null
-             }(ff, null !== (If = Df[tf]) && void 0 !== If ? If : null)
+               return null !== (Hx = null !== Kx && void 0 !== Kx ? Kx : xx[0]) && void 0 !== Hx ? Hx : null
+             }(xx, null !== (Hx = px[Ex]) && void 0 !== Hx ? Hx : null)
```

#### 129. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1387` → after: `L1396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1396) · [Before (L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1387)

```diff
-                 if (Rt(If)) return void console.warn(`StudioStatsBarChart got ${tf.length} filters for data nested less deeply`);
+                 if (qE(Hx)) return void console.warn(`StudioStatsBarChart got ${Ex.length} filters for data nested less deeply`);
```

#### 130. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1392` → after: `L1401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1401) · [Before (L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1392)

```diff
-                 console.warn(`StudioStatsBarChart got ${tf.length} filters for data nested more deeply`)
+                 console.warn(`StudioStatsBarChart got ${Ex.length} filters for data nested more deeply`)
```

#### 131. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1397` → after: `L1406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1406) · [Before (L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1397)

```diff
-               ff.labels.length !== ff.values.length && console.warn(`StudioStatsBarChart got ${ff.labels.length} labels for ${ff.values.length} values, drawing the shorter`);
+               xx.labels.length !== xx.values.length && console.warn(`StudioStatsBarChart got ${xx.labels.length} labels for ${xx.values.length} values, drawing the shorter`);
```

#### 132. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1400` → after: `L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1409) · [Before (L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1400)

```diff
-                 label: "" === If ? tf : If,
+                 label: "" === Hx ? Ex : Hx,
```

#### 133. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1407` → after: `L1416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1416) · [Before (L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1407)

```diff
-               return "" === If ? ff : ff.filter((ff => ff.label.toLowerCase().includes(If)))
+               return "" === Hx ? xx : xx.filter((xx => xx.label.toLowerCase().includes(Hx)))
```

#### 134. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1415` → after: `L1424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1424) · [Before (L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1415)

```diff
-               } = (0, Xf.B)(), [ef, Lf] = (0, bf.useState)({
+               } = (0, Zx.J)(), [rx, vx] = (0, Kx.useState)({
```

#### 135. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1430-L1431` → after: `L1439-L1440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1439-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1439-L1440) · [Before (L1430-L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1430-L1431)

```diff
-                     ef = (0, nt.x)(bf / nf, tf),
-                     Lf = (0, nt.x)(bf / (2 * nf), tf);
+                     rx = (0, rE.y)(Kx / Bx, Ex),
+                     vx = (0, rE.y)(Kx / (2 * Bx), Ex);
```

#### 136. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1471` → after: `L1480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1480) · [Before (L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1471)

```diff
-             Sf = void 0 === Bf ? (0, nt.C)(lf.map((ff => ({
+             Fx = void 0 === Qx ? (0, rE.D)(bx.map((xx => ({
```

#### 137. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1474` → after: `L1483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1483) · [Before (L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1474)

```diff
-             }))), df, sf) : (0, nt.z)(Bf, df),
+             }))), cx, Tx) : (0, rE.C)(Qx, cx),
```

#### 138. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1476` → after: `L1485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1485) · [Before (L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1476)

```diff
-               children: [(0, Af.jsx)(Qf.d, {
+               children: [(0, Dx.jsx)(nx.b, {
```

#### 139. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1494` → after: `L1503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1503) · [Before (L1494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1494)

```diff
-                 return null !== (tf = null === ff || void 0 === ff ? void 0 : ff.label) && void 0 !== tf ? tf : ""
+                 return null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.label) && void 0 !== Ex ? Ex : ""
```

#### 140. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1519` → after: `L1528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1528) · [Before (L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1519)

```diff
-               openedId: of
+               openedId: jx
```

#### 141. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1528` → after: `L1537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1537) · [Before (L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1528)

```diff
-           const If = ff.filter((ff => Math.round(ff.position) === tf)).map((ff => Number.isInteger(ff.position) ? ff.key : `${ff.key} (${ff.position})`));
+           const Hx = xx.filter((xx => Math.round(xx.position) === Ex)).map((xx => Number.isInteger(xx.position) ? xx.key : `${xx.key} (${xx.position})`));
```

#### 142. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1551` → after: `L1560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1560) · [Before (L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1551)

```diff
-           } = (0, Xf.B)();
+           } = (0, Zx.J)();
```

#### 143. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1554` → after: `L1563-L1565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1563-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1563-L1565) · [Before (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1554)

```diff
-           return (0, Af.jsxs)("div", {
+           return (0, Dx.jsxs)(SE.b, {
+             level: 3,
+             surface: "raised",
```

#### 144. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1559` → after: `L1570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1570) · [Before (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1559)

```diff
-                 minutes: (0, nt.v)(sf.minute, bf)
+                 minutes: (0, rE.w)(Tx.minute, Kx)
```

#### 145. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1563` → after: `L1574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1574) · [Before (L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1563)

```diff
-               children: (0, nt.n)(sf.percent)
+               children: (0, rE.p)(Tx.percent)
```

#### 146. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1573-L1574` → after: `L1584-L1585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1584-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1584-L1585) · [Before (L1573-L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1573-L1574)

```diff
-                 }), ff.label, ": ", null === If || void 0 === If ? df("studio:noData") : (0, nt.n)(If)]
-               }, `StudioDropoffChartTooltipLine-${tf}`)
+                 }), xx.label, ": ", null === Hx || void 0 === Hx ? cx("studio:noData") : (0, rE.p)(Hx)]
+               }, `StudioDropoffChartTooltipLine-${Ex}`)
```

#### 147. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1578` → after: `L1589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1589) · [Before (L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1578)

```diff
-               formatValue: nt.n,
+               formatValue: rE.p,
```

#### 148. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1583-L1584` → after: `L1594-L1595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1594-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1594-L1595) · [Before (L1583-L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1583-L1584)

```diff
-                 sessions: (0, af.D)(sf.sessions),
-                 totalSessions: (0, af.D)(ef)
+                 sessions: (0, fx.L)(Tx.sessions),
+                 totalSessions: (0, fx.L)(rx)
```

#### 149. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1606` → after: `L1617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1617) · [Before (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1606)

```diff
-             verticalLabelFilters: of = [],
+             verticalLabelFilters: jx = [],
```

#### 150. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1613` → after: `L1624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1624) · [Before (L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1613)

```diff
-           } = (0, Xf.B)(), [rf, Tf] = (0, bf.useState)([]), Of = (0, bf.useRef)(null), kf = (0, bf.useMemo)((() => of.map((ff => function(ff, tf) {
+           } = (0, Zx.J)(), [ux, ax] = (0, Kx.useState)([]), Rx = (0, Kx.useRef)(null), tx = (0, Kx.useMemo)((() => jx.map((xx => function(xx, Ex) {
```

#### 151. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1618` → after: `L1629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1629) · [Before (L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1618)

```diff
-           }(ff, Jf("general:default"))))), [of, Jf]), Kf = kf.map(((ff, tf) => {
+           }(xx, Gx("general:default"))))), [jx, Gx]), Ax = tx.map(((xx, Ex) => {
```

#### 152. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1623-L1624` → after: `L1634-L1635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1634-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1634-L1635) · [Before (L1623-L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1623-L1624)

```diff
-               return null !== (If = null !== bf && void 0 !== bf ? bf : ff[0]) && void 0 !== If ? If : null
-             }(ff, null !== (If = rf[tf]) && void 0 !== If ? If : null)
+               return null !== (Hx = null !== Kx && void 0 !== Kx ? Kx : xx[0]) && void 0 !== Hx ? Hx : null
+             }(xx, null !== (Hx = ux[Ex]) && void 0 !== Hx ? Hx : null)
```

#### 153. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1631` → after: `L1642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1642) · [Before (L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1631)

```diff
-               if (Array.isArray(If)) return console.warn(`StudioDropoffChart got ${tf.length} filters for vertical labels nested less deeply`), [];
+               if (Array.isArray(Hx)) return console.warn(`StudioDropoffChart got ${Ex.length} filters for vertical labels nested less deeply`), [];
```

#### 154. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1634` → after: `L1645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1645) · [Before (L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1634)

```diff
-             return void 0 === If ? [] : Array.isArray(If) ? If : (console.warn(`StudioDropoffChart got ${tf.length} filters for vertical labels nested more deeply`), [])
+             return void 0 === Hx ? [] : Array.isArray(Hx) ? Hx : (console.warn(`StudioDropoffChart got ${Ex.length} filters for vertical labels nested more deeply`), [])
```

#### 155. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1649` → after: `L1660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1660) · [Before (L1649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1649)

```diff
-           let Yf = null !== df && void 0 !== df ? df : Qf;
+           let wx = null !== cx && void 0 !== cx ? cx : nx;
```

#### 156. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1656-L1657` → after: `L1667-L1668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1667-L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1667-L1668) · [Before (L1656-L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1656-L1657)

```diff
-               return Math.max(ff, null !== (If = null === (bf = tf.curve) || void 0 === bf ? void 0 : bf.maxBucketMinute) && void 0 !== If ? If : 0)
-             }), null !== (tf = null === af || void 0 === af ? void 0 : af.maxBucketMinute) && void 0 !== tf ? tf : 0),
+               return Math.max(xx, null !== (Hx = null === (Kx = Ex.curve) || void 0 === Kx ? void 0 : Kx.maxBucketMinute) && void 0 !== Hx ? Hx : 0)
+             }), null !== (Ex = null === fx || void 0 === fx ? void 0 : fx.maxBucketMinute) && void 0 !== Ex ? Ex : 0),
```

#### 157. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1675-L1677` → after: `L1686-L1688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1686-L1688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1686-L1688) · [Before (L1675-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1675-L1677)

```diff
-                   percent: null !== (If = null === af || void 0 === af ? void 0 : af.percent) && void 0 !== If ? If : null,
-                   sessions: null !== (bf = null === af || void 0 === af ? void 0 : af.sessions) && void 0 !== bf ? bf : null,
-                   comparisonValue: null !== (Ef = null === df || void 0 === df ? void 0 : df.p50) && void 0 !== Ef ? Ef : null,
+                   percent: null !== (Hx = null === fx || void 0 === fx ? void 0 : fx.percent) && void 0 !== Hx ? Hx : null,
+                   sessions: null !== (Kx = null === fx || void 0 === fx ? void 0 : fx.sessions) && void 0 !== Kx ? Kx : null,
+                   comparisonValue: null !== (ox = null === cx || void 0 === cx ? void 0 : cx.p50) && void 0 !== ox ? ox : null,
```

#### 158. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1681` → after: `L1692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1692) · [Before (L1681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1681)

```diff
-                     return null !== (If = null === (bf = ff.get(tf)) || void 0 === bf ? void 0 : bf.percent) && void 0 !== If ? If : null
+                     return null !== (Hx = null === (Kx = xx.get(Ex)) || void 0 === Kx ? void 0 : Kx.percent) && void 0 !== Hx ? Hx : null
```

#### 159. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1685` → after: `L1696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1696) · [Before (L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1685)

```diff
-             }(af, null !== sf && void 0 !== sf ? sf : null, wf, Vf),
+             }(fx, null !== Tx && void 0 !== Tx ? Tx : null, Sx, Xx),
```

#### 160. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1690` → after: `L1701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1701) · [Before (L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1690)

```diff
-             seriesLabel: null !== af ? zf : void 0,
+             seriesLabel: null !== fx ? hx : void 0,
```

#### 161. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1692` → after: `L1703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1703) · [Before (L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1692)

```diff
-             comparisonLabel: Rf ? Df : void 0,
+             comparisonLabel: gx ? px : void 0,
```

#### 162. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1705` → after: `L1716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1716) · [Before (L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1705)

```diff
-                 [Jf("Minute"), ...null !== af ? [null !== zf && void 0 !== zf ? zf : ef, Jf("Sessions")] : [], ...mf.map((ff => ff.label)), ...Rf ? Ot(Jf, Df, Pf) : [], ...Bf.length > 0 ? [Jf("Labels")] : []], ...jf.map((ff => [ff.minute, ...null !== af ? [ff.percent, ff.sessions … [truncated]
+                 [Gx("Minute"), ...null !== fx ? [null !== hx && void 0 !== hx ? hx : rx, Gx("Sessions")] : [], ...lx.map((xx => xx.label)), ...gx ? aE(Gx, px, Vx) : [], ...Qx.length > 0 ? [Gx("Labels")] : []], ...qx.map((xx => [xx.minute, ...null !== fx ? [xx.percent, xx.sessions … [truncated]
```

#### 163. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1707` → after: `L1718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1718) · [Before (L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1707)

```diff
-                   return null !== tf.curve ? [null !== (bf = ff.lineValues[If]) && void 0 !== bf ? bf : null] : []
+                   return null !== Ex.curve ? [null !== (Kx = xx.lineValues[Hx]) && void 0 !== Kx ? Kx : null] : []
```

#### 164. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1721` → after: `L1732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1732) · [Before (L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1721)

```diff
-             children: (0, Af.jsx)(Zf.c, {
+             children: (0, Dx.jsx)(Jx.e, {
```

#### 165. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1724` → after: `L1735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1735) · [Before (L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1724)

```diff
-               children: (0, Af.jsxs)(xf.e, {
+               children: (0, Dx.jsxs)(ex.b, {
```

#### 166. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1729` → after: `L1740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1740) · [Before (L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1729)

```diff
-                   bottom: Bf.length > 0 ? bI : 0,
+                   bottom: Qx.length > 0 ? EH : 0,
```

#### 167. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1746` → after: `L1757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1757) · [Before (L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1746)

```diff
-                 children: [(0, Af.jsx)(Mf.b, {
+                 children: [(0, Dx.jsx)(mx.c, {
```

#### 168. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1751` → after: `L1762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1762) · [Before (L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1751)

```diff
-                 }), (0, Af.jsx)(Wf.d, {
+                 }), (0, Dx.jsx)(Lx.e, {
```

#### 169. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1755` → after: `L1766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1766) · [Before (L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1755)

```diff
-                   tickFormatter: ff => (0, nt.v)(ff, Vf),
+                   tickFormatter: xx => (0, rE.w)(xx, Xx),
```

#### 170. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1757` → after: `L1768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1768) · [Before (L1757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1757)

```diff
-                   tD: {
+                   zp: {
```

#### 171. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1764` → after: `L1775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1775) · [Before (L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1764)

```diff
-                   tD: {
+                   zp: {
```

#### 172. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1767` → after: `L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1778) · [Before (L1767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1767)

```diff
-                   tickFormatter: ff => (0, nt.r)(ff),
+                   tickFormatter: xx => (0, rE.q)(xx),
```

#### 173. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1770` → after: `L1781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1781) · [Before (L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1770)

```diff
-                 }), (0, Af.jsx)(gf.d, {
+                 }), (0, Dx.jsx)(Wx.c, {
```

#### 174. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1773-L1774` → after: `L1784-L1785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1784-L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1784-L1785) · [Before (L1773-L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1773-L1774)

```diff
-                     totalSessions: null !== (If = null === af || void 0 === af ? void 0 : af.totalSessions) && void 0 !== If ? If : 0,
-                     comparisonLabel: Rf ? Df : void 0,
+                     totalSessions: null !== (Hx = null === fx || void 0 === fx ? void 0 : fx.totalSessions) && void 0 !== Hx ? Hx : 0,
+                     comparisonLabel: gx ? px : void 0,
```

#### 175. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1782` → after: `L1793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1793) · [Before (L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1782)

```diff
-                 }), Pf && (0, Af.jsx)(pf.c, {
+                 }), Vx && (0, Dx.jsx)(ix.b, {
```

#### 176. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1792` → after: `L1803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1803) · [Before (L1792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1792)

```diff
-                 }), null !== af && (0, Af.jsx)(Ff.b, {
+                 }), null !== fx && (0, Dx.jsx)(zx.c, {
```

#### 177. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1803` → after: `L1814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1814) · [Before (L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1803)

```diff
-                 }), wf.map(((ff, tf) => (0, Af.jsx)(Ff.b, {
+                 }), Sx.map(((xx, Ex) => (0, Dx.jsx)(zx.c, {
```

#### 178. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1807` → after: `L1818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1818) · [Before (L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1807)

```diff
-                     return null !== (If = ff.lineValues[tf]) && void 0 !== If ? If : null
+                     return null !== (Hx = xx.lineValues[Ex]) && void 0 !== Hx ? Hx : null
```

#### 179. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1819` → after: `L1830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1830) · [Before (L1819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1819)

```diff
-                 }, `StudioDropoffChartLine-${tf}`))), Rf && (0, Af.jsx)(Ff.b, {
+                 }, `StudioDropoffChartLine-${Ex}`))), gx && (0, Dx.jsx)(zx.c, {
```

#### 180. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1832` → after: `L1843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1843) · [Before (L1832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1832)

```diff
-                 }), Bf.map(((ff, tf) => (0, Af.jsx)(Hf.d, {
+                 }), Qx.map(((xx, Ex) => (0, Dx.jsx)(Nx.e, {
```

#### 181. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1845` → after: `L1856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1856) · [Before (L1845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1845)

```diff
-                 }, `${tf}-${ff.key}`)))]
+                 }, `${Ex}-${xx.key}`)))]
```

#### 182. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1870-L1871` → after: `L1881-L1882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1881-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1881-L1882) · [Before (L1870-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1870-L1871)

```diff
-           const tf = (0, nt.H)(ff.rankingWindow),
-             If = ff.sessionDurationHistogram ? (0, nt.S)(ff.sessionDurationHistogram.sessionCounts, ff.sessionDurationHistogram.maxBucketMinute) : null;
+           const Ex = (0, rE.I)(xx.rankingWindow),
+             Hx = xx.sessionDurationHistogram ? (0, rE.P)(xx.sessionDurationHistogram.sessionCounts, xx.sessionDurationHistogram.maxBucketMinute) : null;
```

#### 183. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1901` → after: `L1912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1912) · [Before (L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1901)

```diff
-             If = Date.parse(`${ff.endDay}T00:00:00Z`),
+             Hx = Date.parse(`${xx.endDay}T00:00:00Z`),
```

#### 184. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1956` → after: `L1967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1967) · [Before (L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1956)

```diff
-               comparisonValue: null !== (tf = null === bf || void 0 === bf ? void 0 : bf.p50) && void 0 !== tf ? tf : null,
+               comparisonValue: null !== (Ex = null === Kx || void 0 === Kx ? void 0 : Kx.p50) && void 0 !== Ex ? Ex : null,
```

#### 185. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1971` → after: `L1982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1982) · [Before (L1971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1971)

```diff
-           return null !== (If = ff.survivalPercents[tf]) && void 0 !== If ? If : cI
+           return null !== (Hx = xx.survivalPercents[Ex]) && void 0 !== Hx ? Hx : fH
```

#### 186. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1975` → after: `L1986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1986) · [Before (L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1975)

```diff
-           const tf = (0, nt.S)(ff.survivalPercents.map(((tf, If) => {
+           const Ex = (0, rE.P)(xx.survivalPercents.map(((Ex, Hx) => {
```

#### 187. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1978` → after: `L1989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1989) · [Before (L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1978)

```diff
-               nf = null !== (bf = null === (ef = ff.survivalPercents[If + 1]) || void 0 === ef ? void 0 : ef.p50) && void 0 !== bf ? bf : 0;
+               Bx = null !== (Kx = null === (rx = xx.survivalPercents[Hx + 1]) || void 0 === rx ? void 0 : rx.p50) && void 0 !== Kx ? Kx : 0;
```

#### 188. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L1982-L1984` → after: `L1993-L1995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1993-L1995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L1993-L1995) · [Before (L1982-L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L1982-L1984)

```diff
-             percentStayedSessions: JI(ff, nt.i),
-             percentLongSessions: JI(ff, nt.f),
-             medianMinute: null === tf ? null : (0, nt.h)(tf).medianMinute
+             percentStayedSessions: dH(xx, rE.k),
+             percentLongSessions: dH(xx, rE.h),
+             medianMinute: null === Ex ? null : (0, rE.j)(Ex).medianMinute
```

#### 189. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2160` → after: `L2171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2171) · [Before (L2160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2160)

```diff
-           return null !== (tf = kI.find((tf => tf.key === ff))) && void 0 !== tf ? tf : null
+           return null !== (Ex = RH.find((Ex => Ex.key === xx))) && void 0 !== Ex ? Ex : null
```

#### 190. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2165` → after: `L2176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2176) · [Before (L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2165)

```diff
-           return null !== (tf = BI.get(lI(ff))) && void 0 !== tf ? tf : null
+           return null !== (Ex = bH.get(AH(xx))) && void 0 !== Ex ? Ex : null
```

#### 191. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2178-L2179` → after: `L2189-L2190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2189-L2190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2189-L2190) · [Before (L2178-L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2178-L2179)

```diff
-         var PI = If(8533),
-           yI = If(847);
+         var gH = Hx(8785),
+           VH = Hx(854);
```

#### 192. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2188` → after: `L2199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2199) · [Before (L2188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2188)

```diff
-           return "all" === ff || null !== tf && Date.parse(`${tf}T00:00:00Z`) <= If
+           return "all" === xx || null !== Ex && Date.parse(`${Ex}T00:00:00Z`) <= Hx
```

#### 193. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2238` → after: `L2249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2249) · [Before (L2238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2238)

```diff
-           } = (0, Xf.B)();
+           } = (0, Zx.J)();
```

#### 194. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2251` → after: `L2262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2262) · [Before (L2251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2251)

```diff
-             children: [(0, Af.jsx)(rf.b, {
+             children: [(0, Dx.jsx)(ux.c, {
```

#### 195. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2272` → after: `L2283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2283) · [Before (L2272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2272)

```diff
-           } = (0, Xf.B)();
+           } = (0, Zx.J)();
```

#### 196. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2301` → after: `L2312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2312) · [Before (L2301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2301)

```diff
-             children: [(0, Af.jsx)(rf.b, {
+             children: [(0, Dx.jsx)(ux.c, {
```

#### 197. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2323` → after: `L2334-L2336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2334-L2336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2334-L2336) · [Before (L2323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2323)

```diff
-           return (0, Af.jsxs)("div", {
+           return (0, Dx.jsxs)(SE.b, {
+             level: 2,
+             surface: "card",
```

#### 198. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2335` → after: `L2348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2348) · [Before (L2335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2335)

```diff
-               }), void 0 === If && (0, Af.jsx)(rf.b, {
+               }), void 0 === Hx && (0, Dx.jsx)(ux.c, {
```

#### 199. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2342` → after: `L2355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2355) · [Before (L2342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2342)

```diff
-                   children: [ef, (0, Af.jsx)(Gf.b, {
+                   children: [rx, (0, Dx.jsx)(Mx.d, {
```

#### 200. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2367-L2368` → after: `L2380-L2381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2380-L2381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2380-L2381) · [Before (L2367-L2368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2367-L2368)

```diff
-           } = (0, Xf.B)(), Vf = ff => function(ff, tf, If) {
-             return "all" === tf ? ff : If("studio:titleWithDevice", {
+           } = (0, Zx.J)(), Xx = xx => function(xx, Ex, Hx) {
+             return "all" === Ex ? xx : Hx("studio:titleWithDevice", {
```

#### 201. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2375` → after: `L2388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2388) · [Before (L2375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2375)

```diff
-           } = (0, of.c)(), yf = (0, bf.useContext)(RI), [mf, hf] = (0, bf.useState)({
+           } = (0, jx.c)(), Ix = (0, Kx.useContext)(qH), [lx, yx] = (0, Kx.useState)({
```

#### 202. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2385` → after: `L2398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2398) · [Before (L2385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2385)

```diff
-             }), Nf.e.getGameStats(jf, lf.gameAnalyticsId, Yf).then((tf => {
+             }), kx.c.getGameStats(qx, bx.gameAnalyticsId, wx).then((Ex => {
```

#### 203. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2403` → after: `L2416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2416) · [Before (L2403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2403)

```diff
-             }), Nf.e.getGameCcu(jf, lf.gameAnalyticsId, Wf, Yf).then((tf => {
+             }), kx.c.getGameCcu(qx, bx.gameAnalyticsId, Lx, wx).then((Ex => {
```

#### 204. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2420` → after: `L2433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2433) · [Before (L2420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2420)

```diff
-               } = (0, of.c)(), [nf, Ef] = (0, bf.useState)("loading"), [af, df] = (0, bf.useState)(null), sf = jI(ff);
+               } = (0, jx.c)(), [Bx, ox] = (0, Kx.useState)("loading"), [fx, cx] = (0, Kx.useState)(null), Tx = XH(xx);
```

#### 205. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2424` → after: `L2437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2437) · [Before (L2424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2424)

```diff
-                 return Ef("loading"), df(null), (null === sf ? Nf.e.getCustomGameBaselineCcu(ef, tf, If).then(XI) : Nf.e.getGameCcu(ef, sf, tf, If).then(oI)).then((tf => {
+                 return ox("loading"), cx(null), (null === Tx ? kx.c.getCustomGameBaselineCcu(rx, Ex, Hx).then(PH) : kx.c.getGameCcu(rx, Tx, Ex, Hx).then(ZH)).then((Ex => {
```

#### 206. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2442-L2444` → after: `L2455-L2457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2455-L2457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2455-L2457) · [Before (L2442-L2444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2442-L2444)

```diff
-                 plays: wI((0, nt.O)(ff, "plays"), UI(tt, xf, "plays")),
-                 sessionsPerPlayer: wI((0, nt.O)(ff, "sessionsPerPlayer"), UI(tt, xf, "sessionsPerPlayer")),
-                 avgSessionMs: wI((0, nt.O)(ff, "avgSessionMs"), UI(tt, xf, "avgSessionMs"))
+                 plays: YH((0, rE.M)(xx, "plays"), SH(sx, ex, "plays")),
+                 sessionsPerPlayer: YH((0, rE.M)(xx, "sessionsPerPlayer"), SH(sx, ex, "sessionsPerPlayer")),
+                 avgSessionMs: YH((0, rE.M)(xx, "avgSessionMs"), SH(sx, ex, "avgSessionMs"))
```

#### 207. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2447-L2450` → after: `L2460-L2463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2460-L2463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2460-L2463) · [Before (L2447-L2450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2447-L2450)

```diff
-             bt = (0, bf.useMemo)((() => "loaded" !== Gf.status ? [] : wI((0, nt.L)(Gf.ccuStats.ccu, Gf.ccuStats), Ff.ccuPoints)), [Gf, Ff.ccuPoints]),
-             Lt = null !== (tf = null === Hf || void 0 === Hf ? void 0 : Hf.sessionDurationHistogram) && void 0 !== tf ? tf : null,
-             Et = (0, bf.useMemo)((() => Lt ? (0, nt.S)(Lt.sessionCounts, Lt.maxBucketMinute) : null), [Lt]),
-             dt = (0, bf.useMemo)((() => null === Et ? null : (0, nt.h)(Et)), [Et]),
+             EE = (0, Kx.useMemo)((() => "loaded" !== Mx.status ? [] : YH((0, rE.K)(Mx.ccuStats.ccu, Mx.ccuStats), zx.ccuPoints)), [Mx, zx.ccuPoints]),
+             KE = null !== (Ex = null === Nx || void 0 === Nx ? void 0 : Nx.sessionDurationHistogram) && void 0 !== Ex ? Ex : null,
+             vE = (0, Kx.useMemo)((() => KE ? (0, rE.P)(KE.sessionCounts, KE.maxBucketMinute) : null), [KE]),
+             BE = (0, Kx.useMemo)((() => null === vE ? null : (0, rE.j)(vE)), [vE]),
```

#### 208. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2452-L2453` → after: `L2465-L2466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2465-L2466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2465-L2466) · [Before (L2452-L2453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2452-L2453)

```diff
-             st = (0, bf.useMemo)((() => Hf ? (0, nt.H)(Hf.rankingWindow) : null), [Hf]),
-             Dt = (0, bf.useMemo)((() => Hf ? (0, nt.H)(Hf.previousRankingWindow) : null), [Hf]),
+             fE = (0, Kx.useMemo)((() => Nx ? (0, rE.I)(Nx.rankingWindow) : null), [Nx]),
+             cE = (0, Kx.useMemo)((() => Nx ? (0, rE.I)(Nx.previousRankingWindow) : null), [Nx]),
```

#### 209. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2464` → after: `L2477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2477) · [Before (L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2464)

```diff
-             Ct = null !== (If = null === Hf || void 0 === Hf ? void 0 : Hf.rankingWindow.days) && void 0 !== If ? If : MI,
+             ZE = null !== (Hx = null === Nx || void 0 === Nx ? void 0 : Nx.rankingWindow.days) && void 0 !== Hx ? Hx : mH,
```

#### 210. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2469` → after: `L2482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2482) · [Before (L2469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2469)

```diff
-               days: null !== (ef = null === Lt || void 0 === Lt ? void 0 : Lt.days) && void 0 !== ef ? ef : Ct
+               days: null !== (rx = null === KE || void 0 === KE ? void 0 : KE.days) && void 0 !== rx ? rx : ZE
```

#### 211. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2471-L2473` → after: `L2484-L2486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2484-L2486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2484-L2486) · [Before (L2471-L2473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2471-L2473)

```diff
-             Jt = null !== (Lf = null === Hf || void 0 === Hf ? void 0 : Hf.sessionsPerPlayerWindowDays) && void 0 !== Lf ? Lf : MI,
-             rt = null !== (nf = null === dt || void 0 === dt ? void 0 : dt.percentStayedSessions) && void 0 !== nf ? nf : null,
-             Tt = null !== (Ef = null === dt || void 0 === dt ? void 0 : dt.percentLongSessions) && void 0 !== Ef ? Ef : null,
+             SE = null !== (vx = null === Nx || void 0 === Nx ? void 0 : Nx.sessionsPerPlayerWindowDays) && void 0 !== vx ? vx : mH,
+             dE = null !== (Bx = null === BE || void 0 === BE ? void 0 : BE.percentStayedSessions) && void 0 !== Bx ? Bx : null,
+             GE = null !== (ox = null === BE || void 0 === BE ? void 0 : BE.percentLongSessions) && void 0 !== ox ? ox : null,
```

#### 212. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2477` → after: `L2490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2490) · [Before (L2477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2477)

```diff
-                 sessions: (0, af.D)(Et.totalSessions)
+                 sessions: (0, fx.L)(vE.totalSessions)
```

#### 213. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2480-L2481` → after: `L2493-L2494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2493-L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2493-L2494) · [Before (L2480-L2481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2480-L2481)

```diff
-             kt = null !== (sf = null === Hf || void 0 === Hf ? void 0 : Hf.platformDataStartDay) && void 0 !== sf ? sf : null,
-             Kt = null !== Hf && hI(Yf, kt, Date.parse(`${Hf.endDay}T00:00:00Z`) - (2 * Ct - 1) * Df.j),
+             aE = null !== (Tx = null === Nx || void 0 === Nx ? void 0 : Nx.platformDataStartDay) && void 0 !== Tx ? Tx : null,
+             RE = null !== Nx && lH(wx, aE, Date.parse(`${Nx.endDay}T00:00:00Z`) - (2 * ZE - 1) * px.j),
```

#### 214. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2485` → after: `L2498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2498) · [Before (L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2485)

```diff
-                 value: Kt ? (0, nt.y)(null !== (tf = null === st || void 0 === st ? void 0 : st[ff]) && void 0 !== tf ? tf : null, null !== (If = null === Dt || void 0 === Dt ? void 0 : Dt[ff]) && void 0 !== If ? If : null) : null,
+                 value: RE ? (0, rE.A)(null !== (Ex = null === fE || void 0 === fE ? void 0 : fE[xx]) && void 0 !== Ex ? Ex : null, null !== (Hx = null === cE || void 0 === cE ? void 0 : cE[xx]) && void 0 !== Hx ? Hx : null) : null,
```

#### 215. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2489-L2490` → after: `L2502-L2503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2502-L2503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2502-L2503) · [Before (L2489-L2490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2489-L2490)

```diff
-             Bt = null !== (zf = null === (uf = It.plays[0]) || void 0 === uf ? void 0 : uf.dateMs) && void 0 !== zf ? zf : null,
-             Qt = null === kt || null === Bt || hI(Yf, kt, Bt) ? null : vI(Date.parse(`${kt}T00:00:00Z`), Sf),
+             AE = null !== (hx = null === (Px = xE.plays[0]) || void 0 === Px ? void 0 : Px.dateMs) && void 0 !== hx ? hx : null,
+             bE = null === aE || null === AE || lH(wx, aE, AE) ? null : yH(Date.parse(`${aE}T00:00:00Z`), Fx),
```

#### 216. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2498` → after: `L2511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2511) · [Before (L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2498)

```diff
-             At = "all" === Yf ? lf.ranks : null !== (Cf = lf.ranksByPlatform[Yf]) && void 0 !== Cf ? Cf : null,
+             nE = "all" === wx ? bx.ranks : null !== (Yx = bx.ranksByPlatform[wx]) && void 0 !== Yx ? Yx : null,
```

#### 217. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2511` → after: `L2524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2524) · [Before (L2511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2511)

```diff
-                 change: (0, nt.y)(ff, tf.p50)
+                 change: (0, rE.A)(xx, Ex.p50)
```

#### 218. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2516` → after: `L2529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2529) · [Before (L2516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2516)

```diff
-               return Pt(null !== (If = null === st || void 0 === st ? void 0 : st[ff]) && void 0 !== If ? If : null, null !== (bf = null === tt || void 0 === tt ? void 0 : tt.ranking[ff]) && void 0 !== bf ? bf : null, tf)
+               return qE(null !== (Hx = null === fE || void 0 === fE ? void 0 : fE[xx]) && void 0 !== Hx ? Hx : null, null !== (Kx = null === sx || void 0 === sx ? void 0 : sx.ranking[xx]) && void 0 !== Kx ? Kx : null, Ex)
```

#### 219. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2540` → after: `L2553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2553) · [Before (L2540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2540)

```diff
-                     formatValue: nt.k,
+                     formatValue: rE.o,
```

#### 220. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2544` → after: `L2557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2557) · [Before (L2544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2544)

```diff
-                     headerActions: Pf.map((ff => (0, Af.jsx)(Jf.db, {
+                     headerActions: Vx.map((xx => (0, Dx.jsx)(Gx.ab, {
```

#### 221. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2580` → after: `L2593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2593) · [Before (L2580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2580)

```diff
-                           return "bloxd" === ff ? tf("studio:rankCategoryAllGames") : "playerSchematic" === ff ? tf("studio:rankCategoryCustomGames") : (0, df.pb)(ff)
+                           return "bloxd" === xx ? Ex("studio:rankCategoryAllGames") : "playerSchematic" === xx ? Ex("studio:rankCategoryCustomGames") : (0, cx.gb)(xx)
```

#### 222. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2582` → after: `L2595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2595) · [Before (L2582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2582)

```diff
-                         ef = null === If ? void 0 : PI.d[If];
+                         rx = null === Hx ? void 0 : gH.b[Hx];
```

#### 223. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2586` → after: `L2599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2599) · [Before (L2586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2586)

```diff
-                         className: void 0 !== ef ? `StudioMetricCardTopRank StudioMetricCardTopRank${If}` : void 0,
+                         className: void 0 !== rx ? `StudioMetricCardTopRank StudioMetricCardTopRank${Hx}` : void 0,
```

#### 224. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2588` → after: `L2601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2601) · [Before (L2588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2588)

```diff
-                         value: null !== If ? `#${(0,af.D)(If)}` : Sf("studio:unranked"),
+                         value: null !== Hx ? `#${(0,fx.L)(Hx)}` : Fx("studio:unranked"),
```

#### 225. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2607` → after: `L2620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2620) · [Before (L2607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2607)

```diff
-                     value: st && null !== st.avgDailyPlays ? (0, af.D)(Math.round(st.avgDailyPlays)) : "-",
+                     value: fE && null !== fE.avgDailyPlays ? (0, fx.L)(Math.round(fE.avgDailyPlays)) : "-",
```

#### 226. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2612` → after: `L2625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2625) · [Before (L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2612)

```diff
-                     comparison: yt("avgDailyPlays", (ff => (0, af.D)(Math.round(ff)))),
+                     comparison: gE("avgDailyPlays", (xx => (0, fx.L)(Math.round(xx)))),
```

#### 227. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2641` → after: `L2654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2654) · [Before (L2641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2641)

```diff
-                   children: GI.map((ff => (0, Af.jsx)(Jf.db, {
+                   children: kH.map((xx => (0, Dx.jsx)(Gx.ab, {
```

#### 228. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2657` → after: `L2670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2670) · [Before (L2657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2657)

```diff
-                   children: [(0, Af.jsx)(rf.b, {
+                   children: [(0, Dx.jsx)(ux.c, {
```

#### 229. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2661` → after: `L2674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2674) · [Before (L2661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2661)

```diff
-                   }), (0, Af.jsx)(Jf.i, {
+                   }), (0, Dx.jsx)(Gx.f, {
```

#### 230. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2677` → after: `L2690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2690) · [Before (L2677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2677)

```diff
-                     formatValue: af.D,
+                     formatValue: fx.L,
```

#### 231. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2725` → after: `L2738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2738) · [Before (L2725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2725)

```diff
-                       minutes: nt.i
+                       minutes: rE.k
```

#### 232. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2727` → after: `L2740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2740) · [Before (L2727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2727)

```diff
-                     value: null === rt ? "-" : (0, nt.r)(rt),
+                     value: null === dE ? "-" : (0, rE.q)(dE),
```

#### 233. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2729` → after: `L2742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2742) · [Before (L2729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2729)

```diff
-                       minutes: nt.i,
+                       minutes: rE.k,
```

#### 234. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2732` → after: `L2745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2745) · [Before (L2732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2732)

```diff
-                     comparison: Pt(rt, null !== (wf = null === ct || void 0 === ct ? void 0 : ct.percentStayedSessions) && void 0 !== wf ? wf : null, nt.r),
+                     comparison: qE(dE, null !== (Sx = null === oE || void 0 === oE ? void 0 : oE.percentStayedSessions) && void 0 !== Sx ? Sx : null, rE.q),
```

#### 235. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2737` → after: `L2750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2750) · [Before (L2737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2737)

```diff
-                     value: null === dt ? "-" : (0, nt.v)(dt.medianMinute, null !== (Uf = null === Et || void 0 === Et ? void 0 : Et.maxBucketMinute) && void 0 !== Uf ? Uf : 0),
+                     value: null === BE ? "-" : (0, rE.w)(BE.medianMinute, null !== (dx = null === vE || void 0 === vE ? void 0 : vE.maxBucketMinute) && void 0 !== dx ? dx : 0),
```

#### 236. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2741` → after: `L2754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L2754) · [Before (L2741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L2741)

```diff
-                     comparison: Pt(null !== (Tf = null === dt || void 0 === dt ? void 0 : dt.medianMinute) && void 0 !== Tf ? Tf : null, dI(null !== (Of = null === ct || void 0 === ct ? void 0 : ct.medianMinute) && void 0 !== Of ? Of : null), (ff => {
+                     comparison: qE(null !== (ax = null === BE || void 0 === BE ? void 0 : BE.medianMinute) && void 0 !== ax ? ax : null, oH(null !== (Rx = null === oE || void 0 === oE ? void 0 : oE.medianMinute) && void 0 !== Rx ? Rx : null), (xx => {
```
