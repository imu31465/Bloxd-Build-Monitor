# Changed — Bundle Modifications Report (Part 113 / 168)

- **Updated at**: `2026-12-01T10:41 JST`
- **Part**: `113 / 168` (**428** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 112](part-112.md) · [Part 114 →](part-114.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/91.js` (qj933q.ae719458 → 2goem.1258214c · continued)

- **File**: `bundles/bloxd.io/chunks/js/91.js` (5114 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619)

#### 4760. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37397-L37400` → after: `L37950-L37953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R37950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L37950-L37953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L37950-L37953) · [Before (L37397-L37400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37397-L37400)

```diff
-         if (!Array.isArray(Hs) || 0 === Hs.length || Hs.length > 16) throw new Fs(`${fs}.blend.clips must list 1-16 clips`);
-         const as = Hs.map(((ss, Qs) => this.compileBlendChild(ss, `${fs}.blend.clips[${Qs}]`)));
-         for (let vs = 1; vs < as.length; vs++)
-           if (as[vs].at <= as[vs - 1].at) throw new Fs(`${fs}.blend.clips must be in increasing "at" order`);
+         if (!Array.isArray(ox) || 0 === ox.length || ox.length > 16) throw new tx(`${Ox}.blend.clips must list 1-16 clips`);
+         const ix = ox.map(((xx, Hx) => this.compileBlendChild(xx, `${Ox}.blend.clips[${Hx}]`)));
+         for (let Sx = 1; Sx < ix.length; Sx++)
+           if (ix[Sx].at <= ix[Sx - 1].at) throw new tx(`${Ox}.blend.clips must be in increasing "at" order`);
```

#### 4761. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37403-L37404` → after: `L37956-L37957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R37956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L37956-L37957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L37956-L37957) · [Before (L37403-L37404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37403-L37404)

```diff
-           children: Ks(as),
-           blendInput: this.input(ls.input, `${fs}.blend.input`),
+           children: cx(ix),
+           blendInput: this.input(Jx.input, `${Ox}.blend.input`),
```

#### 4762. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37415-L37416` → after: `L37968-L37969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R37968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L37968-L37969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L37968-L37969) · [Before (L37415-L37416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37415-L37416)

```diff
-         if (Array.isArray(ss) && (ss.length < 2 || ss.length > 3)) throw new Fs(`${Qs} must be [clip, at] or [clip, at, stride]`);
-         if (As(fs, ["clip", "at", "stride"], Qs), "number" !== typeof fs.at) throw new Fs(`${Qs}.at must be a number`);
+         if (Array.isArray(xx) && (xx.length < 2 || xx.length > 3)) throw new tx(`${Hx} must be [clip, at] or [clip, at, stride]`);
+         if (jx(Ox, ["clip", "at", "stride"], Hx), "number" !== typeof Ox.at) throw new tx(`${Hx}.at must be a number`);
```

#### 4763. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37418-L37420` → after: `L37971-L37973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R37971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L37971-L37973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L37971-L37973) · [Before (L37418-L37420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37418-L37420)

```diff
-           clip: this.clip(fs.clip, `${Qs}.clip`),
-           at: Bs(fs.at, 0, -1e6, cs, `${Qs}.at`),
-           strideBlocks: Us(fs.stride, `${Qs}.stride`)
+           clip: this.clip(Ox.clip, `${Hx}.clip`),
+           at: Xx(Ox.at, 0, -1e6, Px, `${Hx}.at`),
+           strideBlocks: Dx(Ox.stride, `${Hx}.stride`)
```

#### 4764. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37429-L37430` → after: `L37982-L37983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R37982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L37982-L37983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L37982-L37983) · [Before (L37429-L37430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37429-L37430)

```diff
-           const ss = `actions.${ws}`;
-           if (!Cs.test(ws)) throw new Fs(`${ss}: action names must be identifiers`);
+           const xx = `actions.${Kx}`;
+           if (!Wx.test(Kx)) throw new tx(`${xx}: action names must be identifiers`);
```

#### 4765. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37433-L37434` → after: `L37986-L37987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R37986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L37986-L37987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L37986-L37987) · [Before (L37433-L37434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37433-L37434)

```diff
-           const Ds = this.clip(fs.clip, `${ss}.clip`);
-           if (Ks.k.has(ws) && Ds.clip.loop !== es.i.Once) throw new Fs(`${ss}: the game plays this action, so its clip must end (not loop or hold on its last frame)`);
+           const hx = this.clip(Ox.clip, `${xx}.clip`);
+           if (cx.h.has(Kx) && hx.clip.loop !== fx.i.Once) throw new tx(`${xx}: the game plays this action, so its clip must end (not loop or hold on its last frame)`);
```

#### 4766. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37438-L37441` → after: `L37991-L37994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R37991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L37991-L37994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L37991-L37994) · [Before (L37438-L37441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37438-L37441)

```diff
-             mode: void 0 === fs.mode ? Ks.h.Override : Hs(fs.mode, `${ss}.mode`),
-             bones: as(fs.bones, `${ss}.bones`),
-             fadeInSeconds: Bs(fs.fadeIn, .1, 0, 10, `${ss}.fadeIn`),
-             fadeOutSeconds: Bs(fs.fadeOut, .1, 0, 10, `${ss}.fadeOut`)
+             mode: void 0 === Ox.mode ? cx.f.Override : ox(Ox.mode, `${xx}.mode`),
+             bones: ix(Ox.bones, `${xx}.bones`),
+             fadeInSeconds: Xx(Ox.fadeIn, .1, 0, 10, `${xx}.fadeIn`),
+             fadeOutSeconds: Xx(Ox.fadeOut, .1, 0, 10, `${xx}.fadeOut`)
```

#### 4767. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37447-L37450` → after: `L38000-L38003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38000-L38003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38000-L38003) · [Before (L37447-L37450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37447-L37450)

```diff
-         if ("string" !== typeof ss || 0 === ss.length) throw new Fs(`${Qs} must name a clip`);
-         const fs = (0, Ms.j)(this.options.pools, ss);
-         if ("ambiguous" === fs) throw new Fs(`${Qs}: several clips are called "${ss}"; use the full animation name`);
-         if ("noClip" === fs) throw new Fs(`${Qs}: no clip named "${ss}"`);
+         if ("string" !== typeof xx || 0 === xx.length) throw new tx(`${Hx} must name a clip`);
+         const Ox = (0, Nx.k)(this.options.pools, xx);
+         if ("ambiguous" === Ox) throw new tx(`${Hx}: several clips are called "${xx}"; use the full animation name`);
+         if ("noClip" === Ox) throw new tx(`${Hx}: no clip named "${xx}"`);
```

#### 4768. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37455` → after: `L38008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38008) · [Before (L37455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37455)

```diff
-         if (void 0 === fs) throw new Fs(`${Qs} must be one of ${[...ns.d.keys()].join(", ")}`);
+         if (void 0 === Ox) throw new tx(`${Hx} must be one of ${[...Tx.d.keys()].join(", ")}`);
```

#### 4769. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37460` → after: `L38013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38013) · [Before (L37460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37460)

```diff
-         if (void 0 === fs) throw new Fs(`${Qs} must name an engine input or one of the binding's inputs`);
+         if (void 0 === Ox) throw new tx(`${Hx} must name an engine input or one of the binding's inputs`);
```

#### 4770. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37474` → after: `L38027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38027) · [Before (L37474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37474)

```diff
-     var ds = fs(39597);
+     var Gx = Ox(39949);
```

#### 4771. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37481` → after: `L38034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38034) · [Before (L37481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37481)

```diff
-       qs = new Set([...Ts.k, ...ws.o, xs]),
+       lx = new Set([...rx.j, ...Kx.w, nx]),
```

#### 4772. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37485` → after: `L38038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38038) · [Before (L37485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37485)

```diff
-       Es = new Set(Ds.c),
+       Rx = new Set(hx.e),
```

#### 4773. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37494` → after: `L38047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38047) · [Before (L37494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37494)

```diff
-       return gs(ss) ? Vs : qs
+       return Lx(xx) ? Ex : lx
```

#### 4774. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37500` → after: `L38053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38053) · [Before (L37500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37500)

```diff
-         Ts = fs ? Ys : zs,
+         rx = Ox ? qx : Ux,
```

#### 4775. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37504` → after: `L38057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38057) · [Before (L37504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37504)

```diff
-             severity: es.e.Error,
+             severity: fx.c.Error,
```

#### 4776. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37512` → after: `L38065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38065) · [Before (L37512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37512)

```diff
-       if (!fs && (Ks.length > ts || ls > rs)) return Ds("animations", `${Ks.length} files and ${ls} characters, over the ${ts} file or ${rs} character limit`), {
+       if (!Ox && (cx.length > bx || Jx > Mx)) return hx("animations", `${cx.length} files and ${Jx} characters, over the ${bx} file or ${Mx} character limit`), {
```

#### 4777. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37532` → after: `L38085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38085) · [Before (L37532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37532)

```diff
-           void 0 !== ss && (Us.has(ss) ? Ds(As, `${ss} already has a clip file, ${Us.get(ss).name}`) : Us.set(ss, {
+           void 0 !== xx && (Dx.has(xx) ? hx(jx, `${xx} already has a clip file, ${Dx.get(xx).name}`) : Dx.set(xx, {
```

#### 4778. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37538` → after: `L38091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38091) · [Before (L37538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37538)

```diff
-           null === ss ? Ds(As, 'has no target: set "target" to the mob or vehicle it animates') : ps.has(ss) && !fs ? Ds(As, `packs can't animate ${ss}`) : Ts.has(ss) ? vs.has(ss) ? Ds(As, `${ss} already has a binding, in ${vs.get(ss).name}`) : vs.set(ss, {
+           null === xx ? hx(jx, 'has no target: set "target" to the mob or vehicle it animates') : sx.has(xx) && !Ox ? hx(jx, `packs can't animate ${xx}`) : rx.has(xx) ? Sx.has(xx) ? hx(jx, `${xx} already has a binding, in ${Sx.get(xx).name}`) : Sx.set(xx, {
```

#### 4779. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37541` → after: `L38094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38094) · [Before (L37541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37541)

```diff
-           }) : Ds(As, `${ss} isn't a mob or vehicle packs can animate`)
+           }) : hx(jx, `${xx} isn't a mob or vehicle packs can animate`)
```

#### 4780. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37544` → after: `L38097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38097) · [Before (L37544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37544)

```diff
-       const as = new Set([...Us.values()].map((ss => {
+       const ix = new Set([...Dx.values()].map((xx => {
```

#### 4781. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37550` → after: `L38103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38103) · [Before (L37550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37550)

```diff
-         Bs = new Ms.d(Fs, (ss => as.has(ss)));
+         Xx = new Nx.d(tx, (xx => ix.has(xx)));
```

#### 4782. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37595` → after: `L38148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38148) · [Before (L37595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37595)

```diff
-         diagnostics: [Ss(ws.file, `${fs} has no built-in animation to play these clips: add a binding for it`)]
+         diagnostics: [kx(Kx.file, `${Ox} has no built-in animation to play these clips: add a binding for it`)]
```

#### 4783. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37597` → after: `L38150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38150) · [Before (L37597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37597)

```diff
-       const ls = ks(Ks.text, `${ws.file} in the built-in ${fs} animation`, {
+       const Jx = Yx(cx.text, `${Kx.file} in the built-in ${Ox} animation`, {
```

#### 4784. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37602` → after: `L38155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38155) · [Before (L37602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37602)

```diff
-       const Fs = [...(0, ds.e)(ls.binding)];
+       const tx = [...(0, Gx.f)(Jx.binding)];
```

#### 4785. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37613` → after: `L38166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38166) · [Before (L37613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37613)

```diff
-           return (0, Ms.f)(Qs.id)
+           return (0, Nx.g)(Hx.id)
```

#### 4786. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37617` → after: `L38170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38170) · [Before (L37617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37617)

```diff
-           diagnostics: [...ls.diagnostics, Ss(ws.file, `none of its clips replaces one the ${fs} plays (${[...ss].join(", ")}): they play only by name`)]
+           diagnostics: [...Jx.diagnostics, kx(Kx.file, `none of its clips replaces one the ${Ox} plays (${[...xx].join(", ")}): they play only by name`)]
```

#### 4787. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37625` → after: `L38178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38178) · [Before (L37625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37625)

```diff
-         severity: es.e.Warning,
+         severity: fx.c.Warning,
```

#### 4788. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37631` → after: `L38184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38184) · [Before (L37631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37631)

```diff
-   39597: (ss, Qs, fs) => {
+   39949: (xx, Hx, Ox) => {
```

#### 4789. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37634-L37635` → after: `L38187-L38188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38187-L38188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38187-L38188) · [Before (L37634-L37635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37634-L37635)

```diff
-       e: () => Ks,
-       h: () => Ds
+       f: () => cx,
+       i: () => hx
```

#### 4790. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37637` → after: `L38190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38190) · [Before (L37637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37637)

```diff
-     var Ts = fs(39568);
+     var rx = Ox(39923);
```

#### 4791. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37642` → after: `L38195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38195) · [Before (L37642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37642)

```diff
-           return this.mask(ss.bones, `layer "${ss.name}"`)
+           return this.mask(xx.bones, `layer "${xx.name}"`)
```

#### 4792. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37645` → after: `L38198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38198) · [Before (L37645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37645)

```diff
-         for (const Ts of ss.actions.values()) this.boneIndices(Ts.clip.clip), fs.set(Ts.name, this.mask(Ts.bones, `action "${Ts.name}"`));
+         for (const rx of xx.actions.values()) this.boneIndices(rx.clip.clip), Ox.set(rx.name, this.mask(rx.bones, `action "${rx.name}"`));
```

#### 4793. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37660` → after: `L38213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38213) · [Before (L37660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37660)

```diff
-           this.animatesRig ||= ss.bones.some((ss => this.rig.namesBone(ss.name))), fs.length > 0 && this.warn(`${ss.id} animates bones ${this.rig.id} does not have: ${fs.map((ss=>ss.name)).join(", ")}`), this.boneIndicesByClip.set(ss, Qs)
+           this.animatesRig ||= xx.bones.some((xx => this.rig.namesBone(xx.name))), Ox.length > 0 && this.warn(`${xx.id} animates bones ${this.rig.id} does not have: ${Ox.map((xx=>xx.name)).join(", ")}`), this.boneIndicesByClip.set(xx, Hx)
```

#### 4794. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37669` → after: `L38222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38222) · [Before (L37669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37669)

```diff
-           ss < 0 ? (this.missing.add(Ts), this.warn(`${Qs} masks bone ${Ts}, which ${this.rig.id} does not have`)) : fs[ss] = 1
+           xx < 0 ? (this.missing.add(rx), this.warn(`${Hx} masks bone ${rx}, which ${this.rig.id} does not have`)) : Ox[xx] = 1
```

#### 4795. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37675` → after: `L38228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38228) · [Before (L37675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37675)

```diff
-           severity: Ts.e.Warning,
+           severity: rx.c.Warning,
```

#### 4796. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37708` → after: `L38261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38261) · [Before (L37708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37708)

```diff
-         for (const ss of null !== (Qs = null === fs || void 0 === fs ? void 0 : fs.children) && void 0 !== Qs ? Qs : []) {
+         for (const xx of null !== (Hx = null === Ox || void 0 === Ox ? void 0 : Ox.children) && void 0 !== Hx ? Hx : []) {
```

#### 4797. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37714` → after: `L38267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38267) · [Before (L37714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37714)

```diff
-   39560: (ss, Qs, fs) => {
+   39914: (xx, Hx, Ox) => {
```

#### 4798. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37716` → after: `L38269-L38270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38269-L38270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38269-L38270) · [Before (L37716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37716)

```diff
-       d: () => Bs,
+       b: () => Xx,
+       e: () => Ix,
```

#### 4799. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37719` → after: `L38273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38273) · [Before (L37719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37719)

```diff
-       n: () => Cs,
+       m: () => fx,
```

#### 4800. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37721-L37722` → after: `L38275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38275) · [Before (L37721-L37722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37721-L37722)

```diff
-       q: () => Ms,
-       r: () => ys
+       s: () => Ax
```

#### 4801. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37724-L37725` → after: `L38277-L38278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38277-L38278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38277-L38278) · [Before (L37724-L37725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37724-L37725)

```diff
-     var Ts = fs(39568),
-       ws = fs(39572);
+     var rx = Ox(39923),
+       Kx = Ox(39925);
```

#### 4802. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37731` → after: `L38284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38284) · [Before (L37731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37731)

```diff
-       return "" === ss || "0" === ss || ss.length > ws.d ? ss : Ds.test(ss) ? (-parseFloat(ss)).toString() : function(ss, Qs) {
+       return "" === xx || "0" === xx || xx.length > Kx.c ? xx : hx.test(xx) ? (-parseFloat(xx)).toString() : function(xx, Hx) {
```

#### 4803. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37752` → after: `L38305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38305) · [Before (L37752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37752)

```diff
-         if (-1 === Ts) return ss.includes("=") ? `${ss};${Qs("")}` : Qs(ss);
+         if (-1 === rx) return xx.includes("=") ? `${xx};${Hx("")}` : Hx(xx);
```

#### 4804. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37755` → after: `L38308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38308) · [Before (L37755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37755)

```diff
-         return Ds.includes("=") ? `${ss};${Qs("")}` : `${ws};${Qs(Ds)}`
+         return hx.includes("=") ? `${xx};${Hx("")}` : `${Kx};${Hx(hx)}`
```

#### 4805. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37786` → after: `L38339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38339) · [Before (L37786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37786)

```diff
-       if (Qs >= ss.length || as(ss[Qs])) return -1;
+       if (Hx >= xx.length || ix(xx[Hx])) return -1;
```

#### 4806. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37789` → after: `L38342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38342) · [Before (L37789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37789)

```diff
-         if (as(ss[fs])) return -1
+         if (ix(xx[Ox])) return -1
```

#### 4807. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37796` → after: `L38349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38349) · [Before (L37796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37796)

```diff
-         if (as(ss[fs])) return fs;
+         if (ix(xx[Ox])) return Ox;
```

#### 4808. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37800` → after: `L38353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38353) · [Before (L37800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37800)

```diff
-     function as(ss) {
+     function ix(xx) {
```

#### 4809. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37809` → after: `L38362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38362) · [Before (L37809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37809)

```diff
-       if (!(fs >= 0 && fs <= Os)) throw new Bs(`${Qs}: keyframe time "${ss}" must be a number of seconds from 0 to ${Os}`);
+       if (!(Ox >= 0 && Ox <= Ix)) throw new Xx(`${Hx}: keyframe time "${xx}" must be a number of seconds from 0 to ${Ix}`);
```

#### 4810. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37817` → after: `L38370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38370) · [Before (L37817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37817)

```diff
-       throw new Bs(`${Qs}: lerp_mode ${JSON.stringify(fs)} is not supported (linear or catmullrom)`)
+       throw new Xx(`${Hx}: lerp_mode ${JSON.stringify(Ox)} is not supported (linear or catmullrom)`)
```

#### 4811. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37827` → after: `L38380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38380) · [Before (L37827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37827)

```diff
-         if (ws && !Ks && Ds.push(ns(ws, Qs, fs)), 0 === Ds.length) throw new Bs(`${fs}: a keyframe needs "post" and optionally "pre"`);
+         if (Kx && !cx && hx.push(Tx(Kx, Hx, Ox)), 0 === hx.length) throw new Xx(`${Ox}: a keyframe needs "post" and optionally "pre"`);
```

#### 4812. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37837` → after: `L38390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38390) · [Before (L37837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37837)

```diff
-           case Ts.h.Position:
+           case rx.f.Position:
```

#### 4813. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37839` → after: `L38392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38392) · [Before (L37839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37839)

```diff
-           case Ts.h.Rotation:
+           case rx.f.Rotation:
```

#### 4814. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37841` → after: `L38394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38394) · [Before (L37841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37841)

```diff
-           case Ts.h.Scale:
+           case rx.f.Scale:
```

#### 4815. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37846` → after: `L38399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38399) · [Before (L37846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37846)

```diff
-           if ("number" !== typeof fs && "string" !== typeof fs) throw new Bs(`${Qs}: vector elements must be numbers or Molang strings`);
+           if ("number" !== typeof Ox && "string" !== typeof Ox) throw new Xx(`${Hx}: vector elements must be numbers or Molang strings`);
```

#### 4816. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37851` → after: `L38404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38404) · [Before (L37851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37851)

```diff
-         if (3 !== ss.length) throw new Bs(`${Qs}: vectors must have 1 or 3 elements`);
+         if (3 !== xx.length) throw new Xx(`${Hx}: vectors must have 1 or 3 elements`);
```

#### 4817. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37854` → after: `L38407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38407) · [Before (L37854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37854)

```diff
-       throw new Bs(`${fs}: values must be numbers, Molang strings or [x, y, z]`)
+       throw new Xx(`${Ox}: values must be numbers, Molang strings or [x, y, z]`)
```

#### 4818. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37858` → after: `L38411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38411) · [Before (L37858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37858)

```diff
-       return "number" === typeof ss ? 0 === ss ? 0 : -ss : Fs(ss)
+       return "number" === typeof xx ? 0 === xx ? 0 : -xx : tx(xx)
```

#### 4819. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37879` → after: `L38432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38432) · [Before (L37879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37879)

```diff
-   39545: (ss, Qs, fs) => {
+   39896: (xx, Hx, Ox) => {
```

#### 4820. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37881` → after: `L38434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38434) · [Before (L37881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37881)

```diff
-       c: () => sf
+       b: () => yH
```

#### 4821. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37892` → after: `L38445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38445) · [Before (L37892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37892)

```diff
-       as = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Capitano Explovissimo","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12},"armsFree":{"from … [truncated]
+       ix = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Capitano Explovissimo","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12},"armsFree":{"from … [truncated]
```

#### 4822. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37979` → after: `L38532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38532) · [Before (L37979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37979)

```diff
-     var PQ = fs(39552);
+     var gH = Ox(39903);
```

#### 4823. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L37990` → after: `L38543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38543) · [Before (L37990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L37990)

```diff
-       "Capitano Explovissimo.binding.json": JSON.stringify(as),
+       "Capitano Explovissimo.binding.json": JSON.stringify(ix),
```

#### 4824. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38081` → after: `L38634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38634) · [Before (L38081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38081)

```diff
-       return SQ ??= (0, PQ.u)(oQ, "builtIn"), SQ
+       return kH ??= (0, gH.v)(CH, "builtIn"), kH
```

#### 4825. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38084` → after: `L38637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38637) · [Before (L38084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38084)

```diff
-   39572: (ss, Qs, fs) => {
+   39925: (xx, Hx, Ox) => {
```

#### 4826. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38160-L38162` → after: `L38714-L38715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38714-L38715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38714-L38715) · [Before (L38160-L38162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38160-L38162)

```diff
-       h: () => qs,
-       i: () => bs,
-       l: () => Es
+       g: () => Vx,
+       j: () => Rx
```

#### 4827. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38164` → after: `L38717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38717) · [Before (L38164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38164)

```diff
-     var ws = fs(39101);
+     var Kx = Ox(39482);
```

#### 4828. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38191` → after: `L38744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38744) · [Before (L38191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38191)

```diff
-         in_out_quad: ss => ss < .5 ? 2 * ss * ss : (4 - 2 * ss) * ss - 1,
+         in_out_quad: xx => xx < .5 ? 2 * xx * xx : (4 - 2 * xx) * xx - 1,
```

#### 4829. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38194` → after: `L38747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38747) · [Before (L38194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38194)

```diff
-         in_out_cubic: ss => ss < .5 ? 4 * ss * ss * ss : (ss - 1) * (2 * ss - 2) * (2 * ss - 2) + 1,
+         in_out_cubic: xx => xx < .5 ? 4 * xx * xx * xx : (xx - 1) * (2 * xx - 2) * (2 * xx - 2) + 1,
```

#### 4830. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38197` → after: `L38750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38750) · [Before (L38197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38197)

```diff
-         in_out_quart: ss => ss < .5 ? 8 * ss * ss * ss * ss : 1 - 8 * (ss - 1) * (ss - 1) * (ss - 1) * (ss - 1),
+         in_out_quart: xx => xx < .5 ? 8 * xx * xx * xx * xx : 1 - 8 * (xx - 1) * (xx - 1) * (xx - 1) * (xx - 1),
```

#### 4831. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38200` → after: `L38753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38753) · [Before (L38200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38200)

```diff
-         in_out_quint: ss => ss < .5 ? 16 * ss * ss * ss * ss * ss : 1 + 16 * (ss - 1) * (ss - 1) * (ss - 1) * (ss - 1) * (ss - 1),
+         in_out_quint: xx => xx < .5 ? 16 * xx * xx * xx * xx * xx : 1 + 16 * (xx - 1) * (xx - 1) * (xx - 1) * (xx - 1) * (xx - 1),
```

#### 4832. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38203` → after: `L38756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38756) · [Before (L38203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38203)

```diff
-         in_out_expo: ss => 0 === ss || 1 === ss ? ss : 2 * ss < 1 ? .5 * 2 ** (10 * (2 * ss - 1)) : .5 * (2 - 2 ** (-10 * (2 * ss - 1))),
+         in_out_expo: xx => 0 === xx || 1 === xx ? xx : 2 * xx < 1 ? .5 * 2 ** (10 * (2 * xx - 1)) : .5 * (2 - 2 ** (-10 * (2 * xx - 1))),
```

#### 4833. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38220-L38221` → after: `L38773-L38774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38773-L38774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38773-L38774) · [Before (L38220-L38221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38220-L38221)

```diff
-         in_elastic: ss => 0 === ss || 1 === ss ? ss : -(2 ** (10 * (ss - 1))) * Fs(ss - 1, .7),
-         out_elastic: ss => 0 === ss || 1 === ss ? ss : 2 ** (2 * ss * -10) * Fs(2 * ss, .7) + 1,
+         in_elastic: xx => 0 === xx || 1 === xx ? xx : -(2 ** (10 * (xx - 1))) * tx(xx - 1, .7),
+         out_elastic: xx => 0 === xx || 1 === xx ? xx : 2 ** (2 * xx * -10) * tx(2 * xx, .7) + 1,
```

#### 4834. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38233` → after: `L38786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38786) · [Before (L38233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38233)

```diff
-       as = ss => ({
+       ix = xx => ({
```

#### 4835. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38243` → after: `L38796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38796) · [Before (L38243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38243)

```diff
-         apply: Qs => ss(Qs * ws.e)
+         apply: Hx => xx(Hx * Kx.d)
```

#### 4836. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38251` → after: `L38804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38804) · [Before (L38251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38251)

```diff
-         apply: Qs => ss(Qs) / ws.e
+         apply: Hx => xx(Hx) / Kx.d
```

#### 4837. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38260` → after: `L38813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38813) · [Before (L38260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38260)

```diff
-         ["atan2", as(((ss, Qs) => Math.atan2(ss, Qs) / ws.e))],
+         ["atan2", ix(((xx, Hx) => Math.atan2(xx, Hx) / Kx.d))],
```

#### 4838. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38263-L38264` → after: `L38816-L38817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38816-L38817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38816-L38817) · [Before (L38263-L38264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38263-L38264)

```diff
-           const Ts = ss > fs ? fs : ss;
-           return Ts < Qs ? Qs : Ts
+           const rx = xx > Ox ? Ox : xx;
+           return rx < Hx ? Hx : rx
```

#### 4839. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38275-L38278` → after: `L38828-L38831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38828-L38831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38828-L38831) · [Before (L38275-L38278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38275-L38278)

```diff
-         ["min", as(Math.min)],
-         ["max", as(Math.max)],
-         ["mod", as(((ss, Qs) => ss % Qs))],
-         ["pow", As(as(Math.pow), 2)],
+         ["min", ix(Math.min)],
+         ["max", ix(Math.max)],
+         ["mod", ix(((xx, Hx) => xx % Hx))],
+         ["pow", jx(ix(Math.pow), 2)],
```

#### 4840. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38287` → after: `L38840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38840) · [Before (L38287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38287)

```diff
-         ["copy_sign", as(((ss, Qs) => Math.abs(ss) * Math.sign(Qs)))],
+         ["copy_sign", ix(((xx, Hx) => Math.abs(xx) * Math.sign(Hx)))],
```

#### 4841. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38293` → after: `L38846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38846) · [Before (L38293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38293)

```diff
-           return [`ease_${Qs}`, Qs.includes("elastic") || Qs.includes("bounce") ? As(Ts, 2) : Ts]
+           return [`ease_${Hx}`, Hx.includes("elastic") || Hx.includes("bounce") ? jx(rx, 2) : rx]
```

#### 4842. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38388` → after: `L38941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38941) · [Before (L38388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38388)

```diff
-             if (Ts < ss.length && ds.test(ss[Ts])) throw new us(`malformed number '${ss.slice(fs,Ts+1)}'`, fs);
+             if (rx < xx.length && Gx.test(xx[rx])) throw new Qx(`malformed number '${xx.slice(Ox,rx+1)}'`, Ox);
```

#### 4843. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38406` → after: `L38959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38959) · [Before (L38406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38406)

```diff
-           if (void 0 === Ks) throw new us(`unexpected character '${Ts}'`, fs);
+           if (void 0 === cx) throw new Qx(`unexpected character '${rx}'`, Ox);
```

#### 4844. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38421` → after: `L38974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R38974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L38974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L38974) · [Before (L38421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38421)

```diff
-       xs = ss => ss.kind === rs.End ? "end of expression" : `'${ss.text}'`;
+       nx = xx => xx.kind === Mx.End ? "end of expression" : `'${xx.text}'`;
```

#### 4845. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38471` → after: `L39024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39024) · [Before (L38471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38471)

```diff
-         if (this.depth--, null !== ss.constant) return es(ss.constant) ? Qs : fs;
+         if (this.depth--, null !== xx.constant) return fx(xx.constant) ? Hx : Ox;
```

#### 4846. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38486` → after: `L39039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39039) · [Before (L38486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38486)

```diff
-             ls = null !== (fs = Ts(ws.text, Qs, Ks)) && void 0 !== fs ? fs : cs(ws.text, Qs.evaluate, Ks.evaluate);
+             Jx = null !== (Ox = rx(Kx.text, Hx, cx)) && void 0 !== Ox ? Ox : Px(Kx.text, Hx.evaluate, cx.evaluate);
```

#### 4847. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38507` → after: `L39060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39060) · [Before (L38507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38507)

```diff
-         throw new us(`expected an expression but found ${xs(ss)}`, ss.offset)
+         throw new Qx(`expected an expression but found ${nx(xx)}`, xx.offset)
```

#### 4848. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38515` → after: `L39068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39068) · [Before (L38515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38515)

```diff
-         if (-1 === Ts) throw new us(`unknown identifier '${ss.text}'`, ss.offset);
+         if (-1 === rx) throw new Qx(`unknown identifier '${xx.text}'`, xx.offset);
```

#### 4849. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38522` → after: `L39075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39075) · [Before (L38522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38522)

```diff
-             if (void 0 === Qs) throw new us(`unknown query '${ss.text}'`, ss.offset);
+             if (void 0 === Hx) throw new Qx(`unknown query '${xx.text}'`, xx.offset);
```

#### 4850. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38532` → after: `L39085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39085) · [Before (L38532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38532)

```diff
-             if (void 0 === Qs) throw new us(`unknown variable '${ss.text}'`, ss.offset);
+             if (void 0 === Hx) throw new Qx(`unknown variable '${xx.text}'`, xx.offset);
```

#### 4851. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38542` → after: `L39095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39095) · [Before (L38542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38542)

```diff
-         throw new us(null !== (Qs = hs.get(ws)) && void 0 !== Qs ? Qs : `unknown identifier '${ss.text}'`, ss.offset)
+         throw new Qx(null !== (Hx = Fx.get(Kx)) && void 0 !== Hx ? Hx : `unknown identifier '${xx.text}'`, xx.offset)
```

#### 4852. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38546` → after: `L39099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39099) · [Before (L38546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38546)

```diff
-         if (ss.startsWith("random") || ss.startsWith("die_roll")) throw new us(`'${Qs.text}' is non-deterministic and not supported`, Qs.offset);
+         if (xx.startsWith("random") || xx.startsWith("die_roll")) throw new Qx(`'${Hx.text}' is non-deterministic and not supported`, Hx.offset);
```

#### 4853. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38548` → after: `L39101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39101) · [Before (L38548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38548)

```diff
-         if (void 0 === fs) throw new us(`unknown function '${Qs.text}'`, Qs.offset);
+         if (void 0 === Ox) throw new Qx(`unknown function '${Hx.text}'`, Hx.offset);
```

#### 4854. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38557` → after: `L39110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39110) · [Before (L38557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38557)

```diff
-         if (Ts.length !== fs.arity) throw new us(`'${Qs.text}' takes ${fs.arity} argument(s) but was given ${Ts.length}`, Qs.offset);
+         if (rx.length !== Ox.arity) throw new Qx(`'${Hx.text}' takes ${Ox.arity} argument(s) but was given ${rx.length}`, Hx.offset);
```

#### 4855. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38562` → after: `L39115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39115) · [Before (L38562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38562)

```diff
-           for (let vs = 1; vs < (null !== (Fs = fs.cost) && void 0 !== Fs ? Fs : 1); vs++) {
+           for (let Sx = 1; Sx < (null !== (tx = Ox.cost) && void 0 !== tx ? tx : 1); Sx++) {
```

#### 4856. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38599` → after: `L39152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39152) · [Before (L38599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38599)

```diff
-           throw new us(`expected '${ss}' but found ${xs(Qs)}`, Qs.offset)
+           throw new Qx(`expected '${xx}' but found ${nx(Hx)}`, Hx.offset)
```

#### 4857. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38604` → after: `L39157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39157) · [Before (L38604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38604)

```diff
-         if (ss.kind !== rs.End) throw new us(`unexpected ${xs(ss)}`, ss.offset)
+         if (xx.kind !== Mx.End) throw new Qx(`unexpected ${nx(xx)}`, xx.offset)
```

#### 4858. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38607` → after: `L39160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39160) · [Before (L38607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38607)

```diff
-     const Ys = ss => Number.isFinite(ss) ? ss : 0;
+     const qx = xx => Number.isFinite(xx) ? xx : 0;
```

#### 4859. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38619` → after: `L39172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39172) · [Before (L38619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38619)

```diff
-         if (ss.length > ms) throw new us(`expression is longer than ${ms} characters`, ms);
+         if (xx.length > ex) throw new Qx(`expression is longer than ${ex} characters`, ex);
```

#### 4860. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38633` → after: `L39186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39186) · [Before (L38633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38633)

```diff
-           error: `${fs.message} at offset ${fs.offset}`
+           error: `${Ox.message} at offset ${Ox.offset}`
```

#### 4861. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38639` → after: `L39192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39192) · [Before (L38639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38639)

```diff
-   40422: (ss, Qs, fs) => {
+   40753: (xx, Hx, Ox) => {
```

#### 4862. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38641-L38642` → after: `L39194-L39195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39194-L39195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39194-L39195) · [Before (L38641-L38642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38641-L38642)

```diff
-       c: () => Is,
-       e: () => ps
+       b: () => mx,
+       d: () => sx
```

#### 4863. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38644-L38645` → after: `L39197-L39198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39197-L39198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39197-L39198) · [Before (L38644-L38645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38644-L38645)

```diff
-     var Ts = fs(10664),
-       ws = fs(10707);
+     var rx = Ox(10785),
+       Kx = Ox(10818);
```

#### 4864. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38654-L38656` → after: `L39207-L39209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39207-L39209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39207-L39209) · [Before (L38654-L38656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38654-L38656)

```diff
-     var Ks = fs(10717),
-       ls = fs(40239),
-       Fs = fs(10712);
+     var cx = Ox(10828),
+       Jx = Ox(40553),
+       tx = Ox(10824);
```

#### 4865. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38673` → after: `L39226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39226) · [Before (L38673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38673)

```diff
-     function as(ss, Qs) {
+     function ix(xx, Hx) {
```

#### 4866. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38682` → after: `L39235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39235) · [Before (L38682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38682)

```diff
-     var Os = fs(10745);
+     var Ix = Ox(10860);
```

#### 4867. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38685` → after: `L39238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39238) · [Before (L38685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38685)

```diff
-       return Qs < Os.u || Qs >= Os.u + Os.v || Math.floor(ss / Os.z) === Math.floor(Ts / Os.z) && Math.floor(fs / Os.z) === Math.floor(ws / Os.z)
+       return Hx < Ix.o || Hx >= Ix.o + Ix.q || Math.floor(xx / Ix.x) === Math.floor(rx / Ix.x) && Math.floor(Ox / Ix.x) === Math.floor(Kx / Ix.x)
```

#### 4868. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38689-L38691` → after: `L39242-L39244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39242-L39244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39242-L39244) · [Before (L38689-L38691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38689-L38691)

```diff
-       es = new Set(Os.O),
-       ns = new Set([...Os.O, "Belt Loader", "Fast Loader", ys]),
-       Ns = new Set(Os.y),
+       fx = new Set(Ix.M),
+       Tx = new Set([...Ix.M, "Belt Loader", "Fast Loader", Ax]),
+       ax = new Set(Ix.t),
```

#### 4869. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38703` → after: `L39256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39256) · [Before (L38703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38703)

```diff
-       return null !== (Qs = null === (fs = Ts.i[ss]) || void 0 === fs ? void 0 : fs.meta.rootName) && void 0 !== Qs ? Qs : ""
+       return null !== (Hx = null === (Ox = rx.i[xx]) || void 0 === Ox ? void 0 : Ox.meta.rootName) && void 0 !== Hx ? Hx : ""
```

#### 4870. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38707` → after: `L39260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39260) · [Before (L38707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38707)

```diff
-       return Gs(ss) === Os.l && (0, Os.Z)(Ts.i[ss].name)
+       return zx(xx) === Ix.h && (0, Ix.W)(rx.i[xx].name)
```

#### 4871. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38709-L38710` → after: `L39262-L39263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39262-L39263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39262-L39263) · [Before (L38709-L38710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38709-L38710)

```diff
-     var ks = fs(10710),
-       hs = fs(10722);
+     var Yx = Ox(10821),
+       Fx = Ox(10844);
```

#### 4872. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38721-L38723` → after: `L39274-L39276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39274-L39276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39274-L39276) · [Before (L38721-L38723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38721-L38723)

```diff
-       return (null === ws || void 0 === ws ? void 0 : ws.rootName) !== hs.l ? null : {
-         rot: null !== (fs = ws.rot) && void 0 !== fs ? fs : 1,
-         half: (0, hs.c)(ws.rootName, ws.metaStr)
+       return (null === Kx || void 0 === Kx ? void 0 : Kx.rootName) !== Fx.j ? null : {
+         rot: null !== (Ox = Kx.rot) && void 0 !== Ox ? Ox : 1,
+         half: (0, Fx.f)(Kx.rootName, Kx.metaStr)
```

#### 4873. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38739` → after: `L39292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39292) · [Before (L38739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38739)

```diff
-     var rs = fs(40427);
+     var Mx = Ox(40757);
```

#### 4874. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38754-L38755` → after: `L39307-L39308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39307-L39308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39307-L39308) · [Before (L38754-L38755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38754-L38755)

```diff
-           vs = Ks.half === Fs.d.top ? "top" : "bot";
-         return (0, Ts.l)(`${Ts.i[Ds].meta.rootName}|meta|rot${Ks.rot}|${vs}${null===ls?"":`|${ls}`}`)
+           Sx = cx.half === tx.e.top ? "top" : "bot";
+         return (0, rx.l)(`${rx.i[hx].meta.rootName}|meta|rot${cx.rot}|${Sx}${null===Jx?"":`|${Jx}`}`)
```

#### 4875. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38785` → after: `L39338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39338) · [Before (L38785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38785)

```diff
-           if (as(ls, ss) && !Fs([-ss[0], -ss[1]])) return Hs(ss, Us(ls)) ? "outerLeft" : "outerRight"
+           if (ix(Jx, xx) && !tx([-xx[0], -xx[1]])) return ox(xx, Dx(Jx)) ? "outerLeft" : "outerRight"
```

#### 4876. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38790` → after: `L39343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39343) · [Before (L38790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38790)

```diff
-           if (as(ls, ss) && !Fs(ss)) return Hs(ss, Us(ls)) ? "innerLeft" : "innerRight"
+           if (ix(Jx, xx) && !tx(xx)) return ox(xx, Dx(Jx)) ? "innerLeft" : "innerRight"
```

#### 4877. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38796` → after: `L39349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39349) · [Before (L38796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38796)

```diff
-         this.reshapeOffsets = Ds, this.rootIds = new Set(ws.i.map((ss => (0, Ts.l)(ss))))
+         this.reshapeOffsets = hx, this.rootIds = new Set(Kx.e.map((xx => (0, rx.l)(xx))))
```

#### 4878. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38807` → after: `L39360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39360) · [Before (L38807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38807)

```diff
-         return Ts.i[ss].meta.rootName === ws.p ? null : ws.p
+         return rx.i[xx].meta.rootName === Kx.n ? null : Kx.n
```

#### 4879. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38816` → after: `L39369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39369) · [Before (L38816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38816)

```diff
-         return ws.x[vs].forEach(((ws, Ks) => {
+         return Kx.v[Sx].forEach(((Kx, cx) => {
```

#### 4880. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38818-L38819` → after: `L39371-L39372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39371-L39372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39371-L39372) · [Before (L38818-L38819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38818-L38819)

```diff
-           let [Hs, as, Bs] = ws;
-           const Os = null === (Fs = Ts.i[ss(Qs + Hs, fs + as, Ds + Bs)]) || void 0 === Fs ? void 0 : Fs.meta;
+           let [ox, ix, Xx] = Kx;
+           const Ix = null === (tx = rx.i[xx(Hx + ox, Ox + ix, hx + Xx)]) || void 0 === tx ? void 0 : tx.meta;
```

#### 4881. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38821` → after: `L39374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39374) · [Before (L38821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38821)

```diff
-         })), (0, Ts.l)((0, ws.g)(Fs, vs, Us))
+         })), (0, rx.l)((0, Kx.d)(tx, Sx, Dx))
```

#### 4882. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38823` → after: `L39376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39376) · [Before (L38823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38823)

```diff
-     }, ...Ks.b.map((ss => new ls.d(ss))), new class {
+     }, ...cx.c.map((xx => new Jx.d(xx))), new class {
```

#### 4883. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38829` → after: `L39382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39382) · [Before (L38829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38829)

```diff
-         return es.has(Qs) || Qs === Os.l
+         return fx.has(Hx) || Hx === Ix.h
```

#### 4884. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38833` → after: `L39386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39386) · [Before (L38833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38833)

```diff
-         return ns.has(Qs) || Ns.has(Qs) || Qs === Ms || Qs === Os.l || void 0 !== Os.e[Qs]
+         return Tx.has(Hx) || ax.has(Hx) || Hx === Nx || Hx === Ix.h || void 0 !== Ix.c[Hx]
```

#### 4885. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38840-L38842` → after: `L39393-L39395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39393-L39395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39393-L39395) · [Before (L38840-L38842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38840-L38842)

```diff
-         return ls === Os.l ? Ks ? Ds : function(ss, Qs, fs, ws, Ds) {
-           const [Ks, ls] = Os.i[Ds - 1];
-           for (let Fs = 1; Fs <= Os.K; Fs++) {
+         return Jx === Ix.h ? cx ? hx : function(xx, Hx, Ox, Kx, hx) {
+           const [cx, Jx] = Ix.f[hx - 1];
+           for (let tx = 1; tx <= Ix.I; tx++) {
```

#### 4886. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38844` → after: `L39397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39397) · [Before (L38844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38844)

```diff
-             if (Gs(Hs) === Os.l && Ts.i[Hs].meta.rot === Ds && As(Qs, fs, ws, vs, Us)) return (0, Ts.l)((0, Os.bb)(Ds, !Cs(Hs)))
+             if (zx(ox) === Ix.h && rx.i[ox].meta.rot === hx && jx(Hx, Ox, Kx, Sx, Dx)) return (0, rx.l)((0, Ix.bb)(hx, !Wx(ox)))
```

#### 4887. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38847-L38848` → after: `L39400-L39401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39400-L39401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39400-L39401) · [Before (L38847-L38848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38847-L38848)

```diff
-         }(ss, Qs, fs, ws, Fs) : (0, Ts.l)((0, Os.P)(ls, Fs, function(ss, Qs, fs, ws, Ds) {
-           const [Ks, ls] = Os.i[Ds - 1], Fs = (Ds, Ks) => function(ss, Qs, fs) {
+         }(xx, Hx, Ox, Kx, tx) : (0, rx.l)((0, Ix.O)(Jx, tx, function(xx, Hx, Ox, Kx, hx) {
+           const [cx, Jx] = Ix.f[hx - 1], tx = (hx, cx) => function(xx, Hx, Ox) {
```

#### 4888. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38855` → after: `L39408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39408) · [Before (L38855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38855)

```diff
-             const [Fs, vs] = Os.i[Ds.rot - 1];
+             const [tx, Sx] = Ix.f[hx.rot - 1];
```

#### 4889. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38859` → after: `L39412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39412) · [Before (L38859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38859)

```diff
-             return (Ks === Ms ? (0, Os.ab)(Us, Fs, vs) : Ks === ys ? [(0, Os.S)(Us, Fs, vs)] : []).some((ss => {
+             return (cx === Nx ? (0, Ix.$)(Dx, tx, Sx) : cx === Ax ? [(0, Ix.P)(Dx, tx, Sx)] : []).some((xx => {
```

#### 4890. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38863` → after: `L39416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39416) · [Before (L38863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38863)

```diff
-           }(ss(Qs + Ds, fs, ws + Ks), Ds, Ks), vs = ss(Qs - Ks, fs, ws - ls), Us = Gs(vs) === Ms && Ts.i[vs].meta.rot === Ds, Hs = 1 === Os.e[Gs(ss(Qs, fs - 1, ws))] || -1 === Os.e[Gs(ss(Qs, fs + 1, ws))];
+           }(xx(Hx + hx, Ox, Kx + cx), hx, cx), Sx = xx(Hx - cx, Ox, Kx - Jx), Dx = zx(Sx) === Nx && rx.i[Sx].meta.rot === hx, ox = 1 === Ix.c[zx(xx(Hx, Ox - 1, Kx))] || -1 === Ix.c[zx(xx(Hx, Ox + 1, Kx))];
```

#### 4891. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38865` → after: `L39418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39418) · [Before (L38865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38865)

```diff
-           const as = Fs(-ls, Ks),
+           const ix = tx(-Jx, cx),
```

#### 4892. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38867-L38868` → after: `L39420-L39421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39420-L39421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39420-L39421) · [Before (L38867-L38868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38867-L38868)

```diff
-           if (as === Bs) return null;
-           return as ? "turnLeft" : "turnRight"
+           if (ix === Xx) return null;
+           return ix ? "turnLeft" : "turnRight"
```

#### 4893. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38873` → after: `L39426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39426) · [Before (L38873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38873)

```diff
-         this.reshapeOffsets = Zs, this.rootId = (0, Ts.l)(hs.l)
+         this.reshapeOffsets = ux, this.rootId = (0, rx.l)(Fx.j)
```

#### 4894. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38884` → after: `L39437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39437) · [Before (L38884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38884)

```diff
-         return (0, Ts.l)((Fs = ls.rot, null !== (vs = Ks ? this.reshapedHalf(ss, Qs, fs, ws, ls) : this.placedHalf(ss, Qs, fs, ws, ls.rot)) ? (0, hs.b)(hs.l, Fs, vs) : 1 === Fs ? hs.l : `${hs.l}|meta|rot${Fs}`));
+         return (0, rx.l)((tx = Jx.rot, null !== (Sx = cx ? this.reshapedHalf(xx, Hx, Ox, Kx, Jx) : this.placedHalf(xx, Hx, Ox, Kx, Jx.rot)) ? (0, Fx.d)(Fx.j, tx, Sx) : 1 === tx ? Fx.j : `${Fx.j}|meta|rot${tx}`));
```

#### 4895. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38888` → after: `L39441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39441) · [Before (L38888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38888)

```diff
-         const [Ds, Ks] = ks.c[ws];
+         const [hx, cx] = Yx.e[Kx];
```

#### 4896. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38920` → after: `L39473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39473) · [Before (L38920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38920)

```diff
-         if (Ts.handles(ss)) return null !== (Qs = null === (fs = Ts.placedBy) || void 0 === fs ? void 0 : fs.call(Ts, ss)) && void 0 !== Qs ? Qs : null
+         if (rx.handles(xx)) return null !== (Hx = null === (Ox = rx.placedBy) || void 0 === Ox ? void 0 : Ox.call(rx, xx)) && void 0 !== Hx ? Hx : null
```

#### 4897. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38925` → after: `L39478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39478) · [Before (L38925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38925)

```diff
-   40427: (ss, Qs, fs) => {
+   40757: (xx, Hx, Ox) => {
```

#### 4898. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38929` → after: `L39482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39482) · [Before (L38929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38929)

```diff
-       l: () => ns
+       k: () => Tx
```

#### 4899. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38931-L38938` → after: `L39484-L39491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39484-L39491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39484-L39491) · [Before (L38931-L38938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38931-L38938)

```diff
-     var Ts = fs(10664),
-       ws = fs(10692),
-       Ds = fs(10749),
-       Ks = fs(40435),
-       ls = fs(10745);
-     const Fs = (0, Ks.G)("pipe"),
-       vs = (0, Ks.G)("tank"),
-       Us = (0, Ks.G)("port"),
+     var rx = Ox(10785),
+       Kx = Ox(10806),
+       hx = Ox(10863),
+       cx = Ox(40762),
+       Jx = Ox(10860);
+     const tx = (0, cx.O)("pipe"),
+       Sx = (0, cx.O)("tank"),
+       Dx = (0, cx.O)("port"),
```

#### 4900. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38941-L38942` → after: `L39494-L39495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39494-L39495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39494-L39495) · [Before (L38941-L38942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38941-L38942)

```diff
-     function as(ss, Qs, fs) {
-       const Ts = new Set([Ds.e, Ds.c, Hs, ...Qs, ...fs, ...ss ? [Ks.j] : []]);
+     function ix(xx, Hx, Ox) {
+       const rx = new Set([hx.f, hx.b, ox, ...Hx, ...Ox, ...xx ? [cx.m] : []]);
```

#### 4901. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38949-L38950` → after: `L39502-L39503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39502-L39503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39502-L39503) · [Before (L38949-L38950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38949-L38950)

```diff
-         water: as(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Ks.b]),
-         cryo: as(!1, [Ks.b], [])
+         water: ix(!0, ["Condenser"], ["Centrifuge", "Synthesizer", cx.e]),
+         cryo: ix(!1, [cx.e], [])
```

#### 4902. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38961` → after: `L39514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39514) · [Before (L38961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38961)

```diff
-       Ms = ws.i.map((ss => As[ss])),
+       Nx = Kx.h.map((xx => jx[xx])),
```

#### 4903. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38964` → after: `L39517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39517) · [Before (L38964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38964)

```diff
-         return Ks.t.findIndex((ss => {
+         return cx.x.findIndex((xx => {
```

#### 4904. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38974-L38980` → after: `L39527-L39533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39527-L39533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39527-L39533) · [Before (L38974-L38980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38974-L38980)

```diff
-         as = Bs[Qs];
-       if (!ws || !as.roots.has(ws)) return null;
-       if ((0, Ds.k)(ws)) return (0, Ks.C)(fs.name) === Qs ? Fs : null;
-       if (ws === Ks.j) return vs;
-       if (ws === Hs) return fs.name.endsWith("|Water") ? Us : null;
-       const [Os, As] = ls.i[(fs.meta.rot || 1) - 1];
-       return (0, Ks.G)(as.makers.has(ws) ? "maker" : "user", [-Os, 0, -As])
+         ix = Xx[Hx];
+       if (!Kx || !ix.roots.has(Kx)) return null;
+       if ((0, hx.h)(Kx)) return (0, cx.K)(Ox.name) === Hx ? tx : null;
+       if (Kx === cx.m) return Sx;
+       if (Kx === ox) return Ox.name.endsWith("|Water") ? Dx : null;
+       const [Ix, jx] = Jx.f[(Ox.meta.rot || 1) - 1];
+       return (0, cx.O)(ix.makers.has(Kx) ? "maker" : "user", [-Ix, 0, -jx])
```

#### 4905. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38989` → after: `L39542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39542) · [Before (L38989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38989)

```diff
-         var Hs, as;
+         var ox, ix;
```

#### 4906. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38993` → after: `L39546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39546) · [Before (L38993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38993)

```diff
-         return null !== ns && ls.has(null !== (Hs = null === (as = Ts.i[Ms]) || void 0 === as ? void 0 : as.meta.rootName) && void 0 !== Hs ? Hs : "") && !(0, Ks.H)(Fs, ns, ys[Us])
+         return null !== Tx && Jx.has(null !== (ox = null === (ix = rx.i[Nx]) || void 0 === ix ? void 0 : ix.meta.rootName) && void 0 !== ox ? ox : "") && !(0, cx.Q)(tx, Tx, Ax[Dx])
```

#### 4907. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L38999` → after: `L39552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39552) · [Before (L38999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L38999)

```diff
-       return Qs ? (0, Ks.C)(Qs.name) : null
+       return Hx ? (0, cx.K)(Hx.name) : null
```

#### 4908. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39009` → after: `L39562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39562) · [Before (L39009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39009)

```diff
-               CB: ss,
+               kX: xx,
```

#### 4909. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39018` → after: `L39571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39571) · [Before (L39018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39018)

```diff
-     }, ((ss, Qs) => [(0, Ds.n)(Qs), Qs])));
+     }, ((xx, Hx) => [(0, hx.m)(Hx), Hx])));
```

#### 4910. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39023` → after: `L39576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39576) · [Before (L39023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39023)

```diff
-         let [as, Bs, Os] = ls;
+         let [ix, Xx, Ix] = Jx;
```

#### 4911. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39025` → after: `L39578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39578) · [Before (L39025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39025)

```diff
-         const As = null !== (vs = null === (Us = Ts.i[ss(Qs + as, fs + Bs, ws + Os)]) || void 0 === Us ? void 0 : Us.name) && void 0 !== vs ? vs : "",
+         const jx = null !== (Sx = null === (Dx = rx.i[xx(Hx + ix, Ox + Xx, Kx + Ix)]) || void 0 === Dx ? void 0 : Dx.name) && void 0 !== Sx ? Sx : "",
```

#### 4912. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39027` → after: `L39580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39580) · [Before (L39027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39027)

```diff
-         return Ms ? Ms.CB === Ds && Ms.full : (null !== (Hs = function(ss) {
+         return Nx ? Nx.kX === hx && Nx.full : (null !== (ox = function(xx) {
```

#### 4913. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39029-L39030` → after: `L39582-L39583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39582-L39583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39582-L39583) · [Before (L39029-L39030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39029-L39030)

```diff
-           return null !== (Qs = Cs.get(ss)) && void 0 !== Qs ? Qs : null
-         }(As)) && void 0 !== Hs ? Hs : 0) > 0
+           return null !== (Hx = Wx.get(xx)) && void 0 !== Hx ? Hx : null
+         }(jx)) && void 0 !== ox ? ox : 0) > 0
```

#### 4914. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39042` → after: `L39595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39595) · [Before (L39042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39042)

```diff
-         return Os.has(null !== (Qs = null === (fs = Ts.i[ss]) || void 0 === fs ? void 0 : fs.meta.rootName) && void 0 !== Qs ? Qs : "")
+         return Ix.has(null !== (Hx = null === (Ox = rx.i[xx]) || void 0 === Ox ? void 0 : Ox.meta.rootName) && void 0 !== Hx ? Hx : "")
```

#### 4915. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39046` → after: `L39599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39599) · [Before (L39046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39046)

```diff
-         return (null === (Qs = Ts.i[ss]) || void 0 === Qs ? void 0 : Qs.meta.rootName) === Ds.c ? Ds.e : null
+         return (null === (Hx = rx.i[xx]) || void 0 === Hx ? void 0 : Hx.meta.rootName) === hx.b ? hx.f : null
```

#### 4916. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39049-L39051` → after: `L39602-L39604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39602-L39604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39602-L39604) · [Before (L39049-L39051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39049-L39051)

```diff
-         var Us, Hs, as;
-         const Bs = null !== (Us = null === (Hs = Ts.i[ls]) || void 0 === Hs ? void 0 : Hs.name) && void 0 !== Us ? Us : "",
-           Os = vs || Bs !== Ds.e ? null !== (as = (0, Ks.C)(Bs)) && void 0 !== as ? as : "water" : function(ss, Qs, fs, Ts) {
+         var Dx, ox, ix;
+         const Xx = null !== (Dx = null === (ox = rx.i[Jx]) || void 0 === ox ? void 0 : ox.name) && void 0 !== Dx ? Dx : "",
+           Ix = Sx || Xx !== hx.f ? null !== (ix = (0, cx.K)(Xx)) && void 0 !== ix ? ix : "water" : function(xx, Hx, Ox, rx) {
```

#### 4917. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39055` → after: `L39608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39608) · [Before (L39055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39055)

```diff
-               return null !== Hs && "port" !== Hs.kind && (0, Ks.H)(Fs, Hs, ys[Ds])
+               return null !== ox && "port" !== ox.kind && (0, cx.Q)(tx, ox, Ax[hx])
```

#### 4918. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39062-L39064` → after: `L39615-L39617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39615-L39617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39615-L39617) · [Before (L39062-L39064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39062-L39064)

```diff
-               let [Us, Hs, as] = ls;
-               const Bs = es(ss(Qs + Us, fs + Hs, Ts + as), ws);
-               Bs && (0, Ks.H)(Fs, Bs, ys[vs]) && (Ds |= 1 << vs)
+               let [Dx, ox, ix] = Jx;
+               const Xx = fx(xx(Hx + Dx, Ox + ox, rx + ix), Kx);
+               Xx && (0, cx.Q)(tx, Xx, Ax[Sx]) && (hx |= 1 << Sx)
```

#### 4919. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39075` → after: `L39628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39628) · [Before (L39075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39075)

```diff
-   40450: (ss, Qs, fs) => {
+   40779: (xx, Hx, Ox) => {
```

#### 4920. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39077-L39078` → after: `L39630-L39631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39630-L39631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39630-L39631) · [Before (L39077-L39078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39077-L39078)

```diff
-       d: () => ls,
-       e: () => Fs
+       c: () => Jx,
+       g: () => tx
```

#### 4921. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39080` → after: `L39633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39633) · [Before (L39080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39080)

```diff
-     var Ts = fs(363),
+     var rx = Ox(422),
```

#### 4922. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39082` → after: `L39635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39635) · [Before (L39082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39082)

```diff
-       Ds = fs(40458),
+       hx = Ox(40788),
```

#### 4923. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39093-L39094` → after: `L39646-L39647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39646-L39647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39646-L39647) · [Before (L39093-L39094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39093-L39094)

```diff
-         zC: function(ss, Qs) {},
-         Bx: null,
+         lF: function(xx, Hx) {},
+         aU: null,
```

#### 4924. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39097` → after: `L39650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39650) · [Before (L39097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39097)

```diff
-             const Qs = ss.YC.hV("collideEntitiesProjectile");
+             const Hx = xx.kF.XV("collideEntitiesProjectile");
```

#### 4925. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39099` → after: `L39652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39652) · [Before (L39099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39099)

```diff
-             const fs = as(ss);
+             const Ox = ix(xx);
```

#### 4926. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39108-L39112` → after: `L39661-L39665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39661-L39665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39661-L39665) · [Before (L39108-L39112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39108-L39112)

```diff
-       const Ts = as(ss),
-         Ds = ss.YC.yX(Qs),
-         Ks = ss.YC.E_(Qs),
-         ls = [Ds.Ma.base[0] + Ks.width / 2, Ds.Ma.base[1] + Ks.height / 2, Ds.Ma.base[2] + Ks.width / 2];
-       ws().add(ls, ls, null !== (fs = Ks.za) && void 0 !== fs ? fs : ss.za), Hs(ss, ss.YC.getState(Qs, "collideEntitiesProjectile"), Ts, ls)
+       const rx = ix(xx),
+         hx = xx.kF.Ay(Hx),
+         cx = xx.kF.n_(Hx),
+         Jx = [hx.Li.base[0] + cx.width / 2, hx.Li.base[1] + cx.height / 2, hx.Li.base[2] + cx.width / 2];
+       Kx().add(Jx, Jx, null !== (Ox = cx.NX) && void 0 !== Ox ? Ox : xx.NX), ox(xx, xx.kF.getState(Hx, "collideEntitiesProjectile"), rx, Jx)
```

#### 4927. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39118` → after: `L39671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39671) · [Before (L39118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39118)

```diff
-       let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.YC.oN(Qs.tV);
+       let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xx.kF.fW(Hx.zV);
```

#### 4928. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39125-L39126` → after: `L39678-L39679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39678-L39679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39678-L39679) · [Before (L39125-L39126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39125-L39126)

```diff
-         if (!ss.YC.qfs(Ts.tV, "collideEntities")) continue;
-         if (!Ts.Pws) continue;
+         if (!xx.kF.pOx(rx.zV, "collideEntities")) continue;
+         if (!rx.wKx) continue;
```

#### 4929. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39128` → after: `L39681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39681) · [Before (L39128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39128)

```diff
-         if (ls = Qs._lastPos, Fs = Us[ws], (ls[0] >= Fs[0][0] && ls[0] <= Fs[1][0] && ls[1] >= Fs[0][1] && ls[1] <= Fs[1][1] && ls[2] >= Fs[0][2] && ls[2] <= Fs[1][2] || Math.abs(Hs) <= Ds) && (Qs.callback(Ts.tV), !ss.YC.qfs(Qs.tV, "collideEntitiesProjectile"))) break
+         if (Jx = Hx._lastPos, tx = Dx[Kx], (Jx[0] >= tx[0][0] && Jx[0] <= tx[1][0] && Jx[1] >= tx[0][1] && Jx[1] <= tx[1][1] && Jx[2] >= tx[0][2] && Jx[2] <= tx[1][2] || Math.abs(ox) <= hx) && (Hx.callback(rx.zV), !xx.kF.pOx(Hx.zV, "collideEntitiesProjectile"))) break
```

#### 4930. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39134-L39135` → after: `L39687-L39688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39687-L39688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39687-L39688) · [Before (L39134-L39135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39134-L39135)

```diff
-     function as(ss) {
-       const Qs = ss.YC.hV("collideEntities");
+     function ix(xx) {
+       const Hx = xx.kF.XV("collideEntities");
```

#### 4931. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39138-L39140` → after: `L39691-L39693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39691-L39693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39691-L39693) · [Before (L39138-L39140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39138-L39140)

```diff
-         const Ks = ss.YC.E_(Qs[Ds].tV),
-           ls = Qs[Ds].Xws / 2,
-           Fs = Qs[Ds].Rws / 2;
+         const cx = xx.kF.n_(Hx[hx].zV),
+           Jx = Hx[hx].LKx / 2,
+           tx = Hx[hx].VKx / 2;
```

#### 4932. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39142-L39144` → after: `L39695-L39697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39695-L39697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39695-L39697) · [Before (L39142-L39144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39142-L39144)

```diff
-           [Ks.tws[0] - ls, Ks.tws[1] - Fs, Ks.tws[2] - ls],
-           [Ks.tws[3] + ls, Ks.tws[4] + Fs, Ks.tws[5] + ls]
-         ], ws().add(Us[Ds][0], Us[Ds][0], null !== (fs = Ks.za) && void 0 !== fs ? fs : ss.za), ws().add(Us[Ds][1], Us[Ds][1], null !== (Ts = Ks.za) && void 0 !== Ts ? Ts : ss.za)
+           [cx.FKx[0] - Jx, cx.FKx[1] - tx, cx.FKx[2] - Jx],
+           [cx.FKx[3] + Jx, cx.FKx[4] + tx, cx.FKx[5] + Jx]
+         ], Kx().add(Dx[hx][0], Dx[hx][0], null !== (Ox = cx.NX) && void 0 !== Ox ? Ox : xx.NX), Kx().add(Dx[hx][1], Dx[hx][1], null !== (rx = cx.NX) && void 0 !== rx ? rx : xx.NX)
```

#### 4933. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39149` → after: `L39702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39702) · [Before (L39149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39149)

```diff
-   39694: (ss, Qs, fs) => {
+   40039: (xx, Hx, Ox) => {
```

#### 4934. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39151-L39152` → after: `L39704-L39705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39704-L39705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39704-L39705) · [Before (L39151-L39152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39151-L39152)

```diff
-       c: () => vs,
-       f: () => Us
+       b: () => Sx,
+       e: () => Dx
```

#### 4935. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39154-L39156` → after: `L39707-L39709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39707-L39709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39707-L39709) · [Before (L39154-L39156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39154-L39156)

```diff
-     var Ts = fs(39680),
-       ws = fs(7623),
-       Ds = fs(7614);
+     var rx = Ox(40024),
+       Kx = Ox(7781),
+       hx = Ox(7779);
```

#### 4936. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39159` → after: `L39712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39712) · [Before (L39159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39159)

```diff
-         this.tV = void 0, this.maxSpeed = 4, this.moveForce = 80, this.responsiveness = 20, this.movingFriction = 0, this.standingFriction = 5, this.boatStandingFriction = .4, this.gliderFriction = 0, this.airMoveMult = 1, this.jumpForce = 0, this.jumpTime = 500, this.isGliding = … [truncated]
+         this.zV = void 0, this.maxSpeed = 4, this.moveForce = 80, this.responsiveness = 20, this.movingFriction = 0, this.standingFriction = 5, this.boatStandingFriction = .4, this.gliderFriction = 0, this.airMoveMult = 1, this.jumpForce = 0, this.jumpTime = 500, this.isGliding = … [truncated]
```

#### 4937. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39166` → after: `L39719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39719) · [Before (L39166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39166)

```diff
-         }, this.fb = 0, this.steeringHeading = 0, this._steeringHeadingPrevTick = 0, this._steeringActiveLastTick = !1, this._lastTickVelocity = [0, 0, 0], this._beenOnSolidGroundSinceBhopBounce = !0, this.movementType = ws.o.NORMAL, this.movementTypeLastTick = ws.o.NORMAL, this. … [truncated]
+         }, this.fb = 0, this.steeringHeading = 0, this._steeringHeadingPrevTick = 0, this._steeringActiveLastTick = !1, this._lastTickVelocity = [0, 0, 0], this._beenOnSolidGroundSinceBhopBounce = !0, this.movementType = Kx.q.NORMAL, this.movementTypeLastTick = Kx.q.NORMAL, this. … [truncated]
```

#### 4938. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39175` → after: `L39728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39728) · [Before (L39175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39175)

```diff
-         return this.Ca.YC.yX(this.tV).atRestY() < 0
+         return this.xX.kF.Ay(this.zV).atRestY() < 0
```

#### 4939. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39181` → after: `L39734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39734) · [Before (L39181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39181)

```diff
-         return (0, Ts.e)(this.Ca, this.tV, !1)
+         return (0, rx.e)(this.xX, this.zV, !1)
```

#### 4940. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39184` → after: `L39737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39737) · [Before (L39184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39184)

```diff
-         return ss === ws.o.GLIDING ? this.hitWhilstGliding : this.hitWhilstFloating
+         return xx === Kx.q.GLIDING ? this.hitWhilstGliding : this.hitWhilstFloating
```

#### 4941. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39187` → after: `L39740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39740) · [Before (L39187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39187)

```diff
-         ss === ws.o.GLIDING ? this.hitWhilstGliding = Qs : this.hitWhilstFloating = Qs
+         xx === Kx.q.GLIDING ? this.hitWhilstGliding = Hx : this.hitWhilstFloating = Hx
```

#### 4942. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39193` → after: `L39746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39746) · [Before (L39193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39193)

```diff
-       const Qs = ss.YC.fTs(ss.qm);
+       const Hx = xx.kF.Hrx(xx.sL);
```

#### 4943. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39202-L39203` → after: `L39755-L39756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39755-L39756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39755-L39756) · [Before (L39202-L39203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39202-L39203)

```diff
-         zC: (Qs, fs) => {
-           fs.Ca = ss, ls = fs.isInCobweb, Fs = fs.isInFluid
+         lF: (Hx, Ox) => {
+           Ox.xX = xx, Jx = Ox.isInCobweb, tx = Ox.isInFluid
```

#### 4944. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39205` → after: `L39758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39758) · [Before (L39205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39205)

```diff
-         Bx: null,
+         aU: null,
```

#### 4945. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39210` → after: `L39763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39763) · [Before (L39210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39210)

```diff
-   39151: (ss, Qs, fs) => {
+   39528: (xx, Hx, Ox) => {
```

#### 4946. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39246` → after: `L39799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39799) · [Before (L39246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39246)

```diff
-   39813: (ss, Qs, fs) => {
+   40158: (xx, Hx, Ox) => {
```

#### 4947. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39248-L39251` → after: `L39801-L39803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39801-L39803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39801-L39803) · [Before (L39248-L39251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39248-L39251)

```diff
-       c: () => Ms,
-       d: () => Ks,
-       h: () => Bs,
-       l: () => Hs,
+       e: () => Nx,
+       g: () => cx,
+       i: () => Xx,
```

#### 4948. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39254` → after: `L39806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39806) · [Before (L39254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39254)

```diff
-       p: () => as,
+       p: () => tx,
```

#### 4949. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39256` → after: `L39808-L39809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39808-L39809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39808-L39809) · [Before (L39256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39256)

```diff
-       s: () => Os
+       t: () => jx,
+       v: () => Ix
```

#### 4950. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39258-L39260` → after: `L39811-L39813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39811-L39813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39811-L39813) · [Before (L39258-L39260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39258-L39260)

```diff
-     var Ts = fs(192),
-       ws = fs(10664),
-       Ds = fs(39818);
+     var rx = Ox(212),
+       Kx = Ox(10785),
+       hx = Ox(40164);
```

#### 4951. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39263` → after: `L39816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39816) · [Before (L39263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39263)

```diff
-       return null !== Qs && void 0 !== Qs ? Qs : ss ? 0 : Ts.i.ezBridgeGrowMs
+       return null !== Hx && void 0 !== Hx ? Hx : xx ? 0 : rx.i.ezBridgeGrowMs
```

#### 4952. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39287` → after: `L39840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39840) · [Before (L39287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39287)

```diff
-     function as(ss) {
+     function ix(xx) {
```

#### 4953. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39289` → after: `L39842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39842) · [Before (L39289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39289)

```diff
-       return !!Qs && (!(ss in Ds.f) && (Qs.model ? "Slab" === Qs.model : !Qs.twoDBlockItem))
+       return !!Hx && (!(xx in hx.e) && (Hx.model ? "Slab" === Hx.model : !Hx.twoDBlockItem))
```

#### 4954. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39301` → after: `L39854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39854) · [Before (L39301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39301)

```diff
-       return Bs(Qs.startedAtMs, Qs.endsAtMs, fs) >= Ts ? Qs : ss
+       return Xx(Hx.startedAtMs, Hx.endsAtMs, Ox) >= rx ? Hx : xx
```

#### 4955. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39315` → after: `L39868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39868) · [Before (L39315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39315)

```diff
-   39787: (ss, Qs, fs) => {
+   40121: (xx, Hx, Ox) => {
```

#### 4956. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39317` → after: `L39870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39870) · [Before (L39317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39317)

```diff
-       b: () => Os,
+       e: () => Ix,
```

#### 4957. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39320-L39322` → after: `L39873-L39875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39873-L39875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39873-L39875) · [Before (L39320-L39322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39320-L39322)

```diff
-       l: () => As,
-       n: () => Fs,
-       r: () => as
+       k: () => jx,
+       o: () => tx,
+       p: () => ix
```

#### 4958. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39324-L39327` → after: `L39877-L39880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39877-L39880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39877-L39880) · [Before (L39324-L39327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39324-L39327)

```diff
-     var Ts = fs(10762),
-       ws = fs(10664);
-     const Ds = Ts.i.map((ss => {
-         const Qs = (0, Ts.f)(ss.source, ss.reach).map((ss => ws.i[ss].id)),
+     var rx = Ox(10870),
+       Kx = Ox(10785);
+     const hx = rx.j.map((xx => {
+         const Hx = (0, rx.g)(xx.source, xx.reach).map((xx => Kx.i[xx].id)),
```

#### 4959. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39336` → after: `L39889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39889) · [Before (L39336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39336)

```diff
-           fallingId: ws.i[(0, Ts.c)(ss.source)].id,
+           fallingId: Kx.i[(0, rx.e)(xx.source)].id,
```

#### 4960. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39373` → after: `L39926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39926) · [Before (L39373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39373)

```diff
-       return null !== (Qs = null === (fs = Fs(ss)) || void 0 === fs ? void 0 : fs.kind.family) && void 0 !== Qs ? Qs : as(ss)
+       return null !== (Hx = null === (Ox = tx(xx)) || void 0 === Ox ? void 0 : Ox.kind.family) && void 0 !== Hx ? Hx : ix(xx)
```

#### 4961. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39376` → after: `L39929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39929) · [Before (L39376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39376)

```diff
-     function as(ss) {
+     function ix(xx) {
```

#### 4962. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39378` → after: `L39931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39931) · [Before (L39378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39378)

```diff
-       return null === ss ? null : null !== (Qs = Us.get(ss)) && void 0 !== Qs ? Qs : null
+       return null === xx ? null : null !== (Hx = Dx.get(xx)) && void 0 !== Hx ? Hx : null
```

#### 4963. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39400` → after: `L39953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39953) · [Before (L39400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39400)

```diff
-   39746: (ss, Qs, fs) => {
+   40090: (xx, Hx, Ox) => {
```

#### 4964. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39405` → after: `L39958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39958) · [Before (L39405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39405)

```diff
-       C: () => ys,
+       B: () => Ax,
```

#### 4965. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39407` → after: `L39960-L39961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39960-L39961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39960-L39961) · [Before (L39407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39407)

```diff
-       e: () => es,
+       d: () => fx,
+       f: () => Yx,
```

#### 4966. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39409-L39410` → after: `L39963-L39964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39963-L39964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39963-L39964) · [Before (L39409-L39410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39409-L39410)

```diff
-       j: () => Cs,
-       k: () => hs,
+       i: () => Fx,
+       l: () => Jx,
```

#### 4967. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39413-L39414` → after: `L39967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39967) · [Before (L39413-L39414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39413-L39414)

```diff
-       p: () => Ds,
-       q: () => Fs,
+       r: () => tx,
```

#### 4968. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39440` → after: `L39993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R39993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L39993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L39993) · [Before (L39440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39440)

```diff
-       return `~${function(ss){return ss.length<2?ss:":"===ss[1]?ss[0]:ss[0]+ss[1]}(Qs)}~${ss}`
+       return `~${function(xx){return xx.length<2?xx:":"===xx[1]?xx[0]:xx[0]+xx[1]}(Hx)}~${xx}`
```

#### 4969. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39459` → after: `L40012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40012) · [Before (L39459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39459)

```diff
-     function as(ss, Qs) {
+     function ix(xx, Hx) {
```

#### 4970. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39470` → after: `L40023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40023) · [Before (L39470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39470)

```diff
-         const Qs = as(ss, Ts),
+         const Hx = ix(xx, rx),
```

#### 4971. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39506` → after: `L40059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40059) · [Before (L39506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39506)

```diff
-         const Qs = as(ss, vs);
+         const Hx = ix(xx, Sx);
```

#### 4972. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39509` → after: `L40062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40062) · [Before (L39509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39509)

```diff
-       if (ws <= Qs) return `t ${ss}`;
+       if (Kx <= Hx) return `t ${xx}`;
```

#### 4973. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39554` → after: `L40107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40107) · [Before (L39554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39554)

```diff
-         let ls = `so:${Zs}${ss}${Ds}${Ts} `;
+         let Jx = `so:${ux}${xx}${hx}${rx} `;
```

#### 4974. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39561` → after: `L40114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40114) · [Before (L39561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39561)

```diff
-   40203: (ss, Qs, fs) => {
+   40526: (xx, Hx, Ox) => {
```

#### 4975. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39564-L39565` → after: `L40118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40118) · [Before (L39564-L39565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39564-L39565)

```diff
-       g: () => ls,
-       h: () => vs
+       f: () => Sx
```

#### 4976. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39567-L39569` → after: `L40120-L40122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40120-L40122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40120-L40122) · [Before (L39567-L39569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39567-L39569)

```diff
-     var Ts = fs(7623),
-       ws = fs(351),
-       Ds = fs(641);
+     var rx = Ox(7781),
+       Kx = Ox(409),
+       hx = Ox(730);
```

#### 4977. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39577` → after: `L40130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40130) · [Before (L39577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39577)

```diff
-       for (let Qs = 0; Qs < Ds.t; Qs++)
+       for (let Hx = 0; Hx < hx.s; Hx++)
```

#### 4978. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39584` → after: `L40137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40137) · [Before (L39584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39584)

```diff
-       for (let Ts = 0; Ts < Ds.t; Ts++) {
+       for (let rx = 0; rx < hx.s; rx++) {
```

#### 4979. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39587` → after: `L40140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40140) · [Before (L39587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39587)

```diff
-         if (Ks(ws)) Qs += null !== (fs = ws.amount) && void 0 !== fs ? fs : 1
+         if (cx(Kx)) Hx += null !== (Ox = Kx.amount) && void 0 !== Ox ? Ox : 1
```

#### 4980. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39593-L39595` → after: `L40146-L40148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40146-L40148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40146-L40148) · [Before (L39593-L39595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39593-L39595)

```diff
-       if (fs !== Ts.o.GLIDING && Ds !== Ts.o.GLIDING) return;
-       const Ks = ss.YC.fTs(Qs);
-       if (Ks.gliderFuelCooldownEnd = 0, fs === Ts.o.GLIDING) {
+       if (Ox !== rx.q.GLIDING && hx !== rx.q.GLIDING) return;
+       const cx = xx.kF.Hrx(Hx);
+       if (cx.gliderFuelCooldownEnd = 0, Ox === rx.q.GLIDING) {
```

#### 4981. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39597-L39598` → after: `L40150-L40151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40150-L40151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40150-L40151) · [Before (L39597-L39598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39597-L39598)

```diff
-         const fs = null === (Fs = ss.YC.jTs(Qs)) || void 0 === Fs ? void 0 : Fs.inventory;
-         fs && null !== ls(fs) && ss.bloxd.startGliderFuelCooldown(Qs, Ks, ws.f.getFirecrackerCooldownMultiplier(fs.getItemAtSelectedSlot()))
+         const Ox = null === (tx = xx.kF.zrx(Hx)) || void 0 === tx ? void 0 : tx.inventory;
+         Ox && null !== Jx(Ox) && xx.bloxd.startGliderFuelCooldown(Hx, cx, Kx.e.getFirecrackerCooldownMultiplier(Ox.getItemAtSelectedSlot()))
```

#### 4982. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39602` → after: `L40155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40155) · [Before (L39602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39602)

```diff
-   38819: (ss, Qs, fs) => {
+   39188: (xx, Hx, Ox) => {
```

#### 4983. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39611` → after: `L40164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40164) · [Before (L39611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39611)

```diff
-   40017: (ss, Qs, fs) => {
+   40358: (xx, Hx, Ox) => {
```

#### 4984. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39613-L39614` → after: `L40166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40166) · [Before (L39613-L39614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39613-L39614)

```diff
-       b: () => Ds,
-       f: () => Fs,
+       c: () => hx,
```

#### 4985. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39616-L39619` → after: `L40168-L40172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40168-L40172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40168-L40172) · [Before (L39616-L39619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39616-L39619)

```diff
-       k: () => vs,
-       o: () => Hs,
-       r: () => Us,
-       s: () => ws
+       j: () => cx,
+       n: () => Sx,
+       q: () => ox,
+       s: () => Dx,
+       v: () => Kx
```

#### 4986. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39621` → after: `L40174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40174) · [Before (L39621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39621)

```diff
-     var Ts = fs(3072);
+     var rx = Ox(3250);
```

#### 4987. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39624` → after: `L40177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40177) · [Before (L39624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39624)

```diff
-       const Qs = new Ts.j(`blockBreakDrop|${ss}`);
+       const Hx = new rx.g(`blockBreakDrop|${xx}`);
```

#### 4988. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39629` → after: `L40182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40182) · [Before (L39629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39629)

```diff
-       ss.gravityMultiplier = 2, ss.friction = 4, ss.mK = .02, ss.ia = 0, ss.fluidDrag = .2
+       xx.gravityMultiplier = 2, xx.friction = 4, xx.Rc = .02, xx.XX = 0, xx.fluidDrag = .2
```

#### 4989. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39654` → after: `L40207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40207) · [Before (L39654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39654)

```diff
-   40197: (ss, Qs, fs) => {
+   40520: (xx, Hx, Ox) => {
```

#### 4990. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39656-L39657` → after: `L40209-L40210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40209-L40210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40209-L40210) · [Before (L39656-L39657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39656-L39657)

```diff
-       c: () => Ts,
-       e: () => Ds
+       b: () => rx,
+       f: () => hx
```

#### 4991. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39684` → after: `L40237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40237) · [Before (L39684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39684)

```diff
-   38911: (ss, Qs, fs) => {
+   39278: (xx, Hx, Ox) => {
```

#### 4992. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39701` → after: `L40254-L40255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40254-L40255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40254-L40255) · [Before (L39701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39701)

```diff
-       e: () => Ks,
+       c: () => cx,
+       d: () => rx,
```

#### 4993. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39703-L39704` → after: `L40257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40257) · [Before (L39703-L39704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39703-L39704)

```diff
-       l: () => Ds,
-       m: () => ws
+       i: () => Kx
```

#### 4994. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39707` → after: `L40260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40260) · [Before (L39707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39707)

```diff
-   38902: (ss, Qs, fs) => {
+   39273: (xx, Hx, Ox) => {
```

#### 4995. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39709` → after: `L40262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40262) · [Before (L39709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39709)

```diff
-       b: () => vs
+       e: () => Sx
```

#### 4996. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39711-L39712` → after: `L40264-L40265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40264-L40265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40264-L40265) · [Before (L39711-L39712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39711-L39712)

```diff
-     var Ts = fs(38911),
-       ws = fs(10664);
+     var rx = Ox(39278),
+       Kx = Ox(10785);
```

#### 4997. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39717` → after: `L40270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40270) · [Before (L39717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39717)

```diff
-     for (const Us of Object.keys(ws.o))(0, Ts.h)(Us) ? Ds.push(Us) : (0, Ts.m)(Us) && Ks.push(Us), (0, Ts.l)(Us) && ls.push(Us), (Us.includes(" Bed Head") || Us.includes(" Strongbed Head")) && Fs.push(Us);
+     for (const Dx of Object.keys(Kx.p))(0, rx.d)(Dx) ? hx.push(Dx) : (0, rx.i)(Dx) && cx.push(Dx), (0, rx.h)(Dx) && Jx.push(Dx), (Dx.includes(" Bed Head") || Dx.includes(" Strongbed Head")) && tx.push(Dx);
```

#### 4998. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39727` → after: `L40280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40280) · [Before (L39727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39727)

```diff
-   40486: (ss, Qs, fs) => {
+   40812: (xx, Hx, Ox) => {
```

#### 4999. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39729-L39730` → after: `L40282-L40283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40282-L40283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40282-L40283) · [Before (L39729-L39730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39729-L39730)

```diff
-       c: () => Ds,
-       g: () => Us
+       b: () => hx,
+       e: () => Dx
```

#### 5000. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39732-L39733` → after: `L40285-L40286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40285-L40286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40285-L40286) · [Before (L39732-L39733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39732-L39733)

```diff
-     var Ts = fs(40483),
-       ws = fs(40492);
+     var rx = Ox(40805),
+       Kx = Ox(40816);
```

#### 5001. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39742` → after: `L40295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40295) · [Before (L39742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39742)

```diff
-       const Us = (0, Ts.b)(Qs),
+       const Dx = (0, rx.e)(Hx),
```

#### 5002. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39744` → after: `L40297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40297) · [Before (L39744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39744)

```diff
-         as = Us.physicsBodyDimensions.height,
+         ix = Dx.physicsBodyDimensions.height,
```

#### 5003. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39747-L39750` → after: `L40300-L40303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40300-L40303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40300-L40303) · [Before (L39747-L39750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39747-L39750)

```diff
-         As = Math.min(Math.max(Hs * ss, Ks), ws.f),
-         Ms = Math.min(Math.max(as * ss, ls), ws.e),
-         ys = Math.max(Bs * Math.min(ss, ws.f / Hs), Fs),
-         es = Math.max(Os * Math.min(ss, ws.e / as), vs);
+         jx = Math.min(Math.max(ox * xx, cx), Kx.d),
+         Nx = Math.min(Math.max(ix * xx, Jx), Kx.c),
+         Ax = Math.max(Xx * Math.min(xx, Kx.d / ox), tx),
+         fx = Math.max(Ix * Math.min(xx, Kx.c / ix), Sx);
```

#### 5004. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39756` → after: `L40309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40309) · [Before (L39756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39756)

```diff
-         shadowSize: Ds * ss * (null !== (fs = Us.modelScale) && void 0 !== fs ? fs : 1)
+         shadowSize: hx * xx * (null !== (Ox = Dx.modelScale) && void 0 !== Ox ? Ox : 1)
```

#### 5005. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39760` → after: `L40313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40313) · [Before (L39760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39760)

```diff
-   39730: (ss, Qs, fs) => {
+   40079: (xx, Hx, Ox) => {
```

#### 5006. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39763-L39764` → after: `L40317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40317) · [Before (L39763-L39764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39763-L39764)

```diff
-       h: () => vs,
-       l: () => ls
+       h: () => Jx
```

#### 5007. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39766-L39767` → after: `L40319-L40320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40319-L40320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40319-L40320) · [Before (L39766-L39767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39766-L39767)

```diff
-     var Ts = fs(39737),
-       ws = fs(4106),
+     var rx = Ox(40081),
+       Kx = Ox(4187),
```

#### 5008. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39771` → after: `L40324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40324) · [Before (L39771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39771)

```diff
-       return `${ss}|${Qs}|${fs}`
+       return `${xx}|${Hx}|${Ox}`
```

#### 5009. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39778` → after: `L40331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40331) · [Before (L39778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39778)

```diff
-     const Fs = fs(192).i.BH;
+     const tx = Ox(212).i.Ro;
```

#### 5010. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39786` → after: `L40339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40339) · [Before (L39786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39786)

```diff
-   39662: (ss, Qs, fs) => {
+   40005: (xx, Hx, Ox) => {
```

#### 5011. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39788-L39793` → after: `L40341-L40345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40341-L40345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40341-L40345) · [Before (L39788-L39793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39788-L39793)

```diff
-       e: () => hs,
-       i: () => ks,
-       n: () => ts,
-       l: () => ds,
-       o: () => rs,
-       p: () => Zs,
+       b: () => Fx,
+       f: () => Yx,
+       j: () => bx,
+       h: () => Gx,
+       m: () => Mx,
```

#### 5012. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39795` → after: `L40347-L40348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40347-L40348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40347-L40348) · [Before (L39795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39795)

```diff
-       r: () => us
+       s: () => mx,
+       w: () => Qx
```

#### 5013. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39797-L39799` → after: `L40350-L40352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40350-L40352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40350-L40352) · [Before (L39797-L39799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39797-L39799)

```diff
-     var Ts = fs(7623),
-       ws = fs(39665),
-       Ds = fs(351);
+     var rx = Ox(7781),
+       Kx = Ox(40011),
+       hx = Ox(409);
```

#### 5014. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39801` → after: `L40354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40354) · [Before (L39801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39801)

```diff
-         mK: .25,
+         Rc: .25,
```

#### 5015. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39811` → after: `L40364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40364) · [Before (L39811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39811)

```diff
-         canAutoStepByBlock: Object.fromEntries(Ds.Ic.map((ss => [ss, !0]))),
+         canAutoStepByBlock: Object.fromEntries(hx.Ac.map((xx => [xx, !0]))),
```

#### 5016. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39820` → after: `L40373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40373) · [Before (L39820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39820)

```diff
-         speedMultiplierByBlock: Object.fromEntries(Ds.Ic.map((ss => [ss, 40]))),
+         speedMultiplierByBlock: Object.fromEntries(hx.Ac.map((xx => [xx, 40]))),
```

#### 5017. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39827-L39828` → after: `L40380-L40381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40380-L40381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40380-L40381) · [Before (L39827-L39828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39827-L39828)

```diff
-         [Ts.g.WOOD]: {},
-         [Ts.g.OBSIDIAN]: {
+         [rx.i.WOOD]: {},
+         [rx.i.OBSIDIAN]: {
```

#### 5018. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39834` → after: `L40387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40387) · [Before (L39834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39834)

```diff
-         [Ts.g.SPEED]: {
+         [rx.i.SPEED]: {
```

#### 5019. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39860` → after: `L40413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40413) · [Before (L39860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39860)

```diff
-         mK: 2.5,
+         Rc: 2.5,
```

#### 5020. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39891` → after: `L40444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40444) · [Before (L39891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39891)

```diff
-         mK: 3,
+         Rc: 3,
```

#### 5021. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39913` → after: `L40466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40466) · [Before (L39913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39913)

```diff
-     function as(ss, Qs) {
+     function ix(xx, Hx) {
```

#### 5022. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39930-L39933` → after: `L40483-L40486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40483-L40486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40483-L40486) · [Before (L39930-L39933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39930-L39933)

```diff
-       [Ts.k.KART]: {},
-       [Ts.k.OFF_ROADER]: Hs,
-       [Ts.k.CAR]: {
-         mK: 2.75,
+       [rx.m.KART]: {},
+       [rx.m.OFF_ROADER]: ox,
+       [rx.m.CAR]: {
+         Rc: 2.75,
```

#### 5023. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L39958-L39963` → after: `L40511-L40516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40511-L40516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40511-L40516) · [Before (L39958-L39963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L39958-L39963)

```diff
-       [Ts.k.GOLD_MINING_DRILL]: as("Gold Mining Drill", 5),
-       [Ts.k.IRON_MINING_DRILL]: as("Iron Mining Drill", 4),
-       [Ts.k.DIAMOND_MINING_DRILL]: as("Diamond Mining Drill", 6),
-       [Ts.k.MOONSTONE_MINING_DRILL]: as("Moonstone Mining Drill", 7),
-       [Ts.k.ARMORED_CAR]: {
-         mK: 4.5,
+       [rx.m.GOLD_MINING_DRILL]: ix("Gold Mining Drill", 5),
+       [rx.m.IRON_MINING_DRILL]: ix("Iron Mining Drill", 4),
+       [rx.m.DIAMOND_MINING_DRILL]: ix("Diamond Mining Drill", 6),
+       [rx.m.MOONSTONE_MINING_DRILL]: ix("Moonstone Mining Drill", 7),
+       [rx.m.ARMORED_CAR]: {
+         Rc: 4.5,
```

#### 5024. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40016` → after: `L40569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40569) · [Before (L40016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40016)

```diff
-           activeMovementType: Ts.o.GLIDING,
+           activeMovementType: rx.q.GLIDING,
```

#### 5025. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40023-L40024` → after: `L40576-L40577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40576-L40577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40576-L40577) · [Before (L40023-L40024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40023-L40024)

```diff
-         [Ts.n.WOOD]: {},
-         [Ts.n.IRON]: {
+         [rx.p.WOOD]: {},
+         [rx.p.IRON]: {
```

#### 5026. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40027` → after: `L40580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40580) · [Before (L40027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40027)

```diff
-         [Ts.n.GOLD]: {
+         [rx.p.GOLD]: {
```

#### 5027. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40030` → after: `L40583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40583) · [Before (L40030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40030)

```diff
-         [Ts.n.DIAMOND]: {
+         [rx.p.DIAMOND]: {
```

#### 5028. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40039` → after: `L40592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40592) · [Before (L40039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40039)

```diff
-           activeMovementType: Ts.o.FLOATING,
+           activeMovementType: rx.q.FLOATING,
```

#### 5029. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40053-L40068` → after: `L40606-L40621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40606-L40621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40606-L40621) · [Before (L40053-L40068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40053-L40068)

```diff
-         [Ts.d.YELLOW]: ns("Yellow"),
-         [Ts.d.WHITE]: ns("White"),
-         [Ts.d.RED]: ns("Red"),
-         [Ts.d.PURPLE]: ns("Purple"),
-         [Ts.d.PINK]: ns("Pink"),
-         [Ts.d.ORANGE]: ns("Orange"),
-         [Ts.d.MAGENTA]: ns("Magenta"),
-         [Ts.d.LIME]: ns("Lime"),
-         [Ts.d.LIGHT_GRAY]: ns("Light Gray"),
-         [Ts.d.LIGHT_BLUE]: ns("Light Blue"),
-         [Ts.d.GREEN]: ns("Green"),
-         [Ts.d.GRAY]: ns("Gray"),
-         [Ts.d.CYAN]: ns("Cyan"),
-         [Ts.d.BROWN]: ns("Brown"),
-         [Ts.d.BLUE]: ns("Blue"),
-         [Ts.d.BLACK]: ns("Black")
+         [rx.e.YELLOW]: Tx("Yellow"),
+         [rx.e.WHITE]: Tx("White"),
+         [rx.e.RED]: Tx("Red"),
+         [rx.e.PURPLE]: Tx("Purple"),
+         [rx.e.PINK]: Tx("Pink"),
+         [rx.e.ORANGE]: Tx("Orange"),
+         [rx.e.MAGENTA]: Tx("Magenta"),
+         [rx.e.LIME]: Tx("Lime"),
+         [rx.e.LIGHT_GRAY]: Tx("Light Gray"),
+         [rx.e.LIGHT_BLUE]: Tx("Light Blue"),
+         [rx.e.GREEN]: Tx("Green"),
+         [rx.e.GRAY]: Tx("Gray"),
+         [rx.e.CYAN]: Tx("Cyan"),
+         [rx.e.BROWN]: Tx("Brown"),
+         [rx.e.BLUE]: Tx("Blue"),
+         [rx.e.BLACK]: Tx("Black")
```

#### 5030. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40075` → after: `L40628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40628) · [Before (L40075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40075)

```diff
-           icon: `${ss} Balloon`,
+           icon: `${xx} Balloon`,
```

#### 5031. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40081` → after: `L40634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40634) · [Before (L40081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40081)

```diff
-       [Ts.u.ROTATION_1]: {
+       [rx.v.ROTATION_1]: {
```

#### 5032. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40084` → after: `L40637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40637) · [Before (L40084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40084)

```diff
-       [Ts.u.ROTATION_2]: {
+       [rx.v.ROTATION_2]: {
```

#### 5033. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40087` → after: `L40640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40640) · [Before (L40087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40087)

```diff
-       [Ts.u.ROTATION_3]: {
+       [rx.v.ROTATION_3]: {
```

#### 5034. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40090` → after: `L40643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40643) · [Before (L40090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40090)

```diff
-       [Ts.u.ROTATION_4]: {
+       [rx.v.ROTATION_4]: {
```

#### 5035. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40094` → after: `L40647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40647) · [Before (L40094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40094)

```diff
-     var cs = fs(10664),
+     var Px = Ox(10785),
```

#### 5036. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40101` → after: `L40654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40654) · [Before (L40101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40101)

```diff
-           ...ws.d,
+           ...Kx.i,
```

#### 5037. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40168` → after: `L40721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40721) · [Before (L40168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40168)

```diff
-           ws[Ks] = ls === fs ? Ts : Qs(ls)
+           Kx[cx] = Jx === Ox ? rx : Hx(Jx)
```

#### 5038. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40178` → after: `L40731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40731) · [Before (L40178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40178)

```diff
-       return (0, Ds.Oc)(ss) ? null : (0, Ds.db)(cs.o, (Qs => {
+       return (0, hx.Dc)(xx) ? null : (0, hx._)(Px.p, (Hx => {
```

#### 5039. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40180` → after: `L40733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40733) · [Before (L40180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40180)

```diff
-         return null !== (fs = ss[(0, cs.g)(Qs)]) && void 0 !== fs ? fs : 1
+         return null !== (Ox = xx[(0, Px.f)(Hx)]) && void 0 !== Ox ? Ox : 1
```

#### 5040. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40185-L40186` → after: `L40738-L40739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40738-L40739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40738-L40739) · [Before (L40185-L40186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40185-L40186)

```diff
-       return (0, Ds.Oc)(ss) ? null : (0, Ds.db)(cs.o, (Qs => {
-         const fs = ss[(0, cs.g)(Qs)];
+       return (0, hx.Dc)(xx) ? null : (0, hx._)(Px.p, (Hx => {
+         const Ox = xx[(0, Px.f)(Hx)];
```

#### 5041. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40204` → after: `L40757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40757) · [Before (L40204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40204)

```diff
-       [Ts.s.DEFAULT]: new Cs(ws.d, {}),
+       [rx.s.DEFAULT]: new Wx(Kx.i, {}),
```

#### 5042. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40221` → after: `L40774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40774) · [Before (L40221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40221)

```diff
-         mK: 1,
+         Rc: 1,
```

#### 5043. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40238` → after: `L40791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40791) · [Before (L40238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40238)

```diff
-         mK: .5,
+         Rc: .5,
```

#### 5044. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40283` → after: `L40836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40836) · [Before (L40283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40283)

```diff
-       return null !== ss.fixedHeading ? ss.fixedHeading : ss.steering ? Qs : fs
+       return null !== xx.fixedHeading ? xx.fixedHeading : xx.steering ? Hx : Ox
```

#### 5045. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40286` → after: `L40839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40839) · [Before (L40286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40286)

```diff
-   39691: (ss, Qs, fs) => {
+   40031: (xx, Hx, Ox) => {
```

#### 5046. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40290-L40291` → after: `L40843-L40844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40843-L40844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40843-L40844) · [Before (L40290-L40291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40290-L40291)

```diff
-     var Ts = fs(10664),
-       ws = fs(351);
+     var rx = Ox(10785),
+       Kx = Ox(409);
```

#### 5047. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40366` → after: `L40919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40919) · [Before (L40366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40366)

```diff
-       Ks = (0, ws.db)(Ts.o, (ss => {
+       cx = (0, Kx._)(rx.p, (xx => {
```

#### 5048. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40368-L40369` → after: `L40921-L40922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40921-L40922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40921-L40922) · [Before (L40368-L40369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40368-L40369)

```diff
-         const Fs = (0, Ts.g)(ss);
-         return null !== (Qs = null !== (fs = null === (ws = Ds[Fs]) || void 0 === ws ? void 0 : ws.upForceScalar) && void 0 !== fs ? fs : null === (Ks = Ts.o[ss]) || void 0 === Ks || null === (ls = Ks.climbableInside) || void 0 === ls ? void 0 : ls.upForceScalar) && void 0 !== Qs … [truncated]
+         const tx = (0, rx.f)(xx);
+         return null !== (Hx = null !== (Ox = null === (Kx = hx[tx]) || void 0 === Kx ? void 0 : Kx.upForceScalar) && void 0 !== Ox ? Ox : null === (cx = rx.p[xx]) || void 0 === cx || null === (Jx = cx.climbableInside) || void 0 === Jx ? void 0 : Jx.upForceScalar) && void 0 !== Hx … [truncated]
```

#### 5049. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40372` → after: `L40925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40925) · [Before (L40372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40372)

```diff
-   39791: (ss, Qs, fs) => {
+   40130: (xx, Hx, Ox) => {
```

#### 5050. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40377` → after: `L40930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40930) · [Before (L40377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40377)

```diff
-       d: () => ws,
+       e: () => Kx,
```

#### 5051. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40379-L40381` → after: `L40932-L40934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40932-L40934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40932-L40934) · [Before (L40379-L40381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40379-L40381)

```diff
-       j: () => Ts,
-       l: () => Ds,
-       o: () => Ks
+       h: () => rx,
+       i: () => hx,
+       j: () => cx
```

#### 5052. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40384` → after: `L40937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40937) · [Before (L40384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40384)

```diff
-       lq: 0,
+       oq: 0,
```

#### 5053. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40391` → after: `L40944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40944) · [Before (L40391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40391)

```diff
-       const Fs = Ds ? ss.lq + Ks : 0;
+       const tx = hx ? xx.oq + cx : 0;
```

#### 5054. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40393` → after: `L40946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40946) · [Before (L40393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40393)

```diff
-         lq: Fs,
+         oq: tx,
```

#### 5055. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40406` → after: `L40959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40959) · [Before (L40406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40406)

```diff
-   7614: (ss, Qs, fs) => {
+   7779: (xx, Hx, Ox) => {
```

#### 5056. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40410` → after: `L40963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40963) · [Before (L40410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40410)

```diff
-       i: () => as
+       k: () => ix
```

#### 5057. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40412` → after: `L40965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40965) · [Before (L40412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40412)

```diff
-     var Ts = fs(7623);
+     var rx = Ox(7781);
```

#### 5058. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40425` → after: `L40978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40978) · [Before (L40425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40425)

```diff
-         this.mT = 0, this.iT = 0, this.yVelocity = 0
+         this.lr = 0, this.er = 0, this.yVelocity = 0
```

#### 5059. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40428` → after: `L40981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40981) · [Before (L40428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40428)

```diff
-         this.mT = 0, this.iT = 0, this.yVelocity = 0
+         this.lr = 0, this.er = 0, this.yVelocity = 0
```

#### 5060. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40432` → after: `L40985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40985) · [Before (L40432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40432)

```diff
-     function as(ss, Qs, fs, Ts) {
+     function ix(xx, Hx, Ox, rx) {
```

#### 5061. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40434-L40437` → after: `L40987-L40990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40987-L40990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40987-L40990) · [Before (L40434-L40437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40434-L40437)

```diff
-       ss.mT = Qs ? Math.min(ss.mT + Ks / Ds * ws, Ks) : 0, 0 === fs ? ss.iT = 0 : Ts ? ss.iT = ws : ss.iT += ws;
-       const Hs = Math.min(ss.iT, Ds) / Ds,
-         as = (ls + Hs * Fs) * fs;
-       return ss.yVelocity *= Math.pow(vs, ws), Math.abs(ss.yVelocity) < Us && (ss.yVelocity = 0), as
+       xx.lr = Hx ? Math.min(xx.lr + cx / hx * Kx, cx) : 0, 0 === Ox ? xx.er = 0 : rx ? xx.er = Kx : xx.er += Kx;
+       const ox = Math.min(xx.er, hx) / hx,
+         ix = (Jx + ox * tx) * Ox;
+       return xx.yVelocity *= Math.pow(Sx, Kx), Math.abs(xx.yVelocity) < Dx && (xx.yVelocity = 0), ix
```

#### 5062. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40440` → after: `L40993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40993) · [Before (L40440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40440)

```diff
-   40492: (ss, Qs, fs) => {
+   40816: (xx, Hx, Ox) => {
```

#### 5063. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40442-L40443` → after: `L40995-L40996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R40995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L40995-L40996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L40995-L40996) · [Before (L40442-L40443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40442-L40443)

```diff
-       e: () => ws,
-       f: () => Ts
+       c: () => Kx,
+       d: () => rx
```

#### 5064. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40449` → after: `L41002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41002) · [Before (L40449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40449)

```diff
-   39656: (ss, Qs, fs) => {
+   4e4: (xx, Hx, Ox) => {
```

#### 5065. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40451-L40453` → after: `L41004-L41006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41004-L41006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41004-L41006) · [Before (L40451-L40453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40451-L40453)

```diff
-       d: () => Fs,
-       f: () => Ks,
-       g: () => ls
+       c: () => tx,
+       g: () => cx,
+       h: () => Jx
```

#### 5066. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40455` → after: `L41008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41008) · [Before (L40455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40455)

```diff
-     var Ts = fs(363),
+     var rx = Ox(422),
```

#### 5067. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40457` → after: `L41010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41010) · [Before (L40457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40457)

```diff
-       Ds = fs(351);
+       hx = Ox(409);
```

#### 5068. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40459-L40460` → after: `L41012-L41013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41012-L41013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41012-L41013) · [Before (L40459-L40460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40459-L40460)

```diff
-     var vs, Us, Hs, as, Bs, Os, As, Ms, ys;
-     const es = [0, 1, 8, 255, "length", 111, 62, 121, "a", "e", "undefined", 2, 63, 6, "fromCodePoint", 7, 12, "push", "b", "c", 112, 3, 214, 17, 91, 5, 8191, 88, 13, 14, "d", "h", 36, 122, "f", 235, 123, "g", 97, 4, 200, 47, 1023, 65536, 229, 10, 55296, 56320, 128, 31, 15, 18, 3 … [truncated]
+     var Sx, Dx, ox, ix, Xx, Ix, jx, Nx, Ax;
+     const fx = [155, 0, 1, 245, 132, "a", "i", 7, 5, 6, 4, 8, 255, "length", "undefined", "c", 63, "fromCodePoint", 12, "push", "b", 106, 2, 90, 56, 9, "g", 91, 248, 142, 8191, 88, 13, 14, "d", 94, 71, 130, "f", 247, 107, 108, 109, 110, "PI", 117, 118, 119, 3, 123, "speed", 124,  … [truncated]
```

#### 5069. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40463-L40468` → after: `L41016-L41019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41016-L41019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41016-L41019) · [Before (L40463-L40468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40463-L40468)

```diff
-       return ss[es[4]] = es[1], typeof vs[ss[es[0]]] === es[10] ? vs[ss[es[0]]] = function(ss) {
-         var Qs, fs, Ts, ws, Ds, Ks, ls;
-         for (Zs(Qs = "" + (ss || ""), fs = Qs.length, Ts = [], ws = es[0], Ds = es[0], Ks = -es[1]), ls = es[0]; ls < fs; ls++) {
-           var Fs = 'u>KVl~^U]_mPA<J`;2!zR*/@1xh+5eB4CbZDM7"Xt?E.nsvF,9ILG:rw8%ygoq0H(i[Nc|)}p{fS3WY&QkTdO#j$=6a'.indexOf(Qs[ls]);
-           if (Fs !== -es[1])
-             if (Ks < es[0]) Ks = Fs;
+       return xx[fx[13]] = fx[2], typeof Sx[xx[fx[1]]] === fx[14] ? Sx[xx[fx[1]]] = function(...xx) {
+         for (Fx(xx[fx[13]] = fx[2], xx[fx[5]] = '},~_4>(0`1?Gq9r%3Yxmk[zEPFKBtO6npjg=w#8SdAX|]2Iovl5e&U$^QJbWcT:uH!i.{s*@DCfhN<L7"/y+R)VaZM;', xx[fx[0]] = "" + (xx[fx[1]] || ""), xx[fx[4]] = xx[fx[0]].length, xx[fx[10]] = [], xx[fx[8]] = fx[1], xx[fx[9]] = fx[1], xx[fx[7]] = -fx[ … [truncated]
+           if (xx[fx[6]] = xx[fx[5]].indexOf(xx[fx[0]][xx[-fx[3]]]), xx[fx[6]] !== -fx[2])
+             if (xx[fx[7]] < fx[1]) xx[fx[7]] = xx[fx[6]];
```

#### 5070. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40470` → after: `L41021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41021) · [Before (L40470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40470)

```diff
-               Zs(Ks += Fs * es[24], ws |= Ks << Ds, Ds += (Ks & es[26]) > es[27] ? es[28] : es[29]);
+               Fx(xx[fx[7]] += xx[fx[6]] * fx[27], xx[fx[8]] |= xx[fx[7]] << xx[fx[9]], xx[fx[9]] += (xx[fx[7]] & fx[30]) > fx[31] ? fx[32] : fx[33]);
```

#### 5071. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40472-L40478` → after: `L41023-L41027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41023-L41027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41023-L41027) · [Before (L40472-L40478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40472-L40478)

```diff
-                 Zs(Ts.push(ws & es[3]), ws >>= es[2], Ds -= es[2])
-               } while (Ds > es[15]);
-               Ks = -es[1]
-             }
-         }
-         return Ks > -es[1] && Ts.push((ws | Ks << Ds) & es[3]), Ns(Ts)
-       }(Us[ss[es[0]]]) : vs[ss[es[0]]]
+                 Fx(xx[fx[10]].push(xx[fx[8]] & fx[12]), xx[fx[8]] >>= fx[11], xx[fx[9]] -= fx[11])
+               } while (xx[fx[9]] > fx[7]);
+               xx[fx[7]] = -fx[2]
+             } return xx[fx[7]] > -fx[2] && xx[fx[10]].push((xx[fx[8]] | xx[fx[7]] << xx[fx[9]]) & fx[12]), ax(xx[fx[10]])
+       }(Dx[xx[fx[1]]]) : Sx[xx[fx[1]]]
```

#### 5072. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40482` → after: `L41031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41031) · [Before (L40482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40482)

```diff
-       return ss[es[4]] = es[1], typeof as !== es[10] && as ? (new as).decode(new Bs(ss[es[0]])) : typeof Os !== es[10] && Os ? Os.from(ss[es[0]]).toString("utf-8") : ys(ss[es[0]])
+       return xx[fx[13]] = fx[2], typeof ix !== fx[14] && ix ? (new ix).decode(new Xx(xx[fx[1]])) : typeof Ix !== fx[14] && Ix ? Ix.from(xx[fx[1]]).toString("utf-8") : Ax(xx[fx[1]])
```

#### 5073. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40484-L40487` → after: `L41033-L41034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41033-L41034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41033-L41034) · [Before (L40484-L40487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40484-L40487)

```diff
- 
-     function cs() {}
-     Zs(vs = {}, Us = ['8iiLE9k>R_;&ik>@?L54qON|Sit,0kt"Q4p^}:~:}y$fKx}7R}_^c,?|^', "<cu+/IM!d_,9DJ+DOZ]Y<|WHHHC|{1SXY0~4rH*?S8r", "uAzp||nt/zH*b,0E]c!eZ#Ave!3H@K", 'gg9r&wi<{RuLQ+MBpL"{<', "m9zf+g/v%J2c!7|7Z@<U", 'aVyCAM{e(AdI(+|!/h$GlovG?J()j)S"E%EWB{0!.0~@ndO5[ru^h', "u[)wGW{LB … [truncated]
-       Zs(ss[es[4]] = es[0], ss[es[8]] = [function() {
+     Fx(Sx = {}, Dx = ['$q`6p&%0Z9204+i614l("@^E>9#^lDxt[I7C|"=9)Ha*s9nO+e!p.7XPxmw', "KIEjiU2,i1l", "0lYe%8?6Y$3#)P(Fa!@lwd:~.$0h0+DK:v[&VLwf;:p", 'e@+<hsfqVb"%!wKO,p)K8{eoEb%6?TFOj1pCUR|hXrjBgl3g.tD(_/%o>', "q4plLNJEi%", "bK/(&ePwU$c&vo|KKd{f3JAug$7UK>fnP@D1%^{(~u;<!#vBU!ie}V<,l … [truncated]
+       var xx, Hx, Ox, rx = [function() {
```

#### 5074. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40495` → after: `L41042-L41043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41042-L41043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41042-L41043) · [Before (L40495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40495)

```diff
-       }], ss[es[5]] = es[57], ss[-es[6]] = []);
+       }];
+       Fx(xx = void 0, Hx = []);
```

#### 5075. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40497` → after: `L41045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41045) · [Before (L40497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40497)

```diff
-         Zs(ss[es[5]] = Object, ss[-es[6]][es[17]]("".__proto__.constructor.name))
+         Fx(xx = Object, Hx[fx[19]]("".__proto__.constructor.name))
```

#### 5076. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40499-L40502` → after: `L41047-L41051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41047-L41051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41047-L41051) · [Before (L40499-L40502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40499-L40502)

```diff
-       ss: for (ss[-es[7]] = es[0]; ss[-es[7]] < ss[es[8]][es[4]]; ss[-es[7]]++) try {
-         for (ss[es[5]] = ss[es[8]][ss[-es[7]]](), ss[es[9]] = es[0]; ss[es[9]] < ss[-es[6]][es[4]]; ss[es[9]]++)
-           if (typeof ss[es[5]][ss[-es[6]][ss[es[9]]]] === es[10]) continue ss;
-         return ss[es[5]]
+       xx: for (Ox = fx[1]; Ox < rx[fx[13]]; Ox++) try {
+         var Kx;
+         for (xx = rx[Ox](), Kx = fx[1]; Kx < Hx[fx[13]]; Kx++)
+           if (typeof xx[Hx[Kx]] === fx[14]) continue xx;
+         return xx
```

#### 5077. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40504-L40506` → after: `L41053-L41055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41053-L41055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41053-L41055) · [Before (L40504-L40506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40504-L40506)

```diff
-       return ss[es[5]] || this
-     }() || {}, as = Hs.TextDecoder, Bs = Hs.Uint8Array, Os = Hs.SU, As = Hs.String || String, Ms = Hs.Array || Array, ys = function(...ss) {
-       return Zs(ss[es[4]] = es[0], ss[es[18]] = new Ms(es[48]), ss[es[19]] = As[es[14]] || As.fromCharCode, ss[es[11]] = []),
+       return xx || this
+     }() || {}, ix = ox.TextDecoder, Xx = ox.Uint8Array, Ix = ox.Po, jx = ox.String || String, Nx = ox.Array || Array, Ax = function(...xx) {
+       return Fx(xx[fx[13]] = fx[1], xx[fx[5]] = new Nx(fx[56]), xx[fx[20]] = jx[fx[17]] || jx.fromCharCode, xx[fx[15]] = []),
```

#### 5078. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40509-L40510` → after: `L41058-L41059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41058-L41059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41058-L41059) · [Before (L40509-L40510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40509-L40510)

```diff
-           for (Zs(Ts = void 0, ws = Qs[es[4]], ss[es[11]][es[4]] = es[0]), Ds = es[0]; Ds < ws;) Zs(Ts = Qs[Ds++], Ts <= es[61] ? fs = Ts : Ts <= 223 ? fs = (Ts & es[49]) << es[13] | Qs[Ds++] & es[12] : Ts <= 239 ? fs = (Ts & es[50]) << es[16] | (Qs[Ds++] & es[12]) << es[13] | Qs … [truncated]
-           return ss[es[11]].join("")
+           for (Fx(rx = void 0, Kx = Hx[fx[13]], xx[fx[15]][fx[13]] = fx[1]), hx = fx[1]; hx < Kx;) Fx(rx = Hx[hx++], rx <= fx[52] ? Ox = rx : rx <= 223 ? Ox = (31 & rx) << fx[9] | Hx[hx++] & fx[16] : rx <= 239 ? Ox = (15 & rx) << fx[18] | (Hx[hx++] & fx[16]) << fx[9] | Hx[hx++] & … [truncated]
+           return xx[fx[15]].join("")
```

#### 5079. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40513-L40516` → after: `L41062-L41065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41062-L41065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41062-L41065) · [Before (L40513-L40516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40513-L40516)

```diff
-     const Gs = ws()[ns(es[20])](),
-       Cs = ws()[ns(es[20])](),
-       ks = ws()[ns(es[20])](),
-       hs = es[16];
+     const Px = Kx()[Tx(fx[21])](),
+       zx = Kx()[Tx(fx[21])](),
+       Wx = Kx()[Tx(fx[21])](),
+       Yx = fx[18];
```

#### 5080. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40523-L40526` → after: `L41072-L41075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41072-L41075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41072-L41075) · [Before (L40523-L40526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40523-L40526)

```diff
-         return ss[es[4]] = es[1], typeof vs[ss[es[0]]] === es[10] ? vs[ss[es[0]]] = function(...ss) {
-           for (Zs(ss[es[4]] = es[1], ss[es[1]] = 'E"X0j!p3V|DT9wn<6}Av>x51%GziJ[(Sf7`y8{eY.NF&;uU2=dq*:^B4H@M,)?/_oLPK]+h$g~#rCQItRbslacZOmkW', ss[es[18]] = "" + (ss[es[0]] || ""), ss[es[21]] = ss[es[18]].length, ss[es[30]] = [], ss[es[25]] = es[0], ss[es[13]] = es[0], ss[es[23]] … [truncated]
-             if (ss[es[22]] = ss[es[1]].indexOf(ss[es[18]][ss[es[2]]]), ss[es[22]] !== -es[1])
-               if (ss[es[23]] < es[0]) ss[es[23]] = ss[es[22]];
+         return xx[fx[13]] = fx[2], typeof Sx[xx[fx[1]]] === fx[14] ? Sx[xx[fx[1]]] = function(...xx) {
+           for (Fx(xx[fx[13]] = fx[2], xx[fx[2]] = 'XOAzxb3.B4P0TY[mJ(lIy}EUSo,g2r<?H$hsj{f]*1!&6;i_^dCR~F8QG)DZ@ukeWKN5LvM:>q#=a+V|tc7w%`"p9/n', xx[fx[22]] = "" + (xx[fx[1]] || ""), xx[fx[24]] = xx[fx[22]].length, xx[fx[34]] = [], xx[fx[28]] = fx[1], xx[fx[29]] = fx[1], xx[fx[26] … [truncated]
+             if (xx[fx[25]] = xx[fx[2]].indexOf(xx[fx[22]][xx[fx[23]]]), xx[fx[25]] !== -fx[2])
+               if (xx[fx[26]] < fx[1]) xx[fx[26]] = xx[fx[25]];
```

#### 5081. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40528` → after: `L41077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41077) · [Before (L40528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40528)

```diff
-                 Zs(ss[es[23]] += ss[es[22]] * es[24], ss[es[25]] |= ss[es[23]] << ss[es[13]], ss[es[13]] += (ss[es[23]] & es[26]) > es[27] ? es[28] : es[29]);
+                 Fx(xx[fx[26]] += xx[fx[25]] * fx[27], xx[fx[28]] |= xx[fx[26]] << xx[fx[29]], xx[fx[29]] += (xx[fx[26]] & fx[30]) > fx[31] ? fx[32] : fx[33]);
```

#### 5082. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40530-L40534` → after: `L41079-L41083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41079-L41083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41079-L41083) · [Before (L40530-L40534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40530-L40534)

```diff
-                   Zs(ss[es[30]].push(ss[es[25]] & es[3]), ss[es[25]] >>= es[2], ss[es[13]] -= es[2])
-                 } while (ss[es[13]] > es[15]);
-                 ss[es[23]] = -es[1]
-               } return ss[es[23]] > -es[1] && ss[es[30]].push((ss[es[25]] | ss[es[23]] << ss[es[13]]) & es[3]), Ns(ss[es[30]])
-         }(Us[ss[es[0]]]) : vs[ss[es[0]]]
+                   Fx(xx[fx[34]].push(xx[fx[28]] & fx[12]), xx[fx[28]] >>= fx[11], xx[fx[29]] -= fx[11])
+                 } while (xx[fx[29]] > fx[7]);
+                 xx[fx[26]] = -fx[2]
+               } return xx[fx[26]] > -fx[2] && xx[fx[34]].push((xx[fx[28]] | xx[fx[26]] << xx[fx[29]]) & fx[12]), ax(xx[fx[34]])
+         }(Dx[xx[fx[1]]]) : Sx[xx[fx[1]]]
```

#### 5083. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40536` → after: `L41085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41085) · [Before (L40536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40536)

```diff
-       if (ss[es[4]] = es[64], !ss[es[1]][Qs(es[67]) + Qs(es[68]) + Qs(es[69]) + Qs(es[70])]) {
+       if (xx[fx[13]] = fx[25], !xx[fx[2]][Hx(fx[40]) + Hx(fx[41]) + Hx(fx[42]) + Hx(fx[43])]) {
```

#### 5084. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40538-L40540` → after: `L41087-L41089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41087-L41089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41087-L41089) · [Before (L40538-L40540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40538-L40540)

```diff
-           for (Zs(ss[es[4]] = es[1], ss[es[1]] = 'so)MEetmXPfpqGHQZSlUriAVbNWFKBgaT/>1*h#_ORC?LYn~d|kj%cI2D!Jv;:z4"&<^`$=xy(56@7][u0+w{3,89}.', ss[es[11]] = "" + (ss[es[0]] || ""), ss[es[21]] = ss[es[11]].length, ss[es[30]] = [], ss[es[33]] = es[0], ss[es[34]] = es[0], ss[es[15]] … [truncated]
-             if (ss[-es[32]] = ss[es[1]].indexOf(ss[es[11]][ss[es[31]]]), ss[-es[32]] !== -es[1])
-               if (ss[es[15]] < es[0]) ss[es[15]] = ss[-es[32]];
+           for (Fx(xx[fx[13]] = fx[2], xx[fx[2]] = 'U0u9QMJCO1i%hd,RSez^&/_3`2=?(.7V}*ArIb6+{L;>c@NZ4vFPtlaysE)]<kX:Y8G|D~[pwg"j5$xm#!fKHTBnqoW', xx[fx[22]] = "" + (xx[fx[1]] || ""), xx[-fx[36]] = xx[fx[22]].length, xx[fx[39]] = [], xx[fx[8]] = fx[1], xx[fx[38]] = fx[1], xx[fx[7]] … [truncated]
+             if (xx[fx[37]] = xx[fx[2]].indexOf(xx[fx[22]][xx[fx[35]]]), xx[fx[37]] !== -fx[2])
+               if (xx[fx[7]] < fx[1]) xx[fx[7]] = xx[fx[37]];
```

#### 5085. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40542` → after: `L41091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41091) · [Before (L40542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40542)

```diff
-                 Zs(ss[es[15]] += ss[-es[32]] * es[24], ss[es[33]] |= ss[es[15]] << ss[es[34]], ss[es[34]] += (ss[es[15]] & es[26]) > es[27] ? es[28] : es[29]);
+                 Fx(xx[fx[7]] += xx[fx[37]] * fx[27], xx[fx[8]] |= xx[fx[7]] << xx[fx[38]], xx[fx[38]] += (xx[fx[7]] & fx[30]) > fx[31] ? fx[32] : fx[33]);
```

#### 5086. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40544-L40551` → after: `L41093-L41096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41093-L41096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41093-L41096) · [Before (L40544-L40551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40544-L40551)

```diff
-                   Zs(ss[es[30]].push(ss[es[33]] & es[3]), ss[es[33]] >>= es[2], ss[es[34]] -= es[2])
-                 } while (ss[es[34]] > es[15]);
-                 ss[es[15]] = -es[1]
-               } return ss[es[15]] > -es[1] && ss[es[30]].push((ss[es[33]] | ss[es[15]] << ss[es[34]]) & es[3]), Ns(ss[es[30]])
-         }
- 
-         function As(...ss) {
-           return ss[es[4]] = es[1], typeof vs[ss[es[0]]] === es[10] ? vs[ss[es[0]]] = Os(Us[ss[es[0]]]) : vs[ss[es[0]]]
+                   Fx(xx[fx[39]].push(xx[fx[8]] & fx[12]), xx[fx[8]] >>= fx[11], xx[fx[38]] -= fx[11])
+                 } while (xx[fx[38]] > fx[7]);
+                 xx[fx[7]] = -fx[2]
+               } return xx[fx[7]] > -fx[2] && xx[fx[39]].push((xx[fx[8]] | xx[fx[7]] << xx[fx[38]]) & fx[12]), ax(xx[fx[39]])
```

#### 5087. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40555-L40744` → after: `L41100-L41116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41100-L41116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41100-L41116) · [Before (L40555-L40744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40555-L40744)

```diff
-           ss[es[4]] = es[0],
-             function(...ss) {
-               function Qs(ss) {
-                 var Qs, fs, Ts, ws, Ds = [];
-                 for (Zs(Qs = es[0], fs = ss.length, Ts = void 0, ws = void 0); Qs < fs;) Zs(Ts = ss.charCodeAt(Qs++), Ts >= es[46] && Ts <= 56319 && Qs < fs ? (64512 & (ws = ss.charCodeAt(Qs++))) == es[47] ? Ds.push(((Ts & es[42]) << es[45]) + (ws & es[42]) + es[43]) : (Ds.push(T … [truncated]
-                 return Ds
-               }
- 
-               function fs(...ss) {
-                 if (ss[es[4]] = es[1], ss[es[0]] >= es[46] && ss[es[0]] <= 57343) {
-                   function Qs(ss) {
-                     var Qs, fs, Ts, ws, Ds, Ks, ls;
-                     for (Zs(Qs = "" + (ss || ""), fs = Qs.length, Ts = [], ws = es[0], Ds = es[0], Ks = -es[1]), ls = es[0]; ls < fs; ls++) {
-                       var Fs = 'stOuaKeULgMS^*HvoXA<5lZ,BwPh&D#r;3W|x(c>N:CmQ4d1Y%j2Fb9[J+qEfn.pR}GTiVk)$@/6y!8?0{~_]"=z7`I'.indexOf(Qs[ls]);
-                       if (Fs !== -es[1])
-                         if (Ks < es[0]) Ks = Fs;
- ... (174 more removed lines; see GitHub link above)
+           return xx[fx[13]] = fx[2], typeof Sx[xx[fx[1]]] === fx[14] ? Sx[xx[fx[1]]] = Ix(Dx[xx[fx[1]]]) : Sx[xx[fx[1]]]
+         }
+         xx[fx[2]][jx(111) + jx(112) + jx(113)] = xx[fx[7]]
+       }
+       Fx(xx[fx[2]][Hx(fx[40]) + Hx(fx[41]) + Hx(fx[42]) + Hx(fx[43])] = !0, xx[fx[2]][Hx(fx[40]) + Hx(114) + Hx(115) + Hx(116)] = xx[fx[2]][Hx(fx[45]) + Hx(fx[46]) + Hx(fx[47])], xx[fx[25]] = xx[fx[10]]), xx[fx[10]] === fx[1] && xx[fx[8]] !== fx[1] && (xx[fx[25]] = fx[2]);
+       const Ox = xx[fx[25]] < fx[1] ? -xx[fx[8]] : xx[fx[8]],
+         rx = xx[fx[10]] !== fx[1] ? Math[fx[44]] / fx[10] : Math[fx[44]] / fx[22],
+         Kx = xx[fx[7]] + Ox * rx,
+         cx = hx[fx[20]][Hx(120)](xx[fx[2]][Hx(fx[45]) + Hx(fx[46]) + Hx(fx[47])], Kx),
+         Jx = xx[fx[11]] / fx[62],
+         tx = cx * (fx[2] - Math[Hx(121)](-Yx * Jx)),
+         ox = xx[fx[48]][Hx(122) + "te"] * Jx,
+         ix = hx[fx[20]][Hx(fx[49])](tx, -ox, ox);
+       xx[fx[2]][Hx(fx[45]) + Hx(fx[46]) + Hx(fx[47])] = (xx[fx[2]][Hx(fx[45]) + Hx(fx[46]) + Hx(fx[47])] + ix) % (Math[fx[44]] * fx[22]);
+       const Xx = hx[fx[20]][Hx(fx[49])](Math[Hx(fx[51])](cx) / (Math[fx[44]] / fx[22]), fx[1], fx[2]);
+       xx[fx[25]] !== fx[1] ? Fx(xx[fx[22]].heading = xx[fx[25]] > fx[1] ? xx[fx[2]][Hx(fx[45]) + Hx(fx[46]) + Hx(fx[47])] : xx[fx[2]][Hx(fx[45]) + Hx(fx[46]) + Hx(fx[47])] + Math[fx[44]], xx[fx[22]][fx[50]] = xx[fx[9]] * Math[Hx(fx[51])](xx[fx[25]]) * (fx[2] - xx[fx[48]][Hx(125)  … [truncated]
+ ... (1 more added lines; see GitHub link above)
```

#### 5088. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40746-L40751` → after: `L41118-L41121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41118-L41121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41118-L41121) · [Before (L40746-L40751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40746-L40751)

```diff
-         return ss[es[4]] = es[1], typeof vs[ss[es[0]]] === es[10] ? vs[ss[es[0]]] = function(ss) {
-           var Qs, fs, Ts, ws, Ds, Ks, ls;
-           for (Zs(Qs = "" + (ss || ""), fs = Qs.length, Ts = [], ws = es[0], Ds = es[0], Ks = -es[1]), ls = es[0]; ls < fs; ls++) {
-             var Fs = '{75#H9<Sf}(vsg|.U$bM>FxA~njr?lJ!"i*,zh=aqGDpZT)]W:`cu_NkXO6LBYy@0%E&;edw3V+82C4[Ro^mQIP1/Kt'.indexOf(Qs[ls]);
-             if (Fs !== -es[1])
-               if (Ks < es[0]) Ks = Fs;
+         return xx[fx[13]] = fx[2], typeof Sx[xx[fx[1]]] === fx[14] ? Sx[xx[fx[1]]] = function(...xx) {
+           for (Fx(xx[fx[13]] = fx[2], xx[fx[2]] = '1(B@OWZmxVu6y!|"v4wCNSt&F~{)ezpIfHMrQ.jYX9sGgRkT[qPA;lahJd3L*0<^>/%2=#ED8$,7]5?Kib:_}+co`nU', xx[fx[22]] = "" + (xx[fx[1]] || ""), xx[fx[15]] = xx[fx[22]].length, xx[fx[10]] = [], xx[fx[55]] = fx[1], xx[fx[38]] = fx[1], xx[fx[7]] … [truncated]
+             if (xx[fx[54]] = xx[fx[2]].indexOf(xx[fx[22]][xx[fx[53]]]), xx[fx[54]] !== -fx[2])
+               if (xx[fx[7]] < fx[1]) xx[fx[7]] = xx[fx[54]];
```

#### 5089. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40753` → after: `L41123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41123) · [Before (L40753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40753)

```diff
-                 Zs(Ks += Fs * es[24], ws |= Ks << Ds, Ds += (Ks & es[26]) > es[27] ? es[28] : es[29]);
+                 Fx(xx[fx[7]] += xx[fx[54]] * fx[27], xx[fx[55]] |= xx[fx[7]] << xx[fx[38]], xx[fx[38]] += (xx[fx[7]] & fx[30]) > fx[31] ? fx[32] : fx[33]);
```

#### 5090. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40755-L40761` → after: `L41125-L41129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41125-L41129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41125-L41129) · [Before (L40755-L40761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40755-L40761)

```diff
-                   Zs(Ts.push(ws & es[3]), ws >>= es[2], Ds -= es[2])
-                 } while (Ds > es[15]);
-                 Ks = -es[1]
-               }
-           }
-           return Ks > -es[1] && Ts.push((ws | Ks << Ds) & es[3]), Ns(Ts)
-         }(Us[ss[es[0]]]) : vs[ss[es[0]]]
+                   Fx(xx[fx[10]].push(xx[fx[55]] & fx[12]), xx[fx[55]] >>= fx[11], xx[fx[38]] -= fx[11])
+                 } while (xx[fx[38]] > fx[7]);
+                 xx[fx[7]] = -fx[2]
+               } return xx[fx[7]] > -fx[2] && xx[fx[10]].push((xx[fx[55]] | xx[fx[7]] << xx[fx[38]]) & fx[12]), ax(xx[fx[10]])
+         }(Dx[xx[fx[1]]]) : Sx[xx[fx[1]]]
```

#### 5091. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40763-L40798` → after: `L41131-L41134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41131-L41134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41131-L41134) · [Before (L40763-L40798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40763-L40798)

```diff
-       fs(150) + es[55] in cs && function(...ss) {
-         function Qs(...ss) {
-           for (Zs(ss[es[4]] = es[1], ss[es[1]] = 'CBuOb1KE]c+03AsW[.=YqzL!4>MH8Vpm,?gk~#Nhj)n76X%r}Peto5&^|flFIyi;@v`*${DdTURaZSQJG/w2(9x:_"<', ss[es[11]] = "" + (ss[es[0]] || ""), ss[es[21]] = ss[es[11]].length, ss[es[30]] = [], ss[es[58]] = es[0], ss[es[79]] = es[0], ss[es[37]] … [truncated]
-             if (ss[es[64]] = ss[es[1]].indexOf(ss[es[11]][ss[-es[78]]]), ss[es[64]] !== -es[1])
-               if (ss[es[37]] < es[0]) ss[es[37]] = ss[es[64]];
-               else {
-                 Zs(ss[es[37]] += ss[es[64]] * es[24], ss[es[58]] |= ss[es[37]] << ss[es[79]], ss[es[79]] += (ss[es[37]] & es[26]) > es[27] ? es[28] : es[29]);
-                 do {
-                   Zs(ss[es[30]].push(ss[es[58]] & es[3]), ss[es[58]] >>= es[2], ss[es[79]] -= es[2])
-                 } while (ss[es[79]] > es[15]);
-                 ss[es[37]] = -es[1]
-               } return ss[es[37]] > -es[1] && ss[es[30]].push((ss[es[58]] | ss[es[37]] << ss[es[79]]) & es[3]), Ns(ss[es[30]])
-         }
- 
-         function fs(...ss) {
-           return ss[es[4]] = es[1], typeof vs[ss[es[0]]] === es[10] ? vs[ss[es[0]]] = Qs(Us[ss[es[0]]]) : vs[ss[es[0]]]
- ... (20 more removed lines; see GitHub link above)
+       xx[fx[13]] = fx[22];
+       const Ox = xx[fx[2]][Hx(fx[56]) + Hx(129) + Hx(fx[37]) + Hx(131)],
+         rx = xx[fx[1]].XOx;
+       return hx[fx[20]][Hx(fx[4])](Ox + hx[fx[20]][Hx(133)](Ox, xx[fx[2]][Hx(134) + Hx(135) + Hx(136)]) * rx, Math[fx[44]] * fx[22])
```

#### 5092. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40801-L40804` → after: `L41137-L41140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41137-L41140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41137-L41140) · [Before (L40801-L40804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40801-L40804)

```diff
-         return ss[es[4]] = es[1], typeof vs[ss[es[0]]] === es[10] ? vs[ss[es[0]]] = function(...ss) {
-           for (Zs(ss[es[4]] = es[1], ss[es[1]] = '6~}Ax+]CWfB!MoDZ&R4#Ls=e"c9%E2*SQuObkK/.dUh?^>F3;Yy`p,PgI{1jN:Jv8[5itw|H0$Tr@q()m<a_GzlVX7n', ss[es[18]] = "" + (ss[es[0]] || ""), ss[es[23]] = ss[es[18]].length, ss[es[30]] = [], ss[es[25]] = es[0], ss[es[13]] = es[0], ss[-es[82] … [truncated]
-             if (ss[-es[81]] = ss[es[1]].indexOf(ss[es[18]][ss[es[80]]]), ss[-es[81]] !== -es[1])
-               if (ss[-es[82]] < es[0]) ss[-es[82]] = ss[-es[81]];
+         return xx[fx[13]] = fx[2], typeof Sx[xx[fx[1]]] === fx[14] ? Sx[xx[fx[1]]] = function(...xx) {
+           for (Fx(xx[fx[13]] = fx[2], xx[fx[2]] = 'O>!EUquo]2IAn0"S7F6[pz<?L`B$}l#)%QGK&:X{1;g~Js^P5(,RMw|4bH*x@Y=_/kye8Z+9.f3acWvmCtDriNVhjTd', xx[fx[22]] = "" + (xx[fx[1]] || ""), xx[-fx[58]] = xx[fx[22]].length, xx[fx[56]] = [], xx[fx[60]] = fx[1], xx[fx[38]] = fx[1], xx[fx[59 … [truncated]
+             if (xx[fx[6]] = xx[fx[2]].indexOf(xx[fx[22]][xx[fx[57]]]), xx[fx[6]] !== -fx[2])
+               if (xx[fx[59]] < fx[1]) xx[fx[59]] = xx[fx[6]];
```

#### 5093. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40806` → after: `L41142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41142) · [Before (L40806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40806)

```diff
-                 Zs(ss[-es[82]] += ss[-es[81]] * es[24], ss[es[25]] |= ss[-es[82]] << ss[es[13]], ss[es[13]] += (ss[-es[82]] & es[26]) > es[27] ? es[28] : es[29]);
+                 Fx(xx[fx[59]] += xx[fx[6]] * fx[27], xx[fx[60]] |= xx[fx[59]] << xx[fx[38]], xx[fx[38]] += (xx[fx[59]] & fx[30]) > fx[31] ? fx[32] : fx[33]);
```

#### 5094. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40808-L40819` → after: `L41144-L41155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41144-L41155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41144-L41155) · [Before (L40808-L40819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40808-L40819)

```diff
-                   Zs(ss[es[30]].push(ss[es[25]] & es[3]), ss[es[25]] >>= es[2], ss[es[13]] -= es[2])
-                 } while (ss[es[13]] > es[15]);
-                 ss[-es[82]] = -es[1]
-               } return ss[-es[82]] > -es[1] && ss[es[30]].push((ss[es[25]] | ss[-es[82]] << ss[es[13]]) & es[3]), Ns(ss[es[30]])
-         }(Us[ss[es[0]]]) : vs[ss[es[0]]]
-       }
-       ss[es[4]] = es[39], Zs(ws()[ns(162)](Gs, ss[es[0]][es[83]][es[0]], es[0], ss[es[0]][es[83]][es[11]]), ws()[Qs(163)](Cs, es[0], es[0], es[1]), ws().PA(Cs, Cs, ws()[Qs(164)], ss[es[1]]));
-       const fs = ws()[Qs(165)](Gs, Cs);
-       ws().pa(ks, Gs, Cs, -fs);
-       const Ts = ss[es[21]] / es[84],
-         Ds = es[1] - Math[Qs(166)](-ss[es[11]] * Ts);
-       Zs(ws()[Qs(167)](ks, ks, -Ds * ss[es[0]].mK / Ts), ss[es[0]][Qs(168) + Qs(169)](ks))
+                   Fx(xx[fx[56]].push(xx[fx[60]] & fx[12]), xx[fx[60]] >>= fx[11], xx[fx[38]] -= fx[11])
+                 } while (xx[fx[38]] > fx[7]);
+                 xx[fx[59]] = -fx[2]
+               } return xx[fx[59]] > -fx[2] && xx[fx[56]].push((xx[fx[60]] | xx[fx[59]] << xx[fx[38]]) & fx[12]), ax(xx[fx[56]])
+         }(Dx[xx[fx[1]]]) : Sx[xx[fx[1]]]
+       }
+       xx[fx[13]] = fx[10], Fx(Kx()[Tx(137)](Px, xx[fx[1]][fx[61]][fx[1]], fx[1], xx[fx[1]][fx[61]][fx[22]]), Kx()[Hx(138)](zx, fx[1], fx[1], fx[2]), Kx().cj(zx, zx, Kx()[Hx(139)], xx[fx[2]]));
+       const Ox = Kx()[Hx(140)](Px, zx);
+       Kx().fi(Wx, Px, zx, -Ox);
+       const rx = xx[fx[48]] / fx[62],
+         hx = fx[2] - Math[Hx(141)](-xx[fx[22]] * rx);
+       Fx(Kx()[Hx(fx[29])](Wx, Wx, -hx * xx[fx[1]].Rc / rx), xx[fx[1]][Hx(143) + Hx(144)](Wx))
```

#### 5095. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40822` → after: `L41158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41158) · [Before (L40822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40822)

```diff
-   40403: (ss, Qs, fs) => {
+   40735: (xx, Hx, Ox) => {
```

#### 5096. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40824-L40825` → after: `L41160-L41161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41160-L41161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41160-L41161) · [Before (L40824-L40825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40824-L40825)

```diff
-       c: () => Fs,
-       f: () => Us
+       e: () => tx,
+       g: () => Dx
```

#### 5097. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40841` → after: `L41177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41177) · [Before (L40841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40841)

```diff
-           const ls = Array.isArray(Ks) ? Ks : Ds;
+           const Jx = Array.isArray(cx) ? cx : hx;
```

#### 5098. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40859` → after: `L41195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41195) · [Before (L40859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40859)

```diff
-       return ss.RY && ss.mK > 0 && ss.depenetrate && null === ss.fW
+       return xx.sC && xx.Rc > 0 && xx.depenetrate && null === xx.nC
```

#### 5099. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40873-L40876` → after: `L41209-L41212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41209-L41212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41209-L41212) · [Before (L40873-L40876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40873-L40876)

```diff
-       const as = vs;
-       for (let Ts = 0; Ts < 3; Ts++) as.base[Ts] = fs.base[Ts], as.max[Ts] = fs.max[Ts];
-       as.base[1] += Hs, as.max[1] += Hs;
-       const Bs = Math.floor(as.max[1] - ws);
+       const ix = Sx;
+       for (let rx = 0; rx < 3; rx++) ix.base[rx] = Ox.base[rx], ix.max[rx] = Ox.max[rx];
+       ix.base[1] += ox, ix.max[1] += ox;
+       const Xx = Math.floor(ix.max[1] - Kx);
```

#### 5100. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40878` → after: `L41214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41214) · [Before (L40878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40878)

```diff
-         if (ls(Qs, as, Ts) || Ks(ss, as, Ts) !== -1 / 0) return 0;
+         if (Jx(Hx, ix, rx) || cx(xx, ix, rx) !== -1 / 0) return 0;
```

#### 5101. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40882` → after: `L41218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41218) · [Before (L40882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40882)

```diff
-   39632: (ss, Qs, fs) => {
+   39986: (xx, Hx, Ox) => {
```

#### 5102. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40884-L40885` → after: `L41220-L41221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41220-L41221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41220-L41221) · [Before (L40884-L40885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40884-L40885)

```diff
-       c: () => Ts,
-       e: () => Ds
+       b: () => rx,
+       f: () => hx
```

#### 5103. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40897` → after: `L41233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41233) · [Before (L40897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40897)

```diff
-         return null !== (Qs = ws[this.suffixMapping[ss]]) && void 0 !== Qs ? Qs : []
+         return null !== (Hx = Kx[this.suffixMapping[xx]]) && void 0 !== Hx ? Hx : []
```

#### 5104. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40916` → after: `L41252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41252) · [Before (L40916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40916)

```diff
-           Qs[fs] = (null !== (vs = Qs[fs]) && void 0 !== vs ? vs : 0) + 1, Qs[fs] >= ls && ws.splice(ws.indexOf(fs), 1)
+           Hx[Ox] = (null !== (Sx = Hx[Ox]) && void 0 !== Sx ? Sx : 0) + 1, Hx[Ox] >= Jx && Kx.splice(Kx.indexOf(Ox), 1)
```

#### 5105. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40955-L40956` → after: `L41291-L41778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41291-L41778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41291-L41778) · [Before (L40955-L40956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40955-L40956)

```diff
-   35685: () => {},
-   40078: ss => {
+   35929: () => {},
+   39523: (xx, Hx, Ox) => {
+     var rx = {
+       "./67/67_Atlas.png": 28892,
+       "./67/67_Model.glb": 34997,
+       "./67/67_Reconstructed.glb": 35003,
+       "./67/variations/0_67_default.png": 28897,
+       "./Armour Collector/Armour Collector_Atlas.png": 28900,
+       "./Armour Collector/Armour Collector_Model.glb": 35011,
+       "./Armour Collector/Armour Collector_Reconstructed.glb": 35015,
+       "./Armour Collector/variations/0_armour collector_default.png": 28907,
+       "./Bear/BearSaddle_Atlas.png": 28913,
+       "./Bear/Bear_Atlas.png": 28915,
+       "./Bear/Bear_Model.glb": 35017,
+       "./Bear/variations/0_bear_default.png": 28917,
+       "./Bobino Musculino/Bobino Musculino_Atlas.png": 28919,
+ ... (472 more added lines; see GitHub link above)
```

#### 5106. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40959` → after: `L41781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41781) · [Before (L40959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40959)

```diff
-   39989: ss => {
+   40331: xx => {
```

#### 5107. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40962` → after: `L41784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41784) · [Before (L40962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40962)

```diff
-   39977: ss => {
+   40318: xx => {
```

#### 5108. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40965` → after: `L41787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41787) · [Before (L40965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40965)

```diff
-   39991: ss => {
+   40337: xx => {
```

#### 5109. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40968` → after: `L41790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41790) · [Before (L40968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40968)

```diff
-   39969: ss => {
+   40312: xx => {
```

#### 5110. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40971` → after: `L41793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41793) · [Before (L40971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40971)

```diff
-   39980: ss => {
+   40323: xx => {
```

#### 5111. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40974` → after: `L41796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41796) · [Before (L40974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40974)

```diff
-   39961: (ss, Qs, fs) => {
+   40307: (xx, Hx, Ox) => {
```

#### 5112. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40976-L40980` → after: `L41798-L41802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41798-L41802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41798-L41802) · [Before (L40976-L40980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40976-L40980)

```diff
-       b: () => Ts,
-       d: () => Ds,
-       g: () => ws,
-       j: () => ls,
-       l: () => Ks
+       e: () => rx,
+       i: () => hx,
+       l: () => Kx,
+       n: () => Jx,
+       r: () => cx
```

#### 5113. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40992` → after: `L41814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41814) · [Before (L40992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L40992)

```diff
-         Vl: 512,
+         UJ: 512,
```

#### 5114. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L41010` → after: `L41832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R41832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L41832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L41832) · [Before (L41010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L41010)

```diff
-         ["held", Ts.Vl],
+         ["held", rx.UJ],
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/92.js` (qj933q.ae719458 → 2goem.1258214c)

- **File**: `bundles/bloxd.io/chunks/js/92.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca)

#### 1. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/92.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/92.js#L4)

```diff
-   5802: (ss, Qs, fs) => {
+   5844: (xx, Hx, Ox) => {
```

#### 2. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/92.js#L8) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/92.js#L7)

```diff
-       g: () => Bf,
+       f: () => kH,
```

#### 3. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L9-L11` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/92.js#L10-L13) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/92.js#L9-L11)

```diff
-       j: () => Tf,
-       m: () => RQ,
-       q: () => sf,
+       k: () => ZH,
+       o: () => yH,
+       r: () => eH,
+       s: () => VH,
```

#### 4. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L16-L18` → after: `L16-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/92.js#L16-L18) · [Before (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/92.js#L16-L18)

```diff
-       C: () => Hf,
-       D: () => WQ,
-       G: () => qQ
+       B: () => SO,
+       E: () => wH,
+       H: () => lH
```

#### 5. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/92.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/92.js#L20)

```diff
-     var Ts = fs(2454);
+     var rx = Ox(2671);
```

#### 6. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/92.js#L29) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/92.js#L29)

```diff
-     let as, Bs;
+     let ix, Xx;
```

#### 7. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/92.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/92.js#L31)

```diff
-       as = globalThis.crypto, Bs = void 0 === as || null === as ? void 0 : as.getRandomValues
+       ix = globalThis.crypto, Xx = void 0 === ix || null === ix ? void 0 : ix.getRandomValues
```

#### 8. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/92.js#L59) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/92.js#L59)

```diff
-       return ss === `function ${Qs}() { [native code] }` || ss === `function ${Qs}() {\n    [native code]\n}`
+       return xx === `function ${Hx}() { [native code] }` || xx === `function ${Hx}() {\n    [native code]\n}`
```

#### 9. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/92.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/92.js#L69)

```diff
-           return hs >= ys && (ks(Bs, as, [ss]), hs = 0), ss[hs++] < 256 / Ms
+           return Fx >= Ax && (Yx(Xx, ix, [xx]), Fx = 0), xx[Fx++] < 256 / Nx
```

#### 10. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L90` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/92.js#L90) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/92.js#L90)

```diff
-             Qs(Bs, as, [ss]), Gs = ss
+             Hx(Xx, ix, [xx]), zx = xx
```

#### 11. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L113` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/92.js#L113) · [Before (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/92.js#L113)

```diff
-       Is = ss >= 3 ? us : Ks, rs = ss % 3
+       mx = xx >= 3 ? Qx : cx, Mx = xx % 3
```

#### 12. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L136-L137` → after: `L136-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/92.js#L136-L137) · [Before (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/92.js#L136-L137)

```diff
-         Ts = fs.length > os ? os : fs.length,
-         ws = `#${function(ss,Qs){const fs=Is(Es,Xs,[Qs]);if(null===fs)return"s";const Ts=fs[1];if("ProxyObject"===Ts)return"p";if(""!==Ts)return Is(Ys,Ts,["bound "])?"b":"n";try{const Qs=is(ss,"name"),fs=void 0!==Qs&&Is(Vs,Qs,["value"])?Qs.value:void 0;return"string"===typeof fs& … [truncated]
+         rx = Ox.length > Cx ? Cx : Ox.length,
+         Kx = `#${function(xx,Hx){const Ox=mx(Rx,Bx,[Hx]);if(null===Ox)return"s";const rx=Ox[1];if("ProxyObject"===rx)return"p";if(""!==rx)return mx(qx,rx,["bound "])?"b":"n";try{const Hx=px(xx,"name"),Ox=void 0!==Hx&&mx(Ex,Hx,["value"])?Hx.value:void 0;return"string"===typeof Ox& … [truncated]
```

#### 13. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L143-L145` → after: `L143-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L143-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/92.js#L143-L145) · [Before (L143-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/92.js#L143-L145)

```diff
-       return null === Qs ? ss : Qs[1]
-     }
-     var TQ = fs(2471);
+       return null === Hx ? xx : Hx[1]
+     }
+     var HH = Ox(2687);
```

#### 14. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L163` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/92.js#L163) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/92.js#L163)

```diff
-         native: new RegExp(`^function (get )?${fs}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
+         native: new RegExp(`^function (get )?${Ox}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
```

#### 15. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L279` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/92.js#L279) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/92.js#L279)

```diff
-         return ff(fs, ss) ? rQ(ss, !0) : `${rQ(ss,!1)}${QQ(fs??Qs)}`
+         return xO(Ox, xx) ? MH(xx, !0) : `${MH(xx,!1)}${vx(Ox??Hx)}`
```

#### 16. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/92.js#L281) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/92.js#L281)

```diff
-         return `${rQ(ss,!1)}${QQ(void 0)}`
+         return `${MH(xx,!1)}${vx(void 0)}`
```

#### 17. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L290` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/92.js#L290) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/92.js#L290)

```diff
-       return `wh:${fs}${Qs?"-dbg":""}:${Ts}`
+       return `wh:${Ox}${Hx?"-dbg":""}:${rx}`
```

#### 18. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L318` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/92.js#L318) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/92.js#L318)

```diff
-       return new Set(GQ.filter((Qs => Qs.tier === ss)).map((ss => `wh:${ss.code}`)))
+       return new Set(aH.filter((Hx => Hx.tier === xx)).map((xx => `wh:${xx.code}`)))
```

#### 19. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L441` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/92.js#L441) · [Before (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/92.js#L441)

```diff
-       const Qs = `wh:${ss.code}`;
+       const Hx = `wh:${xx.code}`;
```

#### 20. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L444` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/92.js#L444) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/92.js#L444)

```diff
-         return `${Qs}${QQ(vf(ss))}`
+         return `${Hx}${vx(JO(xx))}`
```

#### 21. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L446` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/92.js#L446) · [Before (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/92.js#L446)

```diff
-         return `${Qs}${QQ(void 0)}`
+         return `${Hx}${vx(void 0)}`
```

#### 22. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L481` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/92.js#L481) · [Before (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/92.js#L481)

```diff
-             Qs((0, TQ.n)());
+             Hx((0, HH.p)());
```

#### 23. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L503-L504` → after: `L503-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/92.js#L503-L504) · [Before (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/92.js#L503-L504)

```diff
-       const ss = (0, Ts.t)();
-       return null === ss ? null : `wn:${ss}`
+       const xx = (0, rx.p)();
+       return null === xx ? null : `wn:${xx}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/93.js` (qj933q.ae719458 → 2goem.1258214c)

- **File**: `bundles/bloxd.io/chunks/js/93.js` (1232 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b)

#### 1. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L4)

```diff
-   35583: (ss, Qs, fs) => {
+   35837: (xx, Hx, Ox) => {
```

#### 2. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L8-L9)

```diff
-     var Ts = fs(53),
-       ws = fs(1165),
+     var rx = Ox(64),
+       Kx = Ox(1271),
```

#### 3. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L11-L16` → after: `L11-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L11-L16) · [Before (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L11-L16)

```diff
-       Ks = fs(1260),
-       ls = fs(1500),
-       Fs = fs(2295),
-       vs = fs(1602),
-       Us = fs(1176),
-       Hs = fs(1357);
+       cx = Ox(1360),
+       Jx = Ox(1641),
+       tx = Ox(2465),
+       Sx = Ox(1778),
+       Dx = Ox(1281),
+       ox = Ox(1484);
```

#### 4. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L18` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L18) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L18)

```diff
-     function as(ss) {
+     function ix(xx) {
```

#### 5. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L34)

```diff
-       } = (0, Ks.D)(), ys = (0, Us.g)(), es = [];
+       } = (0, cx.D)(), Ax = (0, Dx.i)(), fx = [];
```

#### 6. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L39) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L39)

```diff
-         if (ss && ss.title === (null !== (ns = Ds.section) && void 0 !== ns ? ns : null)) ss.items.push(Ds);
+         if (xx && xx.title === (null !== (Tx = hx.section) && void 0 !== Tx ? Tx : null)) xx.items.push(hx);
```

#### 7. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L41)

```diff
-           title: null !== (Ns = Ds.section) && void 0 !== Ns ? Ns : null,
+           title: null !== (ax = hx.section) && void 0 !== ax ? ax : null,
```

#### 8. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L45)

```diff
-       const cs = ys && fs.every(as);
+       const Px = Ax && Ox.every(ix);
```

#### 9. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L58)

```diff
-               const fs = as(ss);
+               const Ox = ix(xx);
```

#### 10. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L71)

```diff
-                   children: null !== (Qs = ss.iconElement) && void 0 !== Qs ? Qs : (0, Hs.jsx)(ls.e, {
+                   children: null !== (Hx = xx.iconElement) && void 0 !== Hx ? Hx : (0, ox.jsx)(Jx.e, {
```

#### 11. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L82)

```diff
-           }, null !== (fs = ss.title) && void 0 !== fs ? fs : Qs)
+           }, null !== (Ox = xx.title) && void 0 !== Ox ? Ox : Hx)
```

#### 12. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L84)

```diff
-           ...(0, vs.X)(),
+           ...(0, Sx.U)(),
```

#### 13. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L104-L116` → after: `L104-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L104-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L104-L116) · [Before (L104-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L104-L116)

```diff
-     var Os = fs(3081),
-       As = fs(1183),
-       Ms = fs(3519),
-       ys = fs(4531),
-       es = fs(101),
-       ns = fs(2147),
-       Ns = fs(3382),
-       cs = fs(3384),
-       Gs = fs(1839),
-       Cs = fs(1491),
-       ks = fs(6123),
-       hs = fs(20),
-       Zs = fs(35590);
+     var Ix = Ox(3253),
+       jx = Ox(1289),
+       Nx = Ox(3633),
+       Ax = Ox(4603),
+       fx = Ox(99),
+       Tx = Ox(2318),
+       ax = Ox(3499),
+       Px = Ox(3503),
+       zx = Ox(2027),
+       Wx = Ox(1636),
+       Yx = Ox(6192),
+       Fx = Ox(17),
+       ux = Ox(35840);
```

#### 14. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L124` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L124) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L124)

```diff
-       } = (0, hs.o)(["clientEscMenuOptions"]), [ws, Ds] = (0, Ts.useState)(!1), [Ks, ls] = (0, Ts.useState)(!1), [Fs, Us] = (0, Ts.useState)(6400), [as, Bs] = (0, Ts.useState)(3600), [Os, As] = (0, Ts.useState)(!1), [Ms, ys] = (0, Ts.useState)(!1);
+       } = (0, Fx.k)(["clientEscMenuOptions"]), [Kx, hx] = (0, rx.useState)(!1), [cx, Jx] = (0, rx.useState)(!1), [tx, Dx] = (0, rx.useState)(6400), [ix, Xx] = (0, rx.useState)(3600), [Ix, jx] = (0, rx.useState)(!1), [Nx, Ax] = (0, rx.useState)(!1);
```

#### 15. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L127` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L127) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L127)

```diff
-         const Qs = "screenshot" === ss ? ls : Ds;
+         const Hx = "screenshot" === xx ? Jx : hx;
```

#### 16. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L132) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L132)

```diff
-           height: as,
+           height: ix,
```

#### 17. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L142) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L142)

```diff
-         children: [(0, Hs.jsx)(ks.c, {
+         children: [(0, ox.jsx)(Yx.b, {
```

#### 18. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L146) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L146)

```diff
-             hs.d.setClientEscMenuOptions({
+             Fx.b.setClientEscMenuOptions({
```

#### 19. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L148) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L148)

```diff
-             }), Qs((() => ks.h))
+             }), Hx((() => Yx.n))
```

#### 20. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L151) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L151)

```diff
-         }), Zs.devTools.supports("ambientLight") && (0, Hs.jsx)(ks.f, {
+         }), ux.devTools.supports("ambientLight") && (0, ox.jsx)(Yx.j, {
```

#### 21. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L159` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L159) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L159)

```diff
-               hs.d.setClientEscMenuOptions({
+               Fx.b.setClientEscMenuOptions({
```

#### 22. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L167) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L167)

```diff
-         }), Zs.devTools.supports("weaponRaycasts") && (0, Hs.jsx)(ks.c, {
+         }), ux.devTools.supports("weaponRaycasts") && (0, ox.jsx)(Yx.b, {
```

#### 23. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L171` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L171) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L171)

```diff
-             hs.d.setClientEscMenuOptions({
+             Fx.b.setClientEscMenuOptions({
```

#### 24. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L180` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L180) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L180)

```diff
-             children: [(0, Hs.jsx)(ks.c, {
+             children: [(0, ox.jsx)(Yx.b, {
```

#### 25. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L187` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L187) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L187)

```diff
-             }), (0, Hs.jsx)(ks.c, {
+             }), (0, ox.jsx)(Yx.b, {
```

#### 26. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L199) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L199)

```diff
-               }), (0, Hs.jsx)(Gs.e, {
+               }), (0, ox.jsx)(zx.b, {
```

#### 27. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L210` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L210) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L210)

```diff
-               }), (0, Hs.jsx)(Gs.e, {
+               }), (0, ox.jsx)(zx.b, {
```

#### 28. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L218` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L218) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L218)

```diff
-                 defaultValue: as.toString()
+                 defaultValue: ix.toString()
```

#### 29. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L222` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L222) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L222)

```diff
-               children: [(0, Hs.jsxs)(vs.h, {
+               children: [(0, ox.jsxs)(Sx.g, {
```

#### 30. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L228` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L228) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L228)

```diff
-               }), (0, Hs.jsxs)(vs.h, {
+               }), (0, ox.jsxs)(Sx.g, {
```

#### 31. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L243-L255` → after: `L243-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L243-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L243-L255) · [Before (L243-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L243-L255)

```diff
-     var ds = fs(128),
-       ts = fs(1192),
-       rs = fs(35600),
-       us = fs(4300),
-       Is = fs(1672),
-       ps = fs(1338),
-       xs = fs(1314),
-       qs = fs(2271),
-       ms = fs(1653),
-       is = fs(351),
-       Vs = fs(622),
-       Es = fs(3108),
-       zs = fs(3193);
+     var Gx = Ox(142),
+       bx = Ox(1294),
+       Mx = Ox(35846),
+       Qx = Ox(4376),
+       mx = Ox(1844),
+       sx = Ox(1452),
+       nx = Ox(1416),
+       lx = Ox(2438),
+       ex = Ox(1824),
+       px = Ox(409),
+       Ex = Ox(701),
+       Rx = Ox(3269),
+       Ux = Ox(3330);
```

#### 32. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L266` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L266) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L266)

```diff
-       } = (0, Ks.D)(), Ds = new Date(Qs).toLocaleDateString((0, Ks.r)(ws.code, Ys), {
+       } = (0, cx.D)(), hx = new Date(Hx).toLocaleDateString((0, cx.p)(Kx.code, qx), {
```

#### 33. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L278-L282` → after: `L278-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L278-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L278-L282) · [Before (L278-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L278-L282)

```diff
-     var bs = fs(3089),
-       Ws = fs(4323),
-       Xs = fs(3095),
-       Rs = fs(1814),
-       Ps = fs(4321);
+     var Vx = Ox(3260),
+       wx = Ox(4408),
+       Bx = Ox(3264),
+       Zx = Ox(1999),
+       gx = Ox(4401);
```

#### 34. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L290` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L290) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L290)

```diff
-       return null !== Qs && void 0 !== Qs ? Qs : Ws.m[ss]
+       return null !== Hx && void 0 !== Hx ? Hx : wx.q[xx]
```

#### 35. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L298` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L298) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L298)

```diff
-       if (!(0, Ws.h)(fs)) return null;
+       if (!(0, wx.j)(Ox)) return null;
```

#### 36. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L314` → after: `L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L314) · [Before (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L314)

```diff
-             of Object.values(ss.subscriptions)) !(0, Ws.h)(fs) || (0, Ws.i)(Ts) || "willNotRenew" === ws || Qs.has(fs) || Qs.set(fs, Ss(fs, Ds));
+             of Object.values(xx.subscriptions)) !(0, wx.j)(Ox) || (0, wx.n)(rx) || "willNotRenew" === Kx || Hx.has(Ox) || Hx.set(Ox, kx(Ox, hx));
```

#### 37. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L322` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L322) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L322)

```diff
-         }(await (0, Rs.l)((0, Ps.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
+         }(await (0, Zx.j)((0, gx.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
```

#### 38. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L327-L331` → after: `L327-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L327-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L327-L331) · [Before (L327-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L327-L331)

```diff
-     var fQ = fs(4328),
-       TQ = fs(202),
-       wQ = fs(1796),
-       DQ = fs(1326),
-       KQ = fs(4351);
+     var xH = Ox(4413),
+       HH = Ox(224),
+       OH = Ox(1979),
+       rH = Ox(1430),
+       KH = Ox(4434);
```

#### 39. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L334` → after: `L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L334) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L334)

```diff
-       const Ts = Vs.p[(0, Vs.k)(Vs.p, Qs)],
+       const rx = Ex.o[(0, Ex.j)(Ex.o, Hx)],
```

#### 40. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L336` → after: `L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L336) · [Before (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L336)

```diff
-       return void 0 === ws || null === ws.expiresAt || (0, Ws.e)(ws) <= fs ? null : ws.willRenew && null === ws.billingIssueDetectedAt ? {
+       return void 0 === Kx || null === Kx.expiresAt || (0, wx.g)(Kx) <= Ox ? null : Kx.willRenew && null === Kx.billingIssueDetectedAt ? {
```

#### 41. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L341` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L341) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L341)

```diff
-         at: (0, Ws.e)(ws)
+         at: (0, wx.g)(Kx)
```

#### 42. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L344` → after: `L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L344) · [Before (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L344)

```diff
-     var FQ = fs(4315);
+     var cH = Ox(4399);
```

#### 43. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L352` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L352) · [Before (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L352)

```diff
-       return ss instanceof fQ.c && "storeUnavailable" === ss.code ? (console.warn("Billing: the store didn't take a subscription change:", ss), "store:subscriptionStoreUnavailable") : ss instanceof fQ.c && "subscriptionActionUnavailable" === ss.code ? (console.warn("Billing: a su … [truncated]
+       return xx instanceof xH.d && "storeUnavailable" === xx.code ? (console.warn("Billing: the store didn't take a subscription change:", xx), "store:subscriptionStoreUnavailable") : xx instanceof xH.d && "subscriptionActionUnavailable" === xx.code ? (console.warn("Billing: a su … [truncated]
```

#### 44. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L359-L360` → after: `L359-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L359-L360) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L359-L360)

```diff
-         } = await (0, Ps.getBillingClient)().getOfferings((0, Es.q)(Vs.d.id).placementId);
-         return null !== (ss = null === Qs || void 0 === Qs ? void 0 : Qs.packages.find(FQ.isPricedPackage)) && void 0 !== ss ? ss : null
+         } = await (0, gx.getBillingClient)().getOfferings((0, Rx.l)(Ex.d.id).placementId);
+         return null !== (xx = null === Hx || void 0 === Hx ? void 0 : Hx.packages.find(cH.isPricedPackage)) && void 0 !== xx ? xx : null
```

#### 45. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L369` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L369) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L369)

```diff
-       } = (0, As.e)(), {
+       } = (0, jx.b)(), {
```

#### 46. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L371` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L371) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L371)

```diff
-       } = Qs, ws = (0, bs.usePurchasesAllowed)(), Ds = (0, is.Rc)(fs), Ks = ss && ws && (Ds || Qs.ranksMayChange), [ls, Fs] = (0, Ts.useState)(null), [vs, Us] = (0, Ts.useState)(!1), [Hs, as] = (0, Ts.useState)(!1), [Bs, Os] = (0, Ts.useState)(null);
+       } = Hx, Kx = (0, Vx.usePurchasesAllowed)(), hx = (0, px.Ec)(Ox), cx = xx && Kx && (hx || Hx.ranksMayChange), [Jx, tx] = (0, rx.useState)(null), [Sx, Dx] = (0, rx.useState)(!1), [ox, ix] = (0, rx.useState)(!1), [Xx, Ix] = (0, rx.useState)(null);
```

#### 47. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L388` → after: `L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L388) · [Before (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L388)

```diff
-         const Ts = wQ.d.addRefetchListener("billing", fs);
+         const rx = OH.c.addRefetchListener("billing", Ox);
```

#### 48. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L398` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L398) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L398)

```diff
-         } = ss, ls = Vs.p[(0, Vs.k)(Vs.p, Qs)], Fs = void 0 === ls ? void 0 : (0, TQ.b)(Ds.entitlements, ls.entitlementId), vs = lQ(Ds, Qs, Ts);
+         } = xx, Jx = Ex.o[(0, Ex.j)(Ex.o, Hx)], tx = void 0 === Jx ? void 0 : (0, HH.b)(hx.entitlements, Jx.entitlementId), Sx = hH(hx, Hx, rx);
```

#### 49. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L402` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L402) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L402)

```diff
-           return Qs.productId === Fs.productId && Qs.store === Fs.store && !(0, Ws.i)(Qs.status)
+           return Hx.productId === tx.productId && Hx.store === tx.store && !(0, wx.n)(Hx.status)
```

#### 50. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L405` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/93.js#L405) · [Before (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/93.js#L405)

```diff
-         const [Hs, as] = Us, Bs = (0, bs.getBillingStore)(), Os = (null === fs || void 0 === fs ? void 0 : fs.productId) === as.productId && as.store === Bs;
+         const [ox, ix] = Dx, Xx = (0, Vx.getBillingStore)(), Ix = (null === Ox || void 0 === Ox ? void 0 : Ox.productId) === ix.productId && ix.store === Xx;
```
