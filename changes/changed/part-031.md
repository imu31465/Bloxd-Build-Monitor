# Changed — Bundle Modifications Report (Part 031 / 117)

- **Updated at**: `2026-12-12T01:36 JST`
- **Part**: `31 / 117` (**396** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 030](part-030.md) · [Part 032 →](part-032.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/124.js` (b4ruis.e87503e6 → bvbs3a.145410a6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/124.js` (57 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c)

#### 40. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L416-L435` → after: `L416-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L416-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/124.js#L416-L435) · [Before (L416-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/124.js#L416-L435)

```diff
-       return `<${ff}><h2>${(0,At.i)(tf)}</h2>${If}</${ff}>`
-     }
- 
-     function jt(ff) {
-       return ff.map((ff => `<p>${(0,At.i)(ff)}</p>`)).join("")
-     }
- 
-     function Rt(ff) {
-       return `<ul>${ff.map((ff=>`<li>${ff}</li>`)).join("")}</ul>`
-     }
- 
-     function Pt(ff) {
-       return Rt(ff.map(At.i))
-     }
- 
-     function yt(ff, tf) {
- ... (4 more removed lines; see GitHub link above)
+       return `<${xx}><h2>${(0,nE.f)(Ex)}</h2>${Hx}</${xx}>`
+     }
+ 
+     function FE(xx) {
+       return xx.map((xx => `<p>${(0,nE.f)(xx)}</p>`)).join("")
+     }
+ 
+     function XE(xx) {
+       return `<ul>${xx.map((xx=>`<li>${xx}</li>`)).join("")}</ul>`
+     }
+ 
+     function qE(xx) {
+       return XE(xx.map(nE.f))
+     }
+ 
+     function gE(xx, Ex) {
+ ... (4 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L439` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/124.js#L439) · [Before (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/124.js#L439)

```diff
-       const If = (0, At.G)(ff);
+       const Hx = (0, nE.w)(xx);
```

#### 42. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L441-L442` → after: `L441-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L441-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/124.js#L441-L442) · [Before (L441-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/124.js#L441-L442)

```diff
-       const bf = await (0, St.h)(If),
-         ef = (0, St.f)(bf),
+       const Kx = await (0, wE.k)(Hx),
+         rx = (0, wE.i)(Kx),
```

#### 43. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L448` → after: `L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/124.js#L448) · [Before (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/124.js#L448)

```diff
-           return `<h3>${(0,At.i)(tf)}</h3><p>${(0,At.i)(If)}</p>`
+           return `<h3>${(0,nE.f)(Ex)}</h3><p>${(0,nE.f)(Hx)}</p>`
```

#### 44. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L450-L454` → after: `L450-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L450-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/124.js#L450-L454) · [Before (L450-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/124.js#L450-L454)

```diff
-       return `<main style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"><article>${[`<header><h1>${(0,At.i)(bf.name)}</h1><p>${(0,At.i)(bf.description)}</p></header>`,Vt("section",ef.whatIs,jt(bf.whatIs)),Vt("section",ef.howToPlay,jt(bf.howToPlay)) … [truncated]
-     }
-     var ht = If(1934),
-       vt = If(761),
-       Nt = If(6980)
+       return `<main style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"><article>${[`<header><h1>${(0,nE.f)(Kx.name)}</h1><p>${(0,nE.f)(Kx.description)}</p></header>`,DE("section",rx.whatIs,FE(Kx.whatIs)),DE("section",rx.howToPlay,FE(Kx.howToPlay)) … [truncated]
+     }
+     var IE = Hx(1927),
+       lE = Hx(764),
+       yE = Hx(7172)
```

#### 45. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L456` → after: `L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/124.js#L456) · [Before (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/124.js#L456)

```diff
-   6980: (ff, tf, If) => {
+   7172: (xx, Ex, Hx) => {
```

#### 46. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L460-L461` → after: `L459-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L459-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/124.js#L459-L461) · [Before (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/124.js#L460-L461)

```diff
-       g: () => Lf,
-       k: () => nf,
+       h: () => fx,
+       i: () => vx,
+       j: () => Bx,
```

#### 47. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L465-L466` → after: `L465-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L465-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/124.js#L465-L466) · [Before (L465-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/124.js#L465-L466)

```diff
-       r: () => Df,
-       s: () => of,
+       o: () => px,
+       p: () => jx,
```

#### 48. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L469` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/124.js#L469) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/124.js#L469)

```diff
-     var bf = If(761);
+     var Kx = Hx(764);
```

#### 49. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L472` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/124.js#L472) · [Before (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/124.js#L472)

```diff
-       nf = `${bf.e}${Lf}`,
+       Bx = `${Kx.d}${vx}`,
```

#### 50. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L481` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/124.js#L481) · [Before (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/124.js#L481)

```diff
-       return `/docs/${df(ff)}.md`
+       return `/docs/${cx(xx)}.md`
```

#### 51. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L485` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/124.js#L485) · [Before (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/124.js#L485)

```diff
-       return `/docs/${df(ff)}/${tf+1}.md`
+       return `/docs/${cx(xx)}/${Ex+1}.md`
```

#### 52. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L498` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/124.js#L498) · [Before (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/124.js#L498)

```diff
-     function of(ff) {
+     function jx(xx) {
```

#### 53. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L506` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/124.js#L506) · [Before (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/124.js#L506)

```diff
-       return `/docsHtml/${df(ff)}.html`
+       return `/docsHtml/${cx(xx)}.html`
```

#### 54. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L509` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/124.js#L509) · [Before (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/124.js#L509)

```diff
-   40278: (ff, tf, If) => {
+   40457: (xx, Ex, Hx) => {
```

#### 55. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L511` → after: `L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/124.js#L511) · [Before (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/124.js#L511)

```diff
-       e: () => ef
+       d: () => rx
```

#### 56. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L513` → after: `L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/124.js#L513) · [Before (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/124.js#L513)

```diff
-     var bf = If(120);
+     var Kx = Hx(139);
```

#### 57. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L517` → after: `L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/124.js#L517) · [Before (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/124.js#L517)

```diff
-       return null !== (tf = null === (If = (0, bf.p)(ff)) || void 0 === If ? void 0 : If.defaultListedVariation) && void 0 !== tf ? tf : ff
+       return null !== (Ex = null === (Hx = (0, Kx.r)(xx)) || void 0 === Hx ? void 0 : Hx.defaultListedVariation) && void 0 !== Ex ? Ex : xx
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/125.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/125.js` (122 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c)

#### 1. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L4)

