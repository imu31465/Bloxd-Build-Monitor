# Changed — Bundle Modifications Report (Part 025 / 168)

- **Updated at**: `2026-12-01T10:41 JST`
- **Part**: `25 / 168` (**412** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 024](part-024.md) · [Part 026 →](part-026.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/120.js` (qj933q.ae719458 → 2goem.1258214c · continued)

- **File**: `bundles/bloxd.io/chunks/js/120.js` (3029 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72)

#### 1717. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16524` → after: `L16524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16524) · [Before (L16524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16524)

```diff
-       for (const Ds of Qs.matchAll(new RegExp(`api\\s*\\.\\s*sendMessage\\s*\\(\\s*${(0,YD.e)(fs)}\\s*,\\s*`, "g"))) Ts += `${ss.slice(ws,Ds.index)}api.broadcastMessage(`, ws = Ds.index + Ds[0].length;
+       for (const hx of Hx.matchAll(new RegExp(`api\\s*\\.\\s*sendMessage\\s*\\(\\s*${(0,Eh.d)(Ox)}\\s*,\\s*`, "g"))) rx += `${xx.slice(Kx,hx.index)}api.broadcastMessage(`, Kx = hx.index + hx[0].length;
```

#### 1718. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16533-L16534` → after: `L16533-L16534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16533-L16534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16533-L16534) · [Before (L16533-L16534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16533-L16534)

```diff
-       Ks = null !== (Ts = ss.loopName) && void 0 !== Ts ? Ts : 1 === ws.playerParams.length ? ws.playerParams[0] : null,
-       ls = null !== Ks && new RegExp(`\\bapi\\s*\\.\\s*(?:${pj})\\s*\\(\\s*${(0,YD.e)(Ks)}\\s*[,)]`).test(Ds);
+       cx = null !== (rx = xx.loopName) && void 0 !== rx ? rx : 1 === Kx.playerParams.length ? Kx.playerParams[0] : null,
+       Jx = null !== cx && new RegExp(`\\bapi\\s*\\.\\s*(?:${nW})\\s*\\(\\s*${(0,Eh.d)(cx)}\\s*[,)]`).test(hx);
```

#### 1719. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16542` → after: `L16542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16542) · [Before (L16542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16542)

```diff
-         for (const Ds of gj(ss).matchAll(new RegExp(`!\\s*([A-Za-z_$][\\w$]*)\\s*\\[\\s*${(0,YD.e)(fs)}\\s*\\]`, "g"))) {
+         for (const hx of VW(xx).matchAll(new RegExp(`!\\s*([A-Za-z_$][\\w$]*)\\s*\\[\\s*${(0,Eh.d)(Ox)}\\s*\\]`, "g"))) {
```

#### 1720. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16544` → after: `L16544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16544) · [Before (L16544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16544)

```diff
-             fs = new RegExp(`(?:^|[^\\w$.])${(0,YD.e)(ss)}\\s*\\[[^\\]]*\\]\\s*=(?!=)`).test(Qs);
+             Ox = new RegExp(`(?:^|[^\\w$.])${(0,Eh.d)(xx)}\\s*\\[[^\\]]*\\]\\s*=(?!=)`).test(Hx);
```

#### 1721. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16549` → after: `L16549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16549) · [Before (L16549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16549)

```diff
-       return void(null !== Qs && null !== Fs && null !== Fs.cond && (ss.code = [`if (${Fs.cond}) {`, `${Ij}${Qs}[${Ks}] = true${vs}`, ...Fs.body.map(fC), "}"].join("\n"), ss.flagNames = [Qs]))
+       return void(null !== Hx && null !== tx && null !== tx.cond && (xx.code = [`if (${tx.cond}) {`, `${sW}${Hx}[${cx}] = true${Sx}`, ...tx.body.map(HY), "}"].join("\n"), xx.flagNames = [Hx]))
```

#### 1722. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16554-L16555` → after: `L16554-L16555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16554-L16555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16554-L16555) · [Before (L16554-L16555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16554-L16555)

```diff
-           const ws = new Set(null !== (fs = Qs.declaredNames) && void 0 !== fs ? fs : []);
-           return null !== (Ts = Ej.find((Qs => !ws.has(Qs) && 0 === bj(ss, Qs).length))) && void 0 !== Ts ? Ts : Ej[Ej.length - 1]
+           const Kx = new Set(null !== (Ox = Hx.declaredNames) && void 0 !== Ox ? Ox : []);
+           return null !== (rx = UW.find((Hx => !Kx.has(Hx) && 0 === wW(xx, Hx).length))) && void 0 !== rx ? rx : UW[UW.length - 1]
```

#### 1723. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16557-L16559` → after: `L16557-L16559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16557-L16559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16557-L16559) · [Before (L16557-L16559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16557-L16559)

```diff
-         Ts = `!${Qs}.has(${Ks})`,
-         ls = null === Fs.cond ? Ts : `${function(ss){return/\|\||\?(?!\.)/.test(gj(ss))?`(${ss})`:ss}(Fs.cond)} && ${Ts}`;
-       return ss.code = [`if (${ls}) {`, `${Ij}${Qs}.add(${Ks})${vs}`, ...Fs.body.map(fC), "}"].join("\n"), void(ss.once = {
+         rx = `!${Hx}.has(${cx})`,
+         Jx = null === tx.cond ? rx : `${function(xx){return/\|\||\?(?!\.)/.test(VW(xx))?`(${xx})`:xx}(tx.cond)} && ${rx}`;
+       return xx.code = [`if (${Jx}) {`, `${sW}${Hx}.add(${cx})${Sx}`, ...tx.body.map(HY), "}"].join("\n"), void(xx.once = {
```

#### 1724. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16561` → after: `L16561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16561) · [Before (L16561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16561)

```diff
-         line: `const ${Qs} = new Set()`,
+         line: `const ${Hx} = new Set()`,
```

#### 1725. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16567` → after: `L16567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16567) · [Before (L16567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16567)

```diff
-   }(ws, Qs, fs), null !== ws.loopName && (ws.code = [`for (const ${ws.loopName} of api.getPlayerIds()) {`, ...Pj(ws.code).map(fC), "}"].join("\n"))), ws
+   }(Kx, Hx, Ox), null !== Kx.loopName && (Kx.code = [`for (const ${Kx.loopName} of api.getPlayerIds()) {`, ...CW(Kx.code).map(HY), "}"].join("\n"))), Kx
```

#### 1726. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16578-L16579` → after: `L16578-L16579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16578-L16579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16578-L16579) · [Before (L16578-L16579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16578-L16579)

```diff
-   FC = (ss, Qs) => `(?<${ss}>${KC})\\s*\\[\\s*(?<${Qs}>${KC})\\s*\\]`,
-   vC = new RegExp(`^\\s*api\\s*\\.\\s*(?<call>sendMessage|sendFlyingMiddleMessage)\\s*\\(\\s*(?<id>${KC})\\s*,\\s*(?<open>\\[\\s*)?(?<quote>["'])(?<text>(?:(?!\\k<quote>)[^\\\\\\n])*)\\k<quote>(?<close>\\s*\\])?(?<rest>\\s*,[^;\\n]*)?\\)\\s*(?<semi>;?)\\s*$`),
+   JY = (xx, Hx) => `(?<${xx}>${hY})\\s*\\[\\s*(?<${Hx}>${hY})\\s*\\]`,
+   tY = new RegExp(`^\\s*api\\s*\\.\\s*(?<call>sendMessage|sendFlyingMiddleMessage)\\s*\\(\\s*(?<id>${hY})\\s*,\\s*(?<open>\\[\\s*)?(?<quote>["'])(?<text>(?:(?!\\k<quote>)[^\\\\\\n])*)\\k<quote>(?<close>\\s*\\])?(?<rest>\\s*,[^;\\n]*)?\\)\\s*(?<semi>;?)\\s*$`),
```

#### 1727. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16583-L16584` → after: `L16583-L16584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16583-L16584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16583-L16584) · [Before (L16583-L16584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16583-L16584)

```diff
-   BC = new RegExp(`^\\s*(?:var|let|const)\\s+(${KC})\\s*=\\s*(api|Date)\\.now\\(\\)\\s*-\\s*(${KC})\\s*;?\\s*$`),
-   OC = new RegExp(`^\\s*(?:var|let|const)\\s+(${KC})\\s*=\\s*(api|Date)\\.now\\(\\)\\s*;?\\s*$`),
+   iY = new RegExp(`^\\s*(?:var|let|const)\\s+(${hY})\\s*=\\s*(api|Date)\\.now\\(\\)\\s*-\\s*(${hY})\\s*;?\\s*$`),
+   XY = new RegExp(`^\\s*(?:var|let|const)\\s+(${hY})\\s*=\\s*(api|Date)\\.now\\(\\)\\s*;?\\s*$`),
```

#### 1728. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16597-L16599` → after: `L16597-L16599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16597-L16599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16597-L16599) · [Before (L16597-L16599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16597-L16599)

```diff
-   nC = new RegExp(`^\\s*(?:if\\s*\\(\\s*!\\s*${FC("checked","checkedId")}\\s*\\)\\s*)?${FC("table","id")}\\s*=\\s*${lC}\\s*(?:;|\\n)\\s*`),
-   NC = new RegExp(`^(?<now>${lC})\\s*-\\s*(?:${FC("table","id")}|\\(\\s*${FC("orTable","orId")}\\s*\\|\\|\\s*0\\s*\\))\\s*(?<op>>=?)\\s*(?<ms>\\d+)$`),
-   cC = new RegExp(`^!\\s*${FC("table","id")}$`),
+   fY = new RegExp(`^\\s*(?:if\\s*\\(\\s*!\\s*${JY("checked","checkedId")}\\s*\\)\\s*)?${JY("table","id")}\\s*=\\s*${cY}\\s*(?:;|\\n)\\s*`),
+   TY = new RegExp(`^(?<now>${cY})\\s*-\\s*(?:${JY("table","id")}|\\(\\s*${JY("orTable","orId")}\\s*\\|\\|\\s*0\\s*\\))\\s*(?<op>>=?)\\s*(?<ms>\\d+)$`),
+   aY = new RegExp(`^!\\s*${JY("table","id")}$`),
```

#### 1729. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16614` → after: `L16614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16614) · [Before (L16614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16614)

```diff
-   return null !== (Ts = ss.find((ss => !ws.has(ss) && 0 === (0, gD.f)(Qs, new RegExp(`${ss}(?![\\w$])`), gD.n).length))) && void 0 !== Ts ? Ts : null
+   return null !== (rx = xx.find((xx => !Kx.has(xx) && 0 === (0, Rh.g)(Hx, new RegExp(`${xx}(?![\\w$])`), Rh.m).length))) && void 0 !== rx ? rx : null
```

#### 1730. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16624` → after: `L16624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16624) · [Before (L16624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16624)

```diff
-     for (const Ks of [...ss.callbacks, ...null !== (Ts = ss.functions) && void 0 !== Ts ? Ts : []]) {
+     for (const cx of [...xx.callbacks, ...null !== (rx = xx.functions) && void 0 !== rx ? rx : []]) {
```

#### 1731. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16626` → after: `L16626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16626) · [Before (L16626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16626)

```diff
-       for (const ss of null !== (ws = null === (Ds = Ks.body) || void 0 === Ds ? void 0 : Ds.next) && void 0 !== ws ? ws : []) {
+       for (const xx of null !== (Kx = null === (hx = cx.body) || void 0 === hx ? void 0 : hx.next) && void 0 !== Kx ? Kx : []) {
```

#### 1732. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16642-L16643` → after: `L16642-L16643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16642-L16643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16642-L16643) · [Before (L16642-L16643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16642-L16643)

```diff
-   for (const [Ds, Ks] of fs)(0, gD.f)(ss, new RegExp(`${Ds}(?![\\w$])`), gD.n).length > 0 && ws.push(Ks);
-   for (const Ds of (0, gD.f)(ss, new RegExp(`(api|Date)\\.now\\(\\)\\s*-\\s*(${KC})(?![\\w$.[(])`, "g"), gD.n)) ws.push({
+   for (const [hx, cx] of Ox)(0, Rh.g)(xx, new RegExp(`${hx}(?![\\w$])`), Rh.m).length > 0 && Kx.push(cx);
+   for (const hx of (0, Rh.g)(xx, new RegExp(`(api|Date)\\.now\\(\\)\\s*-\\s*(${hY})(?![\\w$.[(])`, "g"), Rh.m)) Kx.push({
```

#### 1733. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16648` → after: `L16648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16648) · [Before (L16648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16648)

```diff
-     for (const Qs of (0, gD.f)(ss, new RegExp(`${Ds}\\s*-\\s*(${KC})(?![\\w$.[(])`, "g"), gD.n)) ws.push({
+     for (const Hx of (0, Rh.g)(xx, new RegExp(`${hx}\\s*-\\s*(${hY})(?![\\w$.[(])`, "g"), Rh.m)) Kx.push({
```

#### 1734. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16657` → after: `L16657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16657) · [Before (L16657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16657)

```diff
-     return `${fs} ${Qs}`
+     return `${Ox} ${Hx}`
```

#### 1735. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16673` → after: `L16673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16673) · [Before (L16673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16673)

```diff
-     rest: as,
+     rest: ix,
```

#### 1736. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16696` → after: `L16696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16696) · [Before (L16696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16696)

```diff
-   } = es[0], hs = Us.slice(0, As.index), Zs = ["" === hs ? null : `${vs}${hs}${vs}`, ns, `${vs}${Us.slice(As.index+As[1].length)}${vs}`].filter((ss => null !== ss)).join(" + ");
+   } = fx[0], Fx = Dx.slice(0, jx.index), ux = ["" === Fx ? null : `${Sx}${Fx}${Sx}`, Tx, `${Sx}${Dx.slice(jx.index+jx[1].length)}${Sx}`].filter((xx => null !== xx)).join(" + ");
```

#### 1737. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16698` → after: `L16698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16698) · [Before (L16698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16698)

```diff
-     code: [`for (const ${ls} of api.getPlayerIds()) {`, `${wC}const ${ns} = Math.ceil((${Gs} - (${ks}.now() - ${Cs})) / ${Ms})${Bs}`, `${wC}if (${ns} > 0 && ${Ns}[${ls}] !== ${ns}) {`, `${wC}${wC}${Ns}[${ls}] = ${ns}${Bs}`, `${wC}${wC}api.${Ks}(${ls}, ${void 0===Fs?Zs:`[${Zs}]`}$ … [truncated]
+     code: [`for (const ${Jx} of api.getPlayerIds()) {`, `${rY}const ${Tx} = Math.ceil((${zx} - (${Yx}.now() - ${Wx})) / ${Nx})${Xx}`, `${rY}if (${Tx} > 0 && ${ax}[${Jx}] !== ${Tx}) {`, `${rY}${rY}${ax}[${Jx}] = ${Tx}${Xx}`, `${rY}${rY}api.${cx}(${Jx}, ${void 0===tx?ux:`[${ux}]`}$ … [truncated]
```

#### 1738. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16713` → after: `L16713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16713) · [Before (L16713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16713)

```diff
-   const Fs = null === Ks ? ss : ss.slice(Ks[0].length),
+   const tx = null === cx ? xx : xx.slice(cx[0].length),
```

#### 1739. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16722-L16723` → after: `L16722-L16723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16722-L16723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16722-L16723) · [Before (L16722-L16723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16722-L16723)

```diff
-         table: null !== (fs = ws.table) && void 0 !== fs ? fs : ws.orTable,
-         id: null !== (Ts = ws.id) && void 0 !== Ts ? Ts : ws.orId,
+         table: null !== (Ox = Kx.table) && void 0 !== Ox ? Ox : Kx.orTable,
+         id: null !== (rx = Kx.id) && void 0 !== rx ? rx : Kx.orId,
```

#### 1740. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16728` → after: `L16728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16728) · [Before (L16728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16728)

```diff
-     as = Us.flatMap((ss => {
+     ix = Dx.flatMap((xx => {
```

#### 1741. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16736` → after: `L16736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16736) · [Before (L16736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16736)

```diff
-   if (1 !== Hs.length || Hs.length + as.length !== Us.length || as.length > 1) return null;
+   if (1 !== ox.length || ox.length + ix.length !== Dx.length || ix.length > 1) return null;
```

#### 1742. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16743` → after: `L16743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16743) · [Before (L16743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16743)

```diff
-   } = Hs[0], es = as[0], ns = (void 0 === ls || ls.table === Os && ls.id === As) && (void 0 === es || es.id === As), Ns = fs.declaredNames.includes(Os) || fs.callbacks.some((ss => {
+   } = ox[0], fx = ix[0], Tx = (void 0 === Jx || Jx.table === Ix && Jx.id === jx) && (void 0 === fx || fx.id === jx), ax = Ox.declaredNames.includes(Ix) || Ox.callbacks.some((xx => {
```

#### 1743. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16754` → after: `L16754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16754) · [Before (L16754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16754)

```diff
-     return "tick" === Qs && (null !== fs && void 0 !== fs ? fs : []).includes(As)
+     return "tick" === Hx && (null !== Ox && void 0 !== Ox ? Ox : []).includes(jx)
```

#### 1744. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16757` → after: `L16757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16757) · [Before (L16757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16757)

```diff
-   const Gs = null !== (Ts = null === es || void 0 === es ? void 0 : es.table) && void 0 !== Ts ? Ts : hC(eC, ss, fs);
+   const zx = null !== (rx = null === fx || void 0 === fx ? void 0 : fx.table) && void 0 !== rx ? rx : FY(AY, xx, Ox);
```

#### 1745. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16759` → after: `L16759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16759) · [Before (L16759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16759)

```diff
-   const Cs = new RegExp(`^${Gs.replace(/\$/g,"\\$")}\\s*\\[\\s*${As.replace(/\$/g,"\\$")}\\s*\\]\\s*=\\s*true$`),
+   const Wx = new RegExp(`^${zx.replace(/\$/g,"\\$")}\\s*\\[\\s*${jx.replace(/\$/g,"\\$")}\\s*\\]\\s*=\\s*true$`),
```

#### 1746. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16771` → after: `L16771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16771) · [Before (L16771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16771)

```diff
-     hs = new RegExp(`^api\\s*\\.\\s*\\w+\\s*\\(\\s*${As.replace(/\$/g,"\\$")}\\s*[,)][\\s\\S]*\\)$`),
+     Fx = new RegExp(`^api\\s*\\.\\s*\\w+\\s*\\(\\s*${jx.replace(/\$/g,"\\$")}\\s*[,)][\\s\\S]*\\)$`),
```

#### 1747. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16780-L16781` → after: `L16780-L16781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16780-L16781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16780-L16781) · [Before (L16780-L16781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16780-L16781)

```diff
-           return (null !== Qs && void 0 !== Qs ? Qs : []).flatMap((ss => null === ss ? [] : [ss]))
-         })), ...[...fs.callbacks, ...null !== (Ts = fs.functions) && void 0 !== Ts ? Ts : []].flatMap((ss => {
+           return (null !== Hx && void 0 !== Hx ? Hx : []).flatMap((xx => null === xx ? [] : [xx]))
+         })), ...[...Ox.callbacks, ...null !== (rx = Ox.functions) && void 0 !== rx ? rx : []].flatMap((xx => {
```

#### 1748. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16786` → after: `L16786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16786) · [Before (L16786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16786)

```diff
-           return null !== (Qs = null === fs || void 0 === fs ? void 0 : fs.locals) && void 0 !== Qs ? Qs : []
+           return null !== (Hx = null === Ox || void 0 === Ox ? void 0 : Ox.locals) && void 0 !== Hx ? Hx : []
```

#### 1749. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16794` → after: `L16794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16794) · [Before (L16794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16794)

```diff
-       return (0, gD.f)(gj(ss), /[A-Za-z_$][\w$]*(?![\w$])(?!\s*:)/g, gD.n).every((ss => {
+       return (0, Rh.g)(VW(xx), /[A-Za-z_$][\w$]*(?![\w$])(?!\s*:)/g, Rh.m).every((xx => {
```

#### 1750. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16801` → after: `L16801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16801) · [Before (L16801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16801)

```diff
-     code: [`for (const ${As} of api.getPlayerIds()) {`, `${wC}if (${Os}[${As}] === undefined) ${Os}[${As}] = ${Bs}${ds}`, `${wC}if (!${Gs}[${As}] && ${Bs} - ${Os}[${As}] ${Ms} ${ys}) {`, `${wC}${wC}${Gs}[${As}] = true${ds}`, ...Zs.map((ss => `${wC}${wC}${ss}${ds}`)), `${wC}}`, "} … [truncated]
+     code: [`for (const ${jx} of api.getPlayerIds()) {`, `${rY}if (${Ix}[${jx}] === undefined) ${Ix}[${jx}] = ${Xx}${Gx}`, `${rY}if (!${zx}[${jx}] && ${Xx} - ${Ix}[${jx}] ${Nx} ${Ax}) {`, `${rY}${rY}${zx}[${jx}] = true${Gx}`, ...ux.map((xx => `${rY}${rY}${xx}${Gx}`)), `${rY}}`, "} … [truncated]
```

#### 1751. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16809` → after: `L16809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16809) · [Before (L16809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16809)

```diff
-   return null === ss || null === Qs || null === fs || void 0 === fs || void 0 === fs.declaredNames || ss.length > YD.v || /\/\/|\/\*/.test(ss.replace(/"[^"\n]*"|'[^'\n]*'|`[^`\n]*`/g, '""')) || !by(ss).isBalanced ? null : null !== (Ts = LC(ss, Qs, fs)) && void 0 !== Ts ? Ts : tC( … [truncated]
+   return null === xx || null === Hx || null === Ox || void 0 === Ox || void 0 === Ox.declaredNames || xx.length > Eh.t || /\/\/|\/\*/.test(xx.replace(/"[^"\n]*"|'[^'\n]*'|`[^`\n]*`/g, '""')) || !BA(xx).isBalanced ? null : null !== (rx = dY(xx, Hx, Ox)) && void 0 !== rx ? rx : bY( … [truncated]
```

#### 1752. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16817` → after: `L16817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16817) · [Before (L16817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16817)

```diff
-       return `step:${ss.from}>${ss.to}`;
+       return `step:${xx.from}>${xx.to}`;
```

#### 1753. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16819` → after: `L16819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16819) · [Before (L16819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16819)

```diff
-       return `deaths:${ss.category}:${null!==(Qs=ss.death)&&void 0!==Qs?Qs:""}:${ss.square.x},${ss.square.z}`;
+       return `deaths:${xx.category}:${null!==(Hx=xx.death)&&void 0!==Hx?Hx:""}:${xx.square.x},${xx.square.z}`;
```

#### 1754. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16821` → after: `L16821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16821) · [Before (L16821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16821)

```diff
-       return `place:${ss.category}:${ss.square.x},${ss.square.z}`;
+       return `place:${xx.category}:${xx.square.x},${xx.square.z}`;
```

#### 1755. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16825` → after: `L16825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16825) · [Before (L16825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16825)

```diff
-       return `ladder:${ss.eventType}`;
+       return `ladder:${xx.eventType}`;
```

#### 1756. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16836-L16837` → after: `L16836-L16837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16836-L16837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16836-L16837) · [Before (L16836-L16837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16836-L16837)

```diff
-       } = ss, Ts = ` ${Qs.toLowerCase().replace(/(\d)\.(?=\d)/g,"$1d").replace(/[^a-z0-9]+/g," ")} `;
-       return [`minute ${fs}`, `${fs} minute`, `${fs} minutes`, `${fs} min`, ...1 === fs ? ["first minute"] : []].some((ss => Ts.includes(` ${ss} `)))
+       } = xx, rx = ` ${Hx.toLowerCase().replace(/(\d)\.(?=\d)/g,"$1d").replace(/[^a-z0-9]+/g," ")} `;
+       return [`minute ${Ox}`, `${Ox} minute`, `${Ox} minutes`, `${Ox} min`, ...1 === Ox ? ["first minute"] : []].some((xx => rx.includes(` ${xx} `)))
```

#### 1757. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16857` → after: `L16857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16857) · [Before (L16857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16857)

```diff
- const mC = (0, YD.A)((() => fs.e(101).then((() => fs(5888))).then((ss => function(ss) {
+ const pY = (0, Eh.A)((() => Ox.e(101).then((() => Ox(5919))).then((xx => function(xx) {
```

#### 1758. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16891` → after: `L16891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16891) · [Before (L16891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16891)

```diff
-   for (const [, Ts] of(0, gD.f)(IB(ss), iC, gD.n)) Qs.has(Ts) || JB.includes(Ts) || fs.includes(Ts) || fs.push(Ts);
+   for (const [, rx] of(0, Rh.g)(nX(xx), EY, Rh.m)) Hx.has(rx) || QX.includes(rx) || Ox.includes(rx) || Ox.push(rx);
```

#### 1759. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16896-L16897` → after: `L16896-L16897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16896-L16897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16896-L16897) · [Before (L16896-L16897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16896-L16897)

```diff
-   for (const [, fs] of(0, gD.f)(ss, iC, gD.n))
-     if (!Qs.has(`api.${fs}`)) return !0;
+   for (const [, Ox] of(0, Rh.g)(xx, EY, Rh.m))
+     if (!Hx.has(`api.${Ox}`)) return !0;
```

#### 1760. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16905` → after: `L16905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16905) · [Before (L16905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16905)

```diff
-   return /^-?\d+$/.test(fs) ? `${ss.slice(0,Qs)} ${fs}` : /\d/.test(fs) ? fs : ss
+   return /^-?\d+$/.test(Ox) ? `${xx.slice(0,Hx)} ${Ox}` : /\d/.test(Ox) ? Ox : xx
```

#### 1761. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16921` → after: `L16921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16921) · [Before (L16921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16921)

```diff
-   for (const Ds of (0, gD.f)(ss, YC, (0, gD.l)("\\w.,"))) {
+   for (const hx of (0, Rh.g)(xx, LY, (0, Rh.l)("\\w.,"))) {
```

#### 1762. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16929` → after: `L16929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16929) · [Before (L16929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16929)

```diff
-       if ((null !== (Ts = null === fs || void 0 === fs ? void 0 : fs.shares.get(Ks)) && void 0 !== Ts ? Ts : []).some((ss => {
+       if ((null !== (rx = null === Ox || void 0 === Ox ? void 0 : Ox.shares.get(cx)) && void 0 !== rx ? rx : []).some((xx => {
```

#### 1763. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16950` → after: `L16950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16950) · [Before (L16950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16950)

```diff
-     return (0, gD.f)(fs, new RegExp(`${(0,YD.i)(Qs.toLowerCase())}(?![\\w])`), (0, gD.l)("\\w")).length > 0 || void 0 !== ws && void 0 !== Kk(ss, ws)
+     return (0, Rh.g)(Ox, new RegExp(`${(0,Eh.h)(Hx.toLowerCase())}(?![\\w])`), (0, Rh.l)("\\w")).length > 0 || void 0 !== Kx && void 0 !== hF(xx, Kx)
```

#### 1764. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16957` → after: `L16957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16957) · [Before (L16957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16957)

```diff
-   for (const fs of ss.matchAll(new RegExp(`\\b([A-Za-z][\\w-]*)\\s+${Qs}(?![\\w]|[.,]\\d)`, "g")))
+   for (const Ox of xx.matchAll(new RegExp(`\\b([A-Za-z][\\w-]*)\\s+${Hx}(?![\\w]|[.,]\\d)`, "g")))
```

#### 1765. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16973` → after: `L16973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16973) · [Before (L16973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16973)

```diff
-       return `don't reach ${Qs}`;
+       return `don't reach ${Hx}`;
```

#### 1766. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16975` → after: `L16975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16975) · [Before (L16975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16975)

```diff
-       return `doesn't reach ${Qs}`;
+       return `doesn't reach ${Hx}`;
```

#### 1767. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16977` → after: `L16977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16977) · [Before (L16977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16977)

```diff
-       return `didn't reach ${Qs}`;
+       return `didn't reach ${Hx}`;
```

#### 1768. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16979` → after: `L16979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L16979) · [Before (L16979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L16979)

```diff
-       return `not reaching ${Qs}`
+       return `not reaching ${Hx}`
```

#### 1769. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17002` → after: `L17002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17002) · [Before (L17002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17002)

```diff
-     if (void 0 !== Qs && !/^(?:of|in|at|to|and|the|from|reach|reached|past)$/i.test(Qs)) return `${Qs} ${Ds}`
+     if (void 0 !== Hx && !/^(?:of|in|at|to|and|the|from|reach|reached|past)$/i.test(Hx)) return `${Hx} ${hx}`
```

#### 1770. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17024` → after: `L17024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17024) · [Before (L17024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17024)

```diff
-   const ls = ss.split("\n").map((ss => IU.test(ss) ? (Ks = !Ks, ss) : Ks || /^\s*#/.test(ss) ? ss : function(ss, Qs, fs, Ts, ws) {
+   const Jx = xx.split("\n").map((xx => MD.test(xx) ? (cx = !cx, xx) : cx || /^\s*#/.test(xx) ? xx : function(xx, Hx, Ox, rx, Kx) {
```

#### 1771. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17036-L17038` → after: `L17036-L17038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17036-L17038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17036-L17038) · [Before (L17036-L17038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17036-L17038)

```diff
-         as = PC(ss, vs);
-       if (Hs || !XC.test(as) || bC.test(as) || WC.test(as)) continue;
-       if (/^f[ae]ll/i.test(Fs[2]) && fk.test(as)) continue;
+         ix = CY(xx, Sx);
+       if (ox || !ZY.test(ix) || wY.test(ix) || BY.test(ix)) continue;
+       if (/^f[ae]ll/i.test(tx[2]) && HF.test(ix)) continue;
```

#### 1772. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17044` → after: `L17044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17044) · [Before (L17044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17044)

```diff
-         ys = oC(as, Qs, fs);
+         Ax = kY(ix, Hx, Ox);
```

#### 1773. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17054` → after: `L17054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17054) · [Before (L17054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17054)

```diff
-     markdown: 0 === Ds.length ? ss : ls.join("\n"),
+     markdown: 0 === hx.length ? xx : Jx.join("\n"),
```

#### 1774. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17076` → after: `L17076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17076) · [Before (L17076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17076)

```diff
-   return `(?:${ss.split("|").map((ss=>`[${ss[0].toUpperCase()}${ss[0]}]${ss.slice(1)}`)).join("|")})`
+   return `(?:${xx.split("|").map((xx=>`[${xx[0].toUpperCase()}${xx[0]}]${xx.slice(1)}`)).join("|")})`
```

#### 1775. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17081` → after: `L17081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17081) · [Before (L17081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17081)

```diff
-   Nk = `${nk}(?:\\s+(?:${nk}|\\d{1,3}))*`,
+   TF = `${fF}(?:\\s+(?:${fF}|\\d{1,3}))*`,
```

#### 1776. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17086-L17088` → after: `L17086-L17088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17086-L17088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17086-L17088) · [Before (L17086-L17088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17086-L17088)

```diff
-   kk = new RegExp(`\\b${yk}\\s+${ek}the\\s+((?:(?:${Ck})\\s+){1,3}(?:[a-z]+\\s+)?(?:${ck}))\\b`, "gi"),
-   hk = new RegExp(`\\b${yk}\\s+${ek}(?:(the|a|an)\\s+)?(${Nk}(?:\\s+(?:${ck}))?)(?![\\w'\u2019-])`, "g"),
-   Zk = new RegExp(`\\b${Mk("signs?|arrows?|markers?|paths?|trails?")}\\b[^.!?\\n]{0,40}?\\b(?:pointing|leading|that\\s+points|that\\s+leads|showing\\s+the\\s+way)\\s+(?:players\\s+)?(?:to|towards?|at)\\s+(?:(the|a|an)\\s+)?(${Nk}(?:\\s+(?:${ck}))?|(?:(?:${Ck})\\s+){1,3}(?:[a-z]+\ … [truncated]
+   YF = new RegExp(`\\b${NF}\\s+${AF}the\\s+((?:(?:${WF})\\s+){1,3}(?:[a-z]+\\s+)?(?:${aF}))\\b`, "gi"),
+   FF = new RegExp(`\\b${NF}\\s+${AF}(?:(the|a|an)\\s+)?(${TF}(?:\\s+(?:${aF}))?)(?![\\w'\u2019-])`, "g"),
+   uF = new RegExp(`\\b${jF("signs?|arrows?|markers?|paths?|trails?")}\\b[^.!?\\n]{0,40}?\\b(?:pointing|leading|that\\s+points|that\\s+leads|showing\\s+the\\s+way)\\s+(?:players\\s+)?(?:to|towards?|at)\\s+(?:(the|a|an)\\s+)?(${TF}(?:\\s+(?:${aF}))?|(?:(?:${WF})\\s+){1,3}(?:[a-z]+\ … [truncated]
```

#### 1777. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17100` → after: `L17100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17100) · [Before (L17100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17100)

```diff
-   return (null !== (Qs = null === (fs = /^name:\s*(?:<[^>\n]*>)?([^<\n]+)/m.exec(ss)) || void 0 === fs ? void 0 : fs[1]) && void 0 !== Qs ? Qs : "").trim()
+   return (null !== (Hx = null === (Ox = /^name:\s*(?:<[^>\n]*>)?([^<\n]+)/m.exec(xx)) || void 0 === Ox ? void 0 : Ox[1]) && void 0 !== Hx ? Hx : "").trim()
```

#### 1778. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17111-L17112` → after: `L17111-L17112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17111-L17112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17111-L17112) · [Before (L17111-L17112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17111-L17112)

```diff
-       return `${Qs} ${fs}`
-     })), ...(null !== (fs = Qs.calls) && void 0 !== fs ? fs : []).flatMap((ss => {
+       return `${Hx} ${Ox}`
+     })), ...(null !== (Ox = Hx.calls) && void 0 !== Ox ? Ox : []).flatMap((xx => {
```

#### 1779. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17117` → after: `L17117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17117) · [Before (L17117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17117)

```diff
-     })), ...(null !== (Ts = Qs.messages) && void 0 !== Ts ? Ts : []).map((ss => {
+     })), ...(null !== (rx = Hx.messages) && void 0 !== rx ? rx : []).map((xx => {
```

#### 1780. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17128-L17129` → after: `L17128-L17129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17128-L17129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17128-L17129) · [Before (L17128-L17129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17128-L17129)

```diff
-       return [Qs, ...fs, null !== Ts && void 0 !== Ts ? Ts : ""]
-     })), ...(null !== (ws = Qs.functions) && void 0 !== ws ? ws : []).map((ss => {
+       return [Hx, ...Ox, null !== rx && void 0 !== rx ? rx : ""]
+     })), ...(null !== (Kx = Hx.functions) && void 0 !== Kx ? Kx : []).map((xx => {
```

#### 1781. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17138` → after: `L17138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17138) · [Before (L17138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17138)

```diff
-     text: `${ss.gameText}\n${Ks.toLowerCase()}${ls===Ks?"":`\n${ls.toLowerCase()}`}`.replace(/([a-z\d])[\u2019'](?=[a-z])/g, "$1"),
+     text: `${xx.gameText}\n${cx.toLowerCase()}${Jx===cx?"":`\n${Jx.toLowerCase()}`}`.replace(/([a-z\d])[\u2019'](?=[a-z])/g, "$1"),
```

#### 1782. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17144` → after: `L17144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17144) · [Before (L17144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17144)

```diff
-   return ss.toLowerCase().replace(/[\u2019']/g, "").split(/[^a-z\d]+/).filter((ss => "" !== ss)).map((ss => ss.length > 4 && ss.endsWith("ies") ? `${ss.slice(0,-3)}y` : ss.length > 3 && /[^s]s$/.test(ss) ? ss.slice(0, -1) : ss))
+   return xx.toLowerCase().replace(/[\u2019']/g, "").split(/[^a-z\d]+/).filter((xx => "" !== xx)).map((xx => xx.length > 4 && xx.endsWith("ies") ? `${xx.slice(0,-3)}y` : xx.length > 3 && /[^s]s$/.test(xx) ? xx.slice(0, -1) : xx))
```

#### 1783. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17148-L17149` → after: `L17148-L17149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17148-L17149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17148-L17149) · [Before (L17148-L17149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17148-L17149)

```diff
-   const fs = Qs.map((ss => ss.length > 2 && /[^aeiou]y$/.test(ss) ? `${(0,YD.i)(ss.slice(0,-1))}(?:y|ies|ie)` : /(?:x|ch|sh|ss|z)e$/.test(ss) ? `${(0,YD.i)(ss.slice(0,-1))}(?:e?s|e)?` : `${(0,YD.i)(ss)}(?:e?s)?`)).join("[\\s_-]*");
-   return (0, gD.f)(ss, new RegExp(`${fs}(?![a-z\\d])`), (0, gD.l)("a-z\\d")).length > 0
+   const Ox = Hx.map((xx => xx.length > 2 && /[^aeiou]y$/.test(xx) ? `${(0,Eh.h)(xx.slice(0,-1))}(?:y|ies|ie)` : /(?:x|ch|sh|ss|z)e$/.test(xx) ? `${(0,Eh.h)(xx.slice(0,-1))}(?:e?s|e)?` : `${(0,Eh.h)(xx)}(?:e?s)?`)).join("[\\s_-]*");
+   return (0, Rh.g)(xx, new RegExp(`${Ox}(?![a-z\\d])`), (0, Rh.l)("a-z\\d")).length > 0
```

#### 1784. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17158` → after: `L17158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17158) · [Before (L17158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17158)

```diff
-     Ds = new RegExp(`^(?:${ck})$`).test(ws) && fs.length > 1 ? fs.slice(0, -1) : fs,
+     hx = new RegExp(`^(?:${aF})$`).test(Kx) && Ox.length > 1 ? Ox.slice(0, -1) : Ox,
```

#### 1785. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17182` → after: `L17182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17182) · [Before (L17182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17182)

```diff
-   if ((null !== (fs = ss.match(/[A-Za-z][\w'-]*/g)) && void 0 !== fs ? fs : []).length >= 3 && ! function(ss) {
+   if ((null !== (Ox = xx.match(/[A-Za-z][\w'-]*/g)) && void 0 !== Ox ? Ox : []).length >= 3 && ! function(xx) {
```

#### 1786. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17184` → after: `L17184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17184) · [Before (L17184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17184)

```diff
-       const fs = null !== (Qs = ss.replace(rk, " ").match(/[A-Za-z][\w'-]*/g)) && void 0 !== Qs ? Qs : [],
+       const Ox = null !== (Hx = xx.replace(QF, " ").match(/[A-Za-z][\w'-]*/g)) && void 0 !== Hx ? Hx : [],
```

#### 1787. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17191` → after: `L17191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17191) · [Before (L17191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17191)

```diff
-       if ((!/^[A-Z]/.test(Ks[0]) || uk.test(ss.slice(0, Ks.index))) && Ek(Qs)) ws(Qs, Ks.index + Ks[0].length - Qs.length, null !== (Ds = Ks[1]) && void 0 !== Ds ? Ds : null)
+       if ((!/^[A-Z]/.test(cx[0]) || mF.test(xx.slice(0, cx.index))) && UF(Hx)) Kx(Hx, cx.index + cx[0].length - Hx.length, null !== (hx = cx[1]) && void 0 !== hx ? hx : null)
```

#### 1788. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17198` → after: `L17198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17198) · [Before (L17198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17198)

```diff
-   const fs = null !== (Qs = mk(ss).pop()) && void 0 !== Qs ? Qs : "";
+   const Ox = null !== (Hx = pF(xx).pop()) && void 0 !== Hx ? Hx : "";
```

#### 1789. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17207` → after: `L17207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17207) · [Before (L17207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17207)

```diff
-       fs.push(null !== (Ts = null !== (ws = Qs[1]) && void 0 !== ws ? ws : Qs[2]) && void 0 !== Ts ? Ts : Qs[3])
+       Ox.push(null !== (rx = null !== (Kx = Hx[1]) && void 0 !== Kx ? Kx : Hx[2]) && void 0 !== rx ? rx : Hx[3])
```

#### 1790. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17213` → after: `L17213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17213) · [Before (L17213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17213)

```diff
-     fs.push(null !== (Ds = Ks[1]) && void 0 !== Ds ? Ds : Ks[2])
+     Ox.push(null !== (hx = cx[1]) && void 0 !== hx ? hx : cx[2])
```

#### 1791. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17245` → after: `L17245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17245) · [Before (L17245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17245)

```diff
-   const fs = null !== (Qs = mk(ss).pop()) && void 0 !== Qs ? Qs : "";
+   const Ox = null !== (Hx = pF(xx).pop()) && void 0 !== Hx ? Hx : "";
```

#### 1792. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17261-L17264` → after: `L17261-L17264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17261-L17264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17261-L17264) · [Before (L17261-L17264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17261-L17264)

```diff
-     as = null === (Ts = null === Us ? null !== (ws = null === Hs || void 0 === Hs ? void 0 : Hs[2]) && void 0 !== ws ? ws : null === Hs || void 0 === Hs ? void 0 : Hs[3] : null !== (Ds = null !== (Ks = Us[1]) && void 0 !== Ks ? Ks : Us[2]) && void 0 !== Ds ? Ds : Us[3]) || void 0 … [truncated]
-     Bs = (null !== (ls = null !== (Fs = null === Us || void 0 === Us ? void 0 : Us[4]) && void 0 !== Fs ? Fs : null === Hs || void 0 === Hs ? void 0 : Hs[1]) && void 0 !== ls ? ls : "").toLowerCase();
-   if (void 0 === as || "" === as) return null;
-   const Os = Sk(as);
+     ix = null === (rx = null === Dx ? null !== (Kx = null === ox || void 0 === ox ? void 0 : ox[2]) && void 0 !== Kx ? Kx : null === ox || void 0 === ox ? void 0 : ox[3] : null !== (hx = null !== (cx = Dx[1]) && void 0 !== cx ? cx : Dx[2]) && void 0 !== hx ? hx : Dx[3]) || void 0 … [truncated]
+     Xx = (null !== (Jx = null !== (tx = null === Dx || void 0 === Dx ? void 0 : Dx[4]) && void 0 !== tx ? tx : null === ox || void 0 === ox ? void 0 : ox[1]) && void 0 !== Jx ? Jx : "").toLowerCase();
+   if (void 0 === ix || "" === ix) return null;
+   const Ix = kF(ix);
```

#### 1793. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17268` → after: `L17268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17268) · [Before (L17268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17268)

```diff
-     return [...Qs.names.filter((ss => (0, gD.f)(Qs.gameText, new RegExp(`${(0,YD.i)(ss.toLowerCase())}(?![\\w$])`), (0, gD.l)("\\w$")).length > 0)), ...(null !== (As = null === fs || void 0 === fs ? void 0 : fs.events) && void 0 !== As ? As : []).flatMap((ss => {
+     return [...Hx.names.filter((xx => (0, Rh.g)(Hx.gameText, new RegExp(`${(0,Eh.h)(xx.toLowerCase())}(?![\\w$])`), (0, Rh.l)("\\w$")).length > 0)), ...(null !== (jx = null === Ox || void 0 === Ox ? void 0 : Ox.events) && void 0 !== jx ? jx : []).flatMap((xx => {
```

#### 1794. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17273` → after: `L17273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17273) · [Before (L17273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17273)

```diff
-     })), ...(null !== (Ms = null === fs || void 0 === fs ? void 0 : fs.calls) && void 0 !== Ms ? Ms : []).flatMap((ss => {
+     })), ...(null !== (Nx = null === Ox || void 0 === Ox ? void 0 : Ox.calls) && void 0 !== Nx ? Nx : []).flatMap((xx => {
```

#### 1795. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17283` → after: `L17283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17283) · [Before (L17283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17283)

```diff
-       name: as
+       name: ix
```

#### 1796. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17287` → after: `L17287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17287) · [Before (L17287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17287)

```diff
-   return [...Qs.texts, ...(null !== (vs = null === fs || void 0 === fs ? void 0 : fs.messages) && void 0 !== vs ? vs : []).map((ss => {
+   return [...Hx.texts, ...(null !== (Sx = null === Ox || void 0 === Ox ? void 0 : Ox.messages) && void 0 !== Sx ? Sx : []).map((xx => {
```

#### 1797. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17292` → after: `L17292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17292) · [Before (L17292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17292)

```diff
-   }))].some((ss => ` ${Sk(ss)} `.includes(` ${Os} `))) ? {
+   }))].some((xx => ` ${kF(xx)} `.includes(` ${Ix} `))) ? {
```

#### 1798. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17294` → after: `L17294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17294) · [Before (L17294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17294)

```diff
-     name: as
+     name: ix
```

#### 1799. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17347` → after: `L17347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17347) · [Before (L17347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17347)

```diff
-     ls = [...Qs.callbacks, ...null !== (Ts = Qs.functions) && void 0 !== Ts ? Ts : []].filter((ss => ss.name === Ks)),
+     Jx = [...Hx.callbacks, ...null !== (rx = Hx.functions) && void 0 !== rx ? rx : []].filter((xx => xx.name === cx)),
```

#### 1800. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17358` → after: `L17358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17358) · [Before (L17358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17358)

```diff
-     if (void 0 !== (null !== (Qs = fs[1]) && void 0 !== Qs ? Qs : fs[2])) return !0
+     if (void 0 !== (null !== (Hx = Ox[1]) && void 0 !== Hx ? Hx : Ox[2])) return !0
```

#### 1801. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17366` → after: `L17366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17366) · [Before (L17366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17366)

```diff
-   if (null === ss || null === Qs || null === fs || void 0 === fs || ss.length > YD.v || "" === ss.trim()) return null;
+   if (null === xx || null === Hx || null === Ox || void 0 === Ox || xx.length > Eh.t || "" === xx.trim()) return null;
```

#### 1802. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17374` → after: `L17374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17374) · [Before (L17374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17374)

```diff
-       Fs = [...(null === fs ? ls : ls.filter((ss => ss.name.startsWith(`${fs}.`)))).map((ss => {
+       tx = [...(null === Ox ? Jx : Jx.filter((xx => xx.name.startsWith(`${Ox}.`)))).map((xx => {
```

#### 1803. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17379` → after: `L17379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17379) · [Before (L17379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17379)

```diff
-       })), ...[...null !== (ws = Ts.messages) && void 0 !== ws ? ws : [], ...null !== (Ds = Ts.calls) && void 0 !== Ds ? Ds : []].flatMap((ss => {
+       })), ...[...null !== (Kx = rx.messages) && void 0 !== Kx ? Kx : [], ...null !== (hx = rx.calls) && void 0 !== hx ? hx : []].flatMap((xx => {
```

#### 1804. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17385` → after: `L17385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17385) · [Before (L17385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17385)

```diff
-       vs = new Map(Fs.map((ss => [`${ss.source}\n${ss.line}`, ss])));
+       Sx = new Map(tx.map((xx => [`${xx.source}\n${xx.line}`, xx])));
```

#### 1805. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17389-L17390` → after: `L17389-L17390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17389-L17390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17389-L17390) · [Before (L17389-L17390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17389-L17390)

```diff
-       as = 1 === Hs.length && Uh(Hs[0]) === Uh(Us.text);
-     return 0 === Hs.length || Hs.length > Qh || as ? null : {
+       ix = 1 === ox.length && tu(ox[0]) === tu(Dx.text);
+     return 0 === ox.length || ox.length > vF || ix ? null : {
```

#### 1806. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17395` → after: `L17395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17395) · [Before (L17395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17395)

```diff
-   }(ss, ls[1], null !== (Fs = null === (vs = lh.exec(Qs)) || void 0 === vs ? void 0 : vs[1]) && void 0 !== Fs ? Fs : null, fs);
+   }(xx, Jx[1], null !== (tx = null === (Sx = hu.exec(Hx)) || void 0 === Sx ? void 0 : Sx[1]) && void 0 !== tx ? tx : null, Ox);
```

#### 1807. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17400-L17401` → after: `L17400-L17401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17400-L17401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17400-L17401) · [Before (L17400-L17401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17400-L17401)

```diff
-     body: as
-   } = Us, Bs = [...fs.callbacks, ...null !== (Ts = fs.functions) && void 0 !== Ts ? Ts : []].find((ss => ss.name === Hs)), Os = function(ss, Qs, fs) {
+     body: ix
+   } = Dx, Xx = [...Ox.callbacks, ...null !== (rx = Ox.functions) && void 0 !== rx ? rx : []].find((xx => xx.name === ox)), Ix = function(xx, Hx, Ox) {
```

#### 1808. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17404` → after: `L17404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17404) · [Before (L17404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17404)

```diff
-       Ds = null !== ws && (null !== (Ts = ws[1]) && void 0 !== Ts ? Ts : ws[2]) === Qs ? ws[3] : ss;
+       hx = null !== Kx && (null !== (rx = Kx[1]) && void 0 !== rx ? rx : Kx[2]) === Hx ? Kx[3] : xx;
```

#### 1809. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17410` → after: `L17410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17410) · [Before (L17410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17410)

```diff
-             Ks = null !== (Qs = null !== (fs = null !== (Ts = null !== (ws = null === Ds || void 0 === Ds ? void 0 : Ds[1]) && void 0 !== ws ? ws : null === Ds || void 0 === Ds ? void 0 : Ds[2]) && void 0 !== Ts ? Ts : null === Ds || void 0 === Ds ? void 0 : Ds[3]) && void 0 !==  … [truncated]
+             cx = null !== (Hx = null !== (Ox = null !== (rx = null !== (Kx = null === hx || void 0 === hx ? void 0 : hx[1]) && void 0 !== Kx ? Kx : null === hx || void 0 === hx ? void 0 : hx[2]) && void 0 !== rx ? rx : null === hx || void 0 === hx ? void 0 : hx[3]) && void 0 !==  … [truncated]
```

#### 1810. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17412` → after: `L17412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17412) · [Before (L17412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17412)

```diff
-           return ls.every((ss => /^[A-Za-z_$][\w$]*$/.test(ss))) ? ls : null
+           return Jx.every((xx => /^[A-Za-z_$][\w$]*$/.test(xx))) ? Jx : null
```

#### 1811. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17419` → after: `L17419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17419) · [Before (L17419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17419)

```diff
-   }(ss, Hs, null === Bs || void 0 === Bs ? void 0 : Bs.params), As = new Set([...as.next, ...[...null !== (ws = fs.messages) && void 0 !== ws ? ws : [], ...null !== (Ds = fs.calls) && void 0 !== Ds ? Ds : []].flatMap((ss => {
+   }(xx, ox, null === Xx || void 0 === Xx ? void 0 : Xx.params), jx = new Set([...ix.next, ...[...null !== (Kx = Ox.messages) && void 0 !== Kx ? Kx : [], ...null !== (hx = Ox.calls) && void 0 !== hx ? hx : []].flatMap((xx => {
```

#### 1812. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17428` → after: `L17428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17428) · [Before (L17428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17428)

```diff
-     es = as.locals.some((ss => RB(ys, ss) && !XB(ys, ss))),
+     fx = ix.locals.some((xx => CX(Ax, xx) && !gX(Ax, xx))),
```

#### 1813. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17431` → after: `L17431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17431) · [Before (L17431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17431)

```diff
-       return !!fh.has(ss) || [...Qs.events, ...null !== (fs = Qs.messages) && void 0 !== fs ? fs : [], ...null !== (Ts = Qs.calls) && void 0 !== Ts ? Ts : []].some((Qs => {
+       return !!xu.has(xx) || [...Hx.events, ...null !== (Ox = Hx.messages) && void 0 !== Ox ? Ox : [], ...null !== (rx = Hx.calls) && void 0 !== rx ? rx : []].some((Hx => {
```

#### 1814. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17442` → after: `L17442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17442) · [Before (L17442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17442)

```diff
-     at: as.at,
+     at: ix.at,
```

#### 1815. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17444` → after: `L17444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17444) · [Before (L17444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17444)

```diff
-     next: Hh(as.next)
+     next: Su(ix.next)
```

#### 1816. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17460` → after: `L17460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17460) · [Before (L17460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17460)

```diff
-   if (void 0 === Ts || 0 === Ts.length || !Ah.test(`${null!==ss&&void 0!==ss?ss:""}\n${null!==fs&&void 0!==fs?fs:""}`)) return null;
+   if (void 0 === rx || 0 === rx.length || !Xu.test(`${null!==xx&&void 0!==xx?xx:""}\n${null!==Ox&&void 0!==Ox?Ox:""}`)) return null;
```

#### 1817. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17467` → after: `L17467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17467) · [Before (L17467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17467)

```diff
-       return null !== (Qs = yh[ss.toLowerCase()]) && void 0 !== Qs ? Qs : Number(ss)
+       return null !== (Hx = ju[xx.toLowerCase()]) && void 0 !== Hx ? Hx : Number(xx)
```

#### 1818. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17476` → after: `L17476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17476) · [Before (L17476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17476)

```diff
-   const Ds = Ts.reduce(((ss, Qs) => Qs.timeMs < ss.timeMs ? Qs : ss));
+   const hx = rx.reduce(((xx, Hx) => Hx.timeMs < xx.timeMs ? Hx : xx));
```

#### 1819. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17487-L17488` → after: `L17487-L17488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17487-L17488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17487-L17488) · [Before (L17487-L17488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17487-L17488)

```diff
-   const Ts = new RegExp(`["'\`]${(0,YD.i)(Qs)}["'\`](?!\\s*[!=]=)`, "i"),
-     ws = (0, gD.f)(ss, Ts, (0, gD.h)(/(?:[!=]=\s*|\bcase\s+)$/i))[0];
+   const rx = new RegExp(`["'\`]${(0,Eh.h)(Hx)}["'\`](?!\\s*[!=]=)`, "i"),
+     Kx = (0, Rh.g)(xx, rx, (0, Rh.h)(/(?:[!=]=\s*|\bcase\s+)$/i))[0];
```

#### 1820. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17490-L17492` → after: `L17490-L17492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17490-L17492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17490-L17492) · [Before (L17490-L17492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17490-L17492)

```diff
-   const Ds = `${ss.slice(0,ws.index)}${ss.slice(ws.index+ws[0].length)}`,
-     Ks = new RegExp(`${(0,YD.i)(fs)}(?![\\w$])`, "g");
-   return ch.test((0, gD.t)(Ds, Ks, gD.n, (() => " ")))
+   const hx = `${xx.slice(0,Kx.index)}${xx.slice(Kx.index+Kx[0].length)}`,
+     cx = new RegExp(`${(0,Eh.h)(Ox)}(?![\\w$])`, "g");
+   return Tu.test((0, Rh.u)(hx, cx, Rh.m, (() => " ")))
```

#### 1821. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17497` → after: `L17497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17497) · [Before (L17497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17497)

```diff
-   const fs = `${(0,YD.i)(Qs)}(?![\\w$])`,
+   const Ox = `${(0,Eh.h)(Hx)}(?![\\w$])`,
```

#### 1822. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17499-L17502` → after: `L17499-L17502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17499-L17502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17499-L17502) · [Before (L17499-L17502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17499-L17502)

```diff
-     ws = new RegExp(`(?:(?:^|[^\\w$.])(?:y|posY|playerY)\\b|\\.y\\b)\\s*<=?\\s*${fs}`),
-     Ds = new RegExp(`\\[\\s*1\\s*\\]\\s*<=?\\s*${fs}`),
-     Ks = new RegExp(`(?:^|[^\\w$.])${fs}\\s*>=?\\s*(?:(?:[\\w$.]*\\.)?(?!(?:args|argv|arguments|parts|words)\\[)[\\w$]*\\[\\s*1\\s*\\]|[\\w$.]*\\.y\\b|(?:y|posY|playerY)\\b)`);
-   return ws.test(Ts) || Ks.test(Ts) || (0, gD.f)(Ts, Ds, (0, gD.h)(Ch)).length > 0
+     Kx = new RegExp(`(?:(?:^|[^\\w$.])(?:y|posY|playerY)\\b|\\.y\\b)\\s*<=?\\s*${Ox}`),
+     hx = new RegExp(`\\[\\s*1\\s*\\]\\s*<=?\\s*${Ox}`),
+     cx = new RegExp(`(?:^|[^\\w$.])${Ox}\\s*>=?\\s*(?:(?:[\\w$.]*\\.)?(?!(?:args|argv|arguments|parts|words)\\[)[\\w$]*\\[\\s*1\\s*\\]|[\\w$.]*\\.y\\b|(?:y|posY|playerY)\\b)`);
+   return Kx.test(rx) || cx.test(rx) || (0, Rh.g)(rx, hx, (0, Rh.h)(zu)).length > 0
```

#### 1823. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17519` → after: `L17519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17519) · [Before (L17519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17519)

```diff
-     Ks.set(Us.name, (null !== (ls = Ks.get(Us.name)) && void 0 !== ls ? ls : new Set).add(Us.value));
+     cx.set(Dx.name, (null !== (Jx = cx.get(Dx.name)) && void 0 !== Jx ? Jx : new Set).add(Dx.value));
```

#### 1824. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17539` → after: `L17539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17539) · [Before (L17539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17539)

```diff
-     }, ` is ${Qs.value}) `],
+     }, ` is ${Hx.value}) `],
```

#### 1825. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17541` → after: `L17541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17541) · [Before (L17541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17541)

```diff
-     Ks = null === Ds ? [`${Ts.trimEnd()} (your `] : [`${Ts.slice(0,Ds.index)}; your `];
+     cx = null === hx ? [`${rx.trimEnd()} (your `] : [`${rx.slice(0,hx.index)}; your `];
```

#### 1826. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17553-L17554` → after: `L17553-L17554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17553-L17554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17553-L17554) · [Before (L17553-L17554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17553-L17554)

```diff
-     Ts = "" === ss.category ? "" : ` in ${ss.category}`;
-   return `Last week, ${Qs} of every 100 \`${ss.death}\` events${Ts} happened at ${dn(fs)} (height y ${fs.y})`
+     rx = "" === xx.category ? "" : ` in ${xx.category}`;
+   return `Last week, ${Hx} of every 100 \`${xx.death}\` events${rx} happened at ${MT(Ox)} (height y ${Ox.y})`
```

#### 1827. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17570` → after: `L17570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17570) · [Before (L17570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17570)

```diff
-   const fs = (0, YD.K)(ss).split(" ").map(xh);
+   const Ox = (0, Eh.I)(xx).split(" ").map(nu);
```

#### 1828. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17573` → after: `L17573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17573) · [Before (L17573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17573)

```diff
-   for (const Ds of null !== (ws = Qs.calls) && void 0 !== ws ? ws : []) {
+   for (const hx of null !== (Kx = Hx.calls) && void 0 !== Kx ? Kx : []) {
```

#### 1829. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17578` → after: `L17578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17578) · [Before (L17578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17578)

```diff
-         if (xh((0, YD.K)(Qs)) === fs[0]) return Qs
+         if (nu((0, Eh.I)(Hx)) === Ox[0]) return Hx
```

#### 1830. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17586` → after: `L17586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17586) · [Before (L17586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17586)

```diff
-   const fs = (0, YD.K)(ss).split(" ").map(xh).filter((ss => ss.length >= mh));
+   const Ox = (0, Eh.I)(xx).split(" ").map(nu).filter((xx => xx.length >= eu));
```

#### 1831. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17588` → after: `L17588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17588) · [Before (L17588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17588)

```diff
-     const Qs = (0, YD.K)(ss).split(" ");
+     const Hx = (0, Eh.I)(xx).split(" ");
```

#### 1832. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17604` → after: `L17604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17604) · [Before (L17604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17604)

```diff
-     } = ss, Ts = "values" === fs.kind ? fs.values[0].name : "spot" === fs.kind ? fs.value : "", ws = (0, YD.K)(`${ss.name} ${Ts}`).split(" "), Ds = (0, YD.K)(ss.eventType).split(" ");
+     } = xx, rx = "values" === Ox.kind ? Ox.values[0].name : "spot" === Ox.kind ? Ox.value : "", Kx = (0, Eh.I)(`${xx.name} ${rx}`).split(" "), hx = (0, Eh.I)(xx.eventType).split(" ");
```

#### 1833. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17631-L17632` → after: `L17631-L17632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17631-L17632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17631-L17632) · [Before (L17631-L17632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17631-L17632)

```diff
-       if ("count" === fs.kind) return [`${(0,YD.m)(fs.players)} ${Qs("players did it so far")} `, Ts];
-       if ("values" === fs.kind) return [`${(fs.isFirstAndLast?fs.values:fs.values.slice(0,gh)).map((ss=>{let{name:fs,players:Ts}=ss;return`
+       if ("count" === Ox.kind) return [`${(0,Eh.i)(Ox.players)} ${Hx("players did it so far")} `, rx];
+       if ("values" === Ox.kind) return [`${(Ox.isFirstAndLast?Ox.values:Ox.values.slice(0,Lu)).map((xx=>{let{name:Ox,players:rx}=xx;return`
```

#### 1834. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17636` → after: `L17636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17636) · [Before (L17636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17636)

```diff
-           (0, YD.m)(Ts)
+           (0, Eh.i)(rx)
```

#### 1835. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17641` → after: `L17641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17641) · [Before (L17641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17641)

```diff
-         `})).join(fs.isFirstAndLast?" \u2026 ":", ")} (${Qs("so far")}) `, Ts
+         `})).join(Ox.isFirstAndLast?" \u2026 ":", ")} (${Hx("so far")}) `, rx
```

#### 1836. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17646` → after: `L17646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17646) · [Before (L17646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17646)

```diff
-       label: [`${fs("Your")} `, {
+       label: [`${Ox("Your")} `, {
```

#### 1837. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17651` → after: `L17651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17651) · [Before (L17651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17651)

```diff
-       label: [`${fs("Your")} ${(0,YD.K)(Ts.eventType)} ${fs("leaderboard")} (`, {
+       label: [`${Ox("Your")} ${(0,Eh.I)(rx.eventType)} ${Ox("leaderboard")} (`, {
```

#### 1838. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17661` → after: `L17661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17661) · [Before (L17661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17661)

```diff
-     label: [`${fs("Your")} `, {
+     label: [`${Ox("Your")} `, {
```

#### 1839. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17663` → after: `L17663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17663) · [Before (L17663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17663)

```diff
-     }, ` ${fs("event")}`],
+     }, ` ${Ox("event")}`],
```

#### 1840. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17666` → after: `L17666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17666) · [Before (L17666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17666)

```diff
-   const Ks = [`${fs("Your")} ${(0,YD.K)(Ts.eventType)} ${fs("leaderboard")}`];
+   const cx = [`${Ox("Your")} ${(0,Eh.I)(rx.eventType)} ${Ox("leaderboard")}`];
```

#### 1841. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17672` → after: `L17672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17672) · [Before (L17672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17672)

```diff
-       parts: [`${fs("it counts your")} `, {
+       parts: [`${Ox("it counts your")} `, {
```

#### 1842. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17674` → after: `L17674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17674) · [Before (L17674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17674)

```diff
-       }, ` ${fs("event, which")} ${ss} ${fs("players sent since you started logging")} `, Qs]
+       }, ` ${Ox("event, which")} ${xx} ${Ox("players sent since you started logging")} `, Hx]
```

#### 1843. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17679` → after: `L17679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17679) · [Before (L17679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17679)

```diff
-     parts: [`${fs("its")} `, {
+     parts: [`${Ox("its")} `, {
```

#### 1844. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17681` → after: `L17681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17681) · [Before (L17681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17681)

```diff
-     }, ` ${fs("event")}: `, ...Ds]
+     }, ` ${Ox("event")}: `, ...hx]
```

#### 1845. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17700` → after: `L17700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17700) · [Before (L17700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17700)

```diff
-   return null !== (fs = null === (Ts = (0, gD.f)(ss, new RegExp(`${(0,YD.i)(Qs)}(?![\\w$])`), gD.n)[0]) || void 0 === Ts ? void 0 : Ts.index) && void 0 !== fs ? fs : -1
+   return null !== (Ox = null === (rx = (0, Rh.g)(xx, new RegExp(`${(0,Eh.h)(Hx)}(?![\\w$])`), Rh.m)[0]) || void 0 === rx ? void 0 : rx.index) && void 0 !== Ox ? Ox : -1
```

#### 1846. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17709` → after: `L17709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17709) · [Before (L17709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17709)

```diff
-     fs = /(?:s|x|ch|sh)$/.test(Qs) ? `${Qs}es` : /[^aeiou]y$/.test(Qs) ? `${Qs.slice(0,-1)}ies` : `${Qs}s`;
+     Ox = /(?:s|x|ch|sh)$/.test(Hx) ? `${Hx}es` : /[^aeiou]y$/.test(Hx) ? `${Hx.slice(0,-1)}ies` : `${Hx}s`;
```

#### 1847. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17716` → after: `L17716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17716) · [Before (L17716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17716)

```diff
-   return Math.abs(Ts - fs) < 1e-9 && fs > 0 ? Ts : null
+   return Math.abs(rx - Ox) < 1e-9 && Ox > 0 ? rx : null
```

#### 1848. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17721` → after: `L17721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17721) · [Before (L17721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17721)

```diff
-   return Math.abs(fs - ss) < 1e-9 ? String(fs) : `about ${fs}`
+   return Math.abs(Ox - xx) < 1e-9 ? String(Ox) : `about ${Ox}`
```

#### 1849. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17752` → after: `L17752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17752) · [Before (L17752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17752)

```diff
-         Qs = new RegExp(`^\\s*([A-Za-z_$][\\w$]*(?:\\.[A-Za-z_$][\\w$]*)*)\\s*=\\s*${(0,YD.i)(Ds.name)}\\s*;?\\s*$`).exec(Ds.usedIn);
+         Hx = new RegExp(`^\\s*([A-Za-z_$][\\w$]*(?:\\.[A-Za-z_$][\\w$]*)*)\\s*=\\s*${(0,Eh.h)(hx.name)}\\s*;?\\s*$`).exec(hx.usedIn);
```

#### 1850. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17754` → after: `L17754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17754) · [Before (L17754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17754)

```diff
-       null !== Qs && ss.some((ss => Rh.has(ss))) && fs.set(Qs[1], [...null !== (Ts = fs.get(Qs[1])) && void 0 !== Ts ? Ts : [], Ds])
+       null !== Hx && xx.some((xx => Zu.has(xx))) && Ox.set(Hx[1], [...null !== (rx = Ox.get(Hx[1])) && void 0 !== rx ? rx : [], hx])
```

#### 1851. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17757` → after: `L17757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17757) · [Before (L17757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17757)

```diff
-       const fs = (0, YD.i)(Ds),
+       const Ox = (0, Eh.h)(hx),
```

#### 1852. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17759-L17760` → after: `L17759-L17760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17759-L17760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17759-L17760) · [Before (L17759-L17760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17759-L17760)

```diff
-           const Qs = (0, YD.i)(ss.name);
-           return ss !== Ks && new RegExp(`${DZ}(?:${fs}\\s*(?:<|>=)\\s*${Qs}|${Qs}\\s*(?:>|<=)\\s*${fs})${KZ}`).test(ss.usedIn)
+           const Hx = (0, Eh.h)(xx.name);
+           return xx !== cx && new RegExp(`${rd}(?:${Ox}\\s*(?:<|>=)\\s*${Hx}|${Hx}\\s*(?:>|<=)\\s*${Ox})${Kd}`).test(xx.usedIn)
```

#### 1853. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17768` → after: `L17768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17768) · [Before (L17768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17768)

```diff
-       const as = vZ(Us),
+       const ix = Jd(Dx),
```

#### 1854. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17770` → after: `L17770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17770) · [Before (L17770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17770)

```diff
-         Os = `${Ks.usedIn}\n${Fs.usedIn}`,
+         Ix = `${cx.usedIn}\n${tx.usedIn}`,
```

#### 1855. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17778` → after: `L17778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17778) · [Before (L17778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17778)

```diff
-           return Qs < 0 || fs === Ts ? null : `your ${as} cost ${Fs.value} ${Bs}, so ${Qs} ${Bs} would buy ${Ts} instead of ${fs}`
+           return Hx < 0 || Ox === rx ? null : `your ${ix} cost ${tx.value} ${Xx}, so ${Hx} ${Xx} would buy ${rx} instead of ${Ox}`
```

#### 1856. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17787` → after: `L17787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17787) · [Before (L17787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17787)

```diff
-           return fs === Ts ? null : `your ${Ks.value} starting ${Bs} would buy ${Ts} ${1===Ts?Us.join(" "):as} instead of ${fs}`
+           return Ox === rx ? null : `your ${cx.value} starting ${Xx} would buy ${rx} ${1===rx?Dx.join(" "):ix} instead of ${Ox}`
```

#### 1857. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17806-L17808` → after: `L17806-L17808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17806-L17808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17806-L17808) · [Before (L17806-L17808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17806-L17808)

```diff
-         [Us, Hs] = [(0, YD.i)(Ts.name), void 0 === vs ? "" : (0, YD.i)(vs.name)],
-         as = new RegExp(`\\?\\s*(?:${Us}\\s*:\\s*${Hs}|${Hs}\\s*:\\s*${Us})${KZ}`),
-         Bs = [Ts.usedIn, null !== (fs = null === vs || void 0 === vs ? void 0 : vs.usedIn) && void 0 !== fs ? fs : ""].find((ss => as.test(ss)));
+         [Dx, ox] = [(0, Eh.h)(rx.name), void 0 === Sx ? "" : (0, Eh.h)(Sx.name)],
+         ix = new RegExp(`\\?\\s*(?:${Dx}\\s*:\\s*${ox}|${ox}\\s*:\\s*${Dx})${Kd}`),
+         Xx = [rx.usedIn, null !== (Ox = null === Sx || void 0 === Sx ? void 0 : Sx.usedIn) && void 0 !== Ox ? Ox : ""].find((xx => ix.test(xx)));
```

#### 1858. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17811` → after: `L17811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17811) · [Before (L17811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17811)

```diff
-         As = 0 === Os.length || Os.length > 2 ? "it" : `the ${Os.join(" ")}`,
+         jx = 0 === Ix.length || Ix.length > 2 ? "it" : `the ${Ix.join(" ")}`,
```

#### 1859. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17816` → after: `L17816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17816) · [Before (L17816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17816)

```diff
-           return `${As} would be ${ss} ${Ds} s out of every ${vs} s, instead of ${ws} s out of ${Fs} s`
+           return `${jx} would be ${xx} ${hx} s out of every ${Sx} s, instead of ${Kx} s out of ${tx} s`
```

#### 1860. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17837` → after: `L17837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17837) · [Before (L17837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17837)

```diff
-       void 0 !== ss && fs.set(ss, [...null !== (ws = fs.get(ss)) && void 0 !== ws ? ws : [], Ds])
+       void 0 !== xx && Ox.set(xx, [...null !== (Kx = Ox.get(xx)) && void 0 !== Kx ? Kx : [], hx])
```

#### 1861. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17840` → after: `L17840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17840) · [Before (L17840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17840)

```diff
-       const ss = Ks.filter((ss => (0, YD.x)(ss.name).some((ss => oh.has(ss))) && new RegExp(`applyHealthChange\\([^,]+,\\s*-\\s*${(0,YD.i)(ss.name)}\\s*[,)]`).test(ss.usedIn))),
+       const xx = cx.filter((xx => (0, Eh.x)(xx.name).some((xx => Cu.has(xx))) && new RegExp(`applyHealthChange\\([^,]+,\\s*-\\s*${(0,Eh.h)(xx.name)}\\s*[,)]`).test(xx.usedIn))),
```

#### 1862. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17843` → after: `L17843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17843) · [Before (L17843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17843)

```diff
-           return null !== BZ(Qs) && Qs.some((ss => Sh.has(ss))) && new RegExp(`${DZ}now\\s*-\\s*(?:[\\w$]+\\.)*last\\w*\\s*<\\s*${(0,YD.i)(ss.name)}${KZ}`, "i").test(ss.usedIn)
+           return null !== od(Hx) && Hx.some((xx => ku.has(xx))) && new RegExp(`${rd}now\\s*-\\s*(?:[\\w$]+\\.)*last\\w*\\s*<\\s*${(0,Eh.h)(xx.name)}${Kd}`, "i").test(xx.usedIn)
```

#### 1863. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17848` → after: `L17848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17848) · [Before (L17848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17848)

```diff
-         Fs = ls.length > 0 ? ls : (0, YD.x)(Ts.name).filter((ss => !oh.has(ss) && !TZ.has(ss)));
+         tx = Jx.length > 0 ? Jx : (0, Eh.x)(rx.name).filter((xx => !Cu.has(xx) && !Hd.has(xx)));
```

#### 1864. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17852` → after: `L17852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17852) · [Before (L17852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17852)

```diff
-         Hs = `${Ts.usedIn}\n${ws.usedIn}`;
+         ox = `${rx.usedIn}\n${Kx.usedIn}`;
```

#### 1865. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17861` → after: `L17861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17861) · [Before (L17861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17861)

```diff
-           return null === Ts ? null : `${null===Us?`one shot every ${fs} s`:`each ${Us} can shoot once every ${fs} s`}, so that's ${Ts[1]} damage a second instead of ${Ts[0]}`
+           return null === rx ? null : `${null===Dx?`one shot every ${Ox} s`:`each ${Dx} can shoot once every ${Ox} s`}, so that's ${rx[1]} damage a second instead of ${rx[0]}`
```

#### 1866. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17871-L17872` → after: `L17871-L17872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17871-L17872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17871-L17872) · [Before (L17871-L17872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17871-L17872)

```diff
-             Ks = null === Us ? "that's" : `each ${Us} would do`;
-           return null === Ds ? null : `at ${Ts.value} damage a shot, ${Ks} ${Ds[1]} damage a second instead of ${Ds[0]}`
+             cx = null === Dx ? "that's" : `each ${Dx} would do`;
+           return null === hx ? null : `at ${rx.value} damage a shot, ${cx} ${hx[1]} damage a second instead of ${hx[0]}`
```

#### 1867. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17882` → after: `L17882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17882) · [Before (L17882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17882)

```diff
-       ws.set(ss, (null !== (Ds = ws.get(ss)) && void 0 !== Ds ? Ds : 0) + 1)
+       Kx.set(xx, (null !== (hx = Kx.get(xx)) && void 0 !== hx ? hx : 0) + 1)
```

#### 1868. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17900` → after: `L17900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17900) · [Before (L17900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17900)

```diff
-     fs = -1 === Qs ? fs : Qs + Ts.length
+     Ox = -1 === Hx ? Ox : Hx + rx.length
```

#### 1869. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17907` → after: `L17907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17907) · [Before (L17907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17907)

```diff
-   const ws = Math.max(Qs, null !== (fs = null === (Ts = AZ.exec(ss)) || void 0 === Ts ? void 0 : Ts[0].length) && void 0 !== fs ? fs : 0),
+   const Kx = Math.max(Hx, null !== (Ox = null === (rx = Id.exec(xx)) || void 0 === rx ? void 0 : rx[0].length) && void 0 !== Ox ? Ox : 0),
```

#### 1870. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17941` → after: `L17941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17941) · [Before (L17941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17941)

```diff
-     Ks = (ss, Qs) => !ws.has(`${ss.constant.name} ${ss.to}`) && ss.from === ss.constant.value && function(ss, Qs) {
+     cx = (xx, Hx) => !Kx.has(`${xx.constant.name} ${xx.to}`) && xx.from === xx.constant.value && function(xx, Hx) {
```

#### 1871. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17943` → after: `L17943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17943) · [Before (L17943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17943)

```diff
-       return (0, gD.f)(Qs.slice(ss.start, ss.end), GZ, gD.n).every((ss => {
+       return (0, Rh.g)(Hx.slice(xx.start, xx.end), zd, Rh.m).every((xx => {
```

#### 1872. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17949` → after: `L17949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17949) · [Before (L17949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17949)

```diff
-       ws.add(`${ss.constant.name} ${ss.to}`);
+       Kx.add(`${xx.constant.name} ${xx.to}`);
```

#### 1873. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17953` → after: `L17953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17953) · [Before (L17953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17953)

```diff
-           const Ds = null !== (Ts = null === (ws = AZ.exec(ss)) || void 0 === ws ? void 0 : ws[0].length) && void 0 !== Ts ? Ts : 0,
+           const hx = null !== (rx = null === (Kx = Id.exec(xx)) || void 0 === Kx ? void 0 : Kx[0].length) && void 0 !== rx ? rx : 0,
```

#### 1874. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17959` → after: `L17959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17959) · [Before (L17959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17959)

```diff
-             Fs = [Qs - ls >= eZ ? ls : Ds, Ds].map((ss => Math.max(ss, Qs - nZ)));
+             tx = [Hx - Jx >= Ad ? Jx : hx, hx].map((xx => Math.max(xx, Hx - fd)));
```

#### 1875. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17998` → after: `L17998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R17998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L17998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L17998) · [Before (L17998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L17998)

```diff
-           [vs, Us] = null !== Ds && void 0 !== Ds ? Ds : [ss, Ts],
+           [Sx, Dx] = null !== hx && void 0 !== hx ? hx : [xx, rx],
```

#### 1876. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18000` → after: `L18000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18000) · [Before (L18000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18000)

```diff
-           as = null !== Ds || "heading" === Fs[ss];
+           ix = null !== hx || "heading" === tx[xx];
```

#### 1877. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18004` → after: `L18004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18004) · [Before (L18004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18004)

```diff
-             Ds = null !== Ts && void 0 !== Ts ? Ts : as ? Hs[0] : void 0;
+             hx = null !== rx && void 0 !== rx ? rx : ix ? ox[0] : void 0;
```

#### 1878. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18081` → after: `L18081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18081) · [Before (L18081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18081)

```diff
-     fs.push(ss.slice(Ts, Ks.index + (null !== (ws = null === (Ds = Ks[1]) || void 0 === Ds ? void 0 : Ds.length) && void 0 !== ws ? ws : 0))), Ts = Ks.index + Ks[0].length
+     Ox.push(xx.slice(rx, cx.index + (null !== (Kx = null === (hx = cx[1]) || void 0 === hx ? void 0 : hx.length) && void 0 !== Kx ? Kx : 0))), rx = cx.index + cx[0].length
```

#### 1879. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18096` → after: `L18096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18096) · [Before (L18096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18096)

```diff
-     return Qs.startsWith("*") ? ss * fs : ss / fs
+     return Hx.startsWith("*") ? xx * Ox : xx / Ox
```

#### 1880. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18129` → after: `L18129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18129) · [Before (L18129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18129)

```diff
-   DL = Object.keys(QL).map((ss => `[${ss[0]}${ss[0].toUpperCase()}]${ss.slice(1)}`)).join("|");
+   hG = Object.keys(HG).map((xx => `[${xx[0]}${xx[0].toUpperCase()}]${xx.slice(1)}`)).join("|");
```

#### 1881. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18143` → after: `L18143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18143) · [Before (L18143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18143)

```diff
-             return (0, YD.i)(Qs)
+             return (0, Eh.h)(Hx)
```

#### 1882. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18145` → after: `L18145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18145) · [Before (L18145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18145)

```diff
-           fs = `(${Qs.join("|")})(?![\\w$])(?:(?![.!?;]\\s)[^\\d\\n]){0,40}?\\bto\\s+[*_\`]*(\\d[\\d,_]*(?:\\.\\d+)?)[*_\`]*\\s+(${DL})\\b`;
+           Ox = `(${Hx.join("|")})(?![\\w$])(?:(?![.!?;]\\s)[^\\d\\n]){0,40}?\\bto\\s+[*_\`]*(\\d[\\d,_]*(?:\\.\\d+)?)[*_\`]*\\s+(${hG})\\b`;
```

#### 1883. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18150` → after: `L18150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18150) · [Before (L18150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18150)

```diff
-   for (const ws of null === Ts ? [] : (0, gD.f)(ss, Ts, gD.n)) {
+   for (const Kx of null === rx ? [] : (0, Rh.g)(xx, rx, Rh.m)) {
```

#### 1884. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18182` → after: `L18182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18182) · [Before (L18182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18182)

```diff
-   const Ts = null !== (fs = null === Qs || void 0 === Qs ? void 0 : Qs.messages) && void 0 !== fs ? fs : [];
+   const rx = null !== (Ox = null === Hx || void 0 === Hx ? void 0 : Hx.messages) && void 0 !== Ox ? Ox : [];
```

#### 1885. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18185` → after: `L18185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18185) · [Before (L18185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18185)

```diff
-     const Qs = PZ(null !== (ws = Ks[1]) && void 0 !== ws ? ws : Ks[2]),
+     const Hx = kd(null !== (Kx = cx[1]) && void 0 !== Kx ? Kx : cx[2]),
```

#### 1886. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18193-L18194` → after: `L18193-L18194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18193-L18194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18193-L18194) · [Before (L18193-L18194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18193-L18194)

```diff
-     if (void 0 !== fs) return `message:${PZ(fs.text)}`;
-     if (/^\s*(?:message|text)\b/i.test(ss.slice(Ks.index + Ks[0].length))) return `message:${Qs}`
+     if (void 0 !== Ox) return `message:${kd(Ox.text)}`;
+     if (/^\s*(?:message|text)\b/i.test(xx.slice(cx.index + cx[0].length))) return `message:${Hx}`
```

#### 1887. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18203` → after: `L18203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18203) · [Before (L18203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18203)

```diff
-   return 1 === Ds.length ? `message:${PZ(Ds[0].text)}` : "message:welcome"
+   return 1 === hx.length ? `message:${kd(hx[0].text)}` : "message:welcome"
```

#### 1888. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18208-L18209` → after: `L18208-L18209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18208-L18209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18208-L18209) · [Before (L18208-L18209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18208-L18209)

```diff
-   const fs = `(?:(?!(?:${vL})\\b)[\\w'-]+:?\\s+){0,4}?`;
-   return new RegExp(`(?:${pZ.source})\\s+${fs}[\`*_]*${Qs.replace(/[.$]/g,"\\$&")}(?![\\w$])`, "i").test(ss)
+   const Ox = `(?:(?!(?:${SG})\\b)[\\w'-]+:?\\s+){0,4}?`;
+   return new RegExp(`(?:${ld.source})\\s+${Ox}[\`*_]*${Hx.replace(/[.$]/g,"\\$&")}(?![\\w$])`, "i").test(xx)
```

#### 1889. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18217` → after: `L18217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18217) · [Before (L18217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18217)

```diff
-       null === Qs && Ds.has(ss) || Ds.set(ss, null !== (fs = null !== Qs && void 0 !== Qs ? Qs : Ds.get(ss)) && void 0 !== fs ? fs : null)
+       null === Hx && hx.has(xx) || hx.set(xx, null !== (Ox = null !== Hx && void 0 !== Hx ? Hx : hx.get(xx)) && void 0 !== Ox ? Ox : null)
```

#### 1890. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18223` → after: `L18223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18223) · [Before (L18223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18223)

```diff
-       ls(`constant:${Qs.constant.name}`, null === ss ? null : Qs.to * ss)
+       Jx(`constant:${Hx.constant.name}`, null === xx ? null : Hx.to * xx)
```

#### 1891. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18225` → after: `L18225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18225) · [Before (L18225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18225)

```diff
-     for (const [Qs, fs] of ws) UL(Us, Qs) && ls(`constant:${fs.name}`, null);
+     for (const [Hx, Ox] of Kx) DG(Dx, Hx) && Jx(`constant:${Ox.name}`, null);
```

#### 1892. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18236-L18237` → after: `L18236-L18237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18236-L18237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18236-L18237) · [Before (L18236-L18237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18236-L18237)

```diff
-       Hs = void 0 === Fs || `${ss}\n${Qs}`.includes(Fs.split(".").pop());
-     void 0 !== ws && null !== ls && ws.value !== ls && Hs && (Ds.set(`constant:${ws.name}`, ls), Ks.add(`constant:${ws.name}`))
+       ox = void 0 === tx || `${xx}\n${Hx}`.includes(tx.split(".").pop());
+     void 0 !== Kx && null !== Jx && Kx.value !== Jx && ox && (hx.set(`constant:${Kx.name}`, Jx), cx.add(`constant:${Kx.name}`))
```

#### 1893. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18327` → after: `L18327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18327) · [Before (L18327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18327)

```diff
-       for (const ws of ss) IU.test(ws) ? Ts = !Ts : Ts ? fs.push(ws) : Qs.push(ws);
+       for (const Kx of xx) MD.test(Kx) ? rx = !rx : rx ? Ox.push(Kx) : Hx.push(Kx);
```

#### 1894. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18334` → after: `L18334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18334) · [Before (L18334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18334)

```diff
-       codeKeys: as
+       codeKeys: ix
```

#### 1895. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18344` → after: `L18344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18344) · [Before (L18344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18344)

```diff
-       codeKeys: as,
+       codeKeys: ix,
```

#### 1896. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18362` → after: `L18362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18362) · [Before (L18362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18362)

```diff
- const nL = new RegExp(`^(\\s*\\(\\s*)(\\d[\\d,]*(?:\\.\\d+)?)(?=\\s*(?:ms|${DL})\\s*\\))`);
+ const TG = new RegExp(`^(\\s*\\(\\s*)(\\d[\\d,]*(?:\\.\\d+)?)(?=\\s*(?:ms|${hG})\\s*\\))`);
```

#### 1897. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18374` → after: `L18374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18374) · [Before (L18374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18374)

```diff
-       Hs = ss.slice(0, ls.end) + (-1 === Us ? vs : vs.slice(0, Us));
+       ox = xx.slice(0, Jx.end) + (-1 === Dx ? Sx : Sx.slice(0, Dx));
```

#### 1898. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18376-L18377` → after: `L18376-L18377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18376-L18377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18376-L18377) · [Before (L18376-L18377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18376-L18377)

```diff
-     const as = SZ(Ds.written),
-       Bs = 0 === as ? null : eL(fs * as / Fs, Ds.written);
+     const ix = vd(hx.written),
+       Xx = 0 === ix ? null : fG(Ox * ix / tx, hx.written);
```

#### 1899. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18397` → after: `L18397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18397) · [Before (L18397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18397)

```diff
-     key: `constant:${Qs}`,
+     key: `constant:${Hx}`,
```

#### 1900. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18400` → after: `L18400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18400) · [Before (L18400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18400)

```diff
-   }), Ds = `${Ds.slice(0,ls.at)}${ls.text}${Ds.slice(ls.at+ls.length)}`;
+   }), hx = `${hx.slice(0,Jx.at)}${Jx.text}${hx.slice(Jx.at+Jx.length)}`;
```

#### 1901. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18412` → after: `L18412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18412) · [Before (L18412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18412)

```diff
-     return fs = ws ? !fs : fs, Ds ? ss : Qs(ss, Ts)
+     return Ox = Kx ? !Ox : Ox, hx ? xx : Hx(xx, rx)
```

#### 1902. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18430` → after: `L18430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18430) · [Before (L18430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18430)

```diff
-         Ts.set(Ds, (null !== (ws = Ts.get(Ds)) && void 0 !== ws ? ws : 0) + 1)
+         rx.set(hx, (null !== (Kx = rx.get(hx)) && void 0 !== Kx ? Kx : 0) + 1)
```

#### 1903. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18468-L18469` → after: `L18468-L18469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18468-L18469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18468-L18469) · [Before (L18468-L18469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18468-L18469)

```diff
-         Us = ls.startsWith("constant:") && null !== (Ts = null === (ws = fs.get(ls.slice(9))) || void 0 === ws ? void 0 : ws.value) && void 0 !== Ts ? Ts : null;
-       return vs !== ss && (vs.hasCode || !ss.hasCode) && !GL(Fs, null !== (Ds = vs.keys.get(ls)) && void 0 !== Ds ? Ds : null, Us)
+         Dx = Jx.startsWith("constant:") && null !== (rx = null === (Kx = Ox.get(Jx.slice(9))) || void 0 === Kx ? void 0 : Kx.value) && void 0 !== rx ? rx : null;
+       return Sx !== xx && (Sx.hasCode || !xx.hasCode) && !zG(tx, null !== (hx = Sx.keys.get(Jx)) && void 0 !== hx ? hx : null, Dx)
```

#### 1904. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18479` → after: `L18479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18479) · [Before (L18479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18479)

```diff
-       for (const [as, Bs] of ss) {
+       for (const [ix, Xx] of xx) {
```

#### 1905. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18481-L18483` → after: `L18481-L18483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18481-L18483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18481-L18483) · [Before (L18481-L18483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18481-L18483)

```diff
-         const ss = null !== (Ds = Bs.keys.get(as)) && void 0 !== Ds ? Ds : null,
-           Qs = as.startsWith("constant:") && null !== (Ks = null === (ls = fs.get(as.slice(9))) || void 0 === ls ? void 0 : ls.value) && void 0 !== Ks ? Ks : null,
-           Os = Bs.codeKeys.has(as) ? Bs : ws.find((fs => {
+         const xx = null !== (hx = Xx.keys.get(ix)) && void 0 !== hx ? hx : null,
+           Hx = ix.startsWith("constant:") && null !== (cx = null === (Jx = Ox.get(ix.slice(9))) || void 0 === Jx ? void 0 : Jx.value) && void 0 !== cx ? cx : null,
+           Ix = Xx.codeKeys.has(ix) ? Xx : Kx.find((Ox => {
```

#### 1906. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18485` → after: `L18485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18485) · [Before (L18485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18485)

```diff
-             return fs.codeKeys.has(as) && !GL(null !== (Ts = fs.keys.get(as)) && void 0 !== Ts ? Ts : null, ss, Qs)
+             return Ox.codeKeys.has(ix) && !zG(null !== (rx = Ox.keys.get(ix)) && void 0 !== rx ? rx : null, xx, Hx)
```

#### 1907. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18487` → after: `L18487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18487) · [Before (L18487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18487)

```diff
-           As = null !== (Fs = null !== (vs = null !== (Us = null === Os || void 0 === Os ? void 0 : Os.keys.get(as)) && void 0 !== Us ? Us : Bs.keys.get(as)) && void 0 !== vs ? vs : null === (Hs = ws.find((ss => {
+           jx = null !== (tx = null !== (Sx = null !== (Dx = null === Ix || void 0 === Ix ? void 0 : Ix.keys.get(ix)) && void 0 !== Dx ? Dx : Xx.keys.get(ix)) && void 0 !== Sx ? Sx : null === (ox = Kx.find((xx => {
```

#### 1908. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18489-L18491` → after: `L18489-L18491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18489-L18491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18489-L18491) · [Before (L18489-L18491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18489-L18491)

```diff
-             return null !== (null !== (Qs = ss.keys.get(as)) && void 0 !== Qs ? Qs : null)
-           }))) || void 0 === Hs ? void 0 : Hs.keys.get(as)) && void 0 !== Fs ? Fs : null;
-         as.startsWith("constant:") && null !== As && Ts.set(as.slice(9), As)
+             return null !== (null !== (Hx = xx.keys.get(ix)) && void 0 !== Hx ? Hx : null)
+           }))) || void 0 === ox ? void 0 : ox.keys.get(ix)) && void 0 !== tx ? tx : null;
+         ix.startsWith("constant:") && null !== jx && rx.set(ix.slice(9), jx)
```

#### 1909. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18502` → after: `L18502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18502) · [Before (L18502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18502)

```diff
-         const ss = `constant:${ws}`,
+         const xx = `constant:${Kx}`,
```

#### 1910. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18509` → after: `L18509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18509) · [Before (L18509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18509)

```diff
-     as = ss.sections.flatMap(((ss, Qs) => {
+     ix = xx.sections.flatMap(((xx, Hx) => {
```

#### 1911. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18516` → after: `L18516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18516) · [Before (L18516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18516)

```diff
-           return void 0 !== Ts && ls.has(Ts) ? ss : Us(ss, Ts)
+           return void 0 !== rx && Jx.has(rx) ? xx : Dx(xx, rx)
```

#### 1912. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18535` → after: `L18535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18535) · [Before (L18535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18535)

```diff
-       sections: as
+       sections: ix
```

#### 1913. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18568` → after: `L18568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18568) · [Before (L18568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18568)

```diff
-   const ws = `${(0,YD.i)(ss)}(?![\\w$])`;
+   const Kx = `${(0,Eh.h)(xx)}(?![\\w$])`;
```

#### 1914. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18570-L18571` → after: `L18570-L18571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18570-L18571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18570-L18571) · [Before (L18570-L18571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18570-L18571)

```diff
-   if (!xL(Ts, pL) && new RegExp(`\\b\\w*(?:[Tt]ick|[Cc]ount|[Cc]ontador|[Tt]imer)\\w*\\s*>=?\\s*${ws}`).test(Qs)) return "wait";
-   if (new RegExp(`applyHealthChange\\([^,()]+,\\s*-\\s*${ws}\\s*,\\s*[\\w$.]*(?:owner|player|shooter|attacker|pid)\\b`, "i").test(Qs)) return "playerDamage";
+   if (!eG(rx, lG) && new RegExp(`\\b\\w*(?:[Tt]ick|[Cc]ount|[Cc]ontador|[Tt]imer)\\w*\\s*>=?\\s*${Kx}`).test(Hx)) return "wait";
+   if (new RegExp(`applyHealthChange\\([^,()]+,\\s*-\\s*${Kx}\\s*,\\s*[\\w$.]*(?:owner|player|shooter|attacker|pid)\\b`, "i").test(Hx)) return "playerDamage";
```

#### 1915. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18667` → after: `L18667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18667) · [Before (L18667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18667)

```diff
-     const Ts = ss instanceof RegExp ? ss.exec(Qs) : null !== (fs = (0, gD.f)(Qs, ss[0], ss[1])[0]) && void 0 !== fs ? fs : null;
+     const rx = xx instanceof RegExp ? xx.exec(Hx) : null !== (Ox = (0, Rh.g)(Hx, xx[0], xx[1])[0]) && void 0 !== Ox ? Ox : null;
```

#### 1916. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18702-L18703` → after: `L18702-L18703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18702-L18703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18702-L18703) · [Before (L18702-L18703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18702-L18703)

```diff
-     } = Qs, vs = Qs.to > Qs.from ? "bigger" : "smaller", Us = null !== (ws = null === (Ds = fs[Ts + 1]) || void 0 === Ds ? void 0 : Ds.start) && void 0 !== ws ? ws : ss.length, Hs = null !== (Ks = null === (ls = fs[Ts - 1]) || void 0 === ls ? void 0 : ls.end) && void 0 !== Ks ? K … [truncated]
-       clauses: as,
+     } = Hx, Sx = Hx.to > Hx.from ? "bigger" : "smaller", Dx = null !== (Kx = null === (hx = Ox[rx + 1]) || void 0 === hx ? void 0 : hx.start) && void 0 !== Kx ? Kx : xx.length, ox = null !== (cx = null === (Jx = Ox[rx - 1]) || void 0 === Jx ? void 0 : Jx.end) && void 0 !== cx ? c … [truncated]
+       clauses: ix,
```

#### 1917. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18707` → after: `L18707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18707) · [Before (L18707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18707)

```diff
-       const ws = Math.min((0, YD.U)(ss, Qs.end), Ts),
+       const Kx = Math.min((0, Eh.S)(xx, Hx.end), rx),
```

#### 1918. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18715` → after: `L18715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18715) · [Before (L18715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18715)

```diff
-         vs = Math.min((0, YD.U)(ss, Qs), Ts), Fs.push(Qd(ss.slice(Qs, vs)))
+         Sx = Math.min((0, Eh.S)(xx, Hx), rx), tx.push(Hb(xx.slice(Hx, Sx)))
```

#### 1919. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18719-L18720` → after: `L18719-L18720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18719-L18720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18719-L18720) · [Before (L18719-L18720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18719-L18720)

```diff
-         as = /^(.*)\bby\s+\w+ing\s+(?:the\s+)?[`*_]*$/i.exec(Hs);
-       return null !== as && Fs.push(Qd(as[1])), {
+         ix = /^(.*)\bby\s+\w+ing\s+(?:the\s+)?[`*_]*$/i.exec(ox);
+       return null !== ix && tx.push(Hb(ix[1])), {
```

#### 1920. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18723` → after: `L18723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18723) · [Before (L18723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18723)

```diff
-         whole: `${null===as?"":as[1]} ${ss.slice(Qs.end,vs)}`
+         whole: `${null===ix?"":ix[1]} ${xx.slice(Hx.end,Sx)}`
```

#### 1921. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18728` → after: `L18728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18728) · [Before (L18728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18728)

```diff
-     }, as), es = "bigger" === Fs.easier ? "smaller" : "bigger", ns = fd([As, void 0 === Ms ? null : PL(Ms, as), null === ys || "both" === ys ? ys : "bigger" === ys ? Fs.easier : es]);
+     }, ix), fx = "bigger" === tx.easier ? "smaller" : "bigger", Tx = Ob([jx, void 0 === Nx ? null : kG(Nx, ix), null === Ax || "both" === Ax ? Ax : "bigger" === Ax ? tx.easier : fx]);
```

#### 1922. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18761` → after: `L18761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18761) · [Before (L18761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18761)

```diff
-     Ks = `the ${null!==(Ts=ss.hazard)&&void 0!==Ts?Ts:"hazard"}`,
+     cx = `the ${null!==(rx=xx.hazard)&&void 0!==rx?rx:"hazard"}`,
```

#### 1923. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18765-L18766` → after: `L18765-L18766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18765-L18766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18765-L18766) · [Before (L18765-L18766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18765-L18766)

```diff
-       hazardOn: ws ? `keeps ${Ks} on longer` : `turns ${Ks} off sooner`,
-       hazardOff: ws ? `keeps ${Ks} off longer` : `brings ${Ks} back sooner`,
+       hazardOn: Kx ? `keeps ${cx} on longer` : `turns ${cx} off sooner`,
+       hazardOff: Kx ? `keeps ${cx} off longer` : `brings ${cx} back sooner`,
```

#### 1924. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18769-L18778` → after: `L18769-L18778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18769-L18778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18769-L18778) · [Before (L18769-L18778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18769-L18778)

```diff
-       often: `makes it happen ${Ds} often`,
-       cost: `costs ${Ds}`,
-       need: `means players need ${Ds}`,
-       start: `gives players ${Ds} to start with`,
-       health: `gives ${Ds} health`,
-       enemyHealth: `gives enemies ${Ds} health`,
-       playerDamage: `does ${Ds} damage`,
-       damage: `does ${Ds} damage`,
-       minPlayers: `needs ${ws?"more":"fewer"} players before a round starts`,
-       perTick: `does ${Ds} each tick`
+       often: `makes it happen ${hx} often`,
+       cost: `costs ${hx}`,
+       need: `means players need ${hx}`,
+       start: `gives players ${hx} to start with`,
+       health: `gives ${hx} health`,
+       enemyHealth: `gives enemies ${hx} health`,
+       playerDamage: `does ${hx} damage`,
+       damage: `does ${hx} damage`,
+       minPlayers: `needs ${Kx?"more":"fewer"} players before a round starts`,
+       perTick: `does ${hx} each tick`
```

#### 1925. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18780` → after: `L18780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18780) · [Before (L18780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18780)

```diff
-   return `a ${"caughtSooner"===ss.kind||"caughtLater"===ss.kind?ws?"higher":"lower":fs} \`${Qs}\` ${ls[ss.kind]}`
+   return `a ${"caughtSooner"===xx.kind||"caughtLater"===xx.kind?Kx?"higher":"lower":Ox} \`${Hx}\` ${Jx[xx.kind]}`
```

#### 1926. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18854` → after: `L18854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18854) · [Before (L18854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18854)

```diff
-           return Qs = Ts ? !Qs : Qs, Ds
+           return Hx = rx ? !Hx : Hx, hx
```

#### 1927. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18872` → after: `L18872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18872) · [Before (L18872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18872)

```diff
-         as = Fs ? AL(ss, Us) : vs,
+         ix = tx ? jG(xx, Dx) : Sx,
```

#### 1928. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18875` → after: `L18875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18875) · [Before (L18875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18875)

```diff
-       if (Os && (ws(Us, as), ls++), !Fs) continue;
+       if (Ix && (Kx(Dx, ix), Jx++), !tx) continue;
```

#### 1929. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18880` → after: `L18880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18880) · [Before (L18880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18880)

```diff
-           end: as,
+           end: ix,
```

#### 1930. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18907` → after: `L18907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18907) · [Before (L18907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18907)

```diff
-         Fs.push(void 0 === ss ? Qs : Qs.replace(/^\d+/, String(ss)))
+         tx.push(void 0 === xx ? Hx : Hx.replace(/^\d+/, String(xx)))
```

#### 1931. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18928` → after: `L18928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18928) · [Before (L18928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18928)

```diff
-   return ss.slice(ss.slice(0, Qs.start).search(/[^.!?\n]*$/), (0, YD.U)(ss, Qs.end))
+   return xx.slice(xx.slice(0, Hx.start).search(/[^.!?\n]*$/), (0, Eh.S)(xx, Hx.end))
```

#### 1932. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18933` → after: `L18933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18933) · [Before (L18933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18933)

```diff
-   return new Set(null !== (Qs = ss.toLowerCase().match(/[a-z]{4,}/g)) && void 0 !== Qs ? Qs : [])
+   return new Set(null !== (Hx = xx.toLowerCase().match(/[a-z]{4,}/g)) && void 0 !== Hx ? Hx : [])
```

#### 1933. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18958-L18960` → after: `L18958-L18960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18958-L18960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18958-L18960) · [Before (L18958-L18960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18958-L18960)

```diff
-     Hs = null !== (Ts = ss.goal) && void 0 !== Ts ? Ts : ss.helped,
-     as = Us * (Hs - ss.now) / 100;
-   return Us < Bd || as < 1 ? null : {
+     ox = null !== (rx = xx.goal) && void 0 !== rx ? rx : xx.helped,
+     ix = Dx * (ox - xx.now) / 100;
+   return Dx < ib || ix < 1 ? null : {
```

#### 1934. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18968` → after: `L18968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18968) · [Before (L18968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18968)

```diff
-     more: as,
+     more: ix,
```

#### 1935. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18989-L18990` → after: `L18989-L18990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R18989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L18989-L18990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L18989-L18990) · [Before (L18989-L18990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L18989-L18990)

```diff
-     Ts = (0, YD.i)(Qs).replace(/([a-z]) (?=\d)/i, "$1s? ").replace(/ /g, "\\s+");
-   return new RegExp(`(?:^|[^\\w-])${Ts}(?![\\w-]|\\.\\d)`, "i").test(fs)
+     rx = (0, Eh.h)(Hx).replace(/([a-z]) (?=\d)/i, "$1s? ").replace(/ /g, "\\s+");
+   return new RegExp(`(?:^|[^\\w-])${rx}(?![\\w-]|\\.\\d)`, "i").test(Ox)
```

#### 1936. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19002-L19003` → after: `L19002-L19003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19002-L19003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19002-L19003) · [Before (L19002-L19003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19002-L19003)

```diff
-         from: `${ss} ${ws.value}`,
-         to: `${ss} ${Ds.value}`
+         from: `${xx} ${Kx.value}`,
+         to: `${xx} ${hx.value}`
```

#### 1937. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19007` → after: `L19007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19007) · [Before (L19007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19007)

```diff
-       }] : []).find((ss => ed(fs, ss.from) || ed(fs, ss.to)))) && void 0 !== Ts ? Ts : null
+       }] : []).find((xx => Ab(Ox, xx.from) || Ab(Ox, xx.to)))) && void 0 !== rx ? rx : null
```

#### 1938. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19009` → after: `L19009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19009) · [Before (L19009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19009)

```diff
-     ws = (Qs, fs) => void 0 !== fs ? fs : ss.isCode ? {
+     Kx = (Hx, Ox) => void 0 !== Ox ? Ox : xx.isCode ? {
```

#### 1939. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19012` → after: `L19012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19012) · [Before (L19012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19012)

```diff
-     Ds = ss.isEstimate ? `${Qs("about")} ${Ad(ss.weekly)}` : Math.round(ss.weekly).toLocaleString("en-US"),
+     hx = xx.isEstimate ? `${Hx("about")} ${Ib(xx.weekly)}` : Math.round(xx.weekly).toLocaleString("en-US"),
```

#### 1940. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19014-L19015` → after: `L19014-L19015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19014-L19015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19014-L19015) · [Before (L19014-L19015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19014-L19015)

```diff
-     ls = ss.isEstimate ? ss.isCode ? ` (${Ks} ${Qs("on Event Flow")})` : ` (${Ks} ${Qs("all time")})` : "";
-   return [`${Qs("If it works")}: ${Qs("about")} ${Ad(ss.more)} ${Qs("more players a week reach")} `, ws(ss.to, null === Ts || void 0 === Ts ? void 0 : Ts.to), `${ss.isOrLater?` ${Qs("or a later one")}`:""}, ${Qs("of")} ${Ds} ${Qs("at")} `, ws(ss.from, null === Ts || void 0 === Ts … [truncated]
+     Jx = xx.isEstimate ? xx.isCode ? ` (${cx} ${Hx("on Event Flow")})` : ` (${cx} ${Hx("all time")})` : "";
+   return [`${Hx("If it works")}: ${Hx("about")} ${Ib(xx.more)} ${Hx("more players a week reach")} `, Kx(xx.to, null === rx || void 0 === rx ? void 0 : rx.to), `${xx.isOrLater?` ${Hx("or a later one")}`:""}, ${Hx("of")} ${hx} ${Hx("at")} `, Kx(xx.from, null === rx || void 0 === rx … [truncated]
```

#### 1941. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19018-L19019` → after: `L19018-L19019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19018-L19019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19018-L19019) · [Before (L19018-L19019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19018-L19019)

```diff
-   cd = new RegExp(`\\b(?:(?:giveItem|removeItemName)\\s*\\(\\s*[^,()]{1,60},|setItemSlot\\s*\\(\\s*(?:[^,()]{1,60},){2}|setBlock\\s*\\(\\s*(?:\\[[^\\]]{1,80}\\]\\s*,|(?:[^,()]{1,60},){3}))\\s*${Nd}`, "g"),
-   Gd = new RegExp(`\\b(?:[Gg]ive|[Gg]ives|[Gg]iving|[Gg]ave|[Rr]eward|[Rr]ewards|[Rr]ewarding|[Aa]ward|[Aa]wards|[Aa]warding|[Hh]and|[Hh]ands|[Hh]anding)\\b(?:\\s+(?:new\\s+|each\\s+|every\\s+|all\\s+)?(?:players?|them|him|her|you|everyone|everybody|the\\s+player|winners?))?(?:\\ … [truncated]
+   ab = new RegExp(`\\b(?:(?:giveItem|removeItemName)\\s*\\(\\s*[^,()]{1,60},|setItemSlot\\s*\\(\\s*(?:[^,()]{1,60},){2}|setBlock\\s*\\(\\s*(?:\\[[^\\]]{1,80}\\]\\s*,|(?:[^,()]{1,60},){3}))\\s*${Tb}`, "g"),
+   Pb = new RegExp(`\\b(?:[Gg]ive|[Gg]ives|[Gg]iving|[Gg]ave|[Rr]eward|[Rr]ewards|[Rr]ewarding|[Aa]ward|[Aa]wards|[Aa]warding|[Hh]and|[Hh]ands|[Hh]anding)\\b(?:\\s+(?:new\\s+|each\\s+|every\\s+|all\\s+)?(?:players?|them|him|her|you|everyone|everybody|the\\s+player|winners?))?(?:\\ … [truncated]
```

#### 1942. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19024` → after: `L19024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19024) · [Before (L19024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19024)

```diff
- const Zd = (0, YD.A)((() => Promise.all([fs.e(100).then((() => fs.t(5882, 17))), fs.e(99).then((() => fs.t(5874, 17)))]).then((ss => {
+ const ub = (0, Eh.A)((() => Promise.all([Ox.e(100).then((() => Ox.t(5917, 17))), Ox.e(99).then((() => Ox.t(5908, 17)))]).then((xx => {
```

#### 1943. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19050` → after: `L19050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19050) · [Before (L19050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19050)

```diff
-   })), ...(null !== (Qs = ss.calls) && void 0 !== Qs ? Qs : []).flatMap((ss => {
+   })), ...(null !== (Hx = xx.calls) && void 0 !== Hx ? Hx : []).flatMap((xx => {
```

#### 1944. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19055` → after: `L19055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19055) · [Before (L19055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19055)

```diff
-   })), ...(null !== (fs = ss.messages) && void 0 !== fs ? fs : []).map((ss => {
+   })), ...(null !== (Ox = xx.messages) && void 0 !== Ox ? Ox : []).map((xx => {
```

#### 1945. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19101` → after: `L19101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19101) · [Before (L19101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19101)

```diff
-     const ss = null !== (Ks = null !== (ls = Bs[1]) && void 0 !== ls ? ls : Bs[2]) && void 0 !== Ks ? Ks : Bs[3];
+     const xx = null !== (cx = null !== (Jx = Xx[1]) && void 0 !== Jx ? Jx : Xx[2]) && void 0 !== cx ? cx : Xx[3];
```

#### 1946. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19106` → after: `L19106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19106) · [Before (L19106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19106)

```diff
-     const Qs = null !== (Fs = ss.match(/[A-Za-z][\w'-]*/g)) && void 0 !== Fs ? Fs : [],
+     const Hx = null !== (tx = xx.match(/[A-Za-z][\w'-]*/g)) && void 0 !== tx ? tx : [],
```

#### 1947. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19110-L19111` → after: `L19110-L19111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19110-L19111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19110-L19111) · [Before (L19110-L19111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19110-L19111)

```diff
-       var vs, Us, Hs, as;
-       const Qs = null !== (vs = null !== (Us = null !== (Hs = null !== (as = ws[1]) && void 0 !== as ? as : ws[2]) && void 0 !== Hs ? Hs : ws[3]) && void 0 !== Us ? Us : ws[4]) && void 0 !== vs ? vs : ws[5],
+       var Sx, Dx, ox, ix;
+       const Hx = null !== (Sx = null !== (Dx = null !== (ox = null !== (ix = Kx[1]) && void 0 !== ix ? ix : Kx[2]) && void 0 !== ox ? ox : Kx[3]) && void 0 !== Dx ? Dx : Kx[4]) && void 0 !== Sx ? Sx : Kx[5],
```

#### 1948. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19127-L19128` → after: `L19127-L19128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19127-L19128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19127-L19128) · [Before (L19127-L19128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19127-L19128)

```diff
-   if (null === ss || ss.length > YD.v || pd.test(ss)) return !1;
-   const Ts = new Set([...(null !== Qs && void 0 !== Qs ? Qs : "").matchAll(LF)].map((ss => {
+   if (null === xx || xx.length > Eh.t || nb.test(xx)) return !1;
+   const rx = new Set([...(null !== Hx && void 0 !== Hx ? Hx : "").matchAll(Yt)].map((xx => {
```

#### 1949. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19133` → after: `L19133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19133) · [Before (L19133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19133)

```diff
-   return qd(ss).split("\n").some((ss => Jd.test(ss) && rd.test(ss))) || ud.test(null !== fs && void 0 !== fs ? fs : "")
+   return eb(xx).split("\n").some((xx => Mb.test(xx) && Qb.test(xx))) || mb.test(null !== Ox && void 0 !== Ox ? Ox : "")
```

#### 1950. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19153` → after: `L19153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19153) · [Before (L19153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19153)

```diff
-   return ` ${ss.toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim()} `
+   return ` ${xx.toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim()} `
```

#### 1951. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19159-L19160` → after: `L19159-L19160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19159-L19160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19159-L19160) · [Before (L19159-L19160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19159-L19160)

```diff
-     const ws = Rd((null !== (Qs = null !== (fs = null !== (Ts = ss[1]) && void 0 !== Ts ? Ts : ss[2]) && void 0 !== fs ? fs : ss[3]) && void 0 !== Qs ? Qs : "").replace(/\$\{[^}]*\}/g, " ")).trim().split(" ").slice(0, gd).join(" ");
-     return /\p{L}{2}/u.test(ws) && ws.length >= bd ? [` ${ws} `] : []
+     const Kx = Zb((null !== (Hx = null !== (Ox = null !== (rx = xx[1]) && void 0 !== rx ? rx : xx[2]) && void 0 !== Ox ? Ox : xx[3]) && void 0 !== Hx ? Hx : "").replace(/\$\{[^}]*\}/g, " ")).trim().split(" ").slice(0, Lb).join(" ");
+     return /\p{L}{2}/u.test(Kx) && Kx.length >= Vb ? [` ${Kx} `] : []
```

#### 1952. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19173` → after: `L19173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19173) · [Before (L19173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19173)

```diff
-       return [...null !== (fs = Qs.messages) && void 0 !== fs ? fs : [], ...null !== (Ts = Qs.calls) && void 0 !== Ts ? Ts : []].some((Qs => void 0 !== Qs.at && Qs.at.source === ss.source && Qs.at.line === ss.line))
+       return [...null !== (Ox = Hx.messages) && void 0 !== Ox ? Ox : [], ...null !== (rx = Hx.calls) && void 0 !== rx ? rx : []].some((Hx => void 0 !== Hx.at && Hx.at.source === xx.source && Hx.at.line === xx.line))
```

#### 1953. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19184` → after: `L19184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19184) · [Before (L19184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19184)

```diff
-     if ((0, gD.f)(ws, new RegExp(String.raw`${fs.replace(/\$/g,"\\$")}(?![\w$])`, "i"), (0, gD.l)("\\w$")).length > 0) return !0;
+     if ((0, Rh.g)(Kx, new RegExp(String.raw`${Ox.replace(/\$/g,"\\$")}(?![\w$])`, "i"), (0, Rh.l)("\\w$")).length > 0) return !0;
```

#### 1954. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19189-L19190` → after: `L19189-L19190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19189-L19190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19189-L19190) · [Before (L19189-L19190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19189-L19190)

```diff
-     return (null !== (fs = Qs.messages) && void 0 !== fs ? fs : []).some((Qs => void 0 !== Qs.at && Qs.at.source === ss.source && Qs.at.line === ss.line))
-   }(ss.at, fs)) ? ss : {
+     return (null !== (Ox = Hx.messages) && void 0 !== Ox ? Ox : []).some((Hx => void 0 !== Hx.at && Hx.at.source === xx.source && Hx.at.line === xx.line))
+   }(xx.at, Ox)) ? xx : {
```

#### 1955. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19199` → after: `L19199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19199) · [Before (L19199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19199)

```diff
-   return Qs.test(ss) ? ss.replace(Qs, ((ss, Qs, fs) => `${"R"===Qs?"A":"a"}fter the line ${fs}, add `)) : ss.replace(/\b(r)eplace the line\s+(`[^`]+`)/i, ((ss, Qs, fs) => `${"R"===Qs?"A":"a"}dd it after the line ${fs}`))
+   return Hx.test(xx) ? xx.replace(Hx, ((xx, Hx, Ox) => `${"R"===Hx?"A":"a"}fter the line ${Ox}, add `)) : xx.replace(/\b(r)eplace the line\s+(`[^`]+`)/i, ((xx, Hx, Ox) => `${"R"===Hx?"A":"a"}dd it after the line ${Ox}`))
```

#### 1956. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19273` → after: `L19273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19273) · [Before (L19273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19273)

```diff
-   for (const fs of (0, gD.f)(ss, Kt, lt))
+   for (const Ox of (0, Rh.g)(xx, KM, hM))
```

#### 1957. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19282` → after: `L19282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19282) · [Before (L19282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19282)

```diff
-   return "" === Qs || /^\s*[.,;:!?)\u2014*_]/.test(Qs) ? ss.trimEnd() + Qs.trimStart() : `${ss.trimEnd()} ${Qs.trimStart()}`
+   return "" === Hx || /^\s*[.,;:!?)\u2014*_]/.test(Hx) ? xx.trimEnd() + Hx.trimStart() : `${xx.trimEnd()} ${Hx.trimStart()}`
```

#### 1958. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19293` → after: `L19293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19293) · [Before (L19293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19293)

```diff
-       Fs = null !== (fs = null !== (Ts = null !== (ws = vt(Qs, ls)) && void 0 !== ws ? ws : Ot(Qs, ls)) && void 0 !== Ts ? Ts : Ht(Qs, ls, Ks)) && void 0 !== fs ? fs : Bt(Qs, ls, Ks);
+       tx = null !== (Ox = null !== (rx = null !== (Kx = JM(Hx, Jx)) && void 0 !== Kx ? Kx : oM(Hx, Jx)) && void 0 !== rx ? rx : SM(Hx, Jx, cx)) && void 0 !== Ox ? Ox : DM(Hx, Jx, cx);
```

#### 1959. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19301` → after: `L19301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19301) · [Before (L19301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19301)

```diff
-     Qs = At(0 === Hs.length ? vs : `${vs.trimEnd()} ${Hs.join(" ")}`, Us)
+     Hx = iM(0 === ox.length ? Sx : `${Sx.trimEnd()} ${ox.join(" ")}`, Dx)
```

#### 1960. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19311` → after: `L19311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19311) · [Before (L19311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19311)

```diff
-   const fs = (0, Vy.D)(ss).find((ss => "paragraph" === ss.kind || "list" === ss.kind && ss.items.length > 0)),
+   const Ox = (0, UA.w)(xx).find((xx => "paragraph" === xx.kind || "list" === xx.kind && xx.items.length > 0)),
```

#### 1961. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19315-L19317` → after: `L19315-L19317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19315-L19317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19315-L19317) · [Before (L19315-L19317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19315-L19317)

```diff
-     Ds = null === ws ? Ts : Ts.slice(0, ws.index + 1),
-     Ks = null !== (Qs = nt.exec(Ds)) && void 0 !== Qs ? Qs : nt.exec(Ts.slice(Ds.length)),
-     ls = Mt(Ds.replace(Nt, "").replace(new RegExp(`\\s*${nt.source}`, "g"), "").trim()),
+     hx = null === Kx ? rx : rx.slice(0, Kx.index + 1),
+     cx = null !== (Hx = NM.exec(hx)) && void 0 !== Hx ? Hx : NM.exec(rx.slice(hx.length)),
+     Jx = XM(hx.replace(AM, "").replace(new RegExp(`\\s*${NM.source}`, "g"), "").trim()),
```

#### 1962. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19319-L19320` → after: `L19319-L19320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19319-L19320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19319-L19320) · [Before (L19319-L19320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19319-L19320)

```diff
-     vs = null === Ks ? ls : `${ls.slice(0,ls.length-Fs.length)} ${Ks[0]}${Fs}`;
-   return `${vs.charAt(0).toUpperCase()}${vs.slice(1)}`
+     Sx = null === cx ? Jx : `${Jx.slice(0,Jx.length-tx.length)} ${cx[0]}${tx}`;
+   return `${Sx.charAt(0).toUpperCase()}${Sx.slice(1)}`
```

#### 1963. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19367` → after: `L19367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19367) · [Before (L19367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19367)

```diff
-     return null !== (Qs = ss[1]) && void 0 !== Qs ? Qs : ss[2]
+     return null !== (Hx = xx[1]) && void 0 !== Hx ? Hx : xx[2]
```

#### 1964. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19370` → after: `L19370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19370) · [Before (L19370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19370)

```diff
-     return (0, gD.f)(ss, kt, (ss => !ss[0].startsWith("#") || !(0, gD.e)(ss, "\\w#"))).map((ss => ss[1].toLowerCase()))
+     return (0, Rh.g)(xx, zM, (xx => !xx[0].startsWith("#") || !(0, Rh.e)(xx, "\\w#"))).map((xx => xx[1].toLowerCase()))
```

#### 1965. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19374` → after: `L19374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19374) · [Before (L19374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19374)

```diff
-   return Ts.every((ss => Qs.includes(ss) || Ds.includes(`"${ss.toLowerCase()}"`))) && ws.every((ss => Ds.includes(`"${ss}"`) || Ds.includes(`'${ss}'`)))
+   return rx.every((xx => Hx.includes(xx) || hx.includes(`"${xx.toLowerCase()}"`))) && Kx.every((xx => hx.includes(`"${xx}"`) || hx.includes(`'${xx}'`)))
```

#### 1966. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19383` → after: `L19383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19383) · [Before (L19383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19383)

```diff
-   return `${tt.test(fs)?fs:`${fs}.`} ${Qs.trimStart()}`
+   return `${dM.test(Ox)?Ox:`${Ox}.`} ${Hx.trimStart()}`
```

#### 1967. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19433` → after: `L19433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19433) · [Before (L19433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19433)

```diff
-       const Ts = (0, gD.f)(ss, /[.!?](?!\d)|\n/g, (ss => "\n" === ss[0] || !(0, gD.e)(ss, "\\d")));
+       const rx = (0, Rh.g)(xx, /[.!?](?!\d)|\n/g, (xx => "\n" === xx[0] || !(0, Rh.e)(xx, "\\d")));
```

#### 1968. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19438` → after: `L19438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19438) · [Before (L19438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19438)

```diff
-       Ks = (0, gD.f)(Ds, qt, (0, gD.l)("\\w.,")).map((ss => Number(ss[1])));
+       cx = (0, Rh.g)(hx, nM, (0, Rh.l)("\\w.,")).map((xx => Number(xx[1])));
```

#### 1969. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19440` → after: `L19440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19440) · [Before (L19440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19440)

```diff
-       for (const ss of (0, gD.f)(Ds, xt, (0, gD.h)(/\b(?:the|than|at)\s+$/i))) fs.push({
+       for (const xx of (0, Rh.g)(hx, sM, (0, Rh.h)(/\b(?:the|than|at)\s+$/i))) Ox.push({
```

#### 1970. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19479-L19480` → after: `L19479-L19480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19479-L19480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19479-L19480) · [Before (L19479-L19480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19479-L19480)

```diff
-       xEnd: void 0 === ss[2] ? Qs : Number(ss[2]),
-       zEnd: void 0 === ss[4] ? fs : Number(ss[4]),
+       xEnd: void 0 === xx[2] ? Hx : Number(xx[2]),
+       zEnd: void 0 === xx[4] ? Ox : Number(xx[4]),
```

#### 1971. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19515` → after: `L19515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19515) · [Before (L19515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19515)

```diff
-     return JSON.stringify([ss[1], null !== (Qs = ss[2]) && void 0 !== Qs ? Qs : null])
+     return JSON.stringify([xx[1], null !== (Hx = xx[2]) && void 0 !== Hx ? Hx : null])
```

#### 1972. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19521` → after: `L19521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19521) · [Before (L19521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19521)

```diff
-   } = HJ(Ds), vs = (null !== (fs = Qs.heatmapEvents) && void 0 !== fs ? fs : []).filter((ss => ss.eventTypes.includes(ls) && (null === Ks || ss.gameCategory === Ks)));
+   } = tQ(hx), Sx = (null !== (Ox = Hx.heatmapEvents) && void 0 !== Ox ? Ox : []).filter((xx => xx.eventTypes.includes(Jx) && (null === cx || xx.gameCategory === cx)));
```

#### 1973. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19528` → after: `L19528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19528) · [Before (L19528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19528)

```diff
-   return null === Fs || (null === (Ts = fK(Us, Qs.loggedValues)) || void 0 === Ts ? void 0 : Ts.eventValue) === Fs ? Us : null
+   return null === tx || (null === (rx = kh(Dx, Hx.loggedValues)) || void 0 === rx ? void 0 : rx.eventValue) === tx ? Dx : null
```

#### 1974. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19587` → after: `L19587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19587) · [Before (L19587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19587)

```diff
-     markdown: 0 === Ds.length ? ss : Ks,
+     markdown: 0 === hx.length ? xx : cx,
```

#### 1975. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19595` → after: `L19595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19595) · [Before (L19595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19595)

```diff
-     Us = null !== (Ds = null === (Ks = sJ.exec(vs)) || void 0 === Ks ? void 0 : Ks[0]) && void 0 !== Ds ? Ds : "",
+     Dx = null !== (hx = null === (cx = kM.exec(Sx)) || void 0 === cx ? void 0 : cx[0]) && void 0 !== hx ? hx : "",
```

#### 1976. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19597-L19602` → after: `L19597-L19602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19597-L19602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19597-L19602) · [Before (L19597-L19602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19597-L19602)

```diff
-     as = QJ.exec(Hs),
-     Bs = void 0 === (null === as || void 0 === as ? void 0 : as[1]) ? "" : null !== (ls = null === (Fs = /^\s*\)/.exec(Hs.slice(as[0].length))) || void 0 === Fs ? void 0 : Fs[0]) && void 0 !== ls ? ls : null,
-     Os = null === as || null === Bs ? null : {
-       isInBrackets: void 0 !== as[1],
-       words: as[2],
-       length: as[0].length + Bs.length
+     ix = yM.exec(ox),
+     Xx = void 0 === (null === ix || void 0 === ix ? void 0 : ix[1]) ? "" : null !== (Jx = null === (tx = /^\s*\)/.exec(ox.slice(ix[0].length))) || void 0 === tx ? void 0 : tx[0]) && void 0 !== Jx ? Jx : null,
+     Ix = null === ix || null === Xx ? null : {
+       isInBrackets: void 0 !== ix[1],
+       words: ix[2],
+       length: ix[0].length + Xx.length
```

#### 1977. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19619` → after: `L19619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19619) · [Before (L19619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19619)

```diff
-   const ns = "" !== ys.category && ws ? ` in ${ys.category}` : "",
+   const Tx = "" !== Ax.category && Kx ? ` in ${Ax.category}` : "",
```

#### 1978. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19621` → after: `L19621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19621) · [Before (L19621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19621)

```diff
-     cs = `where ${es.share}% of \`${ys.event}\` events${ns} happen${Ns?" nearby":""}`,
+     Px = `where ${fx.share}% of \`${Ax.event}\` events${Tx} happen${ax?" nearby":""}`,
```

#### 1979. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19626` → after: `L19626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19626) · [Before (L19626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19626)

```diff
-     } = Os, fs = Us.length + Os.length, Ts = `${Gs}${ss?` (${cs})`:`, ${cs}`}${!ss&&!wJ.test(vs.slice(fs))?",":""}`;
+     } = Ix, Ox = Dx.length + Ix.length, rx = `${zx}${xx?` (${Px})`:`, ${Px}`}${!xx&&!HQ.test(Sx.slice(Ox))?",":""}`;
```

#### 1980. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19642` → after: `L19642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19642) · [Before (L19642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19642)

```diff
-     to: `${Gs}, ${cs}${Cs?",":""}`,
+     to: `${zx}, ${Px}${Wx?",":""}`,
```

#### 1981. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19661` → after: `L19661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19661) · [Before (L19661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19661)

```diff
-     return Ds ? ss : `${ss.slice(0,Ks)} [[Heatmap]]${ss.slice(Ks)}`
+     return hx ? xx : `${xx.slice(0,cx)} [[Heatmap]]${xx.slice(cx)}`
```

#### 1982. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19676` → after: `L19676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19676) · [Before (L19676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19676)

```diff
-   return `${ss.slice(0,ws)} [[Heatmap]]${ss.slice(ws)}`
+   return `${xx.slice(0,Kx)} [[Heatmap]]${xx.slice(Kx)}`
```

#### 1983. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19704` → after: `L19704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19704) · [Before (L19704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19704)

```diff
-           selection: null !== Fs && void 0 !== Fs ? Fs : BJ(lK(Ds, Ks), Qs)
+           selection: null !== tx && void 0 !== tx ? tx : DQ(Oc(hx, cx), Hx)
```

#### 1984. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19725` → after: `L19725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19725) · [Before (L19725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19725)

```diff
-   const Qs = (0, YD.p)(ss, cJ + 1),
+   const Hx = (0, Eh.l)(xx, fQ + 1),
```

#### 1985. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19731` → after: `L19731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19731) · [Before (L19731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19731)

```diff
-         null !== Qs ? "\\" === ws ? Ts++ : ws === Qs && (Qs = null) : '"' === ws || "'" === ws || "`" === ws ? Qs = ws : " " === ws && (fs = Ts)
+         null !== Hx ? "\\" === Kx ? rx++ : Kx === Hx && (Hx = null) : '"' === Kx || "'" === Kx || "`" === Kx ? Hx = Kx : " " === Kx && (Ox = rx)
```

#### 1986. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19735-L19736` → after: `L19735-L19736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19735-L19736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19735-L19736) · [Before (L19735-L19736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19735-L19736)

```diff
-     Ts = fs >= GJ ? fs : Qs.lastIndexOf(" ");
-   return `${(Ts>=GJ?Qs.slice(0,Ts):(0,YD.p)(Qs,cJ)).trimEnd()}\u2026`
+     rx = Ox >= TQ ? Ox : Hx.lastIndexOf(" ");
+   return `${(rx>=TQ?Hx.slice(0,rx):(0,Eh.l)(Hx,fQ)).trimEnd()}\u2026`
```

#### 1987. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19793` → after: `L19793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19793) · [Before (L19793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19793)

```diff
-         of [...ss.callbacks, ...null !== (fs = ss.functions) && void 0 !== fs ? fs : []]) {
+         of [...xx.callbacks, ...null !== (Ox = xx.functions) && void 0 !== Ox ? Ox : []]) {
```

#### 1988. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19795` → after: `L19795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19795) · [Before (L19795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19795)

```diff
-         for (const ss of [...null !== Ts && void 0 !== Ts ? Ts : [], ...null !== ws && void 0 !== ws ? ws : []]) null !== ss && /id$|^p$|player/i.test(ss) && Qs.add(ss)
+         for (const xx of [...null !== rx && void 0 !== rx ? rx : [], ...null !== Kx && void 0 !== Kx ? Kx : []]) null !== xx && /id$|^p$|player/i.test(xx) && Hx.add(xx)
```

#### 1989. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19804` → after: `L19804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19804) · [Before (L19804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19804)

```diff
-         const Ts = new RegExp(`^${(0,YD.e)(Qs)}\\s*\\[\\s*([A-Za-z_$][\\w$]*)\\s*\\](\\s*\\.\\s*[A-Za-z_$][\\w$]*)?`).exec(ss.slice(ls));
+         const rx = new RegExp(`^${(0,Eh.d)(Hx)}\\s*\\[\\s*([A-Za-z_$][\\w$]*)\\s*\\](\\s*\\.\\s*[A-Za-z_$][\\w$]*)?`).exec(xx.slice(Jx));
```

#### 1990. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19806` → after: `L19806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19806) · [Before (L19806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19806)

```diff
-         const Fs = null !== (Ds = null === (Ks = Ts[2]) || void 0 === Ks ? void 0 : Ks.replace(/[\s.]/g, "")) && void 0 !== Ds ? Ds : "";
+         const tx = null !== (hx = null === (cx = rx[2]) || void 0 === cx ? void 0 : cx.replace(/[\s.]/g, "")) && void 0 !== hx ? hx : "";
```

#### 1991. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19813` → after: `L19813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19813) · [Before (L19813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19813)

```diff
-   const Ks = new Set(null !== (Ts = fs.declaredNames) && void 0 !== Ts ? Ts : []),
+   const cx = new Set(null !== (rx = Ox.declaredNames) && void 0 !== rx ? rx : []),
```

#### 1992. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19829` → after: `L19829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19829) · [Before (L19829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19829)

```diff
-       })), ...(null !== (Qs = ss.messages) && void 0 !== Qs ? Qs : []).map((ss => {
+       })), ...(null !== (Hx = xx.messages) && void 0 !== Hx ? Hx : []).map((xx => {
```

#### 1993. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19834` → after: `L19834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19834) · [Before (L19834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19834)

```diff
-       })), ...(null !== (fs = ss.calls) && void 0 !== fs ? fs : []).map((ss => {
+       })), ...(null !== (Ox = xx.calls) && void 0 !== Ox ? Ox : []).map((xx => {
```

#### 1994. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19839` → after: `L19839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19839) · [Before (L19839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19839)

```diff
-       })), ...[...ss.callbacks, ...null !== (Ts = ss.functions) && void 0 !== Ts ? Ts : []].flatMap((ss => {
+       })), ...[...xx.callbacks, ...null !== (rx = xx.functions) && void 0 !== rx ? rx : []].flatMap((xx => {
```

#### 1995. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19846` → after: `L19846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19846) · [Before (L19846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19846)

```diff
-     for (const Qs of (0, gD.f)(Hs, LJ, gD.n)) {
+     for (const Hx of (0, Rh.g)(ox, FQ, Rh.m)) {
```

#### 1996. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19850-L19851` → after: `L19850-L19851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19850-L19851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19850-L19851) · [Before (L19850-L19851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19850-L19851)

```diff
-       const Us = null !== (Fs = ls.get(fs)) && void 0 !== Fs ? Fs : new Set;
-       Us.add(null !== (vs = null === Ds || void 0 === Ds ? void 0 : Ds.replace(/[\s.]/g, "")) && void 0 !== vs ? vs : ""), ls.set(fs, Us)
+       const Dx = null !== (tx = Jx.get(Ox)) && void 0 !== tx ? tx : new Set;
+       Dx.add(null !== (Sx = null === hx || void 0 === hx ? void 0 : hx.replace(/[\s.]/g, "")) && void 0 !== Sx ? Sx : ""), Jx.set(Ox, Dx)
```

#### 1997. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19866-L19867` → after: `L19866-L19867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19866-L19867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19866-L19867) · [Before (L19866-L19867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19866-L19867)

```diff
-   const ws = (0, YD.e)(fs),
-     Ds = new RegExp(`^!\\s*([A-Za-z_$][\\w$]*)\\s*(?:\\[\\s*${ws}\\s*\\]|\\.has\\(\\s*${ws}\\s*\\))$`).exec(Ts.cond.trim()),
+   const Kx = (0, Eh.d)(Ox),
+     hx = new RegExp(`^!\\s*([A-Za-z_$][\\w$]*)\\s*(?:\\[\\s*${Kx}\\s*\\]|\\.has\\(\\s*${Kx}\\s*\\))$`).exec(rx.cond.trim()),
```

#### 1998. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19870-L19871` → after: `L19870-L19871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19870-L19871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19870-L19871) · [Before (L19870-L19871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19870-L19871)

```diff
-   const ls = (0, YD.e)(Ks),
-     Fs = new RegExp(`^${ls}\\s*(?:\\[\\s*${ws}\\s*\\]\\s*=(?!=)\\s*true|\\.add\\(\\s*${ws}\\s*\\))\\s*;?$`),
+   const Jx = (0, Eh.d)(cx),
+     tx = new RegExp(`^${Jx}\\s*(?:\\[\\s*${Kx}\\s*\\]\\s*=(?!=)\\s*true|\\.add\\(\\s*${Kx}\\s*\\))\\s*;?$`),
```

#### 1999. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19896` → after: `L19896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19896) · [Before (L19896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19896)

```diff
-   return Us.map((ss => Hs && !ss.endsWith("}") ? `${ss};` : ss)).join("\n")
+   return Dx.map((xx => ox && !xx.endsWith("}") ? `${xx};` : xx)).join("\n")
```

#### 2000. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19903` → after: `L19903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19903) · [Before (L19903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19903)

```diff
-     ls = new RegExp(`^${(0,YD.e)(Qs)}\\s*\\[\\s*([A-Za-z_$][\\w$]*)\\s*\\]\\s*\\.\\s*([A-Za-z_$][\\w$]*)`);
+     Jx = new RegExp(`^${(0,Eh.d)(Hx)}\\s*\\[\\s*([A-Za-z_$][\\w$]*)\\s*\\]\\s*\\.\\s*([A-Za-z_$][\\w$]*)`);
```

#### 2001. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19918` → after: `L19918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19918) · [Before (L19918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19918)

```diff
-   if (null === Fs || null === vs || !Us || Ts.has(vs) || (null !== (ws = fs.declaredNames) && void 0 !== ws ? ws : []).includes(vs) || bj(Ds, vs).length > 0) return null;
+   if (null === tx || null === Sx || !Dx || rx.has(Sx) || (null !== (Kx = Ox.declaredNames) && void 0 !== Kx ? Kx : []).includes(Sx) || wW(hx, Sx).length > 0) return null;
```

#### 2002. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19920` → after: `L19920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19920) · [Before (L19920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19920)

```diff
-     as = 0;
+     ix = 0;
```

#### 2003. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19923` → after: `L19923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19923) · [Before (L19923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19923)

```diff
-     Hs += `${ss.slice(as,Bs)}${vs}[${Fs}]`, as = Bs + Qs[0].length
+     ox += `${xx.slice(ix,Xx)}${Sx}[${tx}]`, ix = Xx + Hx[0].length
```

#### 2004. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19925` → after: `L19925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19925) · [Before (L19925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19925)

```diff
-   return Hs + ss.slice(as)
+   return ox + xx.slice(ix)
```

#### 2005. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19942` → after: `L19942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19942) · [Before (L19942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19942)

```diff
-         ws = new Set((null !== (fs = Qs.functions) && void 0 !== fs ? fs : []).map((ss => {
+         Kx = new Set((null !== (Ox = Hx.functions) && void 0 !== Ox ? Ox : []).map((xx => {
```

#### 2006. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19967` → after: `L19967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19967) · [Before (L19967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19967)

```diff
-         Ds = new Set(null !== (Ts = fs.declaredNames) && void 0 !== Ts ? Ts : []),
+         hx = new Set(null !== (rx = Ox.declaredNames) && void 0 !== rx ? rx : []),
```

#### 2007. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19970` → after: `L19970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19970) · [Before (L19970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19970)

```diff
-         Fs = new Set((0, gD.f)(ws, ZJ, gD.n).map((ss => {
+         tx = new Set((0, Rh.g)(Kx, YQ, Rh.m).map((xx => {
```

#### 2008. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L19991-L19993` → after: `L19991-L19993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19991-L19993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L19991-L19993) · [Before (L19991-L19993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L19991-L19993)

```diff
-   let as = KO(Ks, Qs, fs, Ds, Hs);
-   if (null === as) return null;
-   const Bs = [...as.unmade, ...as.lines.filter((ss => {
+   let ix = cI(cx, Hx, Ox, hx, ox);
+   if (null === ix) return null;
+   const Xx = [...ix.unmade, ...ix.lines.filter((xx => {
```

#### 2009. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20011-L20012` → after: `L20011-L20012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20011-L20012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20011-L20012) · [Before (L20011-L20012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20011-L20012)

```diff
-   if (as = KO(Ks, Qs, fs, Ds, Hs), null === as) return null;
-   const Os = new Set([...as.unmade, ...as.lines.map((ss => {
+   if (ix = cI(cx, Hx, Ox, hx, ox), null === ix) return null;
+   const Ix = new Set([...ix.unmade, ...ix.lines.map((xx => {
```

#### 2010. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20024` → after: `L20024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20024) · [Before (L20024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20024)

```diff
-   if (as.unmade.includes("now") && bj(As = gj(Ks), Ms = "now").every((ss => {
+   if (ix.unmade.includes("now") && wW(jx = VW(cx), Nx = "now").every((xx => {
```

#### 2011. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20028-L20030` → after: `L20028-L20030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20028-L20030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20028-L20030) · [Before (L20028-L20030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20028-L20030)

```diff
-     })) && (Ks = Xj(Ks, gj(Ks), "now", "api.now()"), Fs.push("apiNow")), as = KO(Ks, Qs, fs, Ds, Hs), null === as) return null;
-   const ys = new Set([...Ds, ...null !== (Ts = fs.declaredNames) && void 0 !== Ts ? Ts : []]);
-   for (const ks of as.unmade) {
+     })) && (cx = ZW(cx, VW(cx), "now", "api.now()"), tx.push("apiNow")), ix = cI(cx, Hx, Ox, hx, ox), null === ix) return null;
+   const Ax = new Set([...hx, ...null !== (rx = Ox.declaredNames) && void 0 !== rx ? rx : []]);
+   for (const Yx of ix.unmade) {
```

#### 2012. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20034` → after: `L20034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20034) · [Before (L20034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20034)

```diff
-   if (as = KO(Ks, Qs, fs, Ds, Hs), null === as) return null;
+   if (ix = cI(cx, Hx, Ox, hx, ox), null === ix) return null;
```

#### 2013. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20041` → after: `L20041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20041) · [Before (L20041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20041)

```diff
-     }], ...as.lines],
+     }], ...ix.lines],
```

#### 2014. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20054` → after: `L20054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20054) · [Before (L20054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20054)

```diff
-     Gs = [...Us, ...as.unmade],
+     zx = [...Dx, ...ix.unmade],
```

#### 2015. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20088` → after: `L20088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20088) · [Before (L20088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20088)

```diff
-   return null !== (Ks = null === (ls = [...[...ss.callbacks, ...null !== (Ts = ss.functions) && void 0 !== Ts ? Ts : []].map((ss => {
+   return null !== (cx = null === (Jx = [...[...xx.callbacks, ...null !== (rx = xx.functions) && void 0 !== rx ? rx : []].map((xx => {
```

#### 2016. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20093` → after: `L20093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20093) · [Before (L20093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20093)

```diff
-   })), ...[...ss.constants, ...null !== (ws = ss.messages) && void 0 !== ws ? ws : [], ...null !== (Ds = ss.calls) && void 0 !== Ds ? Ds : []].map((ss => {
+   })), ...[...xx.constants, ...null !== (Kx = xx.messages) && void 0 !== Kx ? Kx : [], ...null !== (hx = xx.calls) && void 0 !== hx ? hx : []].map((xx => {
```

#### 2017. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20098` → after: `L20098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20098) · [Before (L20098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20098)

```diff
-   }))].find((ss => void 0 !== ss && ss.source === Qs && ss.line === fs))) || void 0 === ls ? void 0 : ls.text) && void 0 !== Ks ? Ks : null
+   }))].find((xx => void 0 !== xx && xx.source === Hx && xx.line === Ox))) || void 0 === Jx ? void 0 : Jx.text) && void 0 !== cx ? cx : null
```

#### 2018. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20143` → after: `L20143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20143) · [Before (L20143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20143)

```diff
- var XJ = fs(7640);
+ var wQ = Ox(7804);
```

#### 2019. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20179` → after: `L20179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20179) · [Before (L20179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20179)

```diff
-           if (!fs.startsWith(`${Qs}: `)) continue;
+           if (!Ox.startsWith(`${Hx}: `)) continue;
```

#### 2020. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20188` → after: `L20188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20188) · [Before (L20188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20188)

```diff
-       }(null !== (ws = null !== (Ds = Ks[1]) && void 0 !== Ds ? Ds : Ks[2]) && void 0 !== ws ? ws : Ks[3], Qs) : null;
+       }(null !== (Kx = null !== (hx = cx[1]) && void 0 !== hx ? hx : cx[2]) && void 0 !== Kx ? Kx : cx[3], Hx) : null;
```

#### 2021. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20193` → after: `L20193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20193) · [Before (L20193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20193)

```diff
-             return ss.isLiteralType && (Ts === Qs || Ts.startsWith(`${Qs}: `))
+             return xx.isLiteralType && (rx === Hx || rx.startsWith(`${Hx}: `))
```

#### 2022. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20196-L20197` → after: `L20196-L20197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20196-L20197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20196-L20197) · [Before (L20196-L20197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20196-L20197)

```diff
-         const Ds = (0, gD.f)(Qs, Qr, (0, gD.l)("\\w$")).map((ss => ss[1]));
-         return Ds.length > 0 && !Ds.some((ss => ws.some((Qs => new RegExp(`(?:^|[^\\w$])${(0,YD.e)(ss)}(?![\\w$])`).test(Qs.where)))))
+         const hx = (0, Rh.g)(Hx, yQ, (0, Rh.l)("\\w$")).map((xx => xx[1]));
+         return hx.length > 0 && !hx.some((xx => Kx.some((Hx => new RegExp(`(?:^|[^\\w$])${(0,Eh.d)(xx)}(?![\\w$])`).test(Hx.where)))))
```

#### 2023. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20203-L20204` → after: `L20203-L20204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20203-L20204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20203-L20204) · [Before (L20203-L20204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20203-L20204)

```diff
-     const ss = (null !== (ls = null !== (Fs = null !== (vs = Ks[1]) && void 0 !== vs ? vs : Ks[2]) && void 0 !== Fs ? Fs : Ks[3]) && void 0 !== ls ? ls : Ks[4]).trim(),
-       fs = (null !== (Us = Qs.calls) && void 0 !== Us ? Us : []).find((Qs => {
+     const xx = (null !== (Jx = null !== (tx = null !== (Sx = cx[1]) && void 0 !== Sx ? Sx : cx[2]) && void 0 !== tx ? tx : cx[3]) && void 0 !== Jx ? Jx : cx[4]).trim(),
+       Ox = (null !== (Dx = Hx.calls) && void 0 !== Dx ? Dx : []).find((Hx => {
```

#### 2024. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20206` → after: `L20206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20206) · [Before (L20206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20206)

```diff
-         return "giveItem" === Qs.name && "onPlayerJoin" === Qs.where.split(" > ")[0] && Kr(null !== (fs = Qs.strings[0]) && void 0 !== fs ? fs : "") === Kr(ss)
+         return "giveItem" === Hx.name && "onPlayerJoin" === Hx.where.split(" > ")[0] && rm(null !== (Ox = Hx.strings[0]) && void 0 !== Ox ? Ox : "") === rm(xx)
```

#### 2025. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20275-L20276` → after: `L20275-L20276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20275-L20276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20275-L20276) · [Before (L20275-L20276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20275-L20276)

```diff
-   yr = new RegExp(String.raw`\b(${Mr})(the\s+next\s+\p{L}+)(?=\s*[!.,?;]|\s*$|\s+(?:before|and|for|so|now|fast|quickly)\b)`, "iu"),
-   er = new RegExp(String.raw`\b(${Mr})(the\s+\p{L}+(?:\s+\p{L}+)?)(?=\s*[!.?]|\s*$)`, "iu"),
+   Im = new RegExp(String.raw`\b(${Xm})(the\s+next\s+\p{L}+)(?=\s*[!.,?;]|\s*$|\s+(?:before|and|for|so|now|fast|quickly)\b)`, "iu"),
+   jm = new RegExp(String.raw`\b(${Xm})(the\s+\p{L}+(?:\s+\p{L}+)?)(?=\s*[!.?]|\s*$)`, "iu"),
```

#### 2026. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20285-L20286` → after: `L20285-L20286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20285-L20286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20285-L20286) · [Before (L20285-L20286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20285-L20286)

```diff
-   const fs = (0, YD.i)(Qs.toLowerCase());
-   return new RegExp(`(?:^|[^\\p{L}\\p{N}])${fs}(?![\\p{L}\\p{N}])`, "u").test(function(ss) {
+   const Ox = (0, Eh.h)(Hx.toLowerCase());
+   return new RegExp(`(?:^|[^\\p{L}\\p{N}])${Ox}(?![\\p{L}\\p{N}])`, "u").test(function(xx) {
```

#### 2027. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20294` → after: `L20294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20294) · [Before (L20294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20294)

```diff
-   for (let ws = Qs.start + 1; ws < Qs.end; ws++) IU.test(ss[ws]) ? Ts = !Ts : Ts && fs.push(ws);
+   for (let Kx = Hx.start + 1; Kx < Hx.end; Kx++) MD.test(xx[Kx]) ? rx = !rx : rx && Ox.push(Kx);
```

#### 2028. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20305` → after: `L20305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20305) · [Before (L20305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20305)

```diff
-         return void 0 === ls || Gr(fs, `${ws} Potion`) ? ss : `api.applyEffect(${Qs}, ${Ts}${ls}${Ts}, ${vr}, { inbuiltLevel: ${Ds&&Hr.has(Ks)?2:1} })`
+         return void 0 === Jx || Tm(Ox, `${Kx} Potion`) ? xx : `api.applyEffect(${Hx}, ${rx}${Jx}${rx}, ${cm}, { inbuiltLevel: ${hx&&tm.has(cx)?2:1} })`
```

#### 2029. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20315` → after: `L20315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20315) · [Before (L20315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20315)

```diff
-     for (let Ts = Qs.start + 1; Ts < Qs.end; Ts++) fs.has(Ts) || IU.test(ss[Ts]) || (ss[Ts] = ss[Ts].replace(Br, ((ss, Qs, fs, Ts) => void 0 === Qs ? Ts : `${Qs[0]}${fs}${Ts}`)))
+     for (let rx = Hx.start + 1; rx < Hx.end; rx++) Ox.has(rx) || MD.test(xx[rx]) || (xx[rx] = xx[rx].replace(Dm, ((xx, Hx, Ox, rx) => void 0 === Hx ? rx : `${Hx[0]}${Ox}${rx}`)))
```

#### 2030. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20331-L20332` → after: `L20331-L20332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20331-L20332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20331-L20332) · [Before (L20331-L20332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20331-L20332)

```diff
-   for (const as of jr(ss, Qs)) {
-     const Qs = ss[as];
+   for (const ix of am(xx, Hx)) {
+     const Hx = xx[ix];
```

#### 2031. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20338` → after: `L20338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20338) · [Before (L20338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20338)

```diff
-         Fs = null !== Ks && void 0 !== Ks ? Ks : ls;
+         tx = null !== cx && void 0 !== cx ? cx : Jx;
```

#### 2032. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20342-L20344` → after: `L20342-L20344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20342-L20344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20342-L20344) · [Before (L20342-L20344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20342-L20344)

```diff
-       if (!(null !== Ks ? !Gr(Ts, vs.replace(/^the\s+/i, "")) : !Nr.test(Hs) && !Gr(Ts, Hs) && !Gr(`${fs.from}\n${fs.to}`, Hs))) return ss;
-       const as = `${Ds.slice(0,Fs.index)}${Fs[1]}${ws}${Ds.slice(Fs.index+Fs[0].length)}`;
-       return as.includes(Qs) ? ss : (Us.set(Ds, as), `${Qs}${as}${Qs}`)
+       if (!(null !== cx ? !Tm(rx, Sx.replace(/^the\s+/i, "")) : !Am.test(ox) && !Tm(rx, ox) && !Tm(`${Ox.from}\n${Ox.to}`, ox))) return xx;
+       const ix = `${hx.slice(0,tx.index)}${tx[1]}${Kx}${hx.slice(tx.index+tx[0].length)}`;
+       return ix.includes(Hx) ? xx : (Dx.set(hx, ix), `${Hx}${ix}${Hx}`)
```

#### 2033. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20346` → after: `L20346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20346) · [Before (L20346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20346)

```diff
-     Ds !== Qs && (ss[as] = Ds, vs.push({
+     hx !== Hx && (xx[ix] = hx, Sx.push({
```

#### 2034. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20353-L20355` → after: `L20353-L20355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20353-L20355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20353-L20355) · [Before (L20353-L20355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20353-L20355)

```diff
-   for (let as = Qs.start; as < Qs.end; as++)
-     if (!Hs.has(as) && !IU.test(ss[as]))
-       for (const [Qs, fs] of Us) ss[as] = ss[as].split(`"${Qs}"`).join(`"${fs}"`);
+   for (let ix = Hx.start; ix < Hx.end; ix++)
+     if (!ox.has(ix) && !MD.test(xx[ix]))
+       for (const [Hx, Ox] of Dx) xx[ix] = xx[ix].split(`"${Hx}"`).join(`"${Ox}"`);
```

#### 2035. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20363` → after: `L20363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20363) · [Before (L20363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20363)

```diff
-     const fs = `${(0,YD.i)(ss)}(?![\\w$])`,
+     const Ox = `${(0,Eh.h)(xx)}(?![\\w$])`,
```

#### 2036. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20365` → after: `L20365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20365) · [Before (L20365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20365)

```diff
-     return [new RegExp(`\\bsetTimeout\\s*\\(${Ts}${fs}`), new RegExp(`\\b(?:Date\\.now\\(\\)|now|currentTime)\\s*\\+${Ts}${fs}`), new RegExp(`(?:^|[^\\w$.])${fs}[^;]*\\+\\s*(?:Date\\.now\\(\\)|now|currentTime)\\b`), new RegExp(`\\b(?:Date\\.now\\(\\)|now)\\s*-\\s*[\\w$.[\\]]+\\s* … [truncated]
+     return [new RegExp(`\\bsetTimeout\\s*\\(${rx}${Ox}`), new RegExp(`\\b(?:Date\\.now\\(\\)|now|currentTime)\\s*\\+${rx}${Ox}`), new RegExp(`(?:^|[^\\w$.])${Ox}[^;]*\\+\\s*(?:Date\\.now\\(\\)|now|currentTime)\\b`), new RegExp(`\\b(?:Date\\.now\\(\\)|now)\\s*-\\s*[\\w$.[\\]]+\\s* … [truncated]
```

#### 2037. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20374` → after: `L20374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20374) · [Before (L20374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20374)

```diff
-   const ws = Math.min((0, YD.U)(ss, Qs), fs);
+   const Kx = Math.min((0, Eh.S)(xx, Hx), Ox);
```

#### 2038. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20378` → after: `L20378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20378) · [Before (L20378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20378)

```diff
-     Fs = (0, YD.U)(ls, 0),
+     tx = (0, Eh.S)(Jx, 0),
```

#### 2039. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20383-L20384` → after: `L20383-L20384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20383-L20384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20383-L20384) · [Before (L20383-L20384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20383-L20384)

```diff
-     Hs = /^\s*[*_]*(?:this|that|it|doing this)\b/i.test(vs) || /\b(?:longer|shorter|more|extra|bigger|slower)\b/i.test(vs) && Us.some((ss => new RegExp(`\\b${ss}`, "i").test(vs)));
-   return "" !== ls.trim() && Hs && (Ds = `${Ds} ${vs}`, Ks = ws + Fs), {
+     ox = /^\s*[*_]*(?:this|that|it|doing this)\b/i.test(Sx) || /\b(?:longer|shorter|more|extra|bigger|slower)\b/i.test(Sx) && Dx.some((xx => new RegExp(`\\b${xx}`, "i").test(Sx)));
+   return "" !== Jx.trim() && ox && (hx = `${hx} ${Sx}`, cx = Kx + tx), {
```

#### 2040. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20395` → after: `L20395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20395) · [Before (L20395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20395)

```diff
-     const Ks = null !== (ws = null === (Ds = fs[Ts + 1]) || void 0 === Ds ? void 0 : Ds.start) && void 0 !== ws ? ws : ss.length,
+     const cx = null !== (Kx = null === (hx = Ox[rx + 1]) || void 0 === hx ? void 0 : hx.start) && void 0 !== Kx ? Kx : xx.length,
```

#### 2041. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20419-L20420` → after: `L20419-L20420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20419-L20420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20419-L20420) · [Before (L20419-L20420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20419-L20420)

```diff
-   const Qs = `\`${ss.event}\``;
-   return ss.clusterShare >= 90 ? `where your ${Qs} events happen` : ss.clusterShare >= 50 ? `where most of your ${Qs} events happen` : `where the most ${Qs} events happen`
+   const Hx = `\`${xx.event}\``;
+   return xx.clusterShare >= 90 ? `where your ${Hx} events happen` : xx.clusterShare >= 50 ? `where most of your ${Hx} events happen` : `where the most ${Hx} events happen`
```

#### 2042. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20429-L20430` → after: `L20429-L20430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20429-L20430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20429-L20430) · [Before (L20429-L20430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20429-L20430)

```diff
-   const Ks = (null !== (Ts = null === (ws = ss.match(/`/g)) || void 0 === ws ? void 0 : ws.length) && void 0 !== Ts ? Ts : 0) % 2 === 1,
-     ls = !mr.test(ss) || /\/\/|\/\*/.test(ss) || Ks ? null : null !== (Ds = (0, gD.f)(ss, qr, (0, gD.l)("\\w."))[0]) && void 0 !== Ds ? Ds : null;
+   const cx = (null !== (rx = null === (Kx = xx.match(/`/g)) || void 0 === Kx ? void 0 : Kx.length) && void 0 !== rx ? rx : 0) % 2 === 1,
+     Jx = !lm.test(xx) || /\/\/|\/\*/.test(xx) || cx ? null : null !== (hx = (0, Rh.g)(xx, nm, (0, Rh.l)("\\w."))[0]) && void 0 !== hx ? hx : null;
```

#### 2043. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20438` → after: `L20438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20438) · [Before (L20438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20438)

```diff
-       return 1 !== Ts.length ? null : `your ${"spawn"===Ts[0].place?"spawn point":"lobby"} from ${Ts[0].from}`
+       return 1 !== rx.length ? null : `your ${"spawn"===rx[0].place?"spawn point":"lobby"} from ${rx[0].from}`
```

#### 2044. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20440` → after: `L20440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20440) · [Before (L20440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20440)

```diff
-   return null === vs ? ss : (fs.add(Fs), `${ss.trimEnd()} // ${vs}`)
+   return null === Sx ? xx : (Ox.add(tx), `${xx.trimEnd()} // ${Sx}`)
```

#### 2045. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20444-L20445` → after: `L20444-L20445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20444-L20445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20444-L20445) · [Before (L20444-L20445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20444-L20445)

```diff
-   const [fs, Ts] = ss.event.split(": "), ws = (0, YD.E)(fs).every((ss => "death" === On(ss))) ? void 0 === Ts || "" === Ts ? "deaths" : "fall" === On(Ts) ? "falls" : `${Ts} deaths` : `\`${ss.event}\` events`;
-   return Qs || "" === ss.category ? ws : `${ws} in ${ss.category}`
+   const [Ox, rx] = xx.event.split(": "), Kx = (0, Eh.E)(Ox).every((xx => "death" === jT(xx))) ? void 0 === rx || "" === rx ? "deaths" : "fall" === jT(rx) ? "falls" : `${rx} deaths` : `\`${xx.event}\` events`;
+   return Hx || "" === xx.category ? Kx : `${Kx} in ${xx.category}`
```

#### 2046. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20472` → after: `L20472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20472) · [Before (L20472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20472)

```diff
-     const Ks = ss.markdown.split("\n").map((ss => IU.test(ss) ? (fs = !fs, ss) : fs ? br(ss, Qs, Ts) : /^\s*#/.test(ss) ? ss : function(ss, Qs, fs) {
+     const cx = xx.markdown.split("\n").map((xx => MD.test(xx) ? (Ox = !Ox, xx) : Ox ? Lm(xx, Hx, rx) : /^\s*#/.test(xx) ? xx : function(xx, Hx, Ox) {
```

#### 2047. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20484` → after: `L20484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20484) · [Before (L20484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20484)

```diff
-               ls = !/[\w$]/.test(null !== (fs = ss[Ds]) && void 0 !== fs ? fs : "") && !(/^[\w$]/.test(Qs) && /[\w$]/.test(null !== (Ts = ss[ws - 1]) && void 0 !== Ts ? Ts : "")),
+               Jx = !/[\w$]/.test(null !== (Ox = xx[hx]) && void 0 !== Ox ? Ox : "") && !(/^[\w$]/.test(Hx) && /[\w$]/.test(null !== (rx = xx[Kx - 1]) && void 0 !== rx ? rx : "")),
```

#### 2048. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20499` → after: `L20499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20499) · [Before (L20499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20499)

```diff
-           text: ` (${Fs.note})`
+           text: ` (${tx.note})`
```

#### 2049. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20519` → after: `L20519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20519) · [Before (L20519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20519)

```diff
-             text: ` (the spot with the most ${Wr(Hs,fs.isOneCategory)})`
+             text: ` (the spot with the most ${Vm(ox,Ox.isOneCategory)})`
```

#### 2050. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20531` → after: `L20531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20531) · [Before (L20531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20531)

```diff
-     return Ds ||= Ks !== ss.markdown, Ks === ss.markdown ? ss : {
+     return hx ||= cx !== xx.markdown, cx === xx.markdown ? xx : {
```

#### 2051. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20545-L20546` → after: `L20545-L20546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20545-L20546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20545-L20546) · [Before (L20545-L20546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20545-L20546)

```diff
-   Qu = new RegExp(String.raw`^\s*,?\s*${su}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "i"),
-   fu = new RegExp(String.raw`\b${su}\s+(?:the\s+|your\s+|their\s+)([a-z]+)(?:\s+(?:area|zone))?\s*(?:,\s*|\(\s*|\bat\s+|\baround\s+)$`, "i"),
+   ym = new RegExp(String.raw`^\s*,?\s*${km}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "i"),
+   xs = new RegExp(String.raw`\b${km}\s+(?:the\s+|your\s+|their\s+)([a-z]+)(?:\s+(?:area|zone))?\s*(?:,\s*|\(\s*|\bat\s+|\baround\s+)$`, "i"),
```

#### 2052. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20549-L20550` → after: `L20549-L20550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20549-L20550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20549-L20550) · [Before (L20549-L20550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20549-L20550)

```diff
-   Du = new RegExp(String.raw`${wu}(?:the\s+(?:area|spot|place)\s+(?:at|near|around)\s+)?\(?$`, "i"),
-   Ku = new RegExp(String.raw`${wu}(?:the\s+|your\s+)?(?!(?:nearest|closest)\b)([A-Za-z]+)(?:\s+(?:area|zone|spot|field|pen|patch))?\b`, "gi"),
+   rs = new RegExp(String.raw`${Os}(?:the\s+(?:area|spot|place)\s+(?:at|near|around)\s+)?\(?$`, "i"),
+   Ks = new RegExp(String.raw`${Os}(?:the\s+|your\s+)?(?!(?:nearest|closest)\b)([A-Za-z]+)(?:\s+(?:area|zone|spot|field|pen|patch))?\b`, "gi"),
```

#### 2053. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20555-L20556` → after: `L20555-L20556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20555-L20556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20555-L20556) · [Before (L20555-L20556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20555-L20556)

```diff
-     [new RegExp(String.raw`(${Fu})(?:[Pp]lace\s+)?P\d+\s*\((\**x\s*[:=]?\s*-?\d[^()\n]*?\bz\s*[:=]?\s*-?\d+(?:\s*(?:to|-)\s*-?\d+)?\**)\)`, "g"), "$1$2"],
-     [new RegExp(String.raw`(${Fu}|\()(?:[Pp]lace\s+)?P\d+,\s*(?=\**x\s*[:=]?\s*-?\d[^\n]{0,24}?\bz\s*[:=]?\s*-?\d)`, "g"), "$1"]
+     [new RegExp(String.raw`(${cs})(?:[Pp]lace\s+)?P\d+\s*\((\**x\s*[:=]?\s*-?\d[^()\n]*?\bz\s*[:=]?\s*-?\d+(?:\s*(?:to|-)\s*-?\d+)?\**)\)`, "g"), "$1$2"],
+     [new RegExp(String.raw`(${cs}|\()(?:[Pp]lace\s+)?P\d+,\s*(?=\**x\s*[:=]?\s*-?\d[^\n]{0,24}?\bz\s*[:=]?\s*-?\d)`, "g"), "$1"]
```

#### 2054. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20573` → after: `L20573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20573) · [Before (L20573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20573)

```diff
-   if (1 !== new Set(ws.map((ss => `${ss.category}\n${Hu(ss.event)}`))).size) return null;
+   if (1 !== new Set(Kx.map((xx => `${xx.category}\n${Ds(xx.event)}`))).size) return null;
```

#### 2055. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20588-L20589` → after: `L20588-L20589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20588-L20589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20588-L20589) · [Before (L20588-L20589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20588-L20589)

```diff
-           fs = `${ss.x},${ss.z}`,
-           Us = null !== (Ds = Ts.get(fs)) && void 0 !== Ds ? Ds : {
+           Ox = `${xx.x},${xx.z}`,
+           Dx = null !== (hx = rx.get(Ox)) && void 0 !== hx ? hx : {
```

#### 2056. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20595` → after: `L20595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20595) · [Before (L20595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20595)

```diff
-             y: null !== (Ks = ss.y) && void 0 !== Ks ? Ks : 0,
+             y: null !== (cx = xx.y) && void 0 !== cx ? cx : 0,
```

#### 2057. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20599` → after: `L20599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20599) · [Before (L20599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20599)

```diff
-         if (Us.count += Qs, Us.sumX += (null !== (ls = ss.centreX) && void 0 !== ls ? ls : ss.x + ws) * Qs, Us.sumZ += (null !== (Fs = ss.centreZ) && void 0 !== Fs ? Fs : ss.z + ws) * Qs, Qs > Us.yCount) Us.y = null !== (vs = ss.y) && void 0 !== vs ? vs : 0, Us.yCount = Qs;
+         if (Dx.count += Hx, Dx.sumX += (null !== (Jx = xx.centreX) && void 0 !== Jx ? Jx : xx.x + Kx) * Hx, Dx.sumZ += (null !== (tx = xx.centreZ) && void 0 !== tx ? tx : xx.z + Kx) * Hx, Hx > Dx.yCount) Dx.y = null !== (Sx = xx.y) && void 0 !== Sx ? Sx : 0, Dx.yCount = Hx;
```

#### 2058. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20611-L20613` → after: `L20611-L20613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20611-L20613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20611-L20613) · [Before (L20611-L20613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20611-L20613)

```diff
-     let as = !0;
-     for (; as;) {
-       as = !1;
+     let ix = !0;
+     for (; ix;) {
+       ix = !1;
```

#### 2059. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20615` → after: `L20615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20615) · [Before (L20615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20615)

```diff
-         !Hs.includes(ss) && Hs.some((Qs => Math.abs(Qs.x - ss.x) <= QM && Math.abs(Qs.z - ss.z) <= QM)) && (Hs.push(ss), as = !0)
+         !ox.includes(xx) && ox.some((Hx => Math.abs(Hx.x - xx.x) <= HN && Math.abs(Hx.z - xx.z) <= HN)) && (ox.push(xx), ix = !0)
```

#### 2060. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20639` → after: `L20639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20639) · [Before (L20639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20639)

```diff
-     return Qs ? dn(ss) : `x ${Math.round(ss.centreX)}, z ${Math.round(ss.centreZ)}`
+     return Hx ? MT(xx) : `x ${Math.round(xx.centreX)}, z ${Math.round(xx.centreZ)}`
```

#### 2061. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20644` → after: `L20644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20644) · [Before (L20644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20644)

```diff
-     return Qs === fs ? `${Qs}` : `${Qs} to ${fs}`
+     return Hx === Ox ? `${Hx}` : `${Hx} to ${Ox}`
```

#### 2062. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20646` → after: `L20646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20646) · [Before (L20646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20646)

```diff
-   return `x ${Ts(fs.map((ss=>Math.round(ss.centreX))))}, z ${Ts(fs.map((ss=>Math.round(ss.centreZ))))}`
+   return `x ${rx(Ox.map((xx=>Math.round(xx.centreX))))}, z ${rx(Ox.map((xx=>Math.round(xx.centreZ))))}`
```

#### 2063. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20655` → after: `L20655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20655) · [Before (L20655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20655)

```diff
-   }, Ds = Qs.reduce(((ss, Qs) => ws(Qs) < ws(ss) ? Qs : ss));
+   }, hx = Hx.reduce(((xx, Hx) => Kx(Hx) < Kx(xx) ? Hx : xx));
```

#### 2064. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20667` → after: `L20667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20667) · [Before (L20667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20667)

```diff
-       for (const Ts of Qs) null !== Ts.event && Ts.words.includes(ss) && fs.set(`${Ts.category}\n${Hu(Ts.event)}`, ss)
+       for (const rx of Hx) null !== rx.event && rx.words.includes(xx) && Ox.set(`${rx.category}\n${Ds(rx.event)}`, xx)
```

#### 2065. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20692` → after: `L20692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20692) · [Before (L20692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20692)

```diff
- function Nu(ss, Qs) {
+ function as(xx, Hx) {
```

#### 2066. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20707` → after: `L20707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20707) · [Before (L20707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20707)

```diff
-     const Us = 0 === Qs.length ? Fs : function(ss, Qs, fs, Ts) {
+     const Dx = 0 === Hx.length ? tx : function(xx, Hx, Ox, rx) {
```

#### 2067. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20735` → after: `L20735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20735) · [Before (L20735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20735)

```diff
-               var ls, Fs, vs, Us, Hs, as;
+               var Jx, tx, Sx, Dx, ox, ix;
```

#### 2068. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20747` → after: `L20747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20747) · [Before (L20747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20747)

```diff
-                   ls = ss.slice(0, ns) + Cs.slice(null !== (Bs = null === Ks || void 0 === Ks ? void 0 : Ks[0].length) && void 0 !== Bs ? Bs : 0);
+                   Jx = xx.slice(0, Tx) + Wx.slice(null !== (Xx = null === cx || void 0 === cx ? void 0 : cx[0].length) && void 0 !== Xx ? Xx : 0);
```

#### 2069. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20752` → after: `L20752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20752) · [Before (L20752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20752)

```diff
-                     Fs = null === Ks || fs ? "" : ws ? null !== (Os = Ks[1]) && void 0 !== Os ? Os : "" : `${null!==(As=Ks[1])&&void 0!==As?As:""}, where ${Qs.clusterShare}% of \`${Qs.event}\` events happen`;
+                     tx = null === cx || Ox ? "" : Kx ? null !== (Ix = cx[1]) && void 0 !== Ix ? Ix : "" : `${null!==(jx=cx[1])&&void 0!==jx?jx:""}, where ${Hx.clusterShare}% of \`${Hx.event}\` events happen`;
```

#### 2070. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20764-L20765` → after: `L20764-L20765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20764-L20765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20764-L20765) · [Before (L20764-L20765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20764-L20765)

```diff
-                 hs = null !== (ls = null === ks || void 0 === ks ? void 0 : ks[1]) && void 0 !== ls ? ls : null === (Fs = fu.exec(Gs)) || void 0 === Fs ? void 0 : Fs[1],
-                 Zs = null !== (vs = null === (Us = yu.exec(Cs.slice(null !== (Hs = null === ks || void 0 === ks ? void 0 : ks[0].length) && void 0 !== Hs ? Hs : 0))) || void 0 === Us ? void 0 : Us[1]) && void 0 !== vs ? vs : "",
+                 Fx = null !== (Jx = null === Yx || void 0 === Yx ? void 0 : Yx[1]) && void 0 !== Jx ? Jx : null === (tx = xs.exec(zx)) || void 0 === tx ? void 0 : tx[1],
+                 ux = null !== (Sx = null === (Dx = As.exec(Wx.slice(null !== (ox = null === Yx || void 0 === Yx ? void 0 : Yx[0].length) && void 0 !== ox ? ox : 0))) || void 0 === Dx ? void 0 : Dx[1]) && void 0 !== Sx ? Sx : "",
```

#### 2071. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20770` → after: `L20770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20770) · [Before (L20770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20770)

```diff
-                   return nu(ss, ns, Ns + (null !== (Qs = null === ks || void 0 === ks ? void 0 : ks[0].length) && void 0 !== Qs ? Qs : 0), Ls, Ts)
+                   return Ts(xx, Tx, ax + (null !== (Hx = null === Yx || void 0 === Yx ? void 0 : Yx[0].length) && void 0 !== Hx ? Hx : 0), dx, rx)
```

#### 2072. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20781` → after: `L20781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20781) · [Before (L20781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20781)

```diff
-               const rs = 1 === Qs.length ? null === (as = Tu.exec(Cs)) || void 0 === as ? void 0 : as[1] : void 0,
+               const Mx = 1 === Hx.length ? null === (ix = Hs.exec(Wx)) || void 0 === ix ? void 0 : ix[1] : void 0,
```

#### 2073. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20804` → after: `L20804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20804) · [Before (L20804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20804)

```diff
-                 to: ` at ${Ou(Ks,!1)}`,
+                 to: ` at ${Xs(cx,!1)}`,
```

#### 2074. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20823-L20827` → after: `L20823-L20827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20823-L20827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20823-L20827) · [Before (L20823-L20827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20823-L20827)

```diff
-       for (const as of [...vs].sort(((ss, Qs) => Qs.start - ss.start))) Ts.repairs.push({
-         from: Us.slice(as.start, as.end),
-         to: as.to.trim(),
-         spot: as.spot
-       }), Us = Us.slice(0, as.start) + as.to + Us.slice(as.end);
+       for (const ix of [...Sx].sort(((xx, Hx) => Hx.start - xx.start))) rx.repairs.push({
+         from: Dx.slice(ix.start, ix.end),
+         to: ix.to.trim(),
+         spot: ix.spot
+       }), Dx = Dx.slice(0, ix.start) + ix.to + Dx.slice(ix.end);
```

#### 2075. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20829-L20831` → after: `L20829-L20831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20829-L20831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20829-L20831) · [Before (L20829-L20831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20829-L20831)

```diff
-       for (const as of Fs) void 0 !== as.anchorStart && Ts.notes.push({
-         anchor: Us.slice(Hs(as.anchorStart), Hs(as.start)),
-         note: as.to
+       for (const ix of tx) void 0 !== ix.anchorStart && rx.notes.push({
+         anchor: Dx.slice(ox(ix.anchorStart), ox(ix.start)),
+         note: ix.to
```

#### 2076. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20880` → after: `L20880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20880) · [Before (L20880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20880)

```diff
-         return null === Qs ? null : "-" === ss.text ? -Qs : Qs
+         return null === Hx ? null : "-" === xx.text ? -Hx : Hx
```

#### 2077. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20896` → after: `L20896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20896) · [Before (L20896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20896)

```diff
-         ss = Qs ? ss / Ds : ss * Ds
+         xx = Hx ? xx / hx : xx * hx
```

#### 2078. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20907` → after: `L20907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20907) · [Before (L20907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20907)

```diff
-         ss = Qs ? ss - ws : ss + ws
+         xx = Hx ? xx - Kx : xx + Kx
```

#### 2079. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20912` → after: `L20912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20912) · [Before (L20912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20912)

```diff
-   return null !== ls && fs === Qs.length && Number.isFinite(ls) ? ls : null
+   return null !== Jx && Ox === Hx.length && Number.isFinite(Jx) ? Jx : null
```

#### 2080. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20918` → after: `L20918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20918) · [Before (L20918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20918)

```diff
- const ju = `\\b(${tH})\\b`,
+ const Ws = `\\b(${uo})\\b`,
```

#### 2081. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20920-L20921` → after: `L20920-L20921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20920-L20921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20920-L20921) · [Before (L20920-L20921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20920-L20921)

```diff
-   ku = new RegExp(`${ju}${`((?:(?!\\b(?:${tH})\\b|\\.\\s|[!?;\\n]).){0,80}?)`}(?:\\bfrom\\s+${Cu}\\s+to\\s+|${Cu}\\s*(?:\u2192|->)\\s*)${Cu}`, "gi"),
-   hu = new RegExp(`${ju}[*_]*\\s+${Cu}\\s+to\\s+${Cu}`, "gi"),
+   Fs = new RegExp(`${Ws}${`((?:(?!\\b(?:${uo})\\b|\\.\\s|[!?;\\n]).){0,80}?)`}(?:\\bfrom\\s+${Ys}\\s+to\\s+|${Ys}\\s*(?:\u2192|->)\\s*)${Ys}`, "gi"),
+   us = new RegExp(`${Ws}[*_]*\\s+${Ys}\\s+to\\s+${Ys}`, "gi"),
```

#### 2082. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20938` → after: `L20938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20938) · [Before (L20938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20938)

```diff
-     if ((null !== (Qs = ss.slice(0, Fs).match(/`/g)) && void 0 !== Qs ? Qs : []).length % 2 === 1) return ls;
+     if ((null !== (Hx = xx.slice(0, tx).match(/`/g)) && void 0 !== Hx ? Hx : []).length % 2 === 1) return Jx;
```

#### 2083. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20940` → after: `L20940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20940) · [Before (L20940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20940)

```diff
-     return null === Us || Us === ls ? ls : (Ts++, Us)
+     return null === Dx || Dx === Jx ? Jx : (rx++, Dx)
```

#### 2084. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20961` → after: `L20961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20961) · [Before (L20961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20961)

```diff
-     for (const Ts of null !== (fs = null === ss || void 0 === ss ? void 0 : ss.constants) && void 0 !== fs ? fs : []) {
+     for (const rx of null !== (Ox = null === xx || void 0 === xx ? void 0 : xx.constants) && void 0 !== Ox ? Ox : []) {
```

#### 2085. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20974` → after: `L20974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20974) · [Before (L20974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20974)

```diff
-         const [fs, Ts, ws, Ds, Ks, ls] = ss, Fs = null !== Ds && void 0 !== Ds ? Ds : Ks;
+         const [Ox, rx, Kx, hx, cx, Jx] = xx, tx = null !== hx && void 0 !== hx ? hx : cx;
```

#### 2086. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20986` → after: `L20986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20986) · [Before (L20986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20986)

```diff
-           vs = Lu.test(Fs) ? null !== (Ts = fs.get(Fs)) && void 0 !== Ts ? Ts : null : cu(Ks),
+           Sx = Gs.test(tx) ? null !== (rx = Ox.get(tx)) && void 0 !== rx ? rx : null : Ps(cx),
```

#### 2087. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20993` → after: `L20993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L20993) · [Before (L20993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L20993)

```diff
-     markdown: 0 === ws ? ss : Ds.join("\n"),
+     markdown: 0 === Kx ? xx : hx.join("\n"),
```

#### 2088. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21021` → after: `L21021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21021) · [Before (L21021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21021)

```diff
-         const Qs = Ts.indexOf(`\`${ss}\``);
+         const Hx = rx.indexOf(`\`${xx}\``);
```

#### 2089. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21024` → after: `L21024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21024) · [Before (L21024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21024)

```diff
-       const Qs = (0, gD.f)(Ts, new RegExp(`${(0,YD.i)(ss)}(?![\\w$])`), gD.n)[0];
+       const Hx = (0, Rh.g)(rx, new RegExp(`${(0,Eh.h)(xx)}(?![\\w$])`), Rh.m)[0];
```

#### 2090. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21083` → after: `L21083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21083) · [Before (L21083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21083)

```diff
-     return (null !== (Qs = ss.messages) && void 0 !== Qs ? Qs : []).some((ss => {
+     return (null !== (Hx = xx.messages) && void 0 !== Hx ? Hx : []).some((xx => {
```

#### 2091. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21121` → after: `L21121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21121) · [Before (L21121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21121)

```diff
-     markdown: 0 === Ts.length ? ss : ws.join("\n"),
+     markdown: 0 === rx.length ? xx : Kx.join("\n"),
```

#### 2092. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21137` → after: `L21137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21137) · [Before (L21137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21137)

```diff
-     return Pu(ss) && (null !== (Qs = ss.match(/\p{L}/gu)) && void 0 !== Qs ? Qs : []).length >= 4
+     return ks(xx) && (null !== (Hx = xx.match(/\p{L}/gu)) && void 0 !== Hx ? Hx : []).length >= 4
```

#### 2093. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21143` → after: `L21143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21143) · [Before (L21143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21143)

```diff
-       return ss.length < Xu ? null : `${ss.replace(/\.+$/,"")}\u2026`
+       return xx.length < gs ? null : `${xx.replace(/\.+$/,"")}\u2026`
```

#### 2094. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21148` → after: `L21148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21148) · [Before (L21148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21148)

```diff
-     return `${(ws>bu/2?Ts.slice(0,ws):Ts).replace(/[\s,.;:!?-]+$/,"")}\u2026`
+     return `${(Kx>Bs/2?rx.slice(0,Kx):rx).replace(/[\s,.;:!?-]+$/,"")}\u2026`
```

#### 2095. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21151` → after: `L21151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21151) · [Before (L21151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21151)

```diff
-     words: `"${Qs}"`,
+     words: `"${Hx}"`,
```

#### 2096. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21169` → after: `L21169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21169) · [Before (L21169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21169)

```diff
-       return null !== (Qs = ss.messages) && void 0 !== Qs ? Qs : ss.playerText.map((ss => ({
+       return null !== (Hx = xx.messages) && void 0 !== Hx ? Hx : xx.playerText.map((xx => ({
```

#### 2097. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21193` → after: `L21193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21193) · [Before (L21193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21193)

```diff
-   const ws = Su(null !== (Qs = ss.messages) && void 0 !== Qs ? Qs : [], (ss => {
+   const Kx = vs(null !== (Hx = xx.messages) && void 0 !== Hx ? Hx : [], (xx => {
```

#### 2098. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21204` → after: `L21204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21204) · [Before (L21204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21204)

```diff
-   const fs = Su(null !== (Qs = ss.messages) && void 0 !== Qs ? Qs : [], (ss => {
+   const Ox = vs(null !== (Hx = xx.messages) && void 0 !== Hx ? Hx : [], (xx => {
```

#### 2099. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21217` → after: `L21217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21217) · [Before (L21217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21217)

```diff
-   const fs = Su(null !== (Qs = ss.messages) && void 0 !== Qs ? Qs : [], (ss => {
+   const Ox = vs(null !== (Hx = xx.messages) && void 0 !== Hx ? Hx : [], (xx => {
```

#### 2100. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21234` → after: `L21234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21234) · [Before (L21234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21234)

```diff
-         values: (null !== (Qs = ss[2]) && void 0 !== Qs ? Qs : "").split(/,\s*/).filter((ss => "" !== ss.trim()))
+         values: (null !== (Hx = xx[2]) && void 0 !== Hx ? Hx : "").split(/,\s*/).filter((xx => "" !== xx.trim()))
```

#### 2101. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21238` → after: `L21238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21238) · [Before (L21238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21238)

```diff
-   return fs.length > 0 ? fs : ss.events
+   return Ox.length > 0 ? Ox : xx.events
```

#### 2102. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21257` → after: `L21257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21257) · [Before (L21257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21257)

```diff
-       return 0 === fs.length ? null : fs.length < ss.length ? `${fs.join(", ")}, \u2026` : fs.join(", ")
+       return 0 === Ox.length ? null : Ox.length < xx.length ? `${Ox.join(", ")}, \u2026` : Ox.join(", ")
```

#### 2103. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21260` → after: `L21260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21260) · [Before (L21260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21260)

```diff
-     words: `(${Ts})`,
+     words: `(${rx})`,
```

#### 2104. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21287` → after: `L21287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21287) · [Before (L21287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21287)

```diff
-     words: `${Ts.replace(/(^|\s)([a-z])/g,((ss,Qs,fs)=>Qs+fs.toUpperCase()))}${/\bboss$/.test(Ts)?"":" boss"}`,
+     words: `${rx.replace(/(^|\s)([a-z])/g,((xx,Hx,Ox)=>Hx+Ox.toUpperCase()))}${/\bboss$/.test(rx)?"":" boss"}`,
```

#### 2105. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21296` → after: `L21296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21296) · [Before (L21296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21296)

```diff
-   aI = new RegExp(`(?:^|[._])(?:(?:ROUND|MATCH|GAME)_?(?:TIME|LENGTH|DURATION)${HI}?|(?:ROUND|MATCH|GAME)${HI}|TIME_?LIMIT${HI}?)$`),
+   In = new RegExp(`(?:^|[._])(?:(?:ROUND|MATCH|GAME)_?(?:TIME|LENGTH|DURATION)${Xn}?|(?:ROUND|MATCH|GAME)${Xn}|TIME_?LIMIT${Xn}?)$`),
```

#### 2106. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21305` → after: `L21305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21305) · [Before (L21305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21305)

```diff
-     Ds = /MS\b|MILLI/.test(ws) || /\*\s*1000\b/.test(Qs) ? Ts / 1e3 : /SEC/.test(ws) ? Ts : /MIN/.test(ws) ? 60 * Ts : null;
+     hx = /MS\b|MILLI/.test(Kx) || /\*\s*1000\b/.test(Hx) ? rx / 1e3 : /SEC/.test(Kx) ? rx : /MIN/.test(Kx) ? 60 * rx : null;
```

#### 2107. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21307` → after: `L21307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21307) · [Before (L21307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21307)

```diff
-   if (Ds < 60) return `${Ds} second${1===Ds?"":"s"}`;
+   if (hx < 60) return `${hx} second${1===hx?"":"s"}`;
```

#### 2108. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21309` → after: `L21309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21309) · [Before (L21309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21309)

```diff
-   return Number.isInteger(2 * Ks) ? `${Ks} minute${1===Ks?"":"s"}` : null
+   return Number.isInteger(2 * cx) ? `${cx} minute${1===cx?"":"s"}` : null
```

#### 2109. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21327` → after: `L21327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21327) · [Before (L21327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21327)

```diff
-     words: `\`${Ts} = ${ws}\``,
+     words: `\`${rx} = ${Kx}\``,
```

#### 2110. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21368` → after: `L21368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21368) · [Before (L21368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21368)

```diff
-     let as;
+     let ix;
```

#### 2111. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21371-L21372` → after: `L21371-L21372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21371-L21372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21371-L21372) · [Before (L21371-L21372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21371-L21372)

```diff
-       as = `${Hs?"Your":"your"} ${vs} ${fs.words}`
-     } else if ("boss" === Qs) as = `${Fs} ${vs}${fs.words}`;
+       ix = `${ox?"Your":"your"} ${Sx} ${Ox.words}`
+     } else if ("boss" === Hx) ix = `${tx} ${Sx}${Ox.words}`;
```

#### 2112. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21375` → after: `L21375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21375) · [Before (L21375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21375)

```diff
-       const Qs = null !== (ws = fs.length) && void 0 !== ws ? ws : null,
+       const Hx = null !== (Kx = Ox.length) && void 0 !== Kx ? Kx : null,
```

#### 2113. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21377-L21380` → after: `L21377-L21380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21377-L21380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21377-L21380) · [Before (L21377-L21380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21377-L21380)

```diff
-         Ds = null !== Ts && (0, gD.f)(ss, new RegExp(`${Ts.replace(".","\\.")}(?![\\d.])`), (0, gD.l)("\\d.")).length > 0;
-       as = `${Fs} ${vs} (${null===Qs||Ds?fs.words:`${fs.words.slice(0,-1)} // ${Qs}\``})`
-     } else as = `${Hs?"Your":"your"} ${vs} (${fs.words})`;
-     return `${ss.slice(0,Ks)}${as}${ss.slice(ls)}`
+         hx = null !== rx && (0, Rh.g)(xx, new RegExp(`${rx.replace(".","\\.")}(?![\\d.])`), (0, Rh.l)("\\d.")).length > 0;
+       ix = `${tx} ${Sx} (${null===Hx||hx?Ox.words:`${Ox.words.slice(0,-1)} // ${Hx}\``})`
+     } else ix = `${ox?"Your":"your"} ${Sx} (${Ox.words})`;
+     return `${xx.slice(0,cx)}${ix}${xx.slice(Jx)}`
```

#### 2114. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21452` → after: `L21452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21452) · [Before (L21452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21452)

```diff
-   return ss.length > jI ? `${(0,YD.p)(ss,jI-1).trimEnd()}\u2026` : ss
+   return xx.length > Fn ? `${(0,Eh.l)(xx,Fn-1).trimEnd()}\u2026` : xx
```

#### 2115. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21457` → after: `L21457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21457) · [Before (L21457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21457)

```diff
-   const Ds = null !== (fs = ss.messages) && void 0 !== fs ? fs : [],
+   const hx = null !== (Ox = xx.messages) && void 0 !== Ox ? Ox : [],
```

#### 2116. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21461` → after: `L21461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21461) · [Before (L21461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21461)

```diff
-       return void 0 === ss ? null : null !== (Qs = null === (fs = /\bapi\.(\w+)/.exec(ss)) || void 0 === fs ? void 0 : fs[1]) && void 0 !== Qs ? Qs : null
+       return void 0 === xx ? null : null !== (Hx = null === (Ox = /\bapi\.(\w+)/.exec(xx)) || void 0 === Ox ? void 0 : Ox[1]) && void 0 !== Hx ? Hx : null
```

#### 2117. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21463` → after: `L21463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21463) · [Before (L21463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21463)

```diff
-   return null !== (Ts = null !== (ws = ls.find((ss => /\bwelcome\b/i.test(ss.text)))) && void 0 !== ws ? ws : ls[0]) && void 0 !== Ts ? Ts : null
+   return null !== (rx = null !== (Kx = Jx.find((xx => /\bwelcome\b/i.test(xx.text)))) && void 0 !== Kx ? Kx : Jx[0]) && void 0 !== rx ? rx : null
```

#### 2118. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21484-L21486` → after: `L21484-L21486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21484-L21486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21484-L21486) · [Before (L21484-L21486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21484-L21486)

```diff
-   for (let as = Qs.start + 1; as < Qs.end; as++) {
-     const Qs = ss[as];
-     if (!(as < fs && "" !== Qs.trim() && !/^\s*#/.test(Qs))) {
+   for (let ix = Hx.start + 1; ix < Hx.end; ix++) {
+     const Hx = xx[ix];
+     if (!(ix < Ox && "" !== Hx.trim() && !/^\s*#/.test(Hx))) {
```

#### 2119. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21491` → after: `L21491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21491) · [Before (L21491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21491)

```diff
-       ls = null === Ks ? Qs : Qs.slice(Ks[0].length);
+       Jx = null === cx ? Hx : Hx.slice(cx[0].length);
```

#### 2120. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21493` → after: `L21493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21493) · [Before (L21493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21493)

```diff
-       pI.test(ls) || !Ts.isAddStep(ls) ? Ds.push(Qs) : ws || (Ds.push(`${Ks[1]}${Ts.change}`), ws = !0);
+       En.test(Jx) || !rx.isAddStep(Jx) ? hx.push(Hx) : Kx || (hx.push(`${cx[1]}${rx.change}`), Kx = !0);
```

#### 2121. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21496` → after: `L21496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21496) · [Before (L21496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21496)

```diff
-     const Fs = (0, gD.v)(ls, /\s+(?=[A-Z`"])/g, (0, gD.s)(".!?")).flatMap((ss => !Ts.isAddSentence(ss) || pI.test(ss) ? [ss] : ws ? [] : (ws = !0, [Ts.change])));
+     const tx = (0, Rh.v)(Jx, /\s+(?=[A-Z`"])/g, (0, Rh.q)(".!?")).flatMap((xx => !rx.isAddSentence(xx) || En.test(xx) ? [xx] : Kx ? [] : (Kx = !0, [rx.change])));
```

#### 2122. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21508` → after: `L21508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21508) · [Before (L21508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21508)

```diff
-   Ds[vs] = `${Ge.exec(Ds[vs])[1]}replace the line \`${Ts.replacedLine}\``;
+   hx[Sx] = `${Yf.exec(hx[Sx])[1]}replace the line \`${rx.replacedLine}\``;
```

#### 2123. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21518-L21519` → after: `L21518-L21519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21518-L21519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21518-L21519) · [Before (L21518-L21519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21518-L21519)

```diff
-       const ls = (null !== (fs = Us.get(ws)) && void 0 !== fs ? fs : 0) + 1;
-       return Us.set(ws, ls), `${Ts[1]}${ls}${Ts[3]}${ss.slice(Ts[0].length)}`
+       const Jx = (null !== (Ox = Dx.get(Kx)) && void 0 !== Ox ? Ox : 0) + 1;
+       return Dx.set(Kx, Jx), `${rx[1]}${Jx}${rx[3]}${xx.slice(rx[0].length)}`
```

#### 2124. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21543-L21545` → after: `L21543-L21545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21543-L21545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21543-L21545) · [Before (L21543-L21545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21543-L21545)

```diff
-   YI = new RegExp(`^,?\\s*(?:that|which)\\s+(${zI})(?:s|es)?\\b\\s*`, "i"),
-   gI = new RegExp(`^,?\\s*(${zI.replace(/e\|/g,"|").replace(/e$/,"")})ing\\b\\s*`, "i"),
-   bI = new RegExp(`^,?\\s*to\\s+(${zI})\\b\\s*`, "i");
+   Zn = new RegExp(`^,?\\s*(?:that|which)\\s+(${Bn})(?:s|es)?\\b\\s*`, "i"),
+   gn = new RegExp(`^,?\\s*(${Bn.replace(/e\|/g,"|").replace(/e$/,"")})ing\\b\\s*`, "i"),
+   Cn = new RegExp(`^,?\\s*to\\s+(${Bn})\\b\\s*`, "i");
```

#### 2125. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21559` → after: `L21559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21559) · [Before (L21559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21559)

```diff
-       ws = null !== (fs = EI[Ts]) && void 0 !== fs ? fs : EI[`${Ts}e`];
+       Kx = null !== (Ox = wn[rx]) && void 0 !== Ox ? Ox : wn[`${rx}e`];
```

#### 2126. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21592` → after: `L21592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21592) · [Before (L21592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21592)

```diff
-     ls = null !== (Qs = null === (fs = CI.exec(Ks)) || void 0 === fs ? void 0 : fs[0]) && void 0 !== Qs ? Qs : "",
+     Jx = null !== (Hx = null === (Ox = un.exec(cx)) || void 0 === Ox ? void 0 : Ox[0]) && void 0 !== Hx ? Hx : "",
```

#### 2127. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21594` → after: `L21594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21594) · [Before (L21594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21594)

```diff
-     vs = null !== (Ts = null === (ws = kI.exec(Fs)) || void 0 === ws ? void 0 : ws[0]) && void 0 !== Ts ? Ts : "";
+     Sx = null !== (rx = null === (Kx = dn.exec(tx)) || void 0 === Kx ? void 0 : Kx[0]) && void 0 !== rx ? rx : "";
```

#### 2128. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21596` → after: `L21596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/120.js#L21596) · [Before (L21596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/120.js#L21596)

```diff
-     head: `${Ds[0]}${ls}`,
+     head: `${hx[0]}${Jx}`,
```