```diff
-   39730: (ff, tf, If) => {
+   39922: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L6-L7)

```diff
-       e: () => Ef,
-       i: () => nf
+       c: () => ox,
+       e: () => Bx
```

#### 3. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L9)

```diff
-     var bf = If(5573);
+     var Kx = Hx(5731);
```

#### 4. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L14) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L14)

```diff
-       return Lf ??= If.e(273).then((() => If(39568))).then((ff => {
+       return vx ??= Hx.e(280).then((() => Hx(39761))).then((xx => {
```

#### 5. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L22` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L22) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L22)

```diff
-             Lf = (0, bf.C)(tf);
+             vx = (0, Kx.w)(Ex);
```

#### 6. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L26)

```diff
-             for (const Ef of If.split(bf.x)) ef.add(Ef);
+             for (const ox of Hx.split(Kx.t)) rx.add(ox);
```

#### 7. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L28)

```diff
-         }(tf.split(bf.x), If, Lf)
+         }(Ex.split(Kx.t), Hx, vx)
```

#### 8. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L39) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L39)

```diff
-   39649: (ff, tf, If) => {
+   39834: (xx, Ex, Hx) => {
```

#### 9. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L42-L44` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L43-L44) · [Before (L42-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L42-L44)

```diff
-       f: () => Qf,
-       j: () => Yf,
-       n: () => Af
+       e: () => wx,
+       i: () => Dx
```

#### 10. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L46-L63` → after: `L46-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L46-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L46-L63) · [Before (L46-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L46-L63)

```diff
-     var bf = If(39651),
-       ef = If(9109),
-       Lf = If(9205),
-       nf = If(39657),
-       Ef = If(39665),
-       af = If(39668),
-       df = If(9558),
-       sf = If(9701),
-       Df = If(39671),
-       zf = If(9934),
-       uf = If(8953),
-       Xf = If(10216),
-       of = If(39675),
-       Cf = If(39677),
-       wf = If(10241),
-       Uf = If(39685),
- ... (2 more removed lines; see GitHub link above)
+     var Kx = Hx(39843),
+       rx = Hx(9394),
+       vx = Hx(9481),
+       Bx = Hx(39848),
+       ox = Hx(39856),
+       fx = Hx(39862),
+       cx = Hx(9805),
+       Tx = Hx(9933),
+       px = Hx(39868),
+       hx = Hx(10141),
+       Px = Hx(9240),
+       Zx = Hx(10388),
+       jx = Hx(39871),
+       Yx = Hx(39879),
+       Sx = Hx(10410),
+       dx = Hx(39885),
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L66` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L66) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L66)

```diff
-         blueTeam: Cf.c,
+         blueTeam: Yx.d,
```

#### 12. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L68-L69` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L68-L69) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L68-L69)

```diff
-         yellowTeam: wf.f,
-         cyanTeam: af.e,
+         yellowTeam: Sx.g,
+         cyanTeam: fx.f,
```

#### 13. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L71-L78` → after: `L71-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L71-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L71-L78) · [Before (L71-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L71-L78)

```diff
-         pinkTeam: sf.e,
-         grayTeam: Df.g,
-         blackTeam: of.f,
-         orangeTeam: Uf.g,
-         lilacTeam: nf.i,
-         purpleTeam: zf.h,
-         magentaTeam: Ef.f,
-         brownTeam: bf.f,
+         pinkTeam: Tx.f,
+         grayTeam: px.d,
+         blackTeam: jx.f,
+         orangeTeam: dx.e,
+         lilacTeam: Bx.e,
+         purpleTeam: hx.f,
+         magentaTeam: ox.h,
+         brownTeam: Kx.h,
```

#### 14. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L80-L81` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L80-L81) · [Before (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L80-L81)

```diff
-         lightGrayTeam: df.g,
-         lightBlueTeam: Xf.i
+         lightGrayTeam: cx.e,
+         lightBlueTeam: Zx.g
```

#### 15. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L86` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L86) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L86)

```diff
-       return `team-${ff.iconName}`
+       return `team-${xx.iconName}`
```

#### 16. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L91)

```diff
-         tf = rf.z[Sf];
+         Ex = ux.A[Fx];
```

#### 17. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L115) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L115)

```diff
-       return "string" === typeof ff && lf && null !== (tf = Kf.get(ff.toLowerCase())) && void 0 !== tf ? tf : null
+       return "string" === typeof xx && bx && null !== (Ex = Ax.get(xx.toLowerCase())) && void 0 !== Ex ? Ex : null
```

#### 18. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L124` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L124) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L124)

```diff
-   39640: (ff, tf, If) => {
+   39826: (xx, Ex, Hx) => {
```

#### 19. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L126-L127` → after: `L126-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L126-L127) · [Before (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L126-L127)

```diff
-       e: () => ef,
-       i: () => nf
+       c: () => rx,
+       g: () => Bx
```

#### 20. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L129)

```diff
-     var bf = If(10332);
+     var Kx = Hx(10498);
```

#### 21. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L136)

```diff
-         path: "string" === typeof bf ? bf : bf.join(" ")
+         path: "string" === typeof Kx ? Kx : Kx.join(" ")
```

#### 22. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L145) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L145)

```diff
-       return null !== (tf = Lf.get(ff)) && void 0 !== tf ? tf : null
+       return null !== (Ex = vx.get(xx)) && void 0 !== Ex ? Ex : null
```

#### 23. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L148) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L148)

```diff
-   39699: (ff, tf, If) => {
+   39900: (xx, Ex, Hx) => {
```

#### 24. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L153` → after: `L152-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L152-L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L153)

```diff
-       h: () => df
+       k: () => ox,
+       l: () => cx
```

#### 25. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L155` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L155) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L155)

```diff
-     var bf = If(2426);
+     var Kx = Hx(2442);
```

#### 26. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L169` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L169) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L169)

```diff
-       ef = ff, Lf++, (0, bf.c)();
+       rx = xx, vx++, (0, Kx.b)();
```

#### 27. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L177) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L177)

```diff
-   39725: (ff, tf, If) => {
+   39917: (xx, Ex, Hx) => {
```

#### 28. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L180` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L180) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L180)

```diff
-       f: () => Ef
+       e: () => ox
```

#### 29. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L182` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L182) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L182)

```diff
-     var bf = If(39730);
+     var Kx = Hx(39922);
```

#### 30. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L187` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L187) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L187)

```diff
-       return ef ??= If.e(84).then((() => If(43502))).catch((ff => {
+       return rx ??= Hx.e(84).then((() => Hx(43661))).catch((xx => {
```

#### 31. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L193` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L193) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L193)

```diff
-       return Lf ??= Promise.all([nf(), (0, bf.i)()]).then((ff => {
+       return vx ??= Promise.all([Bx(), (0, Kx.e)()]).then((xx => {
```

#### 32. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L201` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L201) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L201)

```diff
-   39646: (ff, tf, If) => {
+   39830: (xx, Ex, Hx) => {
```

#### 33. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L205-L210` → after: `L205-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L205-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L205-L210) · [Before (L205-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L205-L210)

```diff
-     var bf = If(6993),
-       ef = If(1447),
-       Lf = If(716),
-       nf = If(2472),
-       Ef = If(39649),
-       af = If(39634);
+     var Kx = Hx(7195),
+       rx = Hx(1460),
+       vx = Hx(720),
+       Bx = Hx(2496),
+       ox = Hx(39834),
+       fx = Hx(39822);
```

#### 34. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L227` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L227) · [Before (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L227)

```diff
-     function of(ff) {
+     function jx(xx) {
```

#### 35. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L230` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L230) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L230)

```diff
-     const Cf = new Set(bf.b);
+     const Yx = new Set(Kx.e);
```

#### 36. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L233` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L233) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L233)

```diff
-       return "string" === typeof ff ? (0, af.u)(ff, tf) : tf
+       return "string" === typeof xx ? (0, fx.p)(xx, Ex) : Ex
```

#### 37. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L242) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L242)

```diff
-       const bf = null !== (If = ff.applyTo) && void 0 !== If ? If : "both";
+       const Kx = null !== (Hx = xx.applyTo) && void 0 !== Hx ? Hx : "both";
```

#### 38. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L248` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L248) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L248)

```diff
-       return "glow" === ff.style ? tf * Df : Math.ceil(tf / 2) + 1
+       return "glow" === xx.style ? Ex * px : Math.ceil(Ex / 2) + 1
```

#### 39. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L253` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L253) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L253)

```diff
-       const Tf = null !== (bf = of(ff.info)) && void 0 !== bf ? bf : {},
+       const ax = null !== (Kx = jx(xx.info)) && void 0 !== Kx ? Kx : {},
```

#### 40. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L258)

```diff
-         lf = "" === Of || !0 === ff.mesh ? Of : (0, ef.c)(Of, !If.canSeeRealPlayerNames, Kf);
+         bx = "" === Rx || !0 === xx.mesh ? Rx : (0, rx.d)(Rx, !Hx.canSeeRealPlayerNames, Ax);
```

#### 41. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L261-L262` → after: `L261-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L261-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L261-L262) · [Before (L261-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L261-L262)

```diff
-         Qf = Object.hasOwn(Lf.x, Bf) ? Lf.x[Bf] : void 0,
-         Yf = Tf.content ? (0, af.l)(Tf.content, af.d.DEFAULT_FONT_SIZE, If, Qf) : [{
+         nx = Object.hasOwn(vx.v, Qx) ? vx.v[Qx] : void 0,
+         wx = ax.content ? (0, fx.d)(ax.content, fx.b.DEFAULT_FONT_SIZE, Hx, nx) : [{
```

#### 42. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L265) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L265)

```diff
-           size: af.d.DEFAULT_FONT_SIZE,
+           size: fx.b.DEFAULT_FONT_SIZE,
```

#### 43. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L270` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L270) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L270)

```diff
-         Vf = Sf ? (0, Ef.j)(Tf.backgroundColor) : null;
+         Xx = Fx ? (0, ox.e)(ax.backgroundColor) : null;
```

#### 44. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L276` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L276) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L276)

```diff
-         const ff = (0, af.x)(ef);
+         const xx = (0, fx.s)(rx);
```

#### 45. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L286-L287` → after: `L286-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L286-L287) · [Before (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L286-L287)

```diff
-         rank: nf.g[jf]
-       }), "number" === typeof ff.Od && Af.push({
+         rank: Bx.m[qx]
+       }), "number" === typeof xx.aB && Dx.push({
```

#### 46. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L289-L290` → after: `L289-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L289-L290) · [Before (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L289-L290)

```diff
-         text: ` ${ff.Od}m`,
-         size: af.d.DEFAULT_FONT_SIZE,
+         text: ` ${xx.aB}m`,
+         size: fx.b.DEFAULT_FONT_SIZE,
```

#### 47. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L293` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L293) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L293)

```diff
-       const Rf = kf ? (0, af.l)(kf, af.d.DEFAULT_SUBTITLE_FONT_SIZE, If) : null,
+       const gx = tx ? (0, fx.d)(tx, fx.b.DEFAULT_SUBTITLE_FONT_SIZE, Hx) : null,
```

#### 48. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L296-L297` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L296-L297) · [Before (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L296-L297)

```diff
-         mf = of(Tf.healthbar),
-         hf = of(Tf.border),
+         lx = jx(ax.healthbar),
+         yx = jx(ax.border),
```

#### 49. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L300-L301` → after: `L300-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L300-L301) · [Before (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L300-L301)

```diff
-         Gf = (0, af.h)(Af, tf, If),
-         Zf = (0, af.h)(null !== Rf && void 0 !== Rf ? Rf : [], tf, If),
+         Mx = (0, fx.c)(Dx, Ex, Hx),
+         Jx = (0, fx.c)(null !== gx && void 0 !== gx ? gx : [], Ex, Hx),
```

#### 50. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L303-L304` → after: `L303-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L303-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L303-L304) · [Before (L303-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L303-L304)

```diff
-           width: af.d.EFFECT_ICON_SIZE * vf.length,
-           height: vf.length > 0 ? af.d.EFFECT_ICON_SIZE : 0
+           width: fx.b.EFFECT_ICON_SIZE * Ux.length,
+           height: Ux.length > 0 ? fx.b.EFFECT_ICON_SIZE : 0
```

#### 51. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L309` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L309) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L309)

```diff
-         gf = "never" === (null !== (sf = null === mf || void 0 === mf ? void 0 : mf.display) && void 0 !== sf ? sf : "onDamage") ? 0 : Wf + qf,
+         Wx = "never" === (null !== (Tx = null === lx || void 0 === lx ? void 0 : lx.display) && void 0 !== Tx ? Tx : "onDamage") ? 0 : Lx + Ox,
```

#### 52. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L311` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L311) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L311)

```diff
-         Ff = Math.max(af.d.VERTICAL_PADDING, gf, Mf);
+         zx = Math.max(fx.b.VERTICAL_PADDING, Wx, mx);
```

#### 53. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L314-L315` → after: `L314-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L314-L315) · [Before (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L314-L315)

```diff
-         const ff = rf(hf) + af.d.HORIZONTAL_PADDING / 2;
-         Hf = Math.max(Hf, Math.max(Gf.width, Zf.width) + af.d.HORIZONTAL_PADDING + 2 * ff)
+         const xx = ux(yx) + fx.b.HORIZONTAL_PADDING / 2;
+         Nx = Math.max(Nx, Math.max(Mx.width, Jx.width) + fx.b.HORIZONTAL_PADDING + 2 * xx)
```

#### 54. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L318-L319` → after: `L318-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L318-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L318-L319) · [Before (L318-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L318-L319)

```diff
-         tt = Gf.width + af.d.HORIZONTAL_PADDING,
-         It = Zf.width + af.d.HORIZONTAL_PADDING,
+         sx = Mx.width + fx.b.HORIZONTAL_PADDING,
+         xE = Jx.width + fx.b.HORIZONTAL_PADDING,
```

#### 55. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L328` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L328) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L328)

```diff
-           if (ff.fillStyle = Pf, ff.fillRect(et, Lt, bt, Gf.height), (0, af.s)(Af, (Hf - tt) / 2 + af.d.HORIZONTAL_PADDING / 2, Lt, Gf.height, ff, If, tf), Rf) {
+           if (xx.fillStyle = Vx, xx.fillRect(HE, KE, EE, Mx.height), (0, fx.m)(Dx, (Nx - sx) / 2 + fx.b.HORIZONTAL_PADDING / 2, KE, Mx.height, xx, Hx, Ex), gx) {
```

#### 56. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L330` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L330) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L330)

```diff
-             ff.fillStyle = yf, ff.fillRect(et, bf, bt, Zf.height), (0, af.s)(Rf, (Hf - It) / 2 + af.d.HORIZONTAL_PADDING / 2, bf, Zf.height, ff, If, tf)
+             xx.fillStyle = Ix, xx.fillRect(HE, Kx, EE, Jx.height), (0, fx.m)(gx, (Nx - xE) / 2 + fx.b.HORIZONTAL_PADDING / 2, Kx, Jx.height, xx, Hx, Ex)
```

#### 57. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L338` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L338) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L338)

```diff
-               const bf = [...Array.isArray(If) && If.length > 0 ? If : zf].sort(((ff, tf) => ff.healthFraction - tf.healthFraction)),
+               const Kx = [...Array.isArray(Hx) && Hx.length > 0 ? Hx : hx].sort(((xx, Ex) => xx.healthFraction - Ex.healthFraction)),
```

#### 58. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L340` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L340) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L340)

```diff
-               return (null !== ef && void 0 !== ef ? ef : bf[bf.length - 1]).colour
+               return (null !== rx && void 0 !== rx ? rx : Kx[Kx.length - 1]).colour
```

#### 59. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L387` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L387) · [Before (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L387)

```diff
-           }(0, af.n)(tf, ff);
+           }(0, fx.g)(Ex, xx);
```

#### 60. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L396` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L396) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L396)

```diff
-   39634: (ff, tf, If) => {
+   39822: (xx, Ex, Hx) => {
```

#### 61. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L399-L405` → after: `L401-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L401-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L401-L405) · [Before (L399-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L399-L405)

```diff
-       h: () => rf,
-       l: () => of,
-       n: () => kf,
-       q: () => Of,
-       s: () => Tf,
-       u: () => Df,
-       x: () => uf
+       g: () => tx,
+       j: () => Rx,
+       m: () => ax,
+       p: () => px,
+       s: () => Px
```

#### 62. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L407-L410` → after: `L407-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L407-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L407-L410) · [Before (L407-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L407-L410)

```diff
-     var bf = If(716),
-       ef = If(440),
-       Lf = If(2560),
-       nf = If(39640);
+     var Kx = Hx(720),
+       rx = Hx(452),
+       vx = Hx(2591),
+       Bx = Hx(39826);
```

#### 63. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L423` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L423) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L423)

```diff
-       return `bolder ${ff}px 'Jetbrains Mono'`
+       return `bolder ${xx}px 'Jetbrains Mono'`
```

#### 64. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L431-L432` → after: `L431-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L431-L432) · [Before (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L431-L432)

```diff
-       const If = "number" === typeof ff ? ff : "string" === typeof ff ? Number(ff.replace("px", "")) : NaN;
-       return Number.isFinite(If) && If > 0 ? If : tf
+       const Hx = "number" === typeof xx ? xx : "string" === typeof xx ? Number(xx.replace("px", "")) : NaN;
+       return Number.isFinite(Hx) && Hx > 0 ? Hx : Ex
```

#### 65. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L436` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L436) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L436)

```diff
-       return sf(ff) ? ff : void 0
+       return Tx(xx) ? xx : void 0
```

#### 66. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L440-L441` → after: `L440-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L440-L441) · [Before (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L440-L441)

```diff
-       const tf = "number" === typeof ff ? bf.B[ff] : ff;
-       return "string" === typeof tf && Object.hasOwn(bf.l, tf) ? bf.l[tf] : void 0
+       const Ex = "number" === typeof xx ? Kx.x[xx] : xx;
+       return "string" === typeof Ex && Object.hasOwn(Kx.h, Ex) ? Kx.h[Ex] : void 0
```

#### 67. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L445` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L445) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L445)

```diff
-       return "string" === typeof ff ? ff : sf(ff) ? "string" === typeof ff.translationKey ? tf.translate(ff.translationKey, ff.params).map((ff => "string" === typeof ff ? ff : ff.icon)).join("") : "string" === typeof ff.entityName ? tf.shownPlayerName(ff.entityName) : "" : void 0 … [truncated]
+       return "string" === typeof xx ? xx : Tx(xx) ? "string" === typeof xx.translationKey ? Ex.translate(xx.translationKey, xx.params).map((xx => "string" === typeof xx ? xx : xx.icon)).join("") : "string" === typeof xx.entityName ? Ex.shownPlayerName(xx.entityName) : "" : void 0 … [truncated]
```

#### 68. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L448` → after: `L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L448) · [Before (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L448)

```diff
-     function of(ff, tf, If, bf) {
+     function jx(xx, Ex, Hx, Kx) {
```

#### 69. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L466` → after: `L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L466) · [Before (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L466)

```diff
-             colour: (0, ef.ic)(ff)
+             colour: (0, rx._b)(xx)
```

#### 70. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L470` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L470) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L470)

```diff
-         if (sf(df) && (0, ef.Fb)(df)) {
+         if (Tx(cx) && (0, rx.Ab)(cx)) {
```

#### 71. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L480-L481` → after: `L480-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L480-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L480-L482) · [Before (L480-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L480-L481)

```diff
-         sf(df) && (0, ef.Cb)(df) ? (ff = If.keyBindingText(String(df.action)), uf = zf(df.style)) : sf(df) && "str" in df ? (ff = df.str, uf = zf(df.style)) : ff = df;
-         const of = Df(null === (nf = uf) || void 0 === nf ? void 0 : nf.fontSize, tf), Cf = null !== (af = (0, ef.ic)(uf)) && void 0 !== af ? af : bf;
+         Tx(cx) && (0, rx.zb)(cx) ? (xx = Hx.keyBindingText(String(cx.action)), Px = hx(cx.style)) : Tx(cx) && "str" in cx ? (xx = cx.str, Px = hx(cx.style)) : xx = cx;
+         const jx = px(null === (Bx = Px) || void 0 === Bx ? void 0 : Bx.fontSize, Ex),
+           Yx = null !== (fx = (0, rx._b)(Px)) && void 0 !== fx ? fx : Kx;
```

#### 72. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L488` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L489) · [Before (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L488)

```diff
-               size: of,
+               size: jx,
```

#### 73. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L493` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L494) · [Before (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L493)

```diff
-               size: of
+               size: jx
```

#### 74. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L501` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L502) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L501)

```diff
-           size: of,
+           size: jx,
```

#### 75. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L523` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L524) · [Before (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L523)

```diff
-       return "icon" === ff.kind ? ff.size : "rank" === ff.kind ? ff.rank.icon === bf.p ? Lf.d + Ef.HORIZONTAL_PADDING : function(ff, tf) {
+       return "icon" === xx.kind ? xx.size : "rank" === xx.kind ? xx.rank.icon === Kx.l ? vx.d + ox.HORIZONTAL_PADDING : function(xx, Ex) {
```

#### 76. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L564-L565` → after: `L565-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L565-L566) · [Before (L564-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L564-L565)

```diff
-         const bf = (0, nf.i)(ff.icon);
-         var of;
+         const Kx = (0, Bx.g)(xx.icon);
+         var jx;
```

#### 77. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L569` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L570) · [Before (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L569)

```diff
-         }(bf, tf, If + Ef.VERTICAL_PADDING / 2, ff.size, null !== (of = ff.colour) && void 0 !== of ? of : "white", sf), ff.size;
+         }(Kx, Ex, Hx + ox.VERTICAL_PADDING / 2, xx.size, null !== (jx = xx.colour) && void 0 !== jx ? jx : "white", Tx), xx.size;
```

#### 78. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L579` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L580) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L579)

```diff
-         const nf = null !== uf && void 0 !== uf ? uf : Jf(ff, sf, Df);
+         const Bx = null !== Px && void 0 !== Px ? Px : Gx(xx, Tx, px);
```

#### 79. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L585` → after: `L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L586) · [Before (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L585)

```diff
-           if (zf.icon === bf.p) return void(0, Lf.h)(Ef, tf, If, ef, nf, ((ff, tf, If, bf, ef, Lf) => {
+           if (hx.icon === Kx.l) return void(0, vx.i)(ox, Ex, Hx, rx, Bx, ((xx, Ex, Hx, Kx, rx, vx) => {
```

#### 80. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L592` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L593) · [Before (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L592)

```diff
-             of = tf + (ef - uf.width * Xf) / 2,
+             jx = Ex + (rx - Px.width * Zx) / 2,
```

#### 81. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L594` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L595) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L594)

```diff
-           Kf(Ef, new Path2D(uf.path), of, Cf, Xf, (null === (sf = zf.nameTag) || void 0 === sf ? void 0 : sf.iconRGB) || "white", (null === (Df = zf.nameTag) || void 0 === Df ? void 0 : Df.iconShadowRGB) || "black")
+           Ax(ox, new Path2D(Px.path), jx, Yx, Zx, (null === (Tx = hx.nameTag) || void 0 === Tx ? void 0 : Tx.iconRGB) || "white", (null === (px = hx.nameTag) || void 0 === px ? void 0 : px.iconShadowRGB) || "black")
```

#### 82. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L600` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L601) · [Before (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L600)

```diff
-       const wf = null !== uf && void 0 !== uf ? uf : sf.measureText(ff.text).width;
+       const Sx = null !== Px && void 0 !== Px ? Px : Tx.measureText(xx.text).width;
```

#### 83. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L607` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L608) · [Before (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L607)

```diff
-       }(ff.text, tf, If + ef - Ef.VERTICAL_PADDING + 5, Cf, null !== (Xf = ff.colour) && void 0 !== Xf ? Xf : "white", sf), wf
+       }(xx.text, Ex, Hx + rx - ox.VERTICAL_PADDING + 5, Yx, null !== (Zx = xx.colour) && void 0 !== Zx ? Zx : "white", Tx), Sx
```

#### 84. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L631` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L632) · [Before (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L631)

```diff
-   39697: (ff, tf, If) => {
+   39893: (xx, Ex, Hx) => {
```

#### 85. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L633` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L634) · [Before (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L633)

```diff
-       b: () => bt,
+       c: () => EE,
```

#### 86. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L635` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L636) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L635)

```diff
-       f: () => Ff,
+       h: () => zx,
```

#### 87. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L639-L641` → after: `L639-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L639-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L639-L642) · [Before (L639-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L639-L641)

```diff
-       p: () => zt,
-       r: () => Hf,
-       v: () => gf
+       q: () => xE,
+       t: () => TE,
+       x: () => Nx,
+       y: () => Wx
```

#### 88. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L643-L655` → after: `L644-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L644-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L644-L656) · [Before (L643-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L643-L655)

```diff
-     var bf = If(6993),
-       ef = If(39732),
-       Lf = If(37411),
-       nf = If(5567),
-       Ef = If(5561),
-       af = If(1704),
-       df = If(39628),
-       sf = If(99),
-       Df = If(1440),
-       zf = If(39649),
-       uf = If(39699),
-       Xf = If(452),
-       of = If(39705);
+     var Kx = Hx(7195),
+       rx = Hx(39928),
+       vx = Hx(37493),
+       Bx = Hx(5728),
+       ox = Hx(5720),
+       fx = Hx(1717),
+       cx = Hx(39819),
+       Tx = Hx(113),
+       px = Hx(1452),
+       hx = Hx(39834),
+       Px = Hx(39900),
+       Zx = Hx(468),
+       jx = Hx(39904);
```

#### 89. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L670` → after: `L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L671) · [Before (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L670)

```diff
-       Tf = new RegExp(`[${rf.rest.map((ff=>{let[tf,If]=ff;return`\\u{${tf.toString(16)}}-\\u{${If.toString(16)}}`})).join("")}]`, "u");
+       ax = new RegExp(`[${ux.rest.map((xx=>{let[Ex,Hx]=xx;return`\\u{${Ex.toString(16)}}-\\u{${Hx.toString(16)}}`})).join("")}]`, "u");
```

#### 90. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L674` → after: `L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L675) · [Before (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L674)

```diff
-         console.warn(`[bloxd-wasm-client] the text font's ${ff} file did not load`, tf)
+         console.warn(`[bloxd-wasm-client] the text font's ${xx} file did not load`, Ex)
```

#### 91. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L681-L689` → after: `L682-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L682-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L682-L690) · [Before (L681-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L681-L689)

```diff
-     var Qf = If(39725),
-       Yf = If(10631),
-       Af = If(10030),
-       Sf = If(10228),
-       Vf = If(10356),
-       jf = If(10475),
-       Rf = If(10484),
-       Pf = If(10507),
-       yf = If(39640);
+     var nx = Hx(39917),
+       wx = Hx(10801),
+       Dx = Hx(10233),
+       Fx = Hx(10395),
+       Xx = Hx(10521),
+       qx = Hx(10657),
+       gx = Hx(10671),
+       Vx = Hx(10687),
+       Ix = Hx(39826);
```

#### 92. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L691-L694` → after: `L692-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L692-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L692-L695) · [Before (L691-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L691-L694)

```diff
-         youtube: Yf.d,
-         "person-military-pointing": Af.d,
-         sparkle: Sf.g,
-         user: Vf.f,
+         youtube: wx.c,
+         "person-military-pointing": Dx.e,
+         sparkle: Fx.e,
+         user: Xx.g,
```

#### 93. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L696` → after: `L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L697) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L696)

```diff
-         wrench: Rf.i,
+         wrench: gx.h,
```

#### 94. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L698` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L699) · [Before (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L698)

```diff
-         ...zf.d
+         ...hx.c
```

#### 95. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L702` → after: `L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L703) · [Before (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L702)

```diff
-         return [tf, (0, yf.e)(If)]
+         return [Ex, (0, Ix.c)(Hx)]
```

#### 96. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L733` → after: `L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L734) · [Before (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L733)

```diff
-     }(0, zf.n)((() => {
+     }(0, hx.i)((() => {
```

#### 97. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L735` → after: `L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L736) · [Before (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L735)

```diff
-     })), (0, af.q)((() => {
+     })), (0, fx.r)((() => {
```

#### 98. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L747` → after: `L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L748) · [Before (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L747)

```diff
-           this.latin = new FontFace(Cf, `url(${(0,of.h)()}) format("woff2")`, {
+           this.latin = new FontFace(Yx, `url(${(0,jx.e)()}) format("woff2")`, {
```

#### 99. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L752` → after: `L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L753) · [Before (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L752)

```diff
-           const ff = new FontFace(Cf, `url(${(0,of.l)()}) format("woff2")`, {
+           const xx = new FontFace(Yx, `url(${(0,jx.g)()}) format("woff2")`, {
```

#### 100. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L773` → after: `L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L774) · [Before (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L773)

```diff
-         await this.load(), this.loadFor(ff), await document.fonts.load(`16px '${Cf}'`, ff).catch((tf => {
+         await this.load(), this.loadFor(xx), await document.fonts.load(`16px '${Yx}'`, xx).catch((Ex => {
```

#### 101. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L796` → after: `L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L797) · [Before (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L796)

```diff
-           const tf = ff.flatMap((ff => null === ff ? [] : [(0, Xf.rc)(ff)]));
+           const Ex = xx.flatMap((xx => null === xx ? [] : [(0, Zx.wc)(xx)]));
```

#### 102. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L813` → after: `L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L814) · [Before (L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L813)

```diff
-       const ef = If ? `${ff}#${If.join(",")}` : ff,
+       const rx = Hx ? `${xx}#${Hx.join(",")}` : xx,
```

#### 103. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L817` → after: `L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L818) · [Before (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L817)

```diff
-         image: null !== (bf = Lt.get(ef)) && void 0 !== bf ? bf : null
+         image: null !== (Kx = KE.get(rx)) && void 0 !== Kx ? Kx : null
```

#### 104. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L828` → after: `L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L829) · [Before (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L828)

```diff
-             const Lf = (0, df.f)(ff.width, ff.height),
+             const vx = (0, cx.h)(xx.width, xx.height),
```

#### 105. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L832` → after: `L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L833) · [Before (L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L832)

```diff
-             return Lf.drawImage(ff, 0, 0), Lf.globalCompositeOperation = "multiply", Lf.fillStyle = `rgb(${If}, ${bf}, ${ef})`, Lf.fillRect(0, 0, nf.width, nf.height), Lf.globalCompositeOperation = "destination-in", Lf.drawImage(ff, 0, 0), nf
+             return vx.drawImage(xx, 0, 0), vx.globalCompositeOperation = "multiply", vx.fillStyle = `rgb(${Hx}, ${Kx}, ${rx})`, vx.fillRect(0, 0, Bx.width, Bx.height), vx.globalCompositeOperation = "destination-in", vx.drawImage(xx, 0, 0), Bx
```

#### 106. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L840` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L841) · [Before (L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L840)

```diff
-         console.warn(`[bloxd-wasm-client] text icon ${ff} did not load`, tf), et.get(ef) === nf && (et.delete(ef), Lt.delete(ef), null !== nf.image && Hf(!1))
+         console.warn(`[bloxd-wasm-client] text icon ${xx} did not load`, Ex), HE.get(rx) === Bx && (HE.delete(rx), KE.delete(rx), null !== Bx.image && Nx(!1))
```

#### 107. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L842` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L843) · [Before (L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L842)

```diff
-     }(0, uf.b)((() => {
+     }(0, Px.e)((() => {
```

#### 108. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L849` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L850) · [Before (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L849)

```diff
-     const Et = new Set(bf.b),
+     const vE = new Set(Kx.e),
```

#### 109. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L853` → after: `L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L854) · [Before (L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L853)

```diff
-       (0, Qf.f)().catch((() => {}))
+       (0, nx.e)().catch((() => {}))
```

#### 110. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L857` → after: `L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L858) · [Before (L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L857)

```diff
-       return Et.has(ff) ? nt(`icon:${ff}`, (async () => {
+       return vE.has(xx) ? rE(`icon:${xx}`, (async () => {
```

#### 111. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L859` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L860) · [Before (L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L859)

```diff
-         return null !== (tf = null === (If = (0, uf.g)()) || void 0 === If ? void 0 : If.textureUrl(ff)) && void 0 !== tf ? tf : (await (0, Qf.d)()).ingameIconUrl(ff)
+         return null !== (Ex = null === (Hx = (0, Px.k)()) || void 0 === Hx ? void 0 : Hx.textureUrl(xx)) && void 0 !== Ex ? Ex : (await (0, nx.d)()).ingameIconUrl(xx)
```

#### 112. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L875-L876` → after: `L876-L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L876-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L876-L877) · [Before (L875-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L875-L876)

```diff
-         const If = "object" === typeof tf && null !== tf ? tf : void 0;
-         return xf.translate(ff, (0, Df.g)(If, xf.hiddenNames))
+         const Hx = "object" === typeof Ex && null !== Ex ? Ex : void 0;
+         return ex.translate(xx, (0, px.j)(Hx, ex.hiddenNames))
```

#### 113. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L882` → after: `L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L883) · [Before (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L882)

```diff
-         if ("unasked" === Dt && (Dt = "loading", (0, Ef.e)().then((() => {
+         if ("unasked" === cE && (cE = "loading", (0, ox.h)().then((() => {
```

#### 114. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L887` → after: `L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L888) · [Before (L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L887)

```diff
-         const tf = (0, nf.e)(ff),
+         const Ex = (0, Bx.b)(xx),
```

#### 115. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L890` → after: `L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L891) · [Before (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L890)

```diff
-         const bf = (0, Ef.b)(ff),
+         const Kx = (0, ox.e)(xx),
```

#### 116. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L893-L895` → after: `L894-L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L894-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L894-L896) · [Before (L893-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L893-L895)

```diff
-         const df = void 0 !== tf && "GrayscaleArmour" === (0, Lf.itemTypeOf)(tf) || Object.hasOwn(ef.d, ff),
-           sf = null !== bf && void 0 !== bf ? bf : ff;
-         return nt(af ? `block:${sf}` : `item:${sf}`, (async () => {
+         const cx = void 0 !== Ex && "GrayscaleArmour" === (0, vx.itemTypeOf)(Ex) || Object.hasOwn(rx.c, xx),
+           Tx = null !== Kx && void 0 !== Kx ? Kx : xx;
+         return rE(fx ? `block:${Tx}` : `item:${Tx}`, (async () => {
```

#### 117. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L897-L900` → after: `L898-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L898-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L898-L901) · [Before (L897-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L897-L900)

```diff
-           const If = (0, uf.g)(),
-             bf = await (0, Qf.f)();
-           return null !== (ff = null !== (tf = null === If || void 0 === If ? void 0 : If.textureUrl(sf)) && void 0 !== tf ? tf : bf.itemSpriteUrl(sf)) && void 0 !== ff ? ff : af ? null : bf.notFoundUrl()
-         }), df ? (0, ef.f)(ff) : void 0)
+           const Hx = (0, Px.k)(),
+             Kx = await (0, nx.e)();
+           return null !== (xx = null !== (Ex = null === Hx || void 0 === Hx ? void 0 : Hx.textureUrl(Tx)) && void 0 !== Ex ? Ex : Kx.itemSpriteUrl(Tx)) && void 0 !== xx ? xx : fx ? null : Kx.notFoundUrl()
+         }), cx ? (0, rx.e)(xx) : void 0)
```

#### 118. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L906-L908` → after: `L907-L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L907-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L907-L909) · [Before (L906-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L906-L908)

```diff
-         const If = (0, af.e)(ff, (0, af.l)(ff));
-         if (!If) return (0, af.h)("brands") && (0, af.h)("solid") ? Nf.has(ff) || (Nf.add(ff), console.warn(`[bloxd-wasm-client] unknown rank icon "${ff}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : vf = !0, null;
-         const bf = (0, yf.e)(If);
+         const Hx = (0, fx.f)(xx, (0, fx.l)(xx));
+         if (!Hx) return (0, fx.h)("brands") && (0, fx.h)("solid") ? kx.has(xx) || (kx.add(xx), console.warn(`[bloxd-wasm-client] unknown rank icon "${xx}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : Ux = !0, null;
+         const Kx = (0, Ix.c)(Hx);
```

#### 119. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L922` → after: `L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L923) · [Before (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L922)

```diff
-   39732: (ff, tf, If) => {
+   39928: (xx, Ex, Hx) => {
```

#### 120. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L934-L935` → after: `L935-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L935-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L935-L936) · [Before (L934-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L934-L935)

```diff
-       d: () => Lf,
-       f: () => bf
+       c: () => vx,
+       e: () => Kx
```

#### 121. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L963` → after: `L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L964) · [Before (L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L963)

```diff
-   6993: (ff, tf, If) => {
+   7195: (xx, Ex, Hx) => {
```

#### 122. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L965` → after: `L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/125.js#L966) · [Before (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/125.js#L965)

```diff
-       b: () => bf
+       e: () => Kx
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/126.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/126.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b)

#### 1. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L4)

```diff
-   7015: (ff, tf, If) => {
+   7210: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L9-L10)

```diff
-     var bf = If(7019),
-       ef = If(440);
+     var Kx = Hx(7218),
+       rx = Hx(452);
```

#### 3. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L21-L23` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L21-L23) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L21-L23)

```diff
-       of = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Xf}$`),
-       Cf = new RegExp(`[?\uff1f]${Xf}$`),
-       wf = new RegExp(`[!\uff01]${Xf}$`),
+       jx = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Zx}$`),
+       Yx = new RegExp(`[?\uff1f]${Zx}$`),
+       Sx = new RegExp(`[!\uff01]${Zx}$`),
```

#### 4. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L26-L27` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L26-L27) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L26-L27)

```diff
-       rf = new RegExp(`[${Jf}]`),
-       Tf = new RegExp(`[${Jf}]|[^${Jf}]+`, "g"),
+       ux = new RegExp(`[${Gx}]`),
+       ax = new RegExp(`[${Gx}]|[^${Gx}]+`, "g"),
```

#### 5. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L42) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L42)

```diff
-       const ef = null !== (tf = If.match(Of)) && void 0 !== tf ? tf : [];
+       const rx = null !== (Ex = Hx.match(Rx)) && void 0 !== Ex ? Ex : [];
```

#### 6. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L45)

```diff
-         const ff = null !== (Lf = null === (nf = If.match(/\p{L}/gu)) || void 0 === nf ? void 0 : nf.length) && void 0 !== Lf ? Lf : 0;
+         const xx = null !== (vx = null === (Bx = Hx.match(/\p{L}/gu)) || void 0 === Bx ? void 0 : Bx.length) && void 0 !== vx ? vx : 0;
```

#### 7. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L64-L65` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L64-L65) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L64-L65)

```diff
-       const uf = tf && (0, bf.h)(tf),
-         Xf = null !== (If = null === uf || void 0 === uf ? void 0 : uf.syllableMs) && void 0 !== If ? If : bf.b,
+       const Px = Ex && (0, Kx.j)(Ex),
+         Zx = null !== (Hx = null === Px || void 0 === Px ? void 0 : Px.syllableMs) && void 0 !== Hx ? Hx : Kx.c,
```

#### 8. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L68) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L68)

```diff
-           for (const bf of (0, ef.rc)(ff))
+           for (const Kx of (0, rx.hc)(xx))
```

#### 9. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L88) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L88)

```diff
-                 for (const ef of null !== (If = ff.match(Tf)) && void 0 !== If ? If : []) {
+                 for (const rx of null !== (Hx = xx.match(ax)) && void 0 !== Hx ? Hx : []) {
```

#### 10. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L109` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L109) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L109)

```diff
-       for (const bf of Jf) "space" !== bf.kind && (Qf.push(bf), of.test(bf.text) && (Of.push(Qf), Qf = []));
+       for (const Kx of Gx) "space" !== Kx.kind && (nx.push(Kx), jx.test(Kx.text) && (Rx.push(nx), nx = []));
```

#### 11. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L115) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L115)

```diff
-         const ff = null !== (Sf = null === (Vf = bf.at(-1)) || void 0 === Vf ? void 0 : Vf.text) && void 0 !== Sf ? Sf : "",
+         const xx = null !== (Fx = null === (Xx = Kx.at(-1)) || void 0 === Xx ? void 0 : Xx.text) && void 0 !== Fx ? Fx : "",
```

#### 12. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L129-L130` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L129-L130) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L129-L130)

```diff
-             nf += kf(`${lf(wf.text)}|${ef}`) * Lf.variationSemitones;
-             const of = Math.min(1, Lf.variationSemitones);
+             Bx += tx(`${bx(Sx.text)}|${rx}`) * vx.variationSemitones;
+             const jx = Math.min(1, vx.variationSemitones);
```

#### 13. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L133) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L133)

```diff
-             If && (nf += Lf.exclaimLiftSemitones, rf *= Ef), tf && Cf === Jf && (nf += Lf.questionRiseSemitones * (bf > 1 ? .5 + .5 * ef / (bf - 1) : 1), ef === bf - 1 && (Uf = Math.abs(Uf) + Lf.questionRiseSemitones / 2)), ff && Bf(wf.text) && (nf += df * of, rf *= af), bf > 1 & … [truncated]
+             Hx && (Bx += vx.exclaimLiftSemitones, ux *= ox), Ex && Yx === Gx && (Bx += vx.questionRiseSemitones * (Kx > 1 ? .5 + .5 * rx / (Kx - 1) : 1), rx === Kx - 1 && (dx = Math.abs(dx) + vx.questionRiseSemitones / 2)), xx && Qx(Sx.text) && (Bx += cx * jx, ux *= fx), Kx > 1 & … [truncated]
```

#### 14. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L141) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L141)

```diff
-           Af += bf * Xf + (of.test(wf.text) ? nf : Uf.test(wf.text) ? Lf : 0)
+           Dx += Kx * Zx + (jx.test(Sx.text) ? Bx : dx.test(Sx.text) ? vx : 0)
```

#### 15. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L145) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L145)

```diff
-         pieces: Jf.map((ff => "space" === ff.kind ? ff : "icon" === ff.kind ? {
+         pieces: Gx.map((xx => "space" === xx.kind ? xx : "icon" === xx.kind ? {
```

#### 16. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L157-L159` → after: `L157-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L157-L159) · [Before (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L157-L159)

```diff
-     var Yf = If(1379),
-       Af = If(1431),
-       Sf = If(2421);
+     var wx = Hx(1391),
+       Dx = Hx(1435),
+       Fx = Hx(2440);
```

#### 17. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L163-L164` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L163-L164) · [Before (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L163-L164)

```diff
-       const tf = Af.f.get().getCurrentLanguageCode();
-       return (0, Yf.s)(tf, ff.translationKey, (0, Yf.r)(ff.params, Sf.c.shown))
+       const Ex = Dx.c.get().getCurrentLanguageCode();
+       return (0, wx.z)(Ex, xx.translationKey, (0, wx.v)(xx.params, Fx.c.shown))
```

#### 18. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L168-L169` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L168-L169) · [Before (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L168-L169)

```diff
-       const tf = void 0 === ff.voice ? null : (0, bf.i)(ff.voice),
-         If = tf && (0, bf.h)(tf);
+       const Ex = void 0 === xx.voice ? null : (0, Kx.m)(xx.voice),
+         Hx = Ex && (0, Kx.j)(Ex);
```

#### 19. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L186` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L186) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L186)

```diff
-   64098: (ff, tf, If) => {
+   64134: (xx, Ex, Hx) => {
```

#### 20. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L188` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L188) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L188)

```diff
-       d: () => xf
+       e: () => ex
```

#### 21. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L190-L197` → after: `L190-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L190-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L190-L197) · [Before (L190-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L190-L197)

```diff
-     var bf = If(929),
-       ef = If(99),
-       Lf = If(3658),
-       nf = If(43123),
-       Ef = If(64095),
-       af = If(876),
-       df = If(40113),
-       sf = If(28);
+     var Kx = Hx(911),
+       rx = Hx(113),
+       vx = Hx(3722),
+       Bx = Hx(43289),
+       ox = Hx(64128),
+       fx = Hx(873),
+       cx = Hx(12032),
+       Tx = Hx(30);
```

#### 22. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L200` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L200) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L200)

```diff
-       uf = af.d.Dz * af.d.playerEyeToHeightRatio;
+       Px = fx.f.oP * fx.f.playerEyeToHeightRatio;
```

#### 23. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L208` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L208) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L208)

```diff
-           cL: this.popAt,
+           Cx: this.popAt,
```

#### 24. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L231` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L231) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L231)

```diff
-         bf && (Uf(this.popAt, tf), null === (If = ff.playSound(this.localPlayerId, bf, rf(Df), rf(zf), this.popSettings)) || void 0 === If || If.setPannerAttr(of))
+         Kx && (dx(this.popAt, Ex), null === (Hx = xx.playSound(this.localPlayerId, Kx, ux(px), ux(hx), this.popSettings)) || void 0 === Hx || Hx.setPannerAttr(jx))
```

#### 25. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L237` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L237) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L237)

```diff
-         this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (sf.f.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (sf.f.unsubscribe(this.adWatch), this.adWatch = null)
+         this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (Tx.l.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (Tx.l.unsubscribe(this.adWatch), this.adWatch = null)
```

#### 26. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L246-L249` → after: `L246-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L246-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L246-L249) · [Before (L246-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L246-L249)

```diff
-         for (let of = 0; of < If; of ++) {
-           const ff = bf[of] + .5,
-             tf = ef[of] + 1,
-             If = Lf[of] + .5;
+         for (let jx = 0; jx < Hx; jx++) {
+           const xx = Kx[jx] + .5,
+             Ex = rx[jx] + 1,
+             Hx = vx[jx] + .5;
```

#### 27. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L252` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L252) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L252)

```diff
-           nf < af && (af = nf, Ef = of)
+           Bx < fx && (fx = Bx, ox = jx)
```

#### 28. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L264) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L264)

```diff
-         Ef ? Math.abs(nf - this.levels[tf]) > .002 && (this.levels[tf] = nf, Ef.setRelativeVolume(nf)) : (this.levels[tf] = nf, this.loops[tf] = ff.playSound(this.localPlayerId, "lavaNear", nf, 1, void 0, !0), this.volumeWatch ??= sf.f.subscribe("appManagerUpdated|soundVolume", t … [truncated]
+         ox ? Math.abs(Bx - this.levels[Ex]) > .002 && (this.levels[Ex] = Bx, ox.setRelativeVolume(Bx)) : (this.levels[Ex] = Bx, this.loops[Ex] = xx.playSound(this.localPlayerId, "lavaNear", Bx, 1, void 0, !0), this.volumeWatch ??= Tx.l.subscribe("appManagerUpdated|soundVolume", t … [truncated]
```

#### 29. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L275) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L275)

```diff
-     const of = {
+     const jx = {
```

#### 30. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L387-L388` → after: `L387-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L387-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L387-L388) · [Before (L387-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L387-L388)

```diff
-         this.localPlayerId = ff, this.sounds = tf, this.lava = new Uint8Array(65536), this.fluidColumn = (0, nf.o)(), this.embers = new Ef.h(lf, Pf, Af), this.pops = new Ef.h(Bf, yf, Sf), this.popSmoke = new Ef.h(Qf, mf, Vf), this.smoke = new Ef.h(Yf, hf, jf), this.live = Nf(), t … [truncated]
-         for (const If of (0, nf.f)("lava")) this.lava[If] = 1
+         this.localPlayerId = xx, this.sounds = Ex, this.lava = new Uint8Array(65536), this.fluidColumn = (0, Bx.o)(), this.embers = new ox.c(bx, Vx, Dx), this.pops = new ox.c(Qx, Ix, Fx), this.popSmoke = new ox.c(nx, lx, Xx), this.smoke = new ox.c(wx, yx, qx), this.live = kx(), t … [truncated]
+         for (const Hx of (0, Bx.g)("lava")) this.lava[Hx] = 1
```

#### 31. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L435` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L435) · [Before (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L435)

```diff
-         for (let of = 0; of < Df; of ++) {
+         for (let jx = 0; jx < px; jx++) {
```

#### 32. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L437` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L437) · [Before (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L437)

```diff
-           const af = tf[of];
+           const fx = Ex[jx];
```

#### 33. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L439-L441` → after: `L439-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L439-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L439-L441) · [Before (L439-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L439-L441)

```diff
-           const sf = Ef + of % Tf,
-             Df = If[of],
-             Xf = df + Math.floor(of / Tf);
+           const Tx = ox + jx % ax,
+             px = Hx[jx],
+             Zx = cx + Math.floor(jx / ax);
```

#### 34. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L445` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L445) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L445)

```diff
-             wf = Df + 1 - (zf ? (this.fluidColumn[af] & nf.c) / 16 : 0);
+             Sx = px + 1 - (hx ? (this.fluidColumn[fx] & Bx.e) / 16 : 0);
```

#### 35. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L501` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L501) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L501)

```diff
-   64095: (ff, tf, If) => {
+   64128: (xx, Ex, Hx) => {
```

#### 36. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L503-L504` → after: `L503-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L503-L504) · [Before (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L503-L504)

```diff
-       d: () => bf,
-       h: () => Lf
+       b: () => Kx,
+       c: () => vx
```

#### 37. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L520` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L520) · [Before (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L520)

```diff
-         const Lf = null !== (bf = this.particles) && void 0 !== bf ? bf : this.make(ff, tf, If);
+         const vx = null !== (Kx = this.particles) && void 0 !== Kx ? Kx : this.make(xx, Ex, Hx);
```

#### 38. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L532` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L532) · [Before (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L532)

```diff
-             texture: null !== (If = ff.texture) && void 0 !== If ? If : ff.soft ? ef : "square_particle",
+             texture: null !== (Hx = xx.texture) && void 0 !== Hx ? Hx : xx.soft ? rx : "square_particle",
```

#### 39. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L570` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L570) · [Before (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L570)

```diff
-   43123: (ff, tf, If) => {
+   43289: (xx, Ex, Hx) => {
```

#### 40. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L572-L575` → after: `L572-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L572-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L572-L575) · [Before (L572-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L572-L575)

```diff
-       c: () => of,
-       f: () => uf,
-       i: () => Df,
-       m: () => Ef,
+       e: () => jx,
+       g: () => Px,
+       k: () => px,
+       n: () => ox,
```

#### 41. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L578` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L578) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L578)

```diff
-       s: () => zf
+       t: () => hx
```

#### 42. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L580-L583` → after: `L580-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L580-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L580-L583) · [Before (L580-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L580-L583)

```diff
-     var bf = If(11937),
-       ef = If(11847);
-     const Lf = bf.k.map((ff => {
-         const tf = (0, bf.g)(ff.source, ff.reach).map((ff => ef.i[ff].id)),
+     var Kx = Hx(12151),
+       rx = Hx(12047);
+     const vx = Kx.h.map((xx => {
+         const Ex = (0, Kx.d)(xx.source, xx.reach).map((xx => rx.h[xx].id)),
```

#### 43. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L591-L592` → after: `L591-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L591-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L591-L592) · [Before (L591-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L591-L592)

```diff
-           sourceId: ef.i[ff.source].id,
-           fallingId: ef.i[(0, bf.e)(ff.source)].id,
+           sourceId: rx.h[xx.source].id,
+           fallingId: rx.h[(0, Kx.b)(xx.source)].id,
```

#### 44. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L595` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L595) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L595)

```diff
-           stillId: ef.i[ff.still].id
+           stillId: rx.h[xx.still].id
```

#### 45. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L602` → after: `L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L602) · [Before (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L602)

```diff
-       UD: 0
+       distance: 0
```

#### 46. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L606` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L606) · [Before (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L606)

```diff
-       UD: 0
+       distance: 0
```

#### 47. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L611) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L611)

```diff
-         UD: tf + 1
+         distance: Ex + 1
```

#### 48. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L629` → after: `L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L629) · [Before (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L629)

```diff
-       return null !== (tf = null === (If = af(ff)) || void 0 === If ? void 0 : If.kind.family) && void 0 !== tf ? tf : zf(ff)
+       return null !== (Ex = null === (Hx = fx(xx)) || void 0 === Hx ? void 0 : Hx.kind.family) && void 0 !== Ex ? Ex : hx(xx)
```

#### 49. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L634` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L634) · [Before (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L634)

```diff
-       return null === ff ? null : null !== (tf = sf.get(ff)) && void 0 !== tf ? tf : null
+       return null === xx ? null : null !== (Ex = Tx.get(xx)) && void 0 !== Ex ? Ex : null
```

#### 50. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L636` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L636) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L636)

```diff
-     ef.i.Obsidian.id, ef.i["Messy Stone"].id;
+     rx.h.Obsidian.id, rx.h["Messy Stone"].id;
```

#### 51. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L642` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L642) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L642)

```diff
-       of = 15;
+       jx = 15;
```

#### 52. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L654` → after: `L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L654) · [Before (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L654)

```diff
-         for (const Lf of [bf.fallingId, ...bf.flowingIds]) Lf < ff && (tf[Lf] = ef | Xf | ("flowing" !== (If = nf.get(Lf)).state ? 0 : 2 + Math.round(12 * If.UD / If.kind.reach)))
+         for (const vx of [Kx.fallingId, ...Kx.flowingIds]) vx < xx && (Ex[vx] = rx | Zx | ("flowing" !== (Hx = Bx.get(vx)).state ? 0 : 2 + Math.round(12 * Hx.distance / Hx.kind.reach)))
```

#### 53. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L660` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L660) · [Before (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L660)

```diff
-   7019: (ff, tf, If) => {
+   7218: (xx, Ex, Hx) => {
```

#### 54. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L662-L666` → after: `L662-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L662-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L662-L666) · [Before (L662-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L662-L666)

```diff
-       b: () => ef,
-       d: () => bf,
-       f: () => Lf,
-       h: () => af,
-       i: () => nf
+       c: () => rx,
+       e: () => Kx,
+       i: () => vx,
+       j: () => fx,
+       m: () => Bx
```

#### 55. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L810` → after: `L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/126.js#L810) · [Before (L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/126.js#L810)

```diff
-       return "string" !== typeof ff ? ff : Object.hasOwn(Lf, ff) ? Lf[ff] : null
+       return "string" !== typeof xx ? xx : Object.hasOwn(vx, xx) ? vx[xx] : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/127.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/127.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009)

#### 1. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/127.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/127.js#L4)

```diff
-   7033: (ff, tf, If) => {
+   7234: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L15-L17` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/127.js#L15-L17) · [Before (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/127.js#L15-L17)

```diff
-     var bf, ef = If(7042),
-       Lf = If(5750),
-       nf = If(6453);
+     var Kx, rx = Hx(7242),
+       vx = Hx(5896),
+       Bx = Hx(6611);
```

#### 3. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/127.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/127.js#L23)

```diff
-       if (Ef.ctx || !Ef.usingWebAudio || "undefined" === typeof AudioContext || !(0, nf.n)()) return;
+       if (ox.ctx || !ox.usingWebAudio || "undefined" === typeof AudioContext || !(0, Bx.k)()) return;
```

#### 4. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/127.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/127.js#L35)

```diff
-       ef.gain.setValueAtTime(Ef._muted ? 0 : null !== (ff = Ef._volume) && void 0 !== ff ? ff : 1, bf.currentTime), ef.connect(bf.destination), Ef.ctx = bf, Ef.masterGain = ef, null === (tf = Ef._setup) || void 0 === tf || tf.call(Ef)
+       rx.gain.setValueAtTime(ox._muted ? 0 : null !== (xx = ox._volume) && void 0 !== xx ? xx : 1, Kx.currentTime), rx.connect(Kx.destination), ox.ctx = Kx, ox.masterGain = rx, null === (Ex = ox._setup) || void 0 === Ex || Ex.call(ox)
```

#### 5. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/127.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/127.js#L50)

```diff
-     const of = Ef._setup;
+     const jx = ox._setup;
```

#### 6. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L70` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/127.js#L70) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/127.js#L70)

```diff
-       if (null === of || void 0 === of || of.call(this), Ef.ctx && Ef.masterGain && Xf.length > 0) {
+       if (null === jx || void 0 === jx || jx.call(this), ox.ctx && ox.masterGain && Zx.length > 0) {
```

#### 7. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L79` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/127.js#L79) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/127.js#L79)

```diff
-     }, (0, nf.n)() && (Ef._unlockAudio = () => {
+     }, (0, Bx.k)() && (ox._unlockAudio = () => {
```

#### 8. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/127.js#L104) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/127.js#L104)

```diff
-           } else "afterPaint" === bf && (bf = "queued", (0, Lf.b)(tf.timeStamp, (() => {
+           } else "afterPaint" === Kx && (Kx = "queued", (0, vx.c)(Ex.timeStamp, (() => {
```

#### 9. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/127.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/127.js#L112)

```diff
-       for (const Lf of nf.e) document.addEventListener(Lf, df, {
+       for (const vx of Bx.b) document.addEventListener(vx, cx, {
```

#### 10. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L177` → after: `L177-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/127.js#L177-L179) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/127.js#L177)

```diff
-     Jf && (Ef._autoSuspend = () => Uf > 0 ? ef.Howler : Jf())
+     Gx && (ox._autoSuspend = () => dx > 0 ? rx.Howler : Gx()), Promise.all([Hx.e(238), Hx.e(237)]).then((() => Hx(12020))).catch((xx => {
+       console.error("Button click sound failed to load", xx)
+     }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/128.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/128.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf)

#### 1. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/128.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/128.js#L2)

```diff
- export const ids = [127, 128];
+ export const ids = [127, 128, 237];
```

#### 2. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L4-L77` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/128.js#L4) · [Before (L4-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/128.js#L4-L77)

```diff
-   40122: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       countDecodesAs: () => Df,
-       decodedAudio: () => zf
-     });
-     var bf = If(5344),
-       ef = If(7033);
-     const Lf = ef.Howler,
-       nf = new Map;
-     let Ef = 0;
-     const af = {
-         song: 0,
-         sound: 0
-       },
-       df = new WeakMap,
-       sf = new WeakSet;
- ... (58 more removed lines; see GitHub link above)
+   7234: (xx, Ex, Hx) => {
```

#### 3. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L88-L90` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/128.js#L15-L17) · [Before (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/128.js#L88-L90)

```diff
-     var bf, ef = If(7042),
-       Lf = If(5750),
-       nf = If(6453);
+     var Kx, rx = Hx(7242),
+       vx = Hx(5896),
+       Bx = Hx(6611);
```

#### 4. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L96` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/128.js#L23) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/128.js#L96)

```diff
-       if (Ef.ctx || !Ef.usingWebAudio || "undefined" === typeof AudioContext || !(0, nf.n)()) return;
+       if (ox.ctx || !ox.usingWebAudio || "undefined" === typeof AudioContext || !(0, Bx.k)()) return;
```

#### 5. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L108` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/128.js#L35) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/128.js#L108)

```diff
-       ef.gain.setValueAtTime(Ef._muted ? 0 : null !== (ff = Ef._volume) && void 0 !== ff ? ff : 1, bf.currentTime), ef.connect(bf.destination), Ef.ctx = bf, Ef.masterGain = ef, null === (tf = Ef._setup) || void 0 === tf || tf.call(Ef)
+       rx.gain.setValueAtTime(ox._muted ? 0 : null !== (xx = ox._volume) && void 0 !== xx ? xx : 1, Kx.currentTime), rx.connect(Kx.destination), ox.ctx = Kx, ox.masterGain = rx, null === (Ex = ox._setup) || void 0 === Ex || Ex.call(ox)
```

#### 6. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L123` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/128.js#L50) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/128.js#L123)

```diff
-     const of = Ef._setup;
+     const jx = ox._setup;
```

#### 7. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L143` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/128.js#L70) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/128.js#L143)

```diff
-       if (null === of || void 0 === of || of.call(this), Ef.ctx && Ef.masterGain && Xf.length > 0) {
+       if (null === jx || void 0 === jx || jx.call(this), ox.ctx && ox.masterGain && Zx.length > 0) {
```

#### 8. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L152` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/128.js#L79) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/128.js#L152)

```diff
-     }, (0, nf.n)() && (Ef._unlockAudio = () => {
+     }, (0, Bx.k)() && (ox._unlockAudio = () => {
```

#### 9. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L177` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/128.js#L104) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/128.js#L177)

```diff
-           } else "afterPaint" === bf && (bf = "queued", (0, Lf.b)(tf.timeStamp, (() => {
+           } else "afterPaint" === Kx && (Kx = "queued", (0, vx.c)(Ex.timeStamp, (() => {
```

#### 10. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L185` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/128.js#L112) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/128.js#L185)

```diff
-       for (const Lf of nf.e) document.addEventListener(Lf, df, {
+       for (const vx of Bx.b) document.addEventListener(vx, cx, {
```

#### 11. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L250` → after: `L177-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L177-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/128.js#L177-L194) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/128.js#L250)

```diff
-     Jf && (Ef._autoSuspend = () => Uf > 0 ? ef.Howler : Jf())
+     Gx && (ox._autoSuspend = () => dx > 0 ? rx.Howler : Gx()), Promise.all([Hx.e(238), Hx.e(237)]).then((() => Hx(12020))).catch((xx => {
+       console.error("Button click sound failed to load", xx)
+     }))
+   },
+   12020: (xx, Ex, Hx) => {
+     Hx.r(Ex);
+     var Kx = Hx(7234),
+       rx = Hx(12026),
+       vx = Hx(12032),
+       Bx = Hx(2100);
+     let ox = null;
+     (0, Bx.b)((xx => {
+       ox ??= new Kx.Howl({
+         src: [...(0, vx.s)("uiClick").src]
+       });
+       const Ex = ox.play(rx.d);
+ ... (2 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/129.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/129.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15)

#### 1. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/129.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/129.js#L2)

```diff
- export const ids = [127, 128, 129];
+ export const ids = [127, 129];
```

#### 2. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/129.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/129.js#L4)

```diff
-   40122: (ff, tf, If) => {
+   40304: (xx, Ex, Hx) => {
```

#### 3. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/129.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/129.js#L9-L10)

```diff
-     var bf = If(5344),
-       ef = If(7033);
+     var Kx = Hx(5506),
+       rx = Hx(7234);
```

#### 4. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/129.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/129.js#L47)

```diff
-               Ef += If - (null !== (bf = nf.get(tf)) && void 0 !== bf ? bf : 0), nf.set(tf, If);
+               ox += Hx - (null !== (Kx = Bx.get(Ex)) && void 0 !== Kx ? Kx : 0), Bx.set(Ex, Hx);
```

#### 5. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/129.js#L60) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/129.js#L60)

```diff
-     }(0, bf.h)(zf);
+     }(0, Kx.e)(hx);
```

#### 6. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/129.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/129.js#L62)

```diff
-       of = Xf.init;
+       jx = Zx.init;
```

#### 7. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/129.js#L64) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/129.js#L64)

```diff
-       return ef.Howler.volume(), Lf.ctx && uf(Lf.ctx), of.call(this, ff)
+       return rx.Howler.volume(), vx.ctx && Px(vx.ctx), jx.call(this, xx)
```

#### 8. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L77-L90` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/129.js#L77) · [Before (L77-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/129.js#L77-L90)

```diff
-   40157: (ff, tf, If) => {
-     async function bf(ff) {
-       const tf = await fetch(ff, {
-         priority: "low"
-       });
-       if (!tf.ok) throw new Error(`Fetching ${ff} failed: HTTP ${tf.status}`);
-       const If = tf.body.getReader();
-       for (; !(await If.read()).done;);
-     }
-     If.d(tf, {
-       d: () => bf
-     })
-   },
-   7033: (ff, tf, If) => {
+   7234: (xx, Ex, Hx) => {
```

#### 9. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L101-L103` → after: `L88-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/129.js#L88-L90) · [Before (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/129.js#L101-L103)

```diff
-     var bf, ef = If(7042),
-       Lf = If(5750),
-       nf = If(6453);
+     var Kx, rx = Hx(7242),
+       vx = Hx(5896),
+       Bx = Hx(6611);
```

#### 10. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L109` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/129.js#L96) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/129.js#L109)

```diff
-       if (Ef.ctx || !Ef.usingWebAudio || "undefined" === typeof AudioContext || !(0, nf.n)()) return;
+       if (ox.ctx || !ox.usingWebAudio || "undefined" === typeof AudioContext || !(0, Bx.k)()) return;
```

#### 11. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L121` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/129.js#L108) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/129.js#L121)

```diff
-       ef.gain.setValueAtTime(Ef._muted ? 0 : null !== (ff = Ef._volume) && void 0 !== ff ? ff : 1, bf.currentTime), ef.connect(bf.destination), Ef.ctx = bf, Ef.masterGain = ef, null === (tf = Ef._setup) || void 0 === tf || tf.call(Ef)
+       rx.gain.setValueAtTime(ox._muted ? 0 : null !== (xx = ox._volume) && void 0 !== xx ? xx : 1, Kx.currentTime), rx.connect(Kx.destination), ox.ctx = Kx, ox.masterGain = rx, null === (Ex = ox._setup) || void 0 === Ex || Ex.call(ox)
```

#### 12. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L136` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/129.js#L123) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/129.js#L136)

```diff
-     const of = Ef._setup;
+     const jx = ox._setup;
```

#### 13. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L156` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/129.js#L143) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/129.js#L156)

```diff
-       if (null === of || void 0 === of || of.call(this), Ef.ctx && Ef.masterGain && Xf.length > 0) {
+       if (null === jx || void 0 === jx || jx.call(this), ox.ctx && ox.masterGain && Zx.length > 0) {
```

#### 14. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L165` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/129.js#L152) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/129.js#L165)

```diff
-     }, (0, nf.n)() && (Ef._unlockAudio = () => {
+     }, (0, Bx.k)() && (ox._unlockAudio = () => {
```

#### 15. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L190` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/129.js#L177) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/129.js#L190)

```diff
-           } else "afterPaint" === bf && (bf = "queued", (0, Lf.b)(tf.timeStamp, (() => {
+           } else "afterPaint" === Kx && (Kx = "queued", (0, vx.c)(Ex.timeStamp, (() => {
```

#### 16. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L198` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/129.js#L185) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/129.js#L198)

```diff
-       for (const Lf of nf.e) document.addEventListener(Lf, df, {
+       for (const vx of Bx.b) document.addEventListener(vx, cx, {
```

#### 17. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L263-L573` → after: `L250-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/129.js#L250-L251) · [Before (L263-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/129.js#L263-L573)

```diff
-     Jf && (Ef._autoSuspend = () => Uf > 0 ? ef.Howler : Jf())
-   },
-   40146: (ff, tf, If) => {
-     function bf(ff, tf) {
-       let {
-         afterJoin: If,
-         joining: bf,
-         idle: ef,
-         fetchFile: Lf,
-         Ht: nf = () => !1
-       } = tf;
-       const Ef = tf => {
-         tf >= ff.length || nf() || If((() => {
-           ef((() => {
-             nf() || (bf() ? Ef(tf) : Lf(ff[tf]).catch((() => {})).finally((() => {
-               Ef(tf + 1)
- ... (295 more removed lines; see GitHub link above)
+     Gx && (ox._autoSuspend = () => dx > 0 ? rx.Howler : Gx()), Promise.all([Hx.e(238), Hx.e(237)]).then((() => Hx(12020))).catch((xx => {
+       console.error("Button click sound failed to load", xx)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/130.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/130.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a)

#### 1. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/130.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/130.js#L2)

```diff
- export const ids = [127, 130];
+ export const ids = [127, 129, 130];
```

#### 2. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/130.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/130.js#L4)

```diff
-   40242: (ff, tf, If) => {
+   40304: (xx, Ex, Hx) => {
```

#### 3. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6-L11` → after: `L6-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/130.js#L6-L31) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/130.js#L6-L11)

```diff
-       recoverAudio: () => Ef
-     });
-     var bf = If(5750),
-       ef = If(7033),
-       Lf = If(6453);
-     let nf = null;
+       countDecodesAs: () => px,
+       decodedAudio: () => hx
+     });
+     var Kx = Hx(5506),
+       rx = Hx(7234);
+     const vx = rx.Howler,
+       Bx = new Map;
+     let ox = 0;
+     const fx = {
+         song: 0,
+         sound: 0
+       },
+       cx = new WeakMap,
+       Tx = new WeakSet;
+ 
+     function px(xx, Ex) {
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L14-L25` → after: `L34-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L34-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/130.js#L34-L80) · [Before (L14-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/130.js#L14-L25)

```diff
-       var tf;
-       const If = ef.howlerOutput.ctx;
-       if (!If) return;
-       if (null === (tf = nf) || void 0 === tf || tf.abort(), nf = null, "hidden" !== document.visibilityState && ("running" === If.state ? (0, ef.howlerResumed)() : (0, ef.resumeHowler)(), ff()), "running" === If.state) return;
-       const Ef = new AbortController;
-       nf = Ef;
-       const af = ff => {
-         "running" !== If.state ? (0, bf.b)(ff.timeStamp, ef.resumeHowler) : Ef.abort()
-       };
-       for (const bf of Lf.i) document.addEventListener(bf, af, {
-         capture: !0,
-         signal: Ef.signal
+       if (Tx.has(xx)) return;
+       Tx.add(xx);
+       const Ex = 1 === xx.decodeAudioData.length,
+         Hx = xx.decodeAudioData.bind(xx);
+       xx.decodeAudioData = (xx, Kx, rx) => {
+         const Tx = xx => {
+           const Ex = vx._howls.filter((xx => "loaded" !== xx._state));
+           try {
+             null === Kx || void 0 === Kx || Kx(xx)
+           } finally {
+             const Hx = Ex.find((xx => "loaded" === xx._state));
+             void 0 !== Hx && "string" === typeof Hx._src && function(xx, Ex, Hx) {
+               var Kx;
+               ox += Hx - (null !== (Kx = Bx.get(Ex)) && void 0 !== Kx ? Kx : 0), Bx.set(Ex, Hx);
+               const rx = cx.get(xx);
+               void 0 !== rx && fx[rx]++
+ ... (31 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L27-L34` → after: `L82-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L82-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/130.js#L82-L90) · [Before (L27-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/130.js#L27-L34)

```diff
-       If.addEventListener("statechange", (() => {
-         "running" === If.state && Ef.abort()
-       }), {
-         signal: Ef.signal
-       })
-     }
-   },
-   7033: (ff, tf, If) => {
+       if (!Ex.ok) throw new Error(`Fetching ${xx} failed: HTTP ${Ex.status}`);
+       const Hx = Ex.body.getReader();
+       for (; !(await Hx.read()).done;);
+     }
+     Hx.d(Ex, {
+       d: () => Kx
+     })
+   },
+   7234: (xx, Ex, Hx) => {
```

#### 6. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L45-L47` → after: `L101-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/130.js#L101-L103) · [Before (L45-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/130.js#L45-L47)

```diff
-     var bf, ef = If(7042),
-       Lf = If(5750),
-       nf = If(6453);
+     var Kx, rx = Hx(7242),
+       vx = Hx(5896),
+       Bx = Hx(6611);
```

#### 7. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L53` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/130.js#L109) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/130.js#L53)

```diff
-       if (Ef.ctx || !Ef.usingWebAudio || "undefined" === typeof AudioContext || !(0, nf.n)()) return;
+       if (ox.ctx || !ox.usingWebAudio || "undefined" === typeof AudioContext || !(0, Bx.k)()) return;
```

#### 8. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L65` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/130.js#L121) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/130.js#L65)

```diff
-       ef.gain.setValueAtTime(Ef._muted ? 0 : null !== (ff = Ef._volume) && void 0 !== ff ? ff : 1, bf.currentTime), ef.connect(bf.destination), Ef.ctx = bf, Ef.masterGain = ef, null === (tf = Ef._setup) || void 0 === tf || tf.call(Ef)
+       rx.gain.setValueAtTime(ox._muted ? 0 : null !== (xx = ox._volume) && void 0 !== xx ? xx : 1, Kx.currentTime), rx.connect(Kx.destination), ox.ctx = Kx, ox.masterGain = rx, null === (Ex = ox._setup) || void 0 === Ex || Ex.call(ox)
```

#### 9. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L80` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/130.js#L136) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/130.js#L80)

```diff
-     const of = Ef._setup;
+     const jx = ox._setup;
```

#### 10. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L100` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/130.js#L156) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/130.js#L100)

```diff
-       if (null === of || void 0 === of || of.call(this), Ef.ctx && Ef.masterGain && Xf.length > 0) {
+       if (null === jx || void 0 === jx || jx.call(this), ox.ctx && ox.masterGain && Zx.length > 0) {
```

#### 11. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L109` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/130.js#L165) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/130.js#L109)

```diff
-     }, (0, nf.n)() && (Ef._unlockAudio = () => {
+     }, (0, Bx.k)() && (ox._unlockAudio = () => {
```

#### 12. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L134` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/130.js#L190) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/130.js#L134)

```diff
-           } else "afterPaint" === bf && (bf = "queued", (0, Lf.b)(tf.timeStamp, (() => {
+           } else "afterPaint" === Kx && (Kx = "queued", (0, vx.c)(Ex.timeStamp, (() => {
```

#### 13. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L142` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/130.js#L198) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/130.js#L142)

```diff
-       for (const Lf of nf.e) document.addEventListener(Lf, df, {
+       for (const vx of Bx.b) document.addEventListener(vx, cx, {
```

#### 14. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L207` → after: `L263-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L263-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/130.js#L263-L659) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/130.js#L207)

```diff
-     Jf && (Ef._autoSuspend = () => Uf > 0 ? ef.Howler : Jf())
+     Gx && (ox._autoSuspend = () => dx > 0 ? rx.Howler : Gx()), Promise.all([Hx.e(238), Hx.e(237)]).then((() => Hx(12020))).catch((xx => {
+       console.error("Button click sound failed to load", xx)
+     }))
+   },
+   40329: (xx, Ex, Hx) => {
+     function Kx(xx, Ex) {
+       let {
+         afterJoin: Hx,
+         joining: Kx,
+         idle: rx,
+         fetchFile: vx,
+         SK: Bx = () => !1
+       } = Ex;
+       const ox = Ex => {
+         Ex >= xx.length || Bx() || Hx((() => {
+           rx((() => {
+ ... (381 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/131.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/131.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430)

#### 1. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/131.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/131.js#L3)

```diff
- export const ids = [131];
+ export const ids = [127, 131];
```

#### 2. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L5-L9` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/131.js#L4-L21) · [Before (L5-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/131.js#L5-L9)

```diff
-   7042: (ff, tf, If) => {
-     var bf;
-     ! function() {
-       var ef = function() {
-         this.init()
+   40420: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       recoverAudio: () => ox
+     });
+     var Kx = Hx(5896),
+       rx = Hx(7234),
+       vx = Hx(6611);
+     let Bx = null;
+ 
+     function ox(xx) {
+       var Ex;
+       const Hx = rx.howlerOutput.ctx;
+       if (!Hx) return;
+       if (null === (Ex = Bx) || void 0 === Ex || Ex.abort(), Bx = null, "hidden" !== document.visibilityState && ("running" === Hx.state ? (0, rx.howlerResumed)() : (0, rx.resumeHowler)(), xx()), "running" === Hx.state) return;
+       const ox = new AbortController;
+       Bx = ox;
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L11-L163` → after: `L23-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L23-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/131.js#L23-L106) · [Before (L11-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/131.js#L11-L163)

```diff
-       ef.prototype = {
-         init: function() {
-           var ff = this || Lf;
-           return ff._counter = 1e3, ff._html5AudioPool = [], ff.html5PoolSize = 10, ff._codecs = {}, ff._howls = [], ff._muted = !1, ff._volume = 1, ff._canPlayEvent = "canplaythrough", ff._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, f … [truncated]
-         },
-         volume: function(ff) {
-           var tf = this || Lf;
-           if (ff = parseFloat(ff), tf.ctx || uf(), "undefined" !== typeof ff && ff >= 0 && ff <= 1) {
-             if (tf._volume = ff, tf._muted) return tf;
-             tf.usingWebAudio && tf.masterGain.gain.setValueAtTime(ff, Lf.ctx.currentTime);
-             for (var If = 0; If < tf._howls.length; If++)
-               if (!tf._howls[If]._webAudio)
-                 for (var bf = tf._howls[If]._getSoundIds(), ef = 0; ef < bf.length; ef++) {
-                   var nf = tf._howls[If]._soundById(bf[ef]);
-                   nf && nf._node && (nf._node.volume = nf._volume * ff)
-                 }
- ... (137 more removed lines; see GitHub link above)
+       for (const Kx of vx.d) document.addEventListener(Kx, fx, {
+         capture: !0,
+         signal: ox.signal
+       });
+       Hx.addEventListener("statechange", (() => {
+         "running" === Hx.state && ox.abort()
+       }), {
+         signal: ox.signal
+       })
+     }
+   },
+   7234: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       Howl: () => rx.Howl,
+       Howler: () => rx.Howler,
+       howlerOutput: () => fx,
+ ... (68 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L165-L168` → after: `L108-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L108-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/131.js#L108-L136) · [Before (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/131.js#L165-L168)

```diff
-       };
-       var Lf = new ef,
-         nf = function(ff) {
-           ff.src && 0 !== ff.src.length ? this.init(ff) : console.error("An array of source files must be passed with any new Howl.")
+       }
+     }, (0, Bx.k)() && (ox._unlockAudio = () => {
+       const xx = ox.ctx;
+       if (ox._audioUnlocked || !xx) return;
+       ox.autoUnlock = !1;
+       const Ex = xx.createBuffer(1, 1, 22050);
+       ox._scratchBuffer = Ex;
+       const Hx = new AbortController;
+       let Kx = "afterPaint";
+       const rx = () => {
+           var Kx;
+           if (ox._audioUnlocked) return;
+           null === (Kx = ox._autoResume) || void 0 === Kx || Kx.call(ox);
+           const rx = xx.createBufferSource();
+           rx.buffer = Ex, rx.connect(xx.destination), rx.start(0), xx.resume().catch((() => {})), rx.onended = () => {
+             rx.disconnect(0), ox._audioUnlocked = !0, Hx.abort();
+ ... (13 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L170-L266` → after: `L138-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L138-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/131.js#L138-L172) · [Before (L170-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/131.js#L170-L266)

```diff
-       nf.prototype = {
-         init: function(ff) {
-           var tf = this;
-           return Lf.ctx || uf(), tf._autoplay = ff.autoplay || !1, tf._format = "string" !== typeof ff.format ? ff.format : [ff.format], tf._html5 = ff.html5 || !1, tf._muted = ff.mute || !1, tf._loop = ff.loop || !1, tf._pool = ff.pool || 5, tf._preload = "boolean" !== typeof ff … [truncated]
-             method: ff.xhr && ff.xhr.method ? ff.xhr.method : "GET",
-             headers: ff.xhr && ff.xhr.headers ? ff.xhr.headers : null,
-             withCredentials: !(!ff.xhr || !ff.xhr.withCredentials) && ff.xhr.withCredentials
-           }, tf._duration = 0, tf._state = "unloaded", tf._sounds = [], tf._endTimers = {}, tf._queue = [], tf._playLock = !1, tf._onend = ff.onend ? [{
-             Ss: ff.onend
-           }] : [], tf._onfade = ff.onfade ? [{
-             Ss: ff.onfade
-           }] : [], tf._onload = ff.onload ? [{
-             Ss: ff.onload
-           }] : [], tf._onloaderror = ff.onloaderror ? [{
-             Ss: ff.onloaderror
-           }] : [], tf._onplayerror = ff.onplayerror ? [{
- ... (81 more removed lines; see GitHub link above)
+       for (const vx of ["touchstart", "touchend"]) document.addEventListener(vx, fx, {
+         capture: !0,
+         signal: Hx.signal
+       });
+       for (const vx of Bx.b) document.addEventListener(vx, cx, {
+         capture: !0,
+         signal: Hx.signal
+       })
+     });
+     let dx = 0;
+     const Gx = null === (Kx = ox._autoSuspend) || void 0 === Kx ? void 0 : Kx.bind(rx.Howler);
+ 
+     function ux() {
+       bx();
+       const {
+         ctx: xx,
+ ... (19 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L268-L891` → after: `L174-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L174-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/131.js#L174-L188) · [Before (L268-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/131.js#L268-L891)

```diff
-           if (!(df >= uf)) {
-             var of = Ef._node;
-             if (If._webAudio) {
-               var Cf = function() {
-                 If._playLock = !1, Xf(), If._refreshBuffer(Ef);
-                 var ff = Ef._muted || If._muted ? 0 : Ef._volume;
-                 of.gain.setValueAtTime(ff, Lf.ctx.currentTime), Ef._playStart = Lf.ctx.currentTime, "undefined" === typeof of.bufferSource.start ? Ef._loop ? of.bufferSource.noteGrainOn(0, df, 86400) : of.bufferSource.noteGrainOn(0, df, sf) : Ef._loop ? of.bufferSource.start(0, d … [truncated]
-                   If._emit("play", Ef._id), If._loadQueue()
-                 }), 0)
-               };
-               "running" === Lf.state && "interrupted" !== Lf.ctx.state ? Cf() : (If._playLock = !0, If.once("resume", Cf), If._clearTimer(Ef._id))
-             } else {
-               var wf = function() {
-                 of.currentTime = df, of.muted = Ef._muted || If._muted || Lf._muted || of.muted, of.volume = Ef._volume * Lf.volume(), of.playbackRate = Ef._rate;
-                 try {
-                   var bf = of.play();
- ... (608 more removed lines; see GitHub link above)
+           xx.suspend().then(Kx, Kx)
+         },
+         wake: Rx
+       } : null
+     }
+ 
+     function ax() {
+       ox._suspendTimer && (clearTimeout(ox._suspendTimer), ox._suspendTimer = null)
+     }
+ 
+     function Rx() {
+       const xx = ox.ctx;
+       if (xx && "running" !== xx.state) {
+         if ("suspending" === ox.state) return ox._resumeAfterSuspend = !0, void xx.resume().catch((() => {}));
+         ax(), xx.resume().then(Ax, (() => {}))
```

#### 7. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L893` → after: `L190-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L190-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/131.js#L190-L209) · [Before (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/131.js#L893)

```diff
-     }()
+     }
+ 
+     function tx() {
+       "suspending" !== ox.state ? Ax() : ox._resumeAfterSuspend = !0
+     }
+ 
+     function Ax() {
+       var xx;
+       ox.state = "running";
+       for (const Ex of ox._howls) Ex._emit("resume");
+       null === (xx = ox._autoSuspend) || void 0 === xx || xx.call(ox)
+     }
+ 
+     function bx() {
+       var xx;
+       (ox.volume(), ox.ctx && ox.autoUnlock) && (null === (xx = ox._unlockAudio) || void 0 === xx || xx.call(ox))
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/132.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/132.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f)

#### 1. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L4-L39` → after: `L5-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L5-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/132.js#L5-L9) · [Before (L4-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/132.js#L4-L39)

```diff
-   7052: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       default: () => rf
-     });
-     var bf = If(1853),
-       ef = If(77),
-       Lf = If(1379),
-       nf = If(1299),
-       Ef = If(1297),
-       af = If(2619),
-       df = If(1845),
-       sf = If(1776),
-       Df = If(1295),
-       zf = If(22),
-       uf = If(1768),
-       Xf = If(1686),
- ... (20 more removed lines; see GitHub link above)
+   7242: (xx, Ex, Hx) => {
+     var Kx;
+     ! function() {
+       var rx = function() {
+         this.init()
```

#### 2. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L41-L47` → after: `L11-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L11-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/132.js#L11-L737) · [Before (L41-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/132.js#L41-L47)

```diff
- 
-     function rf() {
-       const {
-         t: ff
-       } = (0, Lf.B)(), tf = (0, df.useNavigatePreserveSearch)(), If = (0, bf.p)(), {
-         isUserContextUpdating: rf
-       } = (0, nf.c)(), Tf = (0, af.h)("studio"), Of = (0, Ef.p)(), kf = (Kf = If.pathname).startsWith(Cf.v) ? null : Kf.startsWith(Jf.docs) ? "docs" : Kf.startsWith(Jf.leaderboard) ? "leaderboard" : "myGames";
+       rx.prototype = {
+         init: function() {
+           var xx = this || vx;
+           return xx._counter = 1e3, xx._html5AudioPool = [], xx.html5PoolSize = 10, xx._codecs = {}, xx._howls = [], xx._muted = !1, xx._volume = 1, xx._canPlayEvent = "canplaythrough", xx._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, x … [truncated]
+         },
+         volume: function(xx) {
+           var Ex = this || vx;
+           if (xx = parseFloat(xx), Ex.ctx || Px(), "undefined" !== typeof xx && xx >= 0 && xx <= 1) {
+             if (Ex._volume = xx, Ex._muted) return Ex;
+             Ex.usingWebAudio && Ex.masterGain.gain.setValueAtTime(xx, vx.ctx.currentTime);
+             for (var Hx = 0; Hx < Ex._howls.length; Hx++)
+               if (!Ex._howls[Hx]._webAudio)
+                 for (var Kx = Ex._howls[Hx]._getSoundIds(), rx = 0; rx < Kx.length; rx++) {
+                   var Bx = Ex._howls[Hx]._soundById(Kx[rx]);
+                   Bx && Bx._node && (Bx._node.volume = Bx._volume * xx)
+                 }
+ ... (711 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L49-L57` → after: `L739-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L739-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/132.js#L739-L887) · [Before (L49-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/132.js#L49-L57)

```diff
-       const lf = function(ff) {
-         return ff.startsWith(Cf.v) ? {
-           title: "studio:backToStudio",
-           icon: "arrow-left",
-           to: Jf.myGames
-         } : {
-           title: "studio:leaveStudio",
-           icon: "left-from-bracket",
-           to: "/"
+       HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(xx) {
+         var Ex = this;
+         if (!Ex.ctx || !Ex.ctx.listener) return Ex;
+         for (var Hx = Ex._howls.length - 1; Hx >= 0; Hx--) Ex._howls[Hx].stereo(xx);
+         return Ex
+       }, HowlerGlobal.prototype.pos = function(xx, Ex, Hx) {
+         var Kx = this;
+         return Kx.ctx && Kx.ctx.listener ? (Ex = "number" !== typeof Ex ? Kx._pos[1] : Ex, Hx = "number" !== typeof Hx ? Kx._pos[2] : Hx, "number" !== typeof xx ? Kx._pos : (Kx._pos = [xx, Ex, Hx], "undefined" !== typeof Kx.ctx.listener.positionX ? (Kx.ctx.listener.positionX.setT … [truncated]
+       }, HowlerGlobal.prototype.orientation = function(xx, Ex, Hx, Kx, rx, vx) {
+         var Bx = this;
+         if (!Bx.ctx || !Bx.ctx.listener) return Bx;
+         var ox = Bx._orientation;
+         return Ex = "number" !== typeof Ex ? ox[1] : Ex, Hx = "number" !== typeof Hx ? ox[2] : Hx, Kx = "number" !== typeof Kx ? ox[3] : Kx, rx = "number" !== typeof rx ? ox[4] : rx, vx = "number" !== typeof vx ? ox[5] : vx, "number" !== typeof xx ? ox : (Bx._orientation = [xx, E … [truncated]
+       }, Howl.prototype.init = (xx = Howl.prototype.init, function(Ex) {
+         var Hx = this;
+         return Hx._orientation = Ex.orientation || [1, 0, 0], Hx._stereo = Ex.stereo || null, Hx._pos = Ex.pos || null, Hx._pannerAttr = {
+ ... (133 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L59-L111` → after: `L889-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L889-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/132.js#L889-L893) · [Before (L59-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/132.js#L59-L111)

```diff
-       }(If.pathname);
-       return (0, ef.useEffect)((() => {
-         zf.c.set({
-           gameState: "studio",
-           openEverythingMenuName: null
-         })
-       }), []), (0, wf.jsxs)("div", {
-         className: "StudioLayout AnimFadeIn",
-         children: [Tf && (0, wf.jsx)("aside", {
-           className: "StudioLayoutLeft",
-           children: (0, wf.jsx)(of.b, {})
-         }), (0, wf.jsxs)("div", {
-           className: "StudioLayoutRight",
-           children: [(0, wf.jsxs)("div", {
-             className: "StudioTop",
-             children: [(0, wf.jsx)(Df.b, {
- ... (37 more removed lines; see GitHub link above)
+       }(Sound.prototype.reset);
+       var Ex = function(xx, Ex) {
+         "spatial" === (Ex = Ex || "spatial") ? (xx._panner = Howler.ctx.createPanner(), xx._panner.coneInnerAngle = xx._pannerAttr.coneInnerAngle, xx._panner.coneOuterAngle = xx._pannerAttr.coneOuterAngle, xx._panner.coneOuterGain = xx._pannerAttr.coneOuterGain, xx._panner.distan … [truncated]
+       }
+     }()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/133.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/133.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934)

#### 1. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L4-L47` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/133.js#L4) · [Before (L4-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/133.js#L4-L47)

```diff
-   7069: (ff, tf, If) => {
-     If.d(tf, {
-       e: () => zf
-     });
-     var bf = If(1293),
-       ef = If.n(bf),
-       Lf = If(1686),
-       nf = If(1776),
-       Ef = If(4680),
-       af = If(799),
-       df = If(4649),
-       sf = If(5861),
-       Df = If(1474);
- 
-     function zf(ff) {
-       let {
- ... (28 more removed lines; see GitHub link above)
+   7256: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L51-L64` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/133.js#L8-L13) · [Before (L51-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/133.js#L51-L64)

```diff
-     If(7067);
-     var bf = If(77),
-       ef = If(1293),
-       Lf = If.n(ef),
-       nf = If(440),
-       Ef = If(1273),
-       af = If(429),
-       df = If(1379),
-       sf = If(1299),
-       Df = If(1827),
-       zf = If(7069),
-       uf = If(1768),
-       Xf = If(7078),
-       of = If(1776),
+     var Kx = Hx(1857),
+       rx = Hx(76),
+       vx = Hx(1391),
+       Bx = Hx(1326),
+       ox = Hx(1319),
+       fx = Hx(2642),
```

#### 3. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L66-L72` → after: `L15-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L15-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/133.js#L15-L40) · [Before (L66-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/133.js#L66-L72)

```diff
-       wf = If(2796),
-       Uf = If(1686),
-       Jf = If(1268),
-       rf = If(4172),
-       Tf = If(7080),
-       Of = If(1873),
-       kf = If(1474);
+       Tx = Hx(1781),
+       px = Hx(1317),
+       hx = Hx(25),
+       Px = Hx(1772),
+       Zx = Hx(1700),
+       jx = Hx(4914),
+       Yx = Hx(1870),
+       Sx = Hx(1482);
+     const dx = [{
+         id: "myGames",
+         icon: "joystick",
+         title: "studio:myGames"
+       }, {
+         id: "leaderboard",
+         icon: "trophy",
+         title: "studio:leaderboard"
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L77-L114` → after: `L45-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L45-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/133.js#L45-L96) · [Before (L77-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/133.js#L77-L114)

```diff
-       } = (0, df.B)(), tf = (0, Cf.useNavigatePreserveSearch)(), If = (0, rf.j)(), ef = (0, bf.useMemo)((() => [...Jf.c].sort(((tf, bf) => {
-         var ef, Lf;
-         const nf = (null !== (ef = (0, rf.e)(bf, If)) && void 0 !== ef ? ef : 0) - (null !== (Lf = (0, rf.e)(tf, If)) && void 0 !== Lf ? Lf : 0);
-         return 0 !== nf ? nf : (0, Of.s)(tf, ff).localeCompare((0, Of.s)(bf, ff))
-       }))), [If, ff]);
-       return (0, kf.jsxs)(kf.Fragment, {
-         children: [(0, kf.jsx)("div", {
-           className: "StudioPageHeader",
-           children: (0, kf.jsx)("h1", {
-             className: "StudioPageTitle",
-             children: ff("studio:firstPartyGames")
-           })
-         }), (0, kf.jsx)(Xf.d, {
-           className: "StudioTable AnimFadeIn",
-           columns: [{
-             key: "game",
- ... (22 more removed lines; see GitHub link above)
+       } = (0, vx.J)(), Ex = (0, cx.useNavigatePreserveSearch)(), Hx = (0, Kx.r)(), {
+         isUserContextUpdating: ux
+       } = (0, Bx.c)(), ax = (0, fx.i)("studio"), Rx = (0, ox.k)(), tx = (Ax = Hx.pathname).startsWith(Yx.t) ? null : Ax.startsWith(Gx.docs) ? "docs" : Ax.startsWith(Gx.leaderboard) ? "leaderboard" : "myGames";
+       var Ax;
+       const bx = function(xx) {
+         return xx.startsWith(Yx.t) ? {
+           title: "studio:backToStudio",
+           icon: "arrow-left",
+           to: Gx.myGames
+         } : {
+           title: "studio:leaveStudio",
+           icon: "left-from-bracket",
+           to: "/"
+         }
+       }(Hx.pathname);
+       return (0, rx.useEffect)((() => {
+ ... (36 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L116-L117` → after: `L98-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L98-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/133.js#L98-L108) · [Before (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/133.js#L116-L117)

```diff
-             })
-           }
+             })]
+           }), (0, Sx.jsxs)("main", {
+             className: "StudioBottom",
+             children: [ux && (0, Sx.jsx)("div", {
+               className: "StudioCentredMessage",
+               children: (0, Sx.jsx)(Tx.d, {})
+             }), !ux && (0, Sx.jsx)("div", {
+               className: "StudioContent",
+               children: (0, Sx.jsx)(Kx.d, {})
+             })]
+           })]
```

#### 6. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L121-L304` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/133.js#L112) · [Before (L121-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/133.js#L121-L304)

```diff
- 
-     function lf() {
-       const {
-         t: ff
-       } = (0, df.B)(), tf = (0, Cf.useNavigatePreserveSearch)(), {
-         userContext: If,
-         isUserContextUpdating: ef
-       } = (0, sf.c)(), {
-         isCreating: Jf,
-         create: rf
-       } = (0, wf.h)(), [lf, Bf] = (0, bf.useState)(null), [Qf, Yf] = (0, bf.useState)(null), [Af, Sf] = (0, bf.useState)(!1);
-       (0, bf.useEffect)((() => {
-         ef || (Sf(!1), Df.d.getPublishedGamePreviews(If, {
-           searchQuery: null,
-           pageNumber: 1,
-           pageSize: 50,
- ... (168 more removed lines; see GitHub link above)
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/134.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/134.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789)

#### 1. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/134.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/134.js#L4)

```diff
-   7069: (ff, tf, If) => {
+   7273: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/134.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/134.js#L6)

```diff
-       e: () => zf
+       c: () => hx
```

#### 3. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/134.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/134.js#L8)

```diff
-     var bf = If(1293),
+     var Kx = Hx(1311),
```

#### 4. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L10-L12` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/134.js#L10-L12) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/134.js#L10-L12)

```diff
-       Lf = If(1686),
-       nf = If(1776),
-       Ef = If(4680),
+       vx = Hx(1700),
+       Bx = Hx(1781),
+       ox = Hx(4761),
```

#### 5. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L14-L16` → after: `L14-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/134.js#L14-L16) · [Before (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/134.js#L14-L16)

```diff
-       df = If(4649),
-       sf = If(5861),
-       Df = If(1474);
+       cx = Hx(4718),
+       Tx = Hx(6012),
+       px = Hx(1482);
```

#### 6. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L23-L24` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/134.js#L23-L24) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/134.js#L23-L24)

```diff
-         bf = (0, df.f)(tf, If),
-         zf = (0, Ef.f)(bf),
+         Kx = (0, cx.g)(Ex, Hx),
+         hx = (0, ox.g)(Kx),
```

#### 7. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/134.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/134.js#L31)

```diff
-           className: ef()("SchematicImage", sf.g, {
+           className: rx()("SchematicImage", Tx.f, {
```

#### 8. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/134.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/134.js#L34)

```diff
-           style: (0, sf.e)(zf),
+           style: (0, Tx.d)(hx),
```

#### 9. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L40` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/134.js#L40) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/134.js#L40)

```diff
-           children: (0, Df.jsx)(Lf.b, {
+           children: (0, px.jsx)(vx.c, {
```

#### 10. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/134.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/134.js#L47)

```diff
-   8644: (ff, tf, If) => {
+   7260: (xx, Ex, Hx) => {
```

#### 11. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L51-L53` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/134.js#L51-L53) · [Before (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/134.js#L51-L53)

```diff
-     If(7067);
-     var bf = If(77),
-       ef = If(1293),
+     Hx(7267);
+     var Kx = Hx(76),
+       rx = Hx(1311),
```

#### 12. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L55` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/134.js#L55) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/134.js#L55)

```diff
-       nf = If(440),
+       Bx = Hx(452),
```

#### 13. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L57` → after: `L57-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L57-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/134.js#L57-L67) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/134.js#L57)

```diff
-       af = If(429),
+       fx = Hx(444),
+       cx = Hx(1391),
+       Tx = Hx(1326),
+       px = Hx(1834),
+       hx = Hx(7273),
+       Px = Hx(1772),
+       Zx = Hx(7280),
+       jx = Hx(1781),
+       Yx = Hx(1845),
+       Sx = Hx(2828),
+       dx = Hx(1700),
```

#### 14. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L59-L143` → after: `L69-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L69-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/134.js#L69-L72) · [Before (L59-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/134.js#L59-L143)

```diff
-       sf = If(1379),
-       Df = If(1827),
-       zf = If(5883),
-       uf = If(1299),
-       Xf = If(7069),
-       of = If(4472),
-       Cf = If(1768),
-       wf = If(6316),
-       Uf = If(7078),
-       Jf = If(1776),
-       rf = If(1845),
-       Tf = If(6313),
-       Of = If(4172),
-       kf = If(7080),
-       Kf = If(8533),
-       lf = If(1873),
- ... (69 more removed lines; see GitHub link above)
+       ux = Hx(4235),
+       ax = Hx(7288),
+       Rx = Hx(1870),
+       tx = Hx(1482);
```

#### 15. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L149-L252` → after: `L77-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L77-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/134.js#L77-L82) · [Before (L149-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/134.js#L149-L252)

```diff
-       } = (0, sf.B)(), ef = (0, rf.useNavigatePreserveSearch)(), {
-         userContext: Lf,
-         isUserContextUpdating: Kf
-       } = (0, uf.c)(), Rf = (0, Of.j)(), [hf, vf] = (0, Tf.l)(), Nf = (Gf = hf.get(Af), Qf.some((ff => ff.scope === Gf)) ? Gf : Vf);
-       var Gf;
-       const Zf = function(ff) {
-           return nf.db.includes(ff) ? ff : null
-         }(hf.get(Sf)),
-         xf = (0, Tf.e)(hf.get(Tf.b)),
-         [Mf, Wf] = (0, bf.useState)(null),
-         [qf, gf] = (0, bf.useState)(!1);
- 
-       function pf(ff) {
-         vf((tf => {
-           (0, Tf.i)(tf, Af, ff.scope === Vf ? null : ff.scope), (0, Tf.i)(tf, Sf, ff.category), (0, Tf.k)(tf, ff.page)
-         }))
- ... (88 more removed lines; see GitHub link above)
+       } = (0, cx.J)(), Ex = (0, Yx.useNavigatePreserveSearch)(), Hx = (0, ux.o)(), rx = (0, Kx.useMemo)((() => [...Gx.b].sort(((Ex, Kx) => {
+         var rx, vx;
+         const Bx = (null !== (rx = (0, ux.d)(Kx, Hx)) && void 0 !== rx ? rx : 0) - (null !== (vx = (0, ux.d)(Ex, Hx)) && void 0 !== vx ? vx : 0);
+         return 0 !== Bx ? Bx : (0, Rx.l)(Ex, xx).localeCompare((0, Rx.l)(Kx, xx))
+       }))), [Hx, xx]);
+       return (0, tx.jsxs)(tx.Fragment, {
```

#### 16. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L257-L267` → after: `L87-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L87-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/134.js#L87-L115) · [Before (L257-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/134.js#L257-L267)

```diff
-             children: If("studio:leaderboard")
-           })
-         }), (0, Bf.jsxs)("div", {
-           className: "StudioLeaderboardBanner",
-           children: [!ft && (0, Bf.jsx)("div", {
-             children: If("studio:leaderboardBanner")
-           }), ft && (0, Bf.jsx)("div", {
-             children: If("studio:leaderboardDormantBanner")
-           }), (0, Bf.jsx)("div", {
-             children: If("studio:leaderboardMetricsBanner", {
-               days: jf
+             children: xx("studio:firstPartyGames")
+           })
+         }), (0, tx.jsx)(Zx.b, {
+           className: "StudioTable AnimFadeIn",
+           columns: [{
+             key: "game",
+             header: xx("general:game")
+           }, {
+             key: "ccu",
+             header: xx("studio:metricCcu")
+           }],
+           rows: rx,
+           getRowKey: xx => xx,
+           renderRow: Kx => {
+             var rx;
+             return (0, tx.jsxs)("tr", {
+ ... (13 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L311` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/134.js#L179) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/134.js#L311)

```diff
-           children: If("studio:failedToLoadLeaderboard")
+           children: xx("studio:failedToLoadGames")
```

#### 18. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L314-L352` → after: `L182-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L182-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/134.js#L182-L204) · [Before (L314-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/134.js#L314-L352)

```diff
-           children: If("studio:leaderboardEmpty")
-         }), !et && !qf && !Lt && (0, Bf.jsx)("div", {
-           className: "StudioLeaderboardTableScroll AnimFadeIn",
-           children: (0, Bf.jsx)(Uf.d, {
-             className: "StudioTable",
-             columns: [{
-               key: "position",
-               header: "#"
-             }, {
-               key: "game",
-               header: If("general:game")
-             }, {
-               key: "owner",
-               header: If("general:owner")
-             }, ...null === Zf ? [{
-               key: "category",
- ... (23 more removed lines; see GitHub link above)
+           children: xx("studio:noGamesYet")
+         }), !qx && !Dx && !gx && (0, tx.jsx)(Zx.b, {
+           className: "StudioTable AnimFadeIn",
+           columns: [{
+             key: "game",
+             header: xx("general:game")
+           }, {
+             key: "status",
+             header: xx("general:status")
+           }, {
+             key: "ccu",
+             header: xx("studio:metricCcu")
+           }, {
+             key: "favourites",
+             header: xx("general:favourites")
+           }],
+ ... (7 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L354` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/134.js#L206-L207) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/134.js#L354)

```diff
-                 ef(ff.url)
+                 var xx;
+                 xx = Hx.schematicId, Ex((0, Rx.p)((0, ox.e)(xx)))
```

#### 20. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L356-L360` → after: `L209-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L209-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/134.js#L209-L213) · [Before (L356-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/134.js#L356-L360)

```diff
-               children: [(0, Bf.jsx)(Pf, {
-                 position: ff.position
-               }), (0, Bf.jsx)("td", {
-                 children: (0, Bf.jsx)(kf.d, {
-                   thumbnail: ff.thumbnail,
+               children: [(0, tx.jsx)("td", {
+                 children: (0, tx.jsx)(ax.e, {
+                   thumbnail: (0, tx.jsx)(hx.c, {
+                     game: Hx
+                   }),
```

#### 21. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L379` → after: `L217-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L217-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/134.js#L217-L227) · [Before (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/134.js#L379)

```diff
-                 children: null !== ff.favourites ? (0, af.D)(ff.favourites) : "-"
+                 children: (0, tx.jsx)("span", {
+                   className: vx()("StudioGameListStatusChip", {
+                     StudioGameListStatusChipPublished: "published" === Kx,
+                     StudioGameListStatusChipTakenDown: "takenDown" === Kx
+                   }),
+                   children: (0, Rx.d)(xx, Kx)
+                 })
+               }), (0, tx.jsx)("td", {
+                 children: (0, fx.L)(Hx.ccu)
+               }), (0, tx.jsx)("td", {
+                 children: (0, fx.L)(Hx.favourites)
```

#### 22. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L394` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/134.js#L231) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/134.js#L394)

```diff
-         })]
+         }), Vx && (0, tx.jsx)(Ax, {})]
```

#### 23. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L398` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/134.js#L235) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/134.js#L398)

```diff
-   7080: (ff, tf, If) => {
+   7288: (xx, Ex, Hx) => {
```

#### 24. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L400-L401` → after: `L237-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/134.js#L237-L238) · [Before (L400-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/134.js#L400-L401)

```diff
-       b: () => nf,
-       d: () => Lf
+       c: () => Bx,
+       e: () => vx
```

#### 25. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L403-L404` → after: `L240-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/134.js#L240-L241) · [Before (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/134.js#L403-L404)

```diff
-     var bf = If(1873),
-       ef = If(1474);
+     var Kx = Hx(1870),
+       rx = Hx(1482);
```

#### 26. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L429` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/134.js#L266) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/134.js#L429)

```diff
-         src: (0, bf.o)(tf),
+         src: (0, Kx.k)(Ex),
```

#### 27. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L434` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/134.js#L271) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/134.js#L434)

```diff
-   8533: (ff, tf, If) => {
+   7280: (xx, Ex, Hx) => {
```

#### 28. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L436` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/134.js#L273) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/134.js#L436)

```diff
-       d: () => bf
+       b: () => ox
```

#### 29. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L438-L449` → after: `L275-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/134.js#L275-L276) · [Before (L438-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/134.js#L438-L449)

```diff
-     const bf = {
-       1: If(8539),
-       2: If(8541),
-       3: If(8543)
-     }
-   },
-   7078: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => Ef
-     });
-     var bf = If(77),
-       ef = If(1293),
+     var Kx = Hx(76),
+       rx = Hx(1311),
```

#### 30. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L451` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/134.js#L278) · [Before (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/134.js#L451)

```diff
-       nf = If(1474);
+       Bx = Hx(1482);
```

#### 31. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L477-L486` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/134.js#L304) · [Before (L477-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/134.js#L477-L486)

```diff
-   7067: () => {},
-   8539: ff => {
-     ff.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
-   },
-   8541: ff => {
-     ff.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2Whx … [truncated]
-   },
-   8543: ff => {
-     ff.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15 … [truncated]
-   }
+   7267: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/135.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/135.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13)

#### 1. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L4)

```diff
-   40495: (ff, tf, If) => {
+   7273: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L6-L97` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L6) · [Before (L6-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L6-L97)

```diff
-       e: () => Cf,
-       i: () => Uf,
-       j: () => uf,
-       k: () => rf,
-       o: () => zf,
-       q: () => Jf,
-       s: () => wf
-     });
-     var bf = If(37375),
-       ef = If(3982),
-       Lf = If(3984),
-       nf = If(11211),
-       Ef = If(1761),
-       af = If(40070),
-       df = If(77),
-       sf = If(88),
- ... (76 more removed lines; see GitHub link above)
+       c: () => hx
```

#### 3. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L99` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L8) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L99)

```diff
-     var bf = If(1293),
+     var Kx = Hx(1311),
```

#### 4. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L101-L103` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L10-L12) · [Before (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L101-L103)

```diff
-       Lf = If(1686),
-       nf = If(1776),
-       Ef = If(4680),
+       vx = Hx(1700),
+       Bx = Hx(1781),
+       ox = Hx(4761),
```

#### 5. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L105-L107` → after: `L14-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L14-L16) · [Before (L105-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L105-L107)

```diff
-       df = If(4649),
-       sf = If(5861),
-       Df = If(1474);
+       cx = Hx(4718),
+       Tx = Hx(6012),
+       px = Hx(1482);
```

#### 6. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L114-L115` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L23-L24) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L114-L115)

```diff
-         bf = (0, df.f)(tf, If),
-         zf = (0, Ef.f)(bf),
+         Kx = (0, cx.g)(Ex, Hx),
+         hx = (0, ox.g)(Kx),
```

#### 7. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L122` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L31) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L122)

```diff
-           className: ef()("SchematicImage", sf.g, {
+           className: rx()("SchematicImage", Tx.f, {
```

#### 8. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L125` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L34) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L125)

```diff
-           style: (0, sf.e)(zf),
+           style: (0, Tx.d)(hx),
```

#### 9. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L131` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L40) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L131)

```diff
-           children: (0, Df.jsx)(Lf.b, {
+           children: (0, px.jsx)(vx.c, {
```

#### 10. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L138-L140` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L47-L49) · [Before (L138-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L138-L140)

```diff
-   37403: (ff, tf, If) => {
-     If.d(tf, {
-       e: () => Df
+   8907: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       default: () => yx
```

#### 11. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L142` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L51-L53) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L142)

```diff
-     var bf = If(1293),
+     Hx(7267);
+     var Kx = Hx(76),
+       rx = Hx(1311),
```

#### 12. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L144-L159` → after: `L55-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L55-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L55-L95) · [Before (L144-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L144-L159)

```diff
-       Lf = If(1799),
-       nf = If(1794),
-       Ef = If(2554),
-       af = If(2373),
-       df = If(1474);
- 
-     function sf(ff) {
-       return Array.isArray(ff) ? ff.map((ff => "object" === typeof ff && "style" in ff && ff.style ? {
-         ...ff,
-         style: {
-           ...ff.style,
-           colour: void 0,
-           color: void 0
-         }
-       } : ff)) : ff
-     }
+       Bx = Hx(452),
+       ox = Hx(1273),
+       fx = Hx(444),
+       cx = Hx(1268),
+       Tx = Hx(1391),
+       px = Hx(1834),
+       hx = Hx(6033),
+       Px = Hx(1326),
+       Zx = Hx(7273),
+       jx = Hx(4559),
+       Yx = Hx(1772),
+       Sx = Hx(6458),
+       dx = Hx(7280),
+       Gx = Hx(1781),
+       ux = Hx(1845),
+       ax = Hx(6455),
+ ... (25 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L164-L169` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L99) · [Before (L164-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L164-L169)

```diff
-         title: bf,
-         buttonText: Df,
-         onClick: zf,
-         analyticsClick: uf,
-         touchPressOn: Xf,
-         compact: of = !1
+         position: Ex
```

#### 14. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L171-L173` → after: `L101-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L101-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L101-L105) · [Before (L171-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L171-L173)

```diff
-       return (0, df.jsxs)("div", {
-         className: ef()("ShopHyperOffer", {
-           Compact: of
+       const Hx = Ax.b[Ex];
+       return (0, Qx.jsxs)("td", {
+         className: vx()("StudioLeaderboardPosition", {
+           StudioLeaderboardTopPosition: void 0 !== Hx,
+           [`StudioLeaderboardTopPosition${Ex}`]: void 0 !== Hx
```

#### 15. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L175-L192` → after: `L107-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L107-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L107-L111) · [Before (L175-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L175-L192)

```diff
-         "data-pad-focusable": !0,
-         ...(0, Lf.getAnalyticsClickAttributes)(uf),
-         ...Xf ? (0, nf.d)(zf, Xf) : {
-           onClick: zf
-         },
-         children: [(0, df.jsx)(Ef.c, {
-           className: "ShopHyperOfferLogo"
-         }), (0, df.jsx)("div", {
-           className: "ShopHyperOfferTitle",
-           children: (0, df.jsx)(af.d, {
-             text: null !== (tf = sf(bf)) && void 0 !== tf ? tf : ""
-           })
-         }), !of && void 0 !== Df && (0, df.jsx)("div", {
-           className: "ShopHyperOfferButton",
-           children: (0, df.jsx)(af.d, {
-             text: null !== (If = sf(Df)) && void 0 !== If ? If : ""
- ... (2 more removed lines; see GitHub link above)
+         children: [void 0 !== Hx && (0, Qx.jsx)("img", {
+           className: "StudioLeaderboardPositionItem",
+           src: Hx,
+           alt: ""
+         }), Ex]
```

#### 16. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L207-L211` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L117) · [Before (L207-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L207-L211)

```diff
-         columns: tf,
-         rows: If,
-         getRowKey: ef,
-         renderRow: Ef,
-         className: af
+         discoverability: Ex
```

#### 17. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L213-L224` → after: `L119-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L119-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L119-L130) · [Before (L213-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L213-L224)

```diff
-       return (0, nf.jsxs)("table", {
-         className: Lf()("Table", af),
-         children: [(0, nf.jsx)("thead", {
-           children: (0, nf.jsx)("tr", {
-             children: tf.map((ff => (0, nf.jsx)("th", {
-               children: ff.header
-             }, ff.key)))
-           })
-         }), (0, nf.jsx)("tbody", {
-           children: If.map(((ff, tf) => (0, nf.jsx)(bf.Fragment, {
-             children: Ef(ff, tf)
-           }, ef(ff))))
+       const {
+         playsPerDay: Hx,
+         avgPlaytimeMinutes: rx,
+         retention: vx
+       } = null === Ex ? gx : (0, hx.l)(Ex);
+       return (0, Qx.jsxs)(Kx.Fragment, {
+         children: [(0, Qx.jsx)("td", {
+           children: null !== Hx ? (0, hx.e)(Hx) : "-"
+         }), (0, Qx.jsx)("td", {
+           children: null !== rx ? (0, hx.f)(rx) : "-"
+         }), (0, Qx.jsx)("td", {
+           children: null !== vx ? (0, hx.h)(vx) : "-"
```

#### 18. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L446-L450` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L137) · [Before (L446-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L446-L450)

```diff
-         waiting: tf,
-         waitingFor: If,
-         startsAt: ef,
-         lead: Lf,
-         children: nf
+         discoverability: Ex
```

#### 19. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L452-L473` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L139-L141) · [Before (L452-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L452-L473)

```diff
-       const [af, df] = (0, bf.useState)(null), [sf, zf] = (0, bf.useState)(null), {
-         top: uf
-       } = (0, Ef.G)(af, sf);
-       return (0, Df.jsx)("div", {
-         ref: zf,
-         className: "LobbyStatusContainer",
-         style: null === uf ? void 0 : {
-           top: uf
-         },
-         children: (0, Df.jsxs)("div", {
-           ref: df,
-           className: "LobbyStatus",
-           children: [(0, Df.jsx)(Xf, {
-             waiting: tf,
-             waitingFor: If,
-             startsAt: ef,
- ... (6 more removed lines; see GitHub link above)
+       return (0, Qx.jsx)("td", {
+         className: "StudioLeaderboardEngagementScore",
+         children: void 0 !== (null === Ex || void 0 === Ex ? void 0 : Ex.engagementScore) ? (0, fx.L)(Math.round(Ex.engagementScore)) : "-"
```

#### 20. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L477-L483` → after: `L145-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L145-L146) · [Before (L477-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L477-L483)

```diff
-     function Xf(ff) {
-       let {
-         waiting: tf,
-         waitingFor: If,
-         startsAt: bf,
-         lead: ef
-       } = ff;
+     function yx() {
+       var xx, Ex;
```

#### 21. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L486` → after: `L149-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L149-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L149-L250) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L486)

```diff
-       } = (0, sf.B)(), Ef = (0, af.f)(tf ? 0 : bf);
+       } = (0, Tx.J)(), rx = (0, ux.useNavigatePreserveSearch)(), {
+         userContext: vx,
+         isUserContextUpdating: Ax
+       } = (0, Px.c)(), gx = (0, Rx.o)(), [yx, Ux] = (0, ax.s)(), kx = (Mx = yx.get(Dx), nx.some((xx => xx.scope === Mx)) ? Mx : Xx);
+       var Mx;
+       const Jx = function(xx) {
+           return Bx.X.includes(xx) ? xx : null
+         }(yx.get(Fx)),
+         ex = (0, ax.i)(yx.get(ax.e)),
+         [mx, Lx] = (0, Kx.useState)(null),
+         [Ox, Wx] = (0, Kx.useState)(!1);
+ 
+       function ix(xx) {
+         Ux((Ex => {
+           (0, ax.m)(Ex, Dx, xx.scope === Xx ? null : xx.scope), (0, ax.m)(Ex, Fx, xx.category), (0, ax.o)(Ex, xx.page)
+         }))
+ ... (86 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L488-L495` → after: `L252-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L252-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L252-L257) · [Before (L488-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L488-L495)

```diff
-         className: "LobbyCountdown",
-         children: [void 0 !== ef && (0, Df.jsx)("span", {
-           className: "LobbyCountdownLead",
-           children: ef
-         }), tf && (0, Df.jsx)("span", {
-           className: "LobbyCountdownLabel",
-           children: void 0 === If ? nf("clientGameLobby:waiting") : nf(1 === If ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
-             count: If
+         className: "StudioPage StudioLeaderboard",
+         children: [(0, Qx.jsx)("div", {
+           className: "StudioPageHeader",
+           children: (0, Qx.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: Hx("studio:leaderboard")
```

#### 23. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L497-L505` → after: `L259-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L259-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L259-L268) · [Before (L497-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L497-L505)

```diff
-         }), !tf && (0, Df.jsxs)(Df.Fragment, {
-           children: [(0, Df.jsx)("span", {
-             className: "LobbyCountdownLabel",
-             children: nf("clientGameLobby:startingIn")
-           }), (0, Df.jsx)("span", {
-             className: Lf()("LobbyCountdownTime", {
-               Soon: Ef < zf
-             }),
-             children: (0, af.b)(Ef)
+         }), (0, Qx.jsxs)("div", {
+           className: "StudioLeaderboardBanner",
+           children: [!Cx && (0, Qx.jsx)("div", {
+             children: Hx("studio:leaderboardBanner")
+           }), Cx && (0, Qx.jsx)("div", {
+             children: Hx("studio:leaderboardDormantBanner")
+           }), (0, Qx.jsx)("div", {
+             children: Hx("studio:leaderboardMetricsBanner", {
+               days: qx
+             })
```

#### 24. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L507-L535` → after: `L270-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L270-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L270-L381) · [Before (L507-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L507-L535)

```diff
-         })]
-       })
-     }
- 
-     function of(ff) {
-       let {
-         count: tf,
-         cap: If,
-         mine: bf,
-         style: ef,
-         label: nf,
-         className: Ef,
-         title: af
-       } = ff;
-       const {
-         t: df
- ... (13 more removed lines; see GitHub link above)
+         }), zx && (0, Qx.jsx)("div", {
+           className: "StudioLeaderboardScopes",
+           children: nx.map((xx => (0, Qx.jsx)(Yx.ab, {
+             active: kx === xx.scope,
+             onClick: () => {
+               ix({
+                 scope: xx.scope,
+                 category: Jx,
+                 page: 1
+               })
+             },
+             children: Hx(xx.title)
+           }, xx.scope)))
+         }), (0, Qx.jsxs)("div", {
+           className: "StudioLeaderboardCategories",
+           children: [(0, Qx.jsx)(Yx.ab, {
+ ... (96 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L543` → after: `L408-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L408-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L408-L409) · [Before (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L543)

```diff
-         onPad: tf
+         thumbnail: Ex,
+         name: Hx
```

#### 26. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L545-L552` → after: `L411-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L411-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L411-L419) · [Before (L545-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L545-L552)

```diff
-       const {
-         t: If
-       } = (0, sf.B)(), {
-         isTouchScreen: bf
-       } = (0, df.m)(["isTouchScreen"]);
-       return (0, Df.jsx)("span", {
-         className: "LobbyTeamHint",
-         children: If(bf ? "clientGameLobby:teamHintTouch" : tf ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
+       return (0, rx.jsxs)("div", {
+         className: "StudioTableGameCell",
+         children: [(0, rx.jsx)("div", {
+           className: "StudioTableThumbnail",
+           children: Ex
+         }), (0, rx.jsx)("span", {
+           className: "StudioTableGameName",
+           children: Hx
+         })]
```

#### 27. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L558-L559` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L425) · [Before (L558-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L558-L559)

```diff
-         count: tf,
-         max: If
+         game: Ex
```

#### 28. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L561-L571` → after: `L427-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L427-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L427-L430) · [Before (L561-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L561-L571)

```diff
-       const {
-         t: bf
-       } = (0, sf.B)();
-       return (0, Df.jsxs)("span", {
-         className: "LobbyPlayers",
-         children: [(0, Df.jsx)(nf.b, {
-           name: "user-group"
-         }), bf("clientGameLobby:players", {
-           count: tf,
-           max: If
-         })]
+       return (0, rx.jsx)("img", {
+         className: "StudioTableThumbnailImage",
+         src: (0, Kx.k)(Ex),
+         alt: ""
```

#### 29. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L575` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L434) · [Before (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L575)

```diff
-   64164: (ff, tf, If) => {
+   8785: (xx, Ex, Hx) => {
```

#### 30. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L577-L578` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L436) · [Before (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L577-L578)

```diff
-       b: () => nf,
-       c: () => af
+       b: () => Kx
```

#### 31. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L580-L654` → after: `L438-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L438-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L438-L441) · [Before (L580-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L580-L654)

```diff
-     var bf = If(64173),
-       ef = If(44205),
-       Lf = If(28);
-     const nf = "clientGame:mapVote";
-     class Ef {
-       constructor(ff, tf) {
-         this.Os = ff, this.api = tf, this.view = {
-           hidden: !1,
-           pending: null
-         }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = ff => {
-           this.unsent = !0, this.set({
-             hidden: !0,
-             pending: ff
-           }), this.flush()
-         }, this.addMap = (ff, tf) => {
-           this.api.sendMessageToServer(bf.f, {
- ... (59 more removed lines; see GitHub link above)
+     const Kx = {
+       1: Hx(8790),
+       2: Hx(8796),
+       3: Hx(8798)
```

#### 32. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L657` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L444) · [Before (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L657)

```diff
-   64208: (ff, tf, If) => {
+   7280: (xx, Ex, Hx) => {
```

#### 33. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L659` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L446) · [Before (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L659)

```diff
-       c: () => Xt
+       b: () => ox
```

#### 34. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L661-L662` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L448-L449) · [Before (L661-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L661-L662)

```diff
-     var bf = If(77),
-       ef = If(1293),
+     var Kx = Hx(76),
+       rx = Hx(1311),
```

#### 35. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L664-L1319` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L451) · [Before (L664-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L664-L1319)

```diff
-       nf = If(64173),
-       Ef = If(40495),
-       af = If(1686),
-       df = If(37403),
-       sf = If(2482),
-       Df = If(2475),
-       zf = If(7069),
-       uf = If(3914),
-       Xf = If(2375),
-       of = If(6282),
-       Cf = If(4828),
-       wf = If(1761),
-       Uf = If(1480),
-       Jf = If(1490),
-       rf = If(22),
-       Tf = If(2455),
- ... (640 more removed lines; see GitHub link above)
+       Bx = Hx(1482);
```

#### 36. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1330-L1453` → after: `L461-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L461-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L461-L467) · [Before (L1330-L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L1330-L1453)

```diff
-       return (0, Df.jsx)("div", {
-         className: ef()("MatchBoardColumn", Ef),
-         style: If,
-         children: (0, Df.jsx)(af.d, {
-           className: ef()("MatchBoardTable", {
-             Team: void 0 !== If
-           }),
-           columns: tf,
-           rows: bf,
-           getRowKey: Lf,
-           renderRow: nf
-         })
-       })
-     }
- 
-     function Xf(ff) {
- ... (108 more removed lines; see GitHub link above)
+       return (0, Bx.jsxs)("table", {
+         className: vx()("Table", fx),
+         children: [(0, Bx.jsx)("thead", {
+           children: (0, Bx.jsx)("tr", {
+             children: Ex.map((xx => (0, Bx.jsx)("th", {
+               children: xx.header
+             }, xx.key)))
```

#### 37. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1455-L1532` → after: `L469-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L469-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L469-L472) · [Before (L1455-L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L1455-L1532)

```diff
-         }), (0, nf.jsxs)("div", {
-           className: "MatchDeathWho",
-           children: [If && (0, nf.jsx)("div", {
-             className: "MatchDeathEyebrow SmallTextBold",
-             children: If
-           }), (0, nf.jsx)("div", {
-             className: "MatchDeathName FullyFancyText",
-             children: Ef
-           }), af && (0, nf.jsx)("div", {
-             className: "MatchDeathDetail SmallTextBold",
-             children: af
-           })]
-         }), (0, nf.jsx)(ef.d, {
-           secondsLeft: df.secondsLeft,
-           totalSeconds: df.totalSeconds,
-           done: df.alive || df.secondsLeft <= 0
- ... (62 more removed lines; see GitHub link above)
+         }), (0, Bx.jsx)("tbody", {
+           children: Hx.map(((xx, Ex) => (0, Bx.jsx)(Kx.Fragment, {
+             children: ox(xx, Ex)
+           }, rx(xx))))
```

#### 38. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1547-L1562` → after: `L477-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L477-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L477-L479) · [Before (L1547-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L1547-L1562)

```diff
-   64248: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => Lf
-     });
-     var bf = If(77),
-       ef = If(3982);
- 
-     function Lf(ff) {
-       (0, bf.useEffect)((() => {
-         if (!ff) return;
-         const tf = (0, ef.L)(ef.F);
-         return () => {
-           tf(), (0, ef.o)()
-         }
-       }), [ff])
-     }
+   7267: () => {},
+   8790: xx => {
+     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
```

#### 39. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1564-L1586` → after: `L481-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L481-L482) · [Before (L1564-L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L1564-L1586)

```diff
-   64239: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => Lf,
-       g: () => nf
-     });
-     var bf = If(77);
-     const ef = 3e3;
- 
-     function Lf(ff, tf) {
-       return ff >= tf - ef
-     }
- 
-     function nf(ff, tf) {
-       var If;
-       const ef = (0, bf.useRef)(performance.now()),
-         nf = (0, bf.useRef)(tf);
- ... (7 more removed lines; see GitHub link above)
+   8796: xx => {
+     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2Whx … [truncated]
```

#### 40. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1588-L1726` → after: `L484-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L484-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/135.js#L484-L485) · [Before (L1588-L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/135.js#L1588-L1726)

```diff
-   64214: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => Lf
-     });
-     var bf = If(64222);
-     const ef = {
-       offsetVar: "--clientGameKillfeedOffset",
-       gapRem: .3,
-       find: () => document.querySelector(".InGameUi .Killfeed")
-     };
- 
-     function Lf(ff, tf) {
-       (0, bf.d)(null === tf ? null : ff, tf, ef)
-     }
-   },
-   64222: (ff, tf, If) => {
- ... (123 more removed lines; see GitHub link above)
+   8798: xx => {
+     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/136.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/136.js` (118 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036)

#### 1. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L4)

```diff
-   7092: (ff, tf, If) => {
+   40687: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L6-L8` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L6-L12) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L6-L8)

```diff
-       c: () => Df,
-       e: () => sf,
-       h: () => zf
+       d: () => Yx,
+       g: () => dx,
+       h: () => Px,
+       i: () => ux,
+       l: () => hx,
+       n: () => Gx,
+       p: () => Sx
```

#### 3. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L10-L17` → after: `L14-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L14-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L14-L29) · [Before (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L10-L17)

```diff
-     If(7095);
-     var bf = If(1379),
-       ef = If(1293),
-       Lf = If.n(ef),
-       nf = If(1651),
-       Ef = (If(77), If(6115)),
-       af = If(1686),
-       df = If(1474);
+     var Kx = Hx(37471),
+       rx = Hx(4058),
+       vx = Hx(4066),
+       Bx = Hx(11376),
+       ox = Hx(1766),
+       fx = Hx(40256),
+       cx = Hx(76),
+       Tx = Hx(89),
+       px = Hx(1482);
+ 
+     function hx() {
+       var xx;
+       return (0, ox.j)(rx.i, (0, rx.C)()), (0, px.jsx)(px.Fragment, {
+         children: null === (xx = (0, rx.C)()) || void 0 === xx ? void 0 : xx.content
+       })
+     }
```

#### 4. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L21-L26` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L34) · [Before (L21-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L21-L26)

```diff
-         children: tf,
-         label: If,
-         className: ef,
-         circleInfoText: Ef,
-         disabled: sf,
-         onLabelClick: Df
+         show: Hx
```

#### 5. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L28-L50` → after: `L36-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L36-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L36-L44) · [Before (L28-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L28-L50)

```diff
-       const {
-         t: zf
-       } = (0, bf.B)(), uf = (0, df.jsxs)("div", {
-         className: Lf()("Label", {
-           ClickableLabel: void 0 !== Df
-         }),
-         onClick: Df,
-         children: [zf(If), Ef && (0, df.jsx)(af.b, {
-           name: "circle-info"
-         })]
-       });
-       return (0, df.jsxs)("div", {
-         className: Lf()("LabeledInput", {
-           [ef]: ef,
-           DisabledLabelInput: sf
-         }),
- ... (7 more removed lines; see GitHub link above)
+       (0, ox.j)(rx.i, (0, rx.C)());
+       const fx = null === (Ex = (0, rx.C)()) || void 0 === Ex ? void 0 : Ex.menu;
+       return (0, cx.useEffect)((() => {
+         var xx;
+         Hx || (null === fx || void 0 === fx || null === (xx = fx.onClose) || void 0 === xx || xx.call(fx), (0, vx.s)())
+       }), [Hx, fx]), (0, cx.useEffect)((() => Hx ? (0, Bx.f)(vx.z, vx.f) : void 0), [Hx]), (0, px.jsx)(Kx.b, {
+         showing: Hx,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === fx || void 0 === fx ? void 0 : fx.content
```

#### 6. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L56-L58` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L56) · [Before (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L56-L58)

```diff
-         checked: tf,
-         setChecked: If,
-         disabled: bf = !1
+         placement: Ex = "bottom"
```

#### 7. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L60-L73` → after: `L58-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L58-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L58-L64) · [Before (L60-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L60-L73)

```diff
-       return (0, df.jsx)("div", {
-         className: "OtherInput ClickableOtherInput",
-         "data-pad-focusable": !0,
-         "aria-disabled": bf || void 0,
-         onClick: ff => {
-           bf || If(!tf)
-         },
-         children: (0, df.jsx)(Ef.c, {
-           checked: tf,
-           onChange: ff => {
-             If(ff.target.checked)
-           },
-           disabled: bf
-         })
+       const Hx = (0, cx.useRef)(null);
+       return (0, cx.useLayoutEffect)((() => jx(Ex).claim(Hx.current)), [Ex]), (0, px.jsx)("div", {
+         ref: Hx,
+         id: `clientGameHud-${Ex}`,
+         style: {
+           display: "contents"
+         }
```

#### 8. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L79-L81` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L74-L75) · [Before (L79-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L79-L81)

```diff
-         checked: tf,
-         setChecked: If,
-         disabled: bf
+         children: Ex,
+         placement: Hx = "bottom"
```

#### 9. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L84-L88` → after: `L85-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L85-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L85-L87) · [Before (L84-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L84-L88)

```diff
-         className: Lf()("SwitchContainer", {
-           SwitchContainerDisabled: bf
-         }),
-         onClick: () => {
-           bf || If(!tf)
+         className: "ClientGameTopCentre",
+         style: null === xx ? void 0 : {
+           "--top-hud-floor": `${xx}px`
```

#### 10. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L90-L96` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L89-L90) · [Before (L90-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L90-L96)

```diff
-         children: (0, df.jsx)(Ef.c, {
-           className: "SwitchCheckbox",
-           checked: tf,
-           onChange: ff => {
-             If(ff.target.checked)
-           },
-           disabled: !!bf
+         children: (0, px.jsx)(Yx, {
+           placement: "topCentre"
```

#### 11. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L101` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L95) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L101)

```diff
-   7100: (ff, tf, If) => {
+   7273: (xx, Ex, Hx) => {
```

#### 12. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L105` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L99) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L105)

```diff
-     var bf = If(1293),
+     var Kx = Hx(1311),
```

#### 13. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L107-L110` → after: `L101-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L101-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L101-L107) · [Before (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L107-L110)

```diff
-       Lf = If(6368),
-       nf = If(1379),
-       Ef = If(1474);
-     const af = [...Lf.h, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+       vx = Hx(1700),
+       Bx = Hx(1781),
+       ox = Hx(4761),
+       fx = Hx(799),
+       cx = Hx(4718),
+       Tx = Hx(6012),
+       px = Hx(1482);
```

#### 14. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L113-L136` → after: `L110-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L110-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L110-L134) · [Before (L113-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L113-L136)

```diff
-       const {
-         disabled: tf,
-         hideWrapper: If
-       } = ff, {
-         t: bf
-       } = (0, nf.B)(), df = ff.advancedMode ? af.map((tf => [tf, ff.callbacks[tf]])) : Lf.h.map((tf => [tf, ff.callbacks[tf]])), Df = (0, Ef.jsx)("div", {
-         className: ef()("PluginsGrid", {
-           SectionBody: !If
-         }),
-         children: df.map((ff => {
-           let [If, bf] = ff;
-           return (0, Ef.jsx)(sf, {
-             plugin: If,
-             callbacks: bf,
-             disabled: tf
-           }, If)
- ... (8 more removed lines; see GitHub link above)
+       let {
+         game: Ex
+       } = xx;
+       const Hx = (0, fx.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         Kx = (0, cx.g)(Ex, Hx),
+         hx = (0, ox.g)(Kx),
+         Px = void 0 !== hx.blurhash;
+       return (0, px.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [hx.isLoading && !Px && (0, px.jsx)(Bx.d, {
+           loaderType: "Secondary"
+         }), !hx.failed && (null !== hx.src || Px) && (0, px.jsx)("div", {
+           className: rx()("SchematicImage", Tx.f, {
+             SchematicImageFadeIn: hx.fadeIn && !Px
+           }),
+           style: (0, Tx.d)(hx),
+ ... (9 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L142-L147` → after: `L165-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L165-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L165-L170) · [Before (L142-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L142-L147)

```diff
-         plugin: tf,
-         callbacks: {
-           isEnabled: If,
-           XT: bf
-         },
-         disabled: Lf
+         title: rx,
+         buttonText: hx,
+         onClick: Px,
+         analyticsClick: Zx,
+         touchPressOn: jx,
+         compact: Yx = !1
```

#### 16. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L149-L155` → after: `L172-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L172-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L172-L175) · [Before (L149-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L149-L155)

```diff
-       const {
-         t: af
-       } = (0, nf.B)(), df = If();
-       return (0, Ef.jsxs)("div", {
-         className: ef()("PluginCard", {
-           PluginCardEnabled: df,
-           PluginCardDisabledForm: Lf
+       return (0, Tx.jsxs)(Kx.b, {
+         level: 2,
+         className: vx()("ShopHyperOffer", {
+           Compact: Yx
```

#### 17. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L158-L160` → after: `L178-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L178-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L178-L180) · [Before (L158-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L158-L160)

```diff
-         "aria-disabled": Lf || void 0,
-         onClick: () => {
-           Lf || bf(!df)
+         ...(0, Bx.getAnalyticsClickAttributes)(Zx),
+         ...jx ? (0, ox.f)(Px, jx) : {
+           onClick: Px
```

#### 18. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L162-L166` → after: `L182-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L182-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L182-L192) · [Before (L162-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L162-L166)

```diff
-         children: [(0, Ef.jsx)("div", {
-           className: "PluginCardIcon",
-           children: (0, Ef.jsx)("img", {
-             src: `/textures/games/classic/customGames/${tf}.png`,
-             alt: tf
+         children: [(0, Tx.jsx)(fx.e, {
+           className: "ShopHyperOfferLogo"
+         }), (0, Tx.jsx)("div", {
+           className: "ShopHyperOfferTitle",
+           children: (0, Tx.jsx)(cx.c, {
+             text: null !== (Ex = px(rx)) && void 0 !== Ex ? Ex : ""
+           })
+         }), !Yx && void 0 !== hx && (0, Tx.jsx)("div", {
+           className: "ShopHyperOfferButton",
+           children: (0, Tx.jsx)(cx.c, {
+             text: null !== (Hx = px(hx)) && void 0 !== Hx ? Hx : ""
```

#### 19. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L202` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L198) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L202)

```diff
-   7116: (ff, tf, If) => {
+   7280: (xx, Ex, Hx) => {
```

#### 20. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L204` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L200) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L204)

```diff
-       e: () => df
+       b: () => ox
```

#### 21. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L206` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L202-L203) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L206)

```diff
-     var bf = If(1293),
+     var Kx = Hx(76),
+       rx = Hx(1311),
```

#### 22. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L208-L210` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L205) · [Before (L208-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L208-L210)

```diff
-       Lf = If(1379),
-       nf = If(1686),
-       Ef = If(1474);
+       Bx = Hx(1482);
```

#### 23. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L214-L215` → after: `L209-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L209-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L209-L213) · [Before (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L214-L215)

```diff
-         textKey: tf,
-         allowed: If
+         columns: Ex,
+         rows: Hx,
+         getRowKey: rx,
+         renderRow: ox,
+         className: fx
```

#### 24. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L217-L225` → after: `L215-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L215-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L215-L226) · [Before (L217-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L217-L225)

```diff
-       const {
-         t: bf
-       } = (0, Lf.B)();
-       return (0, Ef.jsxs)("li", {
-         className: ef()("PolicyListItem", If ? "Allowed" : "NotAllowed"),
-         children: [(0, Ef.jsx)(nf.b, {
-           name: If ? "check" : "x"
-         }), (0, Ef.jsx)("span", {
-           children: bf(tf)
+       return (0, Bx.jsxs)("table", {
+         className: vx()("Table", fx),
+         children: [(0, Bx.jsx)("thead", {
+           children: (0, Bx.jsx)("tr", {
+             children: Ex.map((xx => (0, Bx.jsx)("th", {
+               children: xx.header
+             }, xx.key)))
+           })
+         }), (0, Bx.jsx)("tbody", {
+           children: Hx.map(((xx, Ex) => (0, Bx.jsx)(Kx.Fragment, {
+             children: ox(xx, Ex)
+           }, rx(xx))))
```

#### 25. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L231-L244` → after: `L244-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L244-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L244-L273) · [Before (L231-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L231-L244)

```diff
-       let {
-         allowed: tf,
-         notAllowed: If
-       } = ff;
-       return (0, Ef.jsxs)("ul", {
-         className: "PolicyList",
-         children: [tf.map((ff => (0, Ef.jsx)(af, {
-           textKey: ff,
-           allowed: !0
-         }, ff))), If.map((ff => (0, Ef.jsx)(af, {
-           textKey: ff,
-           allowed: !1
-         }, ff)))]
-       })
+       return ox(xx, cx)
+     }
+ 
+     function Bx(xx) {
+       return `${Math.floor(xx/60)}:${String(xx%60).padStart(2,"0")}`
+     }
+ 
+     function ox(xx, Ex) {
+       const [, Hx] = (0, Kx.useState)(null);
+       return (0, Kx.useEffect)((() => {
+         if (0 === xx) return;
+         const Kx = window.setInterval((() => {
+           const Kx = Ex(xx);
+           Hx((Ex => (null === Ex || void 0 === Ex ? void 0 : Ex.endsAt) === xx && Ex.value === Kx ? Ex : {
+             endsAt: xx,
+             value: Kx
+ ... (14 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L247` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L276) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L247)

```diff
-   7111: (ff, tf, If) => {
+   11376: (xx, Ex, Hx) => {
```

#### 27. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L250` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L279) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L250)

```diff
-       e: () => Tf
+       f: () => rx
```

#### 28. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L252-L264` → after: `L281-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L281-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L281-L340) · [Before (L252-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L252-L264)

```diff
-     var bf = If(77),
-       ef = If(1293),
-       Lf = If.n(ef),
-       nf = If(88),
-       Ef = If(3673),
-       af = If(1379),
-       df = If(7092),
-       sf = If(1686),
-       Df = If(1645),
-       zf = If(1768),
-       uf = If(6326),
-       Xf = If(7116),
-       of = If(1474);
+     let Kx = null;
+     const rx = function(xx) {
+         const Ex = {
+           cycle: xx,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return Kx = Ex, () => {
+           Kx === Ex && (Kx = null)
+         }
+       },
+       vx = () => {
+         var xx;
+         return null !== (xx = Kx) && void 0 !== xx && xx.canCycle() ? Kx.cycle : null
+       }
+   },
+   64211: (xx, Ex, Hx) => {
+ ... (44 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L267-L269` → after: `L343-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L343-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L343-L375) · [Before (L267-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L267-L269)

```diff
-       return (0, nf.createPortal)((0, of.jsx)(Df.d, {
-         ...ff
-       }), document.body)
+       return px = xx, Kx.l.ap(Tx), () => {
+         px === xx && (px = null, Kx.l.ap(Tx))
+       }
+     }
+   },
+   64202: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => vx,
+       g: () => Bx
+     });
+     var Kx = Hx(30),
+       rx = Hx(1724);
+     class vx {
+       constructor(xx, Ex) {
+         this.sliceEvent = xx, this.slices = Ex, this.seq = 0
+       }
+ ... (17 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L271-L272` → after: `L377-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L377-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L377-L385) · [Before (L271-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L271-L272)

```diff
-     const wf = Ef.G.map((ff => `worldBuilder:publishingPolicy_${ff}`)),
-       Uf = Object.keys(Ef.H).map((ff => `worldBuilder:publishingPolicy_${ff}`));
+   },
+   64231: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => ox
+     });
+     var Kx = Hx(1311),
+       rx = Hx.n(Kx),
+       vx = Hx(40687),
+       Bx = Hx(1482);
```

#### 31. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L276` → after: `L389-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L389-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L389-L391) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L276)

```diff
-         onScrolledToEnd: tf
+         place: Ex,
+         hidden: Hx = !1,
+         children: Kx
```

#### 32. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L278-L287` → after: `L393-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L393-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L393-L395) · [Before (L278-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L278-L287)

```diff
-       const If = (0, bf.useRef)(null),
-         {
-           after: ef
-         } = (0, uf.i)(If, "y");
-       return (0, bf.useEffect)((() => {
-         ef || null === tf || void 0 === tf || tf()
-       }), [ef, tf]), (0, of.jsx)("div", {
-         ref: If,
-         className: Lf()("PublishingPolicyRows", {
-           PublishingPolicyRowsMoreBelow: ef
+       return "OverHotbar" !== Ex ? (0, Bx.jsx)("div", {
+         className: rx()("ClientGameCentreSlot", Ex, {
+           Hidden: Hx
```

#### 33. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L289-L293` → after: `L397-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L397-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L397-L404) · [Before (L289-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L289-L293)

```diff
-         tabIndex: 0,
-         "data-pad-focusable": !0,
-         children: (0, of.jsx)(Xf.e, {
-           allowed: wf,
-           notAllowed: Uf
+         children: Kx
+       }) : (0, Bx.jsx)(vx.g, {
+         children: (0, Bx.jsx)("div", {
+           className: "ClientGameOverHotbar",
+           children: (0, Bx.jsx)("div", {
+             className: "ClientGameCentreSlot OverHotbar",
+             children: Kx
+           })
```

#### 34. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L300` → after: `L419-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L419-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L419-L420) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L300)

```diff
-         onAnswer: tf
+         status: Ex,
+         cards: Hx
```

#### 35. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L302-L368` → after: `L422-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L422-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L422-L424) · [Before (L302-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L302-L368)

```diff
-       const [If, ef] = (0, bf.useState)(!1), [Lf, nf] = (0, bf.useState)(!1), Ef = (0, bf.useCallback)((() => {
-         nf(!0)
-       }), []);
-       return (0, of.jsx)(Cf, {
-         close: () => {
-           tf(!1)
-         },
-         disableExitButton: !0,
-         body: (0, of.jsxs)(Df.j, {
-           className: "PublishingPolicyPopup",
-           title: "worldBuilder:publishingPolicy",
-           padStartsOn: "content",
-           confirm: {
-             text: "worldBuilder:publishAsGame",
-             disabled: !If,
-             onClick: () => {
- ... (51 more removed lines; see GitHub link above)
+       const Bx = (0, Kx.m)("localPlayerAlive");
+       return (0, rx.j)() ? null : (0, vx.jsxs)(vx.Fragment, {
+         children: [Ex, Bx && Hx]
```

#### 36. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L372` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L428) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L372)

```diff
-   7090: (ff, tf, If) => {
+   64216: (xx, Ex, Hx) => {
```

#### 37. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L376-L377` → after: `L431-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L431-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L431-L433) · [Before (L376-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L376-L377)

```diff
-       f: () => Dt,
-       n: () => Xt
+       h: () => dx,
+       l: () => Zx,
+       p: () => Sx
```

#### 38. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L379-L388` → after: `L435-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L435-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L435-L436) · [Before (L379-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L379-L388)

```diff
-     var bf = If(77),
-       ef = If(1641),
-       Lf = If(1768),
-       nf = If(2061),
-       Ef = If(1379),
-       af = If(1776),
-       df = If(1651),
-       sf = If(1686),
-       Df = If(429),
-       zf = If(1293),
+     var Kx = Hx(76),
+       rx = Hx(1311),
```

#### 39. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L390-L396` → after: `L438-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L438-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L438-L445) · [Before (L390-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L390-L396)

```diff
-       Xf = If(440),
-       of = If(6368),
-       Cf = If(755),
-       wf = If(7092),
-       Uf = If(5414),
-       Jf = If(7100),
-       rf = If(1474);
+       Bx = Hx(1700),
+       ox = Hx(1475),
+       fx = Hx(37679),
+       cx = Hx(40722),
+       Tx = Hx(25),
+       px = Hx(1391),
+       hx = Hx(1482);
+     const Px = 10;
```

#### 40. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L400-L402` → after: `L449-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L449-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L449-L452) · [Before (L400-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L400-L402)

```diff
-         icon: tf,
-         title: If,
-         disabled: bf,
+         waiting: Ex,
+         waitingFor: Hx,
+         startsAt: rx,
+         lead: vx,
```

#### 41. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L405-L425` → after: `L455-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L455-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L455-L476) · [Before (L405-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L405-L425)

```diff
-       return (0, rf.jsxs)("div", {
-         className: uf()("ManageCard", {
-           ManageCardDisabled: bf
-         }),
-         children: [(0, rf.jsxs)("div", {
-           className: "ManageCardHead",
-           children: [(0, rf.jsx)("div", {
-             className: "ManageCardIcon",
-             children: (0, rf.jsx)(sf.b, {
-               name: tf
-             })
-           }), (0, rf.jsx)("div", {
-             children: (0, rf.jsx)("h2", {
-               className: "ManageCardTitle",
-               children: If
-             })
- ... (5 more removed lines; see GitHub link above)
+       const [cx, Tx] = (0, Kx.useState)(null), [px, Px] = (0, Kx.useState)(null), {
+         top: Zx
+       } = (0, fx.B)(cx, px);
+       return (0, hx.jsx)("div", {
+         ref: Px,
+         className: "LobbyStatusContainer",
+         style: null === Zx ? void 0 : {
+           top: Zx
+         },
+         children: (0, hx.jsxs)("div", {
+           ref: Tx,
+           className: "LobbyStatus",
+           children: [(0, hx.jsx)(jx, {
+             waiting: Ex,
+             waitingFor: Hx,
+             startsAt: rx,
+ ... (6 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L427` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L478) · [Before (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L427)

```diff
-         })]
+         })
```

#### 43. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L433-L435` → after: `L484-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L484-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L484-L487) · [Before (L433-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L433-L435)

```diff
-         label: tf,
-         caption: If,
-         children: bf
+         waiting: Ex,
+         waitingFor: Hx,
+         startsAt: Kx,
+         lead: rx
```

#### 44. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L437-L443` → after: `L489-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L489-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L489-L497) · [Before (L437-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L437-L443)

```diff
-       return (0, rf.jsxs)("div", {
-         className: "ManageStackedField",
-         children: [(0, rf.jsx)("div", {
-           className: "ManageStackedFieldLabel",
-           children: tf
-         }), bf, If && (0, rf.jsx)("div", {
-           className: "ManageStackedFieldCaption",
+       const {
+         t: Bx
+       } = (0, px.J)(), fx = (0, cx.i)(Ex ? 0 : Kx);
+       return (0, hx.jsxs)(ox.b, {
+         level: 3,
+         surface: "hud",
+         className: "LobbyCountdown",
+         children: [void 0 !== rx && (0, hx.jsx)("span", {
+           className: "LobbyCountdownLead",
```

#### 45. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L445-L467` → after: `L499-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L499-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L499-L512) · [Before (L445-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L445-L467)

```diff
-         })]
-       })
-     }
- 
-     function kf(ff) {
-       let {
-         label: tf,
-         caption: If,
-         disabled: bf,
-         children: ef
-       } = ff;
-       return (0, rf.jsxs)("div", {
-         className: uf()("ManageField", {
-           ManageFieldDisabled: bf
-         }),
-         children: [(0, rf.jsxs)("div", {
- ... (7 more removed lines; see GitHub link above)
+         }), Ex && (0, hx.jsx)("span", {
+           className: "LobbyCountdownLabel",
+           children: void 0 === Hx ? Bx("clientGameLobby:waiting") : Bx(1 === Hx ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
+             count: Hx
+           })
+         }), !Ex && (0, hx.jsxs)(hx.Fragment, {
+           children: [(0, hx.jsx)("span", {
+             className: "LobbyCountdownLabel",
+             children: Bx("clientGameLobby:startingIn")
+           }), (0, hx.jsx)("span", {
+             className: vx()("LobbyCountdownTime", {
+               Soon: fx < Px
+             }),
+             children: (0, cx.d)(fx)
```

#### 46. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L479-L482` → after: `L520-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L520-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L520-L526) · [Before (L479-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L479-L482)

```diff
-         schematicData: bf,
-         updateSchematicData: ef,
-         publishFormEnabled: Lf,
-         formEnabled: nf
+         count: Ex,
+         cap: Hx,
+         mine: Kx,
+         style: rx,
+         label: Bx,
+         className: ox,
+         title: fx
```

#### 47. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L486-L652` → after: `L530-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L530-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L530-L542) · [Before (L486-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L486-L652)

```diff
-       } = (0, Ef.B)(), df = !Lf, sf = {
-         tpRequests: {
-           isEnabled: () => !bf.disableTpRequests,
-           XT: ff => ef("disableTpRequests", !ff)
-         },
-         spawnProtection: {
-           isEnabled: () => !bf.disableSpawnProtection,
-           XT: ff => ef("disableSpawnProtection", !ff)
-         },
-         spawnReset: {
-           isEnabled: () => !!bf.enableSpawnReset,
-           XT: ff => ef("enableSpawnReset", ff)
-         },
-         smpMarketplace: {
-           isEnabled: () => !!bf.enableSmpMarketplace,
-           XT: ff => ef("enableSmpMarketplace", ff)
- ... (151 more removed lines; see GitHub link above)
+       } = (0, px.J)();
+       return (0, hx.jsxs)("span", {
+         className: vx()("LobbyPad", ox, {
+           Mine: Kx,
+           Full: Ex >= Hx
+         }),
+         style: rx,
+         title: fx,
+         children: [Bx, (0, hx.jsx)("span", {
+           className: "LobbyPadCount",
+           children: cx("clientGameLobby:teamCount", {
+             count: Ex,
+             cap: Hx
```

#### 48. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L711-L714` → after: `L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L550) · [Before (L711-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L711-L714)

```diff
-         schematicId: If,
-         hasReadUploadPolicy: ef,
-         onPolicyValidationError: af,
-         onThumbnailReady: df
+         onPad: Ex
```

#### 49. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L718-L852` → after: `L554-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L554-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L554-L559) · [Before (L718-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L718-L852)

```diff
-       } = (0, Ef.B)(), [Xf, of] = (0, bf.useState)(null), [Cf, wf] = (0, bf.useState)(""), [Uf, Jf] = (0, bf.useState)(""), [Tf, Of] = (0, bf.useState)(!0), [kf, Kf] = (0, bf.useState)(!1), lf = (0, bf.useRef)(!1), [Bf, Qf] = (0, bf.useState)(null), [Yf, Af] = (0, bf.useState)(!1 … [truncated]
-         getRootProps: Pf,
-         getInputProps: yf,
-         isDragActive: mf
-       } = (0, Vf.b)({
-         accept: {
-           "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
-         },
-         multiple: !1,
-         onDrop: async ff => {
-           if (0 === ff.length) return;
-           const tf = ff[0],
-             If = ++Rf.current;
-           Qf(null), Af(!1), of(null), wf(tf.name);
-           try {
-             const ff = await hf(tf);
- ... (119 more removed lines; see GitHub link above)
+       } = (0, px.J)(), {
+         isTouchScreen: Kx
+       } = (0, Tx.j)(["isTouchScreen"]);
+       return (0, hx.jsx)("span", {
+         className: "LobbyTeamHint",
+         children: Hx(Kx ? "clientGameLobby:teamHintTouch" : Ex ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
```

#### 50. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L859-L862` → after: `L565-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L565-L566) · [Before (L859-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L859-L862)

```diff
-         schematicId: tf,
-         ownedThumbnailCount: If,
-         onClose: ef,
-         onThumbnailReady: Lf
+         count: Ex,
+         max: Hx
```

#### 51. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L866-L958` → after: `L570-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L570-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L570-L577) · [Before (L866-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L866-L958)

```diff
-       } = (0, Ef.B)(), {
-         userContext: df
-       } = (0, Af.c)(), [zf, Xf] = (0, bf.useState)(!1), [of, Cf] = (0, bf.useState)(!1), [wf, Uf] = (0, bf.useState)(!1), Jf = (0, bf.useRef)(), {
-         loading: Tf,
-         eligibility: Of
-       } = (0, Rf.b)(), kf = (0, Rf.c)();
-       (0, bf.useEffect)((() => () => {
-         clearTimeout(Jf.current)
-       }), []);
-       const Kf = [];
-       df.isLoggedIn() || Kf.push(nf("thumbnail:mustBeLoggedInToUpload")), If >= Df.I && Kf.push(nf("thumbnail:thumbnailLimitReachedPleaseDelete", {
-         max: Df.I
-       }));
-       const lf = null === Of || void 0 === Of ? void 0 : Of.thumbnailUploadWait;
-       if (lf && Kf.push(kf("accountAge" === lf.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", lf.until)), !zf && Kf.length > 0) return (0, rf.jsxs)("div", {
-         className: "ThumbnailUploaderInner",
- ... (77 more removed lines; see GitHub link above)
+       } = (0, px.J)();
+       return (0, hx.jsxs)("span", {
+         className: "LobbyPlayers",
+         children: [(0, hx.jsx)(Bx.c, {
+           name: "user-group"
+         }), Kx("clientGameLobby:players", {
+           count: Ex,
+           max: Hx
```

#### 52. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L964-L968` → after: `L659-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L659-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L659-L725) · [Before (L964-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L964-L968)

```diff
-       let {
-         imageUrl: tf,
-         thumbnailName: If,
-         onClose: bf
-       } = ff;
+       return new ox((xx => {
+         vx.l.ap(Bx, xx, !0)
+       }), xx)
+     }
+   },
+   64218: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => PE
+     });
+     var Kx = Hx(76),
+       rx = Hx(1311),
+       vx = Hx.n(rx),
+       Bx = Hx(64186),
+       ox = Hx(40687),
+       fx = Hx(1700),
+       cx = Hx(37489),
+ ... (51 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L971-L1032` → after: `L728-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L728-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L728-L760) · [Before (L971-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L971-L1032)

```diff
-       } = (0, Ef.B)();
-       return (0, rf.jsxs)("div", {
-         className: "ThumbnailDeleteConfirm",
-         children: [(0, rf.jsx)("div", {
-           className: "ThumbnailDeleteConfirmTitle",
-           children: ef("thumbnail:deleteThumbnail")
-         }), (0, rf.jsxs)("div", {
-           className: "ThumbnailDeleteConfirmImageContainer",
-           children: [null !== tf && (0, rf.jsx)("img", {
-             className: "ThumbnailDeleteConfirmImage",
-             src: tf,
-             alt: If
-           }), (0, rf.jsx)("div", {
-             className: "ThumbnailGridItemLabel",
-             children: If
-           })]
- ... (46 more removed lines; see GitHub link above)
+       } = (0, tx.J)(), [ox, fx] = (0, Kx.useState)(!1), [cx, Tx] = (0, Kx.useState)(!1), px = rx && "open" === (null === xx || void 0 === xx ? void 0 : xx[0]) ? xx[1] : null, hx = rx && "pending" === (null === xx || void 0 === xx ? void 0 : xx[0]);
+       (0, Kx.useEffect)((() => {
+         if (!rx) return;
+         Ex.showAddMap(!0);
+         const xx = setInterval((() => {
+           Ex.showAddMap(!0)
+         }), kx);
+         return () => {
+           clearInterval(xx), Ex.showAddMap(!1)
+         }
+       }), [rx, Ex]), (0, Kx.useEffect)((() => {
+         if (!cx) return;
+         const xx = setTimeout((() => {
+           Tx(!1)
+         }), Fx.c);
+         return () => {
+ ... (17 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1034-L1037` → after: `L762-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L762-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L762-L765) · [Before (L1034-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L1034-L1037)

```diff
-         "thumbnail-substances-content": {
-           policyRows: qf,
-           example: "thumbnail:rejectionSubstancesExample",
-           fix: "thumbnail:rejectionSubstancesFix"
+         pressBack: () => {
+           (0, Xx.i)({
+             id: "map_vote.add_map_back"
+           }), fx(!1)
```

#### 55. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1039-L1042` → after: `L767-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L767-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L767-L793) · [Before (L1039-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L1039-L1042)

```diff
-         "thumbnail-violent-gore-content": {
-           policyRows: qf,
-           example: "thumbnail:rejectionViolenceExample",
-           fix: "thumbnail:rejectionViolenceFix"
+         buy: xx => {
+           const [Kx, rx, ox] = xx;
+           (0, Xx.i)({
+             id: "map_vote.add_map_pick",
+             value: Kx
+           });
+           const cx = function() {
+             var xx, Ex;
+             const Hx = null !== (xx = null === (Ex = yx.premiumCurrencyWalletStore.getState().data) || void 0 === Ex ? void 0 : Ex.balance) && void 0 !== xx ? xx : null,
+               Kx = ex();
+             if (null === Hx || null === Kx) return null;
+             return Hx < Kx ? "short" : "decline"
+           }();
+           (async function(xx, Ex, Hx) {
+             const Kx = Dx(xx);
+             return null === Kx ? null : await (0, qx.j)(Ex, Hx, Kx.price, `inGameItem:${xx}`) ? Kx.price : null
+ ... (11 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1044` → after: `L795-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L795-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L795-L796) · [Before (L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L1044)

```diff
-       };
+       }
+     }
```

#### 57. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1048-L1050` → after: `L800-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L800-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L800-L801) · [Before (L1048-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L1048-L1050)

```diff
-         rejectedThumbnails: tf,
-         isAcknowledging: If,
-         onAcknowledge: bf
+         name: Ex,
+         src: Hx
```

#### 58. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1054` → after: `L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L805) · [Before (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L1054)

```diff
-       } = (0, Ef.B)();
+       } = (0, tx.J)();
```

#### 59. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1056-L1066` → after: `L807-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L807-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L807-L816) · [Before (L1056-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L1056-L1066)

```diff
-         className: "ManageWarningBanner ThumbnailRejectionNotice",
-         children: [(0, rf.jsx)("div", {
-           className: "ThumbnailRejectionNoticeTitle",
-           children: ef("thumbnail:rejectedByModerators")
-         }), tf.map((ff => (0, rf.jsx)(Ff, {
-           rejected: ff
-         }, ff.thumbnail.id))), (0, rf.jsx)(Lf.q, {
-           className: "ThumbnailRejectionNoticeButton",
-           onClick: bf,
-           disabled: If,
-           children: If ? (0, rf.jsx)(af.d, {}) : ef("thumbnail:gotIt")
+         className: "MapAddConfirmCard",
+         children: [(0, Ux.jsx)("img", {
+           alt: "",
+           src: Hx
+         }), (0, Ux.jsx)("div", {
+           className: "MapAddConfirmName",
+           children: Ex
+         }), (0, Ux.jsx)("div", {
+           className: "MapAddConfirmText",
+           children: Kx("mapPick:confirmText")
```

#### 60. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1074-L1077` → after: `L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L823) · [Before (L1074-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L1074-L1077)

```diff
-         rejected: {
-           thumbnail: If,
-           rejection: bf
-         }
+         price: Ex
```

#### 61. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1079-L1118` → after: `L825-L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L825-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L825-L827) · [Before (L1079-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L1079-L1118)

```diff
-       const {
-         t: ef
-       } = (0, Ef.B)(), Lf = null !== (tf = (0, Wf.c)(gf, bf.policyId)) && void 0 !== tf ? tf : gf["custom-game-bad-thumbnail"], nf = new Date(bf.at).toLocaleDateString();
-       return (0, rf.jsxs)("div", {
-         className: "RejectedThumbnail",
-         children: [(0, rf.jsxs)("div", {
-           className: "RejectedThumbnailImage",
-           children: [null !== If.preview && (0, rf.jsx)("img", {
-             src: If.preview,
-             alt: If.name
-           }), null === If.preview && (0, rf.jsx)(sf.b, {
-             name: "image-slash"
-           })]
-         }), (0, rf.jsxs)("div", {
-           className: "RejectedThumbnailDetails",
-           children: [(0, rf.jsx)("div", {
- ... (24 more removed lines; see GitHub link above)
+       return (0, Ux.jsxs)("span", {
+         className: "MapAddPrice",
+         children: [(0, Ux.jsx)(gx.f, {}), Ex]
```
