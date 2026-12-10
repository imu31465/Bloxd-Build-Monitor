# Changed — Bundle Modifications Report (Part 069 / 073)

- **Updated at**: `2026-12-11T01:40 JST`
- **Part**: `69 / 73` (**456** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 068](part-068.md) · [Part 070 →](part-070.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (usu52f.2792ba6c → u5xdw.1043d2f9 · continued)

- **File**: `bundles/bloxd.io/main.js` (2050 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 219. `bundles/bloxd.io/main.js` (Changed code · before: `L6247` → after: `L6215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L6215) · [Before (L6247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L6247)

```diff
-             if (null === Es ? cs.next = cs : (cs.next = Es.next, Es.next = cs), ws.pending = cs, Es = ss.alternate, ss === QJ || null !== Es && Es === QJ) mJ = CJ = !0;
+             if (null === Zr ? Vr.next = Vr : (Vr.next = Zr.next, Zr.next = Vr), Wr.pending = Vr, Zr = rr.alternate, rr === Nd || null !== Zr && Zr === Nd) pd = Dd = !0;
```

#### 220. `bundles/bloxd.io/main.js` (Changed code · before: `L6449` → after: `L6417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L6417) · [Before (L6449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L6449)

```diff
-             return Es = ss.child, 0 === (ns & cs) && (ns = Es.memoizedProps, (Gs = null !== (Gs = Gs.compare) ? Gs : rn)(ns, us) && ss.ref === ws.ref) ? yK(ss, ws, cs) : (ws.flags |= 1, (ss = kb(Es, us)).ref = ws.ref, ss.return = ws, ws.child = ss)
+             return Zr = rr.child, 0 === (xr & Vr) && (xr = Zr.memoizedProps, (or = null !== (or = or.compare) ? or : lx)(xr, mr) && rr.ref === Wr.ref) ? FR(rr, Wr, Vr) : (Wr.flags |= 1, (rr = NX(Zr, mr)).ref = Wr.ref, rr.return = Wr, Wr.child = rr)
```

#### 221. `bundles/bloxd.io/main.js` (Changed code · before: `L6469` → after: `L6437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L6437) · [Before (L6469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L6469)

```diff
-                 if (0 === (1073741824 & Gs)) return ss = null !== cs ? cs.baseLanes | Gs : Gs, ws.lanes = ws.childLanes = 1073741824, ws.memoizedState = {
+                 if (0 === (1073741824 & or)) return rr = null !== Vr ? Vr.baseLanes | or : or, Wr.lanes = Wr.childLanes = 1073741824, Wr.memoizedState = {
```

#### 222. `bundles/bloxd.io/main.js` (Changed code · before: `L6486` → after: `L6454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L6454) · [Before (L6486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L6486)

```diff
-             var cs = Bc(Gs) ? Ic : zc.current;
+             var Vr = wV(or) ? AV : aV.current;
```

#### 223. `bundles/bloxd.io/main.js` (Changed code · before: `L6502` → after: `L6470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L6470) · [Before (L6502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L6502)

```diff
-               "object" === typeof os && null !== os ? os = gE(os) : os = ec(ws, os = Bc(Gs) ? Ic : zc.current);
+               "object" === typeof gr && null !== gr ? gr = KZ(gr) : gr = fV(Wr, gr = wV(or) ? AV : aV.current);
```

#### 224. `bundles/bloxd.io/main.js` (Changed code · before: `L6509` → after: `L6477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L6477) · [Before (L6509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L6509)

```diff
-               Es = ws.stateNode, yE(ss, ws), Ks = ws.memoizedProps, os = ws.type === ws.elementType ? Ks : PE(ws.type, Ks), Es.props = os, Us = ws.pendingProps, Ps = Es.context, "object" === typeof(bs = Gs.contextType) && null !== bs ? bs = gE(bs) : bs = ec(ws, bs = Bc(Gs) ? Ic : … [truncated]
+               Zr = Wr.stateNode, QZ(rr, Wr), dr = Wr.memoizedProps, gr = Wr.type === Wr.elementType ? dr : nZ(Wr.type, dr), Zr.props = gr, nr = Wr.pendingProps, Sr = Zr.context, "object" === typeof(Rr = or.contextType) && null !== Rr ? Rr = KZ(Rr) : Rr = fV(Wr, Rr = wV(or) ? AV : … [truncated]
```

#### 225. `bundles/bloxd.io/main.js` (Changed code · before: `L6592` → after: `L6560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L6560) · [Before (L6592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L6592)

```diff
-               Vo: null,
+               Yn: null,
```

#### 226. `bundles/bloxd.io/main.js` (Changed code · before: `L6598` → after: `L6566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L6566) · [Before (L6598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L6598)

```diff
-             } : (Es.isBackwards = ws, Es.Vo = null, Es.renderingStartTime = 0, Es.last = us, Es.tail = Gs, Es.tailMode = ns, Es.lastEffect = cs)
+             } : (Zr.isBackwards = Wr, Zr.Yn = null, Zr.renderingStartTime = 0, Zr.last = mr, Zr.tail = or, Zr.tailMode = xr, Zr.lastEffect = Vr)
```

#### 227. `bundles/bloxd.io/main.js` (Changed code · before: `L6607` → after: `L6575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L6575) · [Before (L6607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L6607)

```diff
-               if (null !== ss && 0 !== (64 & ss.flags)) ss: for (ss = ws.child; null !== ss;) {
+               if (null !== rr && 0 !== (64 & rr.flags)) rr: for (rr = Wr.child; null !== rr;) {
```

#### 228. `bundles/bloxd.io/main.js` (Changed code · before: `L6756` → after: `L6724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L6724) · [Before (L6756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L6756)

```diff
-                     switch (os = 9 === cs.nodeType ? cs : cs.ownerDocument, ss === qw && (ss = Qw(Gs)), ss === qw ? "script" === Gs ? ((ss = os.createElement("div")).innerHTML = "<script><\/script>", ss = ss.removeChild(ss.firstChild)) : "string" === typeof us.is ? ss = os.create … [truncated]
+                     switch (gr = 9 === Vr.nodeType ? Vr : Vr.ownerDocument, rr === EW && (rr = NW(or)), rr === EW ? "script" === or ? ((rr = gr.createElement("div")).innerHTML = "<script><\/script>", rr = rr.removeChild(rr.firstChild)) : "string" === typeof mr.is ? rr = gr.create … [truncated]
```

#### 229. `bundles/bloxd.io/main.js` (Changed code · before: `L6833` → after: `L6801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L6801) · [Before (L6833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L6833)

```diff
-                   Gs = AE(XE.current), AE(fE.current), oJ(ws) ? (us = ws.stateNode, Gs = ws.memoizedProps, us[Uc] = ws, us.nodeValue !== Gs && (ws.flags |= 4)) : ((us = (9 === Gs.nodeType ? Gs : Gs.ownerDocument).createTextNode(us))[Uc] = ws, ws.stateNode = us)
+                   or = YZ(TZ.current), YZ(HZ.current), Rd(Wr) ? (mr = Wr.stateNode, or = Wr.memoizedProps, mr[XV] = Wr, mr.nodeValue !== or && (Wr.flags |= 4)) : ((mr = (9 === or.nodeType ? or : or.ownerDocument).createTextNode(mr))[XV] = Wr, Wr.stateNode = mr)
```

#### 230. `bundles/bloxd.io/main.js` (Changed code · before: `L6844` → after: `L6812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L6812) · [Before (L6844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L6844)

```diff
-                 if (Ks = 0 !== (64 & ws.flags), null === (os = us.Vo))
+                 if (dr = 0 !== (64 & Wr.flags), null === (gr = mr.Yn))
```

#### 231. `bundles/bloxd.io/main.js` (Changed code · before: `L6865` → after: `L6833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L6833) · [Before (L6865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L6865)

```diff
-                   us.isBackwards ? (os.sibling = ws.child, ws.child = os) : (null !== (Gs = us.last) ? Gs.sibling = os : ws.child = os, us.last = os)
+                   mr.isBackwards ? (gr.sibling = Wr.child, Wr.child = gr) : (null !== (or = mr.last) ? or.sibling = gr : Wr.child = gr, mr.last = gr)
```

#### 232. `bundles/bloxd.io/main.js` (Changed code · before: `L6867` → after: `L6835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L6835) · [Before (L6867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L6867)

```diff
-                 return null !== us.tail ? (Gs = us.tail, us.Vo = Gs, us.tail = Gs.sibling, us.lastEffect = ws.lastEffect, us.renderingStartTime = EE(), Gs.sibling = null, ws = GJ.current, yc(GJ, Ks ? 1 & ws | 2 : 1 & ws), Gs) : null;
+                 return null !== mr.tail ? (or = mr.tail, mr.Yn = or, mr.tail = or.sibling, mr.lastEffect = Wr.lastEffect, mr.renderingStartTime = mZ(), or.sibling = null, Wr = jZ.current, QV(jZ, dr ? 1 & Wr | 2 : 1 & Wr), or) : null;
```

#### 233. `bundles/bloxd.io/main.js` (Changed code · before: `L7017` → after: `L6985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L6985) · [Before (L7017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L7017)

```diff
-                 componentStack: null !== ss ? ss : ""
+                 componentStack: null !== rr ? rr : ""
```

#### 234. `bundles/bloxd.io/main.js` (Changed code · before: `L7048` → after: `L7016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L7016) · [Before (L7048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L7048)

```diff
-                   ws = (ss = ws.stateNode).getSnapshotBeforeUpdate(ws.elementType === ws.type ? Gs : PE(ws.type, Gs), us), ss.__reactInternalSnapshotBeforeUpdate = ws
+                   Wr = (rr = Wr.stateNode).getSnapshotBeforeUpdate(Wr.elementType === Wr.type ? or : nZ(Wr.type, or), mr), rr.__reactInternalSnapshotBeforeUpdate = Wr
```

#### 235. `bundles/bloxd.io/main.js` (Changed code · before: `L7187` → after: `L7155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L7155) · [Before (L7187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L7187)

```diff
-             ss: {
+             rr: {
```

#### 236. `bundles/bloxd.io/main.js` (Changed code · before: `L7206` → after: `L7174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L7174) · [Before (L7206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L7206)

```diff
-             16 & Gs.flags && (gw(ws, ""), Gs.flags &= -17);ss: ws: for (Gs = ss;;) {
+             16 & or.flags && (KW(Wr, ""), or.flags &= -17);rr: Wr: for (or = rr;;) {
```

#### 237. `bundles/bloxd.io/main.js` (Changed code · before: `L7247` → after: `L7215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L7215) · [Before (L7247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L7247)

```diff
-                 ss: for (;;) {
+                 rr: for (;;) {
```

#### 238. `bundles/bloxd.io/main.js` (Changed code · before: `L7263` → after: `L7231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L7231) · [Before (L7263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L7263)

```diff
-                 ss: for (var Ks = ss, bs = ns, os = bs;;)
+                 rr: for (var dr = rr, Rr = xr, gr = Rr;;)
```

#### 239. `bundles/bloxd.io/main.js` (Changed code · before: `L7408` → after: `L7376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L7376) · [Before (L7408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L7408)

```diff
-             return 0 !== (48 & wj) ? EE() : -1 !== Ij ? Ij : Ij = EE()
+             return 0 !== (48 & jR) ? mZ() : -1 !== fg ? fg : fg = mZ()
```

#### 240. `bundles/bloxd.io/main.js` (Changed code · before: `L7465` → after: `L7433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L7433) · [Before (L7465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L7465)

```diff
-             if (us = aG(ss, ss === Gj ? nj : 0), ws = vG, 0 === us) null !== Gs && (Gs !== sE && pc(Gs), ss.callbackNode = null, ss.callbackPriority = 0);
+             if (mr = uo(rr, rr === rg ? og : 0), Wr = qo, 0 === mr) null !== or && (or !== iV && vV(or), rr.callbackNode = null, rr.callbackPriority = 0);
```

#### 241. `bundles/bloxd.io/main.js` (Changed code · before: `L7505` → after: `L7473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L7473) · [Before (L7505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L7505)

```diff
-             var Gs = aG(ss, ss === Gj ? nj : 0);
+             var or = uo(rr, rr === rg ? og : 0);
```

#### 242. `bundles/bloxd.io/main.js` (Changed code · before: `L7656` → after: `L7624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L7624) · [Before (L7656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L7656)

```diff
-                 ss: {
+                 rr: {
```

#### 243. `bundles/bloxd.io/main.js` (Changed code · before: `L7738` → after: `L7706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L7706) · [Before (L7738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L7738)

```diff
-             return iK.current = dJ, null === ss ? dJ : ss
+             return iR.current = yd, null === rr ? yd : rr
```

#### 244. `bundles/bloxd.io/main.js` (Changed code · before: `L7778` → after: `L7746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L7746) · [Before (L7778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L7778)

```diff
-                 null !== ss && 0 === (2048 & ss.flags) && (null === ss.firstEffect && (ss.firstEffect = ws.firstEffect), null !== ws.lastEffect && (null !== ss.lastEffect && (ss.lastEffect.nextEffect = ws.firstEffect), ss.lastEffect = ws.lastEffect), 1 < ws.flags && (null !== ss. … [truncated]
+                 null !== rr && 0 === (2048 & rr.flags) && (null === rr.firstEffect && (rr.firstEffect = Wr.firstEffect), null !== Wr.lastEffect && (null !== rr.lastEffect && (rr.lastEffect.nextEffect = Wr.firstEffect), rr.lastEffect = Wr.lastEffect), 1 < Wr.flags && (null !== rr. … [truncated]
```

#### 245. `bundles/bloxd.io/main.js` (Changed code · before: `L7812` → after: `L7780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L7780) · [Before (L7812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L7812)

```diff
-             if (null !== Fj && 0 === (24 & us) && Fj.has(ss) && Fj.delete(ss), ss === Gj && (uj = Gj = null, nj = 0), 1 < Gs.flags ? null !== Gs.lastEffect ? (Gs.lastEffect.nextEffect = Gs, us = Gs.firstEffect) : us = Gs : us = Gs.firstEffect, null !== us) {
+             if (null !== ag && 0 === (24 & mr) && ag.has(rr) && ag.delete(rr), rr === rg && (Wg = rg = null, og = 0), 1 < or.flags ? null !== or.lastEffect ? (or.lastEffect.nextEffect = or, mr = or.firstEffect) : mr = or : mr = or.firstEffect, null !== mr) {
```

#### 246. `bundles/bloxd.io/main.js` (Changed code · before: `L7818` → after: `L7786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L7786) · [Before (L7818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L7818)

```diff
-                 else ss: if (bs = (bs = Ks.ownerDocument) && bs.defaultView || window, (Zs = bs.getSelection && bs.getSelection()) && 0 !== Zs.rangeCount) {
+                 else rr: if (Rr = (Rr = dr.ownerDocument) && Rr.defaultView || window, (Xr = Rr.getSelection && Rr.getSelection()) && 0 !== Xr.rangeCount) {
```

#### 247. `bundles/bloxd.io/main.js` (Changed code · before: `L7833` → after: `L7801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L7801) · [Before (L7833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L7833)

```diff
-                   ws: for (;;) {
+                   Wr: for (;;) {
```

#### 248. `bundles/bloxd.io/main.js` (Changed code · before: `L7905` → after: `L7873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L7873) · [Before (L7905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L7905)

```diff
-                 null !== Ks && On(Cs) && (ms = Ks.start, void 0 === (gs = Ks.end) && (gs = ms), "selectionStart" in Cs ? (Cs.selectionStart = ms, Cs.selectionEnd = Math.min(gs, Cs.value.length)) : (gs = (ms = Cs.ownerDocument || document) && ms.defaultView || window).getSelection … [truncated]
+                 null !== dr && Ax(pr) && (Kr = dr.start, void 0 === (Lr = dr.end) && (Lr = Kr), "selectionStart" in pr ? (pr.selectionStart = Kr, pr.selectionEnd = Math.min(Lr, pr.value.length)) : (Lr = (Kr = pr.ownerDocument || document) && Kr.defaultView || window).getSelection … [truncated]
```

#### 249. `bundles/bloxd.io/main.js` (Changed code · before: `L8070-L8071` → after: `L8038-L8039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8038-L8039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8038-L8039) · [Before (L8070-L8071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8070-L8071)

```diff
-             else ss: switch (ss) {
-               case ys:
+             else rr: switch (rr) {
+               case Fr:
```

#### 250. `bundles/bloxd.io/main.js` (Changed code · before: `L8073` → after: `L8041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8041) · [Before (L8073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8073)

```diff
-               case Rs:
+               case tr:
```

#### 251. `bundles/bloxd.io/main.js` (Changed code · before: `L8076` → after: `L8044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8044) · [Before (L8076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8076)

```diff
-               case Fs:
+               case ar:
```

#### 252. `bundles/bloxd.io/main.js` (Changed code · before: `L8079` → after: `L8047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8047) · [Before (L8079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8079)

```diff
-               case zs:
+               case Cr:
```

#### 253. `bundles/bloxd.io/main.js` (Changed code · before: `L8081` → after: `L8049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8049) · [Before (L8081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8081)

```diff
-               case Bs:
+               case Or:
```

#### 254. `bundles/bloxd.io/main.js` (Changed code · before: `L8083` → after: `L8051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8051) · [Before (L8083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8083)

```diff
-               case Hs:
+               case kr:
```

#### 255. `bundles/bloxd.io/main.js` (Changed code · before: `L8085` → after: `L8053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8053) · [Before (L8085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8085)

```diff
-               case Ws:
+               case er:
```

#### 256. `bundles/bloxd.io/main.js` (Changed code · before: `L8087` → after: `L8055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8055) · [Before (L8087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8087)

```diff
-               case Vs:
+               case Ir:
```

#### 257. `bundles/bloxd.io/main.js` (Changed code · before: `L8091` → after: `L8059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8059) · [Before (L8091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8091)

```diff
-                   case Os:
+                   case Ar:
```

#### 258. `bundles/bloxd.io/main.js` (Changed code · before: `L8094` → after: `L8062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8062) · [Before (L8094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8094)

```diff
-                   case Is:
+                   case fr:
```

#### 259. `bundles/bloxd.io/main.js` (Changed code · before: `L8097` → after: `L8065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8065) · [Before (L8097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8097)

```diff
-                   case es:
+                   case wr:
```

#### 260. `bundles/bloxd.io/main.js` (Changed code · before: `L8100` → after: `L8068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8068) · [Before (L8100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8100)

```diff
-                   case Ts:
+                   case hr:
```

#### 261. `bundles/bloxd.io/main.js` (Changed code · before: `L8103` → after: `L8071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8071) · [Before (L8103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8103)

```diff
-                   case hs:
+                   case cr:
```

#### 262. `bundles/bloxd.io/main.js` (Changed code · before: `L8106` → after: `L8074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8074) · [Before (L8106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8106)

```diff
-                   case Ss:
+                   case br:
```

#### 263. `bundles/bloxd.io/main.js` (Changed code · before: `L8110` → after: `L8078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8078) · [Before (L8110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8110)

```diff
-                 throw Error(Es(130, null == ss ? ss : typeof ss, ""))
+                 throw Error(Zr(130, null == rr ? rr : typeof rr, ""))
```

#### 264. `bundles/bloxd.io/main.js` (Changed code · before: `L8143-L8144` → after: `L8111-L8112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8111-L8112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8111-L8112) · [Before (L8143-L8144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8143-L8144)

```diff
-             ss: if (Gs) {
-               ws: {
+             rr: if (or) {
+               Wr: {
```

#### 265. `bundles/bloxd.io/main.js` (Changed code · before: `L8171` → after: `L8139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8139) · [Before (L8171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8171)

```diff
-             return null === ws.context ? ws.context = Gs : ws.pendingContext = Gs, (ws = FE(cs, Ks)).payload = {
+             return null === Wr.context ? Wr.context = or : Wr.pendingContext = or, (Wr = FZ(Vr, dr)).payload = {
```

#### 266. `bundles/bloxd.io/main.js` (Changed code · before: `L8183` → after: `L8151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8151) · [Before (L8183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8183)

```diff
-               ss.retryLane = 0 !== Gs && Gs < ws ? Gs : ws
+               rr.retryLane = 0 !== or && or < Wr ? or : Wr
```

#### 267. `bundles/bloxd.io/main.js` (Changed code · before: `L8285` → after: `L8253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8253) · [Before (L8285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8285)

```diff
-                       if (null !== (ns = ws.memoizedState) && (ns.Vo = null, ns.tail = null, ns.lastEffect = null), yc(GJ, GJ.current), us) break;
+                       if (null !== (xr = Wr.memoizedState) && (xr.Yn = null, xr.tail = null, xr.lastEffect = null), QV(jZ, jZ.current), mr) break;
```

#### 268. `bundles/bloxd.io/main.js` (Changed code · before: `L8310` → after: `L8278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8278) · [Before (L8310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8310)

```diff
-                 ss: {
+                 rr: {
```

#### 269. `bundles/bloxd.io/main.js` (Changed code · before: `L8336` → after: `L8304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8304) · [Before (L8336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8336)

```diff
-                 return us = ws.type, ns = ws.pendingProps, bK(ss, ws, us, ns = ws.elementType === us ? ns : PE(us, ns), Gs);
+                 return mr = Wr.type, xr = Wr.pendingProps, RR(rr, Wr, mr, xr = Wr.elementType === mr ? xr : nZ(mr, xr), or);
```

#### 270. `bundles/bloxd.io/main.js` (Changed code · before: `L8338` → after: `L8306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8306) · [Before (L8338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8338)

```diff
-                 return us = ws.type, ns = ws.pendingProps, oK(ss, ws, us, ns = ws.elementType === us ? ns : PE(us, ns), Gs);
+                 return mr = Wr.type, xr = Wr.pendingProps, gR(rr, Wr, mr, xr = Wr.elementType === mr ? xr : nZ(mr, xr), or);
```

#### 271. `bundles/bloxd.io/main.js` (Changed code · before: `L8360` → after: `L8328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8328) · [Before (L8360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8360)

```diff
-                 return us = ws.type, ns = ws.pendingProps, cK(ss, ws, us, ns = ws.elementType === us ? ns : PE(us, ns), Gs);
+                 return mr = Wr.type, xr = Wr.pendingProps, mR(rr, Wr, mr, xr = Wr.elementType === mr ? xr : nZ(mr, xr), or);
```

#### 272. `bundles/bloxd.io/main.js` (Changed code · before: `L8367` → after: `L8335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8335) · [Before (L8367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8367)

```diff
-                 ss: {
+                 rr: {
```

#### 273. `bundles/bloxd.io/main.js` (Changed code · before: `L8418` → after: `L8386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8386) · [Before (L8418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8418)

```diff
-                 return us = ws.type, ns = ws.pendingProps, ns = ws.elementType === us ? ns : PE(us, ns), null !== ss && (ss.alternate = null, ws.alternate = null, ws.flags |= 2), ws.tag = 1, Bc(us) ? (ss = !0, Sc(ws)) : ss = !1, mE(ws, Gs), SE(ws, us, ns), RE(ws, us, ns, Gs), ZK( … [truncated]
+                 return mr = Wr.type, xr = Wr.pendingProps, xr = Wr.elementType === mr ? xr : nZ(mr, xr), null !== rr && (rr.alternate = null, Wr.alternate = null, Wr.flags |= 2), Wr.tag = 1, wV(mr) ? (rr = !0, cV(Wr)) : rr = !1, pZ(Wr, or), cZ(Wr, mr, xr), GZ(Wr, mr, xr, or), XR( … [truncated]
```

#### 274. `bundles/bloxd.io/main.js` (Changed code · before: `L8575-L8577` → after: `L8543-L8545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8543-L8545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8543-L8545) · [Before (L8575-L8577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8575-L8577)

```diff
-         }, , (ss, ws, Gs) => {
-           ss.exports = Gs(94)
-         }, , , , , , , (ss, ws) => {
+         }, , , (rr, Wr, or) => {
+           rr.exports = or(97)
+         }, , , , , , (rr, Wr) => {
```

#### 275. `bundles/bloxd.io/main.js` (Changed code · before: `L8654` → after: `L8622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8622) · [Before (L8654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8654)

```diff
-             ss: for (;;) {
+             rr: for (;;) {
```

#### 276. `bundles/bloxd.io/main.js` (Changed code · before: `L8672` → after: `L8640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8640) · [Before (L8672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8672)

```diff
-                 ss: for (var us = 0, ns = ss.length; us < ns;) {
+                 rr: for (var mr = 0, xr = rr.length; mr < xr;) {
```

#### 277. `bundles/bloxd.io/main.js` (Changed code · before: `L8691` → after: `L8659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8659) · [Before (L8691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8691)

```diff
-             return 0 !== Gs ? Gs : ss.id - ws.id
+             return 0 !== or ? or : rr.id - Wr.id
```

#### 278. `bundles/bloxd.io/main.js` (Changed code · before: `L8731` → after: `L8699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8699) · [Before (L8731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8731)

```diff
-                   Gs = ws.unstable_now(), "function" === typeof Ks ? es.callback = Ks : es === Ds(zs) && ys(zs), Ss(Gs)
+                   or = Wr.unstable_now(), "function" === typeof dr ? wr.callback = dr : wr === Qr(Cr) && Fr(Cr), br(or)
```

#### 279. `bundles/bloxd.io/main.js` (Changed code · before: `L8791` → after: `L8759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8759) · [Before (L8791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8791)

```diff
-             switch ("object" === typeof Es && null !== Es ? Es = "number" === typeof(Es = Es.delay) && 0 < Es ? Ks + Es : Ks : Es = Ks, ss) {
+             switch ("object" === typeof Zr && null !== Zr ? Zr = "number" === typeof(Zr = Zr.delay) && 0 < Zr ? dr + Zr : dr : Zr = dr, rr) {
```

#### 280. `bundles/bloxd.io/main.js` (Changed code · before: `L8868-L8871` → after: `L8836-L8839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8836-L8839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8836-L8839) · [Before (L8868-L8871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8868-L8871)

```diff
-           var us = Gs(813),
-             ns = Gs(820),
-             cs = Gs(838),
-             Es = Gs(107),
+           var mr = or(840),
+             xr = or(845),
+             Vr = or(860),
+             Zr = or(105),
```

#### 281. `bundles/bloxd.io/main.js` (Changed code · before: `L8873-L8881` → after: `L8841-L8849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8841-L8849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8841-L8849) · [Before (L8873-L8881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8873-L8881)

```diff
-             bs = Gs(110),
-             os = Gs(750),
-             Zs = Gs(752),
-             Us = Gs(41),
-             Ps = Gs(763),
-             xs = Gs(799),
-             qs = Gs(802),
-             ks = Gs(761);
-           Ps.subsiteUsed && !Ps.subsiteUsedData[Ps.subsiteUsed].enabled && console.error(`Selected subsiteUsed ${Ps.subsiteUsed} but it is not enabled`);
+             Rr = or(113),
+             gr = or(742),
+             Xr = or(751),
+             nr = or(37),
+             Sr = or(773),
+             Er = or(819),
+             Br = or(826),
+             Nr = or(765);
+           Sr.subsiteUsed && !Sr.subsiteUsedData[Sr.subsiteUsed].enabled && console.error(`Selected subsiteUsed ${Sr.subsiteUsed} but it is not enabled`);
```

#### 282. `bundles/bloxd.io/main.js` (Changed code · before: `L8889` → after: `L8857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8857) · [Before (L8889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8889)

```diff
-             return [`Browser: ${Cs()}`, `Version: ${ms()}`, `Platform: ${navigator.platform}`, `Platform Type: ${zs()}`, `Input Type: ${(0,os.b)()}`].join(ss)
+             return [`Browser: ${pr()}`, `Version: ${Kr()}`, `Platform: ${navigator.platform}`, `Platform Type: ${Cr()}`, `Input Type: ${(0,gr.e)()}`].join(rr)
```

#### 283. `bundles/bloxd.io/main.js` (Changed code · before: `L8917` → after: `L8885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8885) · [Before (L8917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8917)

```diff
-             return Ms().getPlatformType() || ("touchOnly" === (0, os.b)() ? "tablet" : "desktop")
+             return zr().getPlatformType() || ("touchOnly" === (0, gr.e)() ? "tablet" : "desktop")
```

#### 284. `bundles/bloxd.io/main.js` (Changed code · before: `L8930` → after: `L8898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8898) · [Before (L8930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8930)

```diff
-             return (0, us.j)(zs())
+             return (0, mr.g)(Cr())
```

#### 285. `bundles/bloxd.io/main.js` (Changed code · before: `L8935` → after: `L8903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8903) · [Before (L8935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8935)

```diff
-             return "macos" === ss && navigator.maxTouchPoints > 1 ? "ios" : "linux" !== ss || "Linux armv81" !== navigator.platform && "touchOnly" !== (0, os.b)() ? ns.E.includes(ss) ? ss : "other" : "android"
+             return "macos" === rr && navigator.maxTouchPoints > 1 ? "ios" : "linux" !== rr || "Linux armv81" !== navigator.platform && "touchOnly" !== (0, gr.e)() ? xr.I.includes(rr) ? rr : "other" : "android"
```

#### 286. `bundles/bloxd.io/main.js` (Changed code · before: `L8948` → after: `L8916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8916) · [Before (L8948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8948)

```diff
-             return ns.P.includes(ss) ? ss : "other"
+             return xr.P.includes(rr) ? rr : "other"
```

#### 287. `bundles/bloxd.io/main.js` (Changed code · before: `L8953` → after: `L8921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8921) · [Before (L8953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8953)

```diff
-             return !Rs() && ("mobile" === ss || "tablet" === ss || "touchOnly" === (0, os.b)() || bs.currentUrl.hasSearchParam("mobile"))
+             return !tr() && ("mobile" === rr || "tablet" === rr || "touchOnly" === (0, gr.e)() || Rr.currentUrl.hasSearchParam("mobile"))
```

#### 288. `bundles/bloxd.io/main.js` (Changed code · before: `L8965` → after: `L8933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8933) · [Before (L8965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8965)

```diff
-             return (0, ns.y)(Ps.siteUsed)
+             return (0, xr.A)(Sr.siteUsed)
```

#### 289. `bundles/bloxd.io/main.js` (Changed code · before: `L8969` → after: `L8937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8937) · [Before (L8969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8969)

```diff
-             return Hs() || "mouseOnly" !== (0, os.b)() || navigator.maxTouchPoints > 0
+             return kr() || "mouseOnly" !== (0, gr.e)() || navigator.maxTouchPoints > 0
```

#### 290. `bundles/bloxd.io/main.js` (Changed code · before: `L8989-L8990` → after: `L8957-L8958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8957-L8958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8957-L8958) · [Before (L8989-L8990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L8989-L8990)

```diff
-               useRecaptcha: !cs.i.recaptchaDisabled && !(0, Ps.isDiscordClient)(),
-               useTurnstile: !cs.i.turnstileDisabled && !(0, Ps.isDiscordClient)() && "mobileIos" !== Ps.siteUsed && !xs.c,
+               useRecaptcha: !Vr.c.recaptchaDisabled && !(0, Sr.isDiscordClient)(),
+               useTurnstile: !Vr.c.turnstileDisabled && !(0, Sr.isDiscordClient)() && "mobileIos" !== Sr.siteUsed && !Er.e,
```

#### 291. `bundles/bloxd.io/main.js` (Changed code · before: `L9012` → after: `L8980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8980) · [Before (L9012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L9012)

```diff
-             as = null;
+             Hr = null;
```

#### 292. `bundles/bloxd.io/main.js` (Changed code · before: `L9015` → after: `L8983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L8983) · [Before (L9015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L9015)

```diff
-             null === Ys && ss && "unknown vendor" !== ss.toLowerCase() && (as = ss)
+             null === qr && rr && "unknown vendor" !== rr.toLowerCase() && (Hr = rr)
```

#### 293. `bundles/bloxd.io/main.js` (Changed code · before: `L9043-L9044` → after: `L9011-L9012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9011-L9012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L9011-L9012) · [Before (L9043-L9044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L9043-L9044)

```diff
-               const ss = (0, ks.t)();
-               return void 0 === ss ? "not_probed" : (0, qs.d)(ss)
+               const rr = (0, Nr.v)();
+               return void 0 === rr ? "not_probed" : (0, Br.b)(rr)
```

#### 294. `bundles/bloxd.io/main.js` (Changed code · before: `L9046` → after: `L9014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L9014) · [Before (L9046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L9046)

```diff
-             return Gw ??= (0, qs.d)((0, ks.z)()), Gw
+             return rW ??= (0, Br.b)((0, Nr.D)()), rW
```

#### 295. `bundles/bloxd.io/main.js` (Changed code · before: `L9075` → after: `L9043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L9043) · [Before (L9075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L9075)

```diff
-             const us = null !== (ss = null !== (ws = as) && void 0 !== ws ? ws : null === (Gs = (0, ks.z)()) || void 0 === Gs ? void 0 : Gs.vendor) && void 0 !== ss ? ss : null;
+             const mr = null !== (rr = null !== (Wr = Hr) && void 0 !== Wr ? Wr : null === (or = (0, Nr.D)()) || void 0 === or ? void 0 : or.vendor) && void 0 !== rr ? rr : null;
```

#### 296. `bundles/bloxd.io/main.js` (Changed code · before: `L9082` → after: `L9050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L9050) · [Before (L9082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L9082)

```diff
-               const us = null !== (ss = null !== (ws = as) && void 0 !== ws ? ws : null === (Gs = (0, ks.t)()) || void 0 === Gs ? void 0 : Gs.vendor) && void 0 !== ss ? ss : null;
+               const mr = null !== (rr = null !== (Wr = Hr) && void 0 !== Wr ? Wr : null === (or = (0, Nr.v)()) || void 0 === or ? void 0 : or.vendor) && void 0 !== rr ? rr : null;
```

#### 297. `bundles/bloxd.io/main.js` (Changed code · before: `L9114` → after: `L9082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L9082) · [Before (L9114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L9114)

```diff
-               const us = await (0, Zs.K)(Gs);
+               const mr = await (0, Xr.C)(or);
```

#### 298. `bundles/bloxd.io/main.js` (Changed code · before: `L9119` → after: `L9087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L9087) · [Before (L9119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L9119)

```diff
-               return Us.f.setItem(Zs.X, (0, Zs.k)(ns)), Us.f.setItem(Zs.U, (0, Zs.y)(ns)), Us.f.setItem(Zs.O, (0, Zs.o)(null !== (ss = ns.info) && void 0 !== ss ? ss : {}, null !== (ws = es()) && void 0 !== ws ? ws : "other")), "usable"
+               return nr.g.setItem(Xr.N, (0, Xr.e)(xr)), nr.g.setItem(Xr.M, (0, Xr.v)(xr)), nr.g.setItem(Xr.G, (0, Xr.g)(null !== (rr = xr.info) && void 0 !== rr ? rr : {}, null !== (Wr = wr()) && void 0 !== Wr ? Wr : "other")), "usable"
```

#### 299. `bundles/bloxd.io/main.js` (Changed code · before: `L9133` → after: `L9101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L9101) · [Before (L9133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L9133)

```diff
-                     for (let us, ns, cs = 0, Es = 0; ns = ss.charAt(Es++); ~ns && (us = cs % 4 ? 64 * us + ns : ns, cs++ % 4) ? ws += String.fromCharCode(255 & us >> (-2 * cs & 6)) : 0) ns = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(ns);
+                     for (let mr, xr, Vr = 0, Zr = 0; xr = rr.charAt(Zr++); ~xr && (mr = Vr % 4 ? 64 * mr + xr : xr, Vr++ % 4) ? Wr += String.fromCharCode(255 & mr >> (-2 * Vr & 6)) : 0) xr = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(xr);
```

#### 300. `bundles/bloxd.io/main.js` (Changed code · before: `L9140` → after: `L9108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L9108) · [Before (L9140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L9140)

```diff
-                 return Es ? ns = Es : (ns = kw.kGdYVv(ns), ss[cs] = ns), ns
+                 return Zr ? xr = Zr : (xr = BW.kGdYVv(xr), rr[Vr] = xr), xr
```

#### 301. `bundles/bloxd.io/main.js` (Changed code · before: `L9161` → after: `L9129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L9129) · [Before (L9161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L9161)

```diff
-                 ss = null !== (ws = ss) && void 0 !== ws ? ws : "";
+                 rr = null !== (Wr = rr) && void 0 !== Wr ? Wr : "";
```

#### 302. `bundles/bloxd.io/main.js` (Changed code · before: `L9165` → after: `L9133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L9133) · [Before (L9165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L9165)

```diff
-                   Gs += (null !== (us = ss[ns]) && void 0 !== us ? us : ns.toString()).charCodeAt(0).toString(32)
+                   or += (null !== (mr = rr[xr]) && void 0 !== mr ? mr : xr.toString()).charCodeAt(0).toString(32)
```

#### 303. `bundles/bloxd.io/main.js` (Changed code · before: `L9169` → after: `L9137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L9137) · [Before (L9169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L9169)

```diff
-               lw = Gs(846).shouldUseUkPrivacyPolicy;
+               zW = or(867).shouldUseUkPrivacyPolicy;
```

#### 304. `bundles/bloxd.io/main.js` (Changed code · before: `L9172` → after: `L9140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L9140) · [Before (L9172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L9172)

```diff
-         }, , , , , , , function(ss) {
+         }, , function(rr) {
```

#### 305. `bundles/bloxd.io/main.js` (Changed code · before: `L9454` → after: `L9422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L9422) · [Before (L9454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L9454)

```diff
-               var us, ns = (us = Gs(91)) && us.__esModule ? us : {
+               var mr, xr = (mr = or(91)) && mr.__esModule ? mr : {
```

#### 306. `bundles/bloxd.io/main.js` (Changed code · before: `L9506` → after: `L9474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L9474) · [Before (L9506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L9506)

```diff
-                 return ss && ss.__esModule ? ss : {
+                 return rr && rr.__esModule ? rr : {
```

#### 307. `bundles/bloxd.io/main.js` (Changed code · before: `L9572` → after: `L9540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L9540) · [Before (L9572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L9572)

```diff
-                 }, ws.NP = function() {
+                 }, Wr.pD = function() {
```

#### 308. `bundles/bloxd.io/main.js` (Changed code · before: `L9575` → after: `L9543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L9543) · [Before (L9575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L9575)

```diff
-                   return ss ? String(this.NP().name).toLowerCase() || "" : this.NP().name || ""
+                   return rr ? String(this.pD().name).toLowerCase() || "" : this.pD().name || ""
```

#### 309. `bundles/bloxd.io/main.js` (Changed code · before: `L9655` → after: `L9623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L9623) · [Before (L9655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L9655)

```diff
-               var us, ns = (us = Gs(17)) && us.__esModule ? us : {
+               var mr, xr = (mr = or(17)) && mr.__esModule ? mr : {
```

#### 310. `bundles/bloxd.io/main.js` (Changed code · before: `L10055` → after: `L10023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10023) · [Before (L10055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10055)

```diff
-               var us, ns = (us = Gs(17)) && us.__esModule ? us : {
+               var mr, xr = (mr = or(17)) && mr.__esModule ? mr : {
```

#### 311. `bundles/bloxd.io/main.js` (Changed code · before: `L10196` → after: `L10164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10164) · [Before (L10196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10196)

```diff
-               var us, ns = (us = Gs(17)) && us.__esModule ? us : {
+               var mr, xr = (mr = or(17)) && mr.__esModule ? mr : {
```

#### 312. `bundles/bloxd.io/main.js` (Changed code · before: `L10396` → after: `L10364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10364) · [Before (L10396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10396)

```diff
-               var us, ns = (us = Gs(17)) && us.__esModule ? us : {
+               var mr, xr = (mr = or(17)) && mr.__esModule ? mr : {
```

#### 313. `bundles/bloxd.io/main.js` (Changed code · before: `L10467` → after: `L10435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10435) · [Before (L10467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10467)

```diff
-         }, , , (ss, ws, Gs) => {
+         }, , , , , , , , (rr, Wr, or) => {
```

#### 314. `bundles/bloxd.io/main.js` (Changed code · before: `L10474` → after: `L10442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10442) · [Before (L10474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10474)

```diff
-             cs = ["lobby", "vm", "scope", "category", "section", "page", "tab", "sort", "filters", "q", "replay", "endedAt", ns, us.p];
+             Vr = ["lobby", "vm", "scope", "category", "section", "page", "tab", "sort", "filters", "q", "replay", "endedAt", xr, mr.k];
```

#### 315. `bundles/bloxd.io/main.js` (Changed code · before: `L10509` → after: `L10477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10477) · [Before (L10509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10509)

```diff
-                 Ks = us.pathname + (Es ? `?${Es}` : "") + us.hash;
+                 dr = mr.pathname + (Zr ? `?${Zr}` : "") + mr.hash;
```

#### 316. `bundles/bloxd.io/main.js` (Changed code · before: `L10526` → after: `L10494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10494) · [Before (L10526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10526)

```diff
-                     for (let us, ns, cs = 0, Es = 0; ns = ss.charAt(Es++); ~ns && (us = cs % 4 ? 64 * us + ns : ns, cs++ % 4) ? ws += String.fromCharCode(255 & us >> (-2 * cs & 6)) : 0) ns = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(ns);
+                     for (let mr, xr, Vr = 0, Zr = 0; xr = rr.charAt(Zr++); ~xr && (mr = Vr % 4 ? 64 * mr + xr : xr, Vr++ % 4) ? Wr += String.fromCharCode(255 & mr >> (-2 * Vr & 6)) : 0) xr = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(xr);
```

#### 317. `bundles/bloxd.io/main.js` (Changed code · before: `L10533` → after: `L10501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10501) · [Before (L10533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10533)

```diff
-                 return Es ? ns = Es : (ns = Ks.TgIWQA(ns), ss[cs] = ns), ns
+                 return Zr ? xr = Zr : (xr = dr.TgIWQA(xr), rr[Vr] = xr), xr
```

#### 318. `bundles/bloxd.io/main.js` (Changed code · before: `L10545` → after: `L10513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10513) · [Before (L10545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10545)

```diff
-                 "string" === typeof(null === (ws = ss.data) || void 0 === ws ? void 0 : ws.type) && "updateSearchParam" === (null === (Gs = ss.data) || void 0 === Gs ? void 0 : Gs.type) && (console.log(`Adding search param ${ss.data.name} with value ${ss.data.value}`), Es.setSear … [truncated]
+                 "string" === typeof(null === (Wr = rr.data) || void 0 === Wr ? void 0 : Wr.type) && "updateSearchParam" === (null === (or = rr.data) || void 0 === or ? void 0 : or.type) && (console.log(`Adding search param ${rr.data.name} with value ${rr.data.value}`), Zr.setSear … [truncated]
```

#### 319. `bundles/bloxd.io/main.js` (Changed code · before: `L10572` → after: `L10540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10540) · [Before (L10572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10572)

```diff
-         }, , , , , , , , , (ss, ws, Gs) => {
+         }, , , , , , (rr, Wr, or) => {
```

#### 320. `bundles/bloxd.io/main.js` (Changed code · before: `L10575-L10579` → after: `L10543-L10547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10543-L10547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10543-L10547) · [Before (L10575-L10579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10575-L10579)

```diff
-             f: () => xs,
-             j: () => os,
-             l: () => Ms,
-             p: () => Us,
-             r: () => Ps
+             c: () => Er,
+             d: () => gr,
+             g: () => zr,
+             k: () => nr,
+             l: () => Sr
```

#### 321. `bundles/bloxd.io/main.js` (Changed code · before: `L10581-L10586` → after: `L10549-L10554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10549-L10554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10549-L10554) · [Before (L10581-L10586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10581-L10586)

```diff
-           var us = Gs(123),
-             ns = Gs(394),
-             cs = Gs(746),
-             Es = Gs(418),
-             Ks = Gs(129),
-             bs = Gs(701);
+           var mr = or(125),
+             xr = or(400),
+             Vr = or(736),
+             Zr = or(423),
+             dr = or(128),
+             Rr = or(699);
```

#### 322. `bundles/bloxd.io/main.js` (Changed code · before: `L10590` → after: `L10558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10558) · [Before (L10590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10590)

```diff
-             return !(null === (Gs = (0, Ks.b)(us.d, ss)) || void 0 === Gs || !Gs.showWorldsInsteadOfCustomLobbies) && (0, ns.y)(ws)
+             return !(null === (or = (0, dr.d)(mr.c, rr)) || void 0 === or || !or.showWorldsInsteadOfCustomLobbies) && (0, xr.s)(Wr)
```

#### 323. `bundles/bloxd.io/main.js` (Changed code · before: `L10595-L10596` → after: `L10563-L10564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10563-L10564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10563-L10564) · [Before (L10595-L10596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10595-L10596)

```diff
-             us = os(ss, ws) ? qs : xs(ss);
-             let ns = `/play/${encodeURIComponent(us)}`;
+             mr = gr(rr, Wr) ? Br : Er(rr);
+             let xr = `/play/${encodeURIComponent(mr)}`;
```

#### 324. `bundles/bloxd.io/main.js` (Changed code · before: `L10598` → after: `L10566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10566) · [Before (L10598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10598)

```diff
-             (0, bs.H)(ws) || cs.set("lobby", ws), (0, bs.H)(ws) || (0, bs.H)(Gs) || cs.set("vm", Gs);
+             (0, Rr.E)(Wr) || Vr.set("lobby", Wr), (0, Rr.E)(Wr) || (0, Rr.E)(or) || Vr.set("vm", or);
```

#### 325. `bundles/bloxd.io/main.js` (Changed code · before: `L10600` → after: `L10568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10568) · [Before (L10600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10600)

```diff
-             return Es && (ns += `?${Es}`), ns
+             return Zr && (xr += `?${Zr}`), xr
```

#### 326. `bundles/bloxd.io/main.js` (Changed code · before: `L10605` → after: `L10573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10573) · [Before (L10605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10605)

```diff
-             const Gs = new URL(ss, cs.e);
+             const or = new URL(rr, Vr.d);
```

#### 327. `bundles/bloxd.io/main.js` (Changed code · before: `L10608` → after: `L10576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10576) · [Before (L10608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10608)

```diff
-             return `${Gs.pathname}${""===Gs.search?"?":`${Gs.search}&`}${Us}=${us}`
+             return `${or.pathname}${""===or.search?"?":`${or.search}&`}${nr}=${mr}`
```

#### 328. `bundles/bloxd.io/main.js` (Changed code · before: `L10613` → after: `L10581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10581) · [Before (L10613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10613)

```diff
-             const ns = null === (ws = (0, Ks.b)(us.d, ss)) || void 0 === ws ? void 0 : ws.urlGameName;
+             const xr = null === (Wr = (0, dr.d)(mr.c, rr)) || void 0 === Wr ? void 0 : Wr.urlGameName;
```

#### 329. `bundles/bloxd.io/main.js` (Changed code · before: `L10615-L10617` → after: `L10583-L10585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10583-L10585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10583-L10585) · [Before (L10615-L10617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10615-L10617)

```diff
-             const cs = (0, Es.ac)(ss),
-               bs = null === (Gs = (0, Ks.b)(us.d, cs)) || void 0 === Gs ? void 0 : Gs.urlGameNameWithoutVariation;
-             return bs ? `${bs}${ss.slice(cs.length)}` : ss
+             const Vr = (0, Zr.Zb)(rr),
+               Rr = null === (or = (0, dr.d)(mr.c, Vr)) || void 0 === or ? void 0 : or.urlGameNameWithoutVariation;
+             return Rr ? `${Rr}${rr.slice(Vr.length)}` : rr
```

#### 330. `bundles/bloxd.io/main.js` (Changed code · before: `L10629` → after: `L10597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10597) · [Before (L10629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10629)

```diff
-             return (0, ns.B)(Gs) ? Gs : null !== (ws = function() {
+             return (0, xr.u)(or) ? or : null !== (Wr = function() {
```

#### 331. `bundles/bloxd.io/main.js` (Changed code · before: `L10635` → after: `L10603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10603) · [Before (L10635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10635)

```diff
-                 for (const ss of Object.keys(us.d)) Qs.set(ss.toLowerCase(), ss), Qs.set(xs(ss).toLowerCase(), ss)
+                 for (const rr of Object.keys(mr.c)) Ur.set(rr.toLowerCase(), rr), Ur.set(Er(rr).toLowerCase(), rr)
```

#### 332. `bundles/bloxd.io/main.js` (Changed code · before: `L10638` → after: `L10606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10606) · [Before (L10638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10638)

```diff
-             }().get(ss.toLowerCase())) && void 0 !== ws ? ws : Gs
+             }().get(rr.toLowerCase())) && void 0 !== Wr ? Wr : or
```

#### 333. `bundles/bloxd.io/main.js` (Changed code · before: `L10640` → after: `L10608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10608) · [Before (L10640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10640)

```diff
-         }, , , , (ss, ws, Gs) => {
+         }, , , , , , (rr, Wr, or) => {
```

#### 334. `bundles/bloxd.io/main.js` (Changed code · before: `L10642` → after: `L10610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10610) · [Before (L10642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10642)

```diff
-             d: () => Jw,
+             c: () => xW,
```

#### 335. `bundles/bloxd.io/main.js` (Changed code · before: `L10644-L10645` → after: `L10612-L10613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10612-L10613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10612-L10613) · [Before (L10644-L10645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10644-L10645)

```diff
-             h: () => Kw,
-             i: () => ow,
+             g: () => VW,
+             j: () => RW,
```

#### 336. `bundles/bloxd.io/main.js` (Changed code · before: `L10648-L10655` → after: `L10616-L10622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10616-L10622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10616-L10622) · [Before (L10648-L10655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10648-L10655)

```diff
-           var us = Gs(129),
-             ns = Gs(131),
-             cs = Gs(140);
-           var Es = Gs(147),
-             Ks = Gs(153),
-             bs = Gs(156),
-             os = Gs(165),
-             Zs = Gs(169),
+           var mr = or(128),
+             xr = or(133),
+             Vr = or(142);
+           var Zr = or(145),
+             dr = or(152),
+             Rr = or(159),
+             gr = or(164),
```

#### 337. `bundles/bloxd.io/main.js` (Changed code · before: `L10657` → after: `L10624-L10625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10624-L10625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10624-L10625) · [Before (L10657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10657)

```diff
-             Ps = Gs(178);
+             nr = or(179),
+             Sr = or(187);
```

#### 338. `bundles/bloxd.io/main.js` (Changed code · before: `L10673-L10678` → after: `L10641-L10646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10641-L10646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10641-L10646) · [Before (L10673-L10678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10673-L10678)

```diff
-           var qs = Gs(184),
-             ks = Gs(186),
-             Qs = Gs(189),
-             Ms = Gs(192),
-             ls = Gs(197),
-             Cs = Gs(199);
+           var Br = or(203),
+             Nr = or(205),
+             Ur = or(208),
+             zr = or(216),
+             Dr = or(219),
+             pr = or(226);
```

#### 339. `bundles/bloxd.io/main.js` (Changed code · before: `L10694-L10717` → after: `L10662-L10680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10662-L10680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10662-L10680) · [Before (L10694-L10717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10694-L10717)

```diff
-           var gs = Gs(205),
-             rs = Gs(214),
-             Ds = Gs(216),
-             ys = Gs(218),
-             Fs = Gs(222),
-             zs = Gs(227),
-             Os = Gs(232),
-             Is = Gs(238),
-             es = Gs(243),
-             Bs = Gs(249),
-             Hs = Gs(255),
-             Ts = Gs(262),
-             hs = Gs(267),
-             Ss = Gs(269),
-             ts = Gs(272),
-             Rs = Gs(277),
- ... (8 more removed lines; see GitHub link above)
+           var Lr = or(233),
+             lr = or(241),
+             Qr = or(248),
+             Fr = or(254),
+             ar = or(256),
+             Cr = or(260),
+             Ar = or(265),
+             fr = or(268),
+             wr = or(273),
+             Or = or(281),
+             kr = or(284),
+             hr = or(290),
+             cr = or(292),
+             br = or(300),
+             Gr = or(308),
+             tr = or(314),
+ ... (3 more added lines; see GitHub link above)
```

#### 340. `bundles/bloxd.io/main.js` (Changed code · before: `L10720-L10721` → after: `L10683-L10689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10683-L10689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10683-L10689) · [Before (L10720-L10721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10720-L10721)

```diff
-             As = Gs(335),
-             ds = Gs(338);
+             qr = or(337),
+             Hr = or(341),
+             ur = or(348),
+             Tr = or(356),
+             Yr = or(359),
+             sr = or(361),
+             yr = or(364);
```

#### 341. `bundles/bloxd.io/main.js` (Changed code · before: `L10736-L10739` → after: `L10704-L10707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10704-L10707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10704-L10707) · [Before (L10736-L10739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10736-L10739)

```diff
-           var sw = Gs(347),
-             ww = Gs(350),
-             Gw = Gs(359);
-           var uw = Gs(367);
+           var Pr = or(370),
+             jr = or(373),
+             rW = or(377);
+           var WW = or(380);
```

#### 342. `bundles/bloxd.io/main.js` (Changed code · before: `L10743-L10744` → after: `L10711-L10712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10711-L10712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10711-L10712) · [Before (L10743-L10744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10743-L10744)

```diff
-               parkour: ns.b,
-               fishing: cs.b,
+               parkour: xr.c,
+               fishing: Vr.e,
```

#### 343. `bundles/bloxd.io/main.js` (Changed code · before: `L10772-L10774` → after: `L10740-L10742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10740-L10742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10740-L10742) · [Before (L10772-L10774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10772-L10774)

```diff
-               testGym: bs.e,
-               dressUp: as.b,
-               eatToGrow: ww.b,
+               testGym: Rr.c,
+               dressUp: Hr.c,
+               eatToGrow: jr.d,
```

#### 344. `bundles/bloxd.io/main.js` (Changed code · before: `L10776-L10778` → after: `L10744-L10746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10744-L10746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10744-L10746) · [Before (L10776-L10778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10776-L10778)

```diff
-               heroesvbrainrots: Xs.b,
-               coreDefenders: As.c,
-               containmentBreach: ds.c,
+               heroesvbrainrots: Yr.c,
+               coreDefenders: sr.b,
+               containmentBreach: yr.d,
```

#### 345. `bundles/bloxd.io/main.js` (Changed code · before: `L10780` → after: `L10748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10748) · [Before (L10780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10780)

```diff
-                 ...ds.c,
+                 ...yr.d,
```

#### 346. `bundles/bloxd.io/main.js` (Changed code · before: `L10784` → after: `L10752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10752) · [Before (L10784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10784)

```diff
-                 ...ds.c,
+                 ...yr.d,
```

#### 347. `bundles/bloxd.io/main.js` (Changed code · before: `L10788` → after: `L10756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10756) · [Before (L10788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10788)

```diff
-                 ...ds.c,
+                 ...yr.d,
```

#### 348. `bundles/bloxd.io/main.js` (Changed code · before: `L10796` → after: `L10764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10764) · [Before (L10796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10796)

```diff
-               shooting: os.b,
+               shooting: gr.d,
```

#### 349. `bundles/bloxd.io/main.js` (Changed code · before: `L10798` → after: `L10766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10766) · [Before (L10798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10798)

```diff
-                 ...os.b,
+                 ...gr.d,
```

#### 350. `bundles/bloxd.io/main.js` (Changed code · before: `L10807` → after: `L10775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10775) · [Before (L10807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10807)

```diff
-                 ...os.b,
+                 ...gr.d,
```

#### 351. `bundles/bloxd.io/main.js` (Changed code · before: `L10834-L10835` → after: `L10802-L10803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10802-L10803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10802-L10803) · [Before (L10834-L10835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10834-L10835)

```diff
-               eviltower: Zs.b,
-               oneBlock: Us.d,
+               eviltower: Xr.d,
+               oneBlock: nr.b,
```

#### 352. `bundles/bloxd.io/main.js` (Changed code · before: `L10876` → after: `L10844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10844) · [Before (L10876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10876)

```diff
-               skywars: qs.c,
+               skywars: Br.d,
```

#### 353. `bundles/bloxd.io/main.js` (Changed code · before: `L10880-L10881` → after: `L10848-L10849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10848-L10849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10848-L10849) · [Before (L10880-L10881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10880-L10881)

```diff
-               luckyTowers: ls.e,
-               luckyBattlegrounds: Cs.e,
+               luckyTowers: Dr.c,
+               luckyBattlegrounds: pr.c,
```

#### 354. `bundles/bloxd.io/main.js` (Changed code · before: `L10902-L10905` → after: `L10870-L10873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10870-L10873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10870-L10873) · [Before (L10902-L10905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10902-L10905)

```diff
-               snowballForts: Vs.b,
-               carDash: Ls.b,
-               goalRush: Ns.c,
-               doodle: gs.b,
+               snowballForts: Ir.c,
+               carDash: vr.c,
+               goalRush: Tr.e,
+               doodle: Lr.e,
```

#### 355. `bundles/bloxd.io/main.js` (Changed code · before: `L10907` → after: `L10875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10875) · [Before (L10907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10907)

```diff
-                 ...gs.b,
+                 ...Lr.e,
```

#### 356. `bundles/bloxd.io/main.js` (Changed code · before: `L10911` → after: `L10879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10879) · [Before (L10911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10911)

```diff
-                 ...gs.b,
+                 ...Lr.e,
```

#### 357. `bundles/bloxd.io/main.js` (Changed code · before: `L10914` → after: `L10882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10882) · [Before (L10914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10914)

```diff
-               greenville: rs.e,
+               greenville: lr.c,
```

#### 358. `bundles/bloxd.io/main.js` (Changed code · before: `L10916` → after: `L10884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10884) · [Before (L10916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10916)

```diff
-                 ...rs.e,
+                 ...lr.c,
```

#### 359. `bundles/bloxd.io/main.js` (Changed code · before: `L10920` → after: `L10888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10888) · [Before (L10920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L10920)

```diff
-                 ...rs.e,
+                 ...lr.c,
```

#### 360. `bundles/bloxd.io/main.js` (Changed code · before: `L11003-L11004` → after: `L10971-L10972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10971-L10972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10971-L10972) · [Before (L11003-L11004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11003-L11004)

```diff
-               murderMystery: ys.e,
-               ranked: Ss.c,
+               murderMystery: Fr.d,
+               ranked: br.d,
```

#### 361. `bundles/bloxd.io/main.js` (Changed code · before: `L11006` → after: `L10974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10974) · [Before (L11006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11006)

```diff
-                 ...Ss.c,
+                 ...br.d,
```

#### 362. `bundles/bloxd.io/main.js` (Changed code · before: `L11014` → after: `L10982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10982) · [Before (L11014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11014)

```diff
-                 ...Ss.c,
+                 ...br.d,
```

#### 363. `bundles/bloxd.io/main.js` (Changed code · before: `L11022` → after: `L10990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10990) · [Before (L11022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11022)

```diff
-                 ...Ss.c,
+                 ...br.d,
```

#### 364. `bundles/bloxd.io/main.js` (Changed code · before: `L11030` → after: `L10998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L10998) · [Before (L11030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11030)

```diff
-                 ...Ss.c,
+                 ...br.d,
```

#### 365. `bundles/bloxd.io/main.js` (Changed code · before: `L11038` → after: `L11006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11006) · [Before (L11038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11038)

```diff
-               hideseek: Fs.c,
+               hideseek: ar.b,
```

#### 366. `bundles/bloxd.io/main.js` (Changed code · before: `L11052` → after: `L11020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11020) · [Before (L11052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11052)

```diff
-                 ...zs.f,
+                 ...Cr.g,
```

#### 367. `bundles/bloxd.io/main.js` (Changed code · before: `L11068` → after: `L11036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11036) · [Before (L11068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11068)

```diff
-                 ...zs.f,
+                 ...Cr.g,
```

#### 368. `bundles/bloxd.io/main.js` (Changed code · before: `L11088` → after: `L11056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11056) · [Before (L11088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11088)

```diff
-                 ...zs.f,
+                 ...Cr.g,
```

#### 369. `bundles/bloxd.io/main.js` (Changed code · before: `L11106` → after: `L11074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11074) · [Before (L11106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11106)

```diff
-                 ...zs.f,
+                 ...Cr.g,
```

#### 370. `bundles/bloxd.io/main.js` (Changed code · before: `L11123` → after: `L11091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11091) · [Before (L11123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11123)

```diff
-                 ...zs.f,
+                 ...Cr.g,
```

#### 371. `bundles/bloxd.io/main.js` (Changed code · before: `L11131` → after: `L11099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11099) · [Before (L11131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11131)

```diff
-                 ...zs.f,
+                 ...Cr.g,
```

#### 372. `bundles/bloxd.io/main.js` (Changed code · before: `L11140` → after: `L11108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11108) · [Before (L11140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11140)

```diff
-                 ...zs.f,
+                 ...Cr.g,
```

#### 373. `bundles/bloxd.io/main.js` (Changed code · before: `L11150` → after: `L11118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11118) · [Before (L11150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11150)

```diff
-                 ...zs.f,
+                 ...Cr.g,
```

#### 374. `bundles/bloxd.io/main.js` (Changed code · before: `L11156` → after: `L11124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11124) · [Before (L11156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11156)

```diff
-                 ...zs.f,
+                 ...Cr.g,
```

#### 375. `bundles/bloxd.io/main.js` (Changed code · before: `L11173` → after: `L11141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11141) · [Before (L11173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11173)

```diff
-                 ...zs.f,
+                 ...Cr.g,
```

#### 376. `bundles/bloxd.io/main.js` (Changed code · before: `L11185` → after: `L11153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11153) · [Before (L11185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11185)

```diff
-                 ...zs.f,
+                 ...Cr.g,
```

#### 377. `bundles/bloxd.io/main.js` (Changed code · before: `L11201` → after: `L11169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11169) · [Before (L11201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11201)

```diff
-                 ...zs.f,
+                 ...Cr.g,
```

#### 378. `bundles/bloxd.io/main.js` (Changed code · before: `L11216` → after: `L11184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11184) · [Before (L11216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11216)

```diff
-                 ...zs.f,
+                 ...Cr.g,
```

#### 379. `bundles/bloxd.io/main.js` (Changed code · before: `L11232` → after: `L11200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11200) · [Before (L11232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11232)

```diff
-                 ...zs.f,
+                 ...Cr.g,
```

#### 380. `bundles/bloxd.io/main.js` (Changed code · before: `L11244` → after: `L11212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11212) · [Before (L11244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11244)

```diff
-                 ...bs.e,
+                 ...Rr.c,
```

#### 381. `bundles/bloxd.io/main.js` (Changed code · before: `L11248` → after: `L11216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11216) · [Before (L11248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11248)

```diff
-                 ...bs.e,
+                 ...Rr.c,
```

#### 382. `bundles/bloxd.io/main.js` (Changed code · before: `L11252` → after: `L11220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11220) · [Before (L11252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11252)

```diff
-                 ...bs.e,
+                 ...Rr.c,
```

#### 383. `bundles/bloxd.io/main.js` (Changed code · before: `L11256` → after: `L11224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11224) · [Before (L11256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11256)

```diff
-                 ...bs.e,
+                 ...Rr.c,
```

#### 384. `bundles/bloxd.io/main.js` (Changed code · before: `L11260` → after: `L11228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11228) · [Before (L11260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11260)

```diff
-                 ...bs.e,
+                 ...Rr.c,
```

#### 385. `bundles/bloxd.io/main.js` (Changed code · before: `L11264` → after: `L11232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11232) · [Before (L11264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11264)

```diff
-                 ...bs.e,
+                 ...Rr.c,
```

#### 386. `bundles/bloxd.io/main.js` (Changed code · before: `L11268` → after: `L11236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11236) · [Before (L11268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11268)

```diff
-                 ...bs.e,
+                 ...Rr.c,
```

#### 387. `bundles/bloxd.io/main.js` (Changed code · before: `L11272` → after: `L11240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11240) · [Before (L11272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11272)

```diff
-                 ...bs.e,
+                 ...Rr.c,
```

#### 388. `bundles/bloxd.io/main.js` (Changed code · before: `L11276` → after: `L11244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11244) · [Before (L11276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11276)

```diff
-                 ...bs.e,
+                 ...Rr.c,
```

#### 389. `bundles/bloxd.io/main.js` (Changed code · before: `L11280` → after: `L11248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11248) · [Before (L11280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11280)

```diff
-                 ...bs.e,
+                 ...Rr.c,
```

#### 390. `bundles/bloxd.io/main.js` (Changed code · before: `L11284` → after: `L11252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11252) · [Before (L11284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11284)

```diff
-                 ...bs.e,
+                 ...Rr.c,
```

#### 391. `bundles/bloxd.io/main.js` (Changed code · before: `L11288` → after: `L11256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11256) · [Before (L11288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11288)

```diff
-                 ...bs.e,
+                 ...Rr.c,
```

#### 392. `bundles/bloxd.io/main.js` (Changed code · before: `L11292` → after: `L11260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11260) · [Before (L11292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11292)

```diff
-                 ...bs.e,
+                 ...Rr.c,
```

#### 393. `bundles/bloxd.io/main.js` (Changed code · before: `L11296` → after: `L11264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11264) · [Before (L11296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11296)

```diff
-                 ...bs.e,
+                 ...Rr.c,
```

#### 394. `bundles/bloxd.io/main.js` (Changed code · before: `L11300` → after: `L11268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11268) · [Before (L11300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11300)

```diff
-                 ...bs.e,
+                 ...Rr.c,
```

#### 395. `bundles/bloxd.io/main.js` (Changed code · before: `L11303` → after: `L11271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11271) · [Before (L11303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11303)

```diff
-               infection: Os.b,
+               infection: Ar.e,
```

#### 396. `bundles/bloxd.io/main.js` (Changed code · before: `L11316-L11318` → after: `L11284-L11286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11284-L11286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11284-L11286) · [Before (L11316-L11318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11316-L11318)

```diff
-               naturalDisaster: es.e,
-               ninetyNineNights: Bs.d,
-               lastStand: Hs.c,
+               naturalDisaster: wr.c,
+               ninetyNineNights: Or.c,
+               lastStand: kr.b,
```

#### 397. `bundles/bloxd.io/main.js` (Changed code · before: `L11320` → after: `L11288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11288) · [Before (L11320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11320)

```diff
-                 ...Ts.b,
+                 ...hr.c,
```

#### 398. `bundles/bloxd.io/main.js` (Changed code · before: `L11327` → after: `L11295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11295) · [Before (L11327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11327)

```diff
-                 ...Ts.b,
+                 ...hr.c,
```

#### 399. `bundles/bloxd.io/main.js` (Changed code · before: `L11333` → after: `L11301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11301) · [Before (L11333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11333)

```diff
-                 ...Ts.b,
+                 ...hr.c,
```

#### 400. `bundles/bloxd.io/main.js` (Changed code · before: `L11338-L11343` → after: `L11306-L11311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11306-L11311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11306-L11311) · [Before (L11338-L11343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11338-L11343)

```diff
-               arcadeMode: Es.b,
-               bridgeBattle: hs.c,
-               tsunami: ts.d,
-               cooking: Rs.b,
-               knockout: vs.b,
-               skyIslands: fs.c,
+               arcadeMode: Zr.c,
+               bridgeBattle: cr.e,
+               tsunami: Gr.e,
+               cooking: tr.c,
+               knockout: Jr.d,
+               skyIslands: ur.b,
```

#### 401. `bundles/bloxd.io/main.js` (Changed code · before: `L11345` → after: `L11313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11313) · [Before (L11345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11345)

```diff
-                 ...fs.c,
+                 ...ur.b,
```

#### 402. `bundles/bloxd.io/main.js` (Changed code · before: `L11351` → after: `L11319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11319) · [Before (L11351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11351)

```diff
-                 ...fs.c,
+                 ...ur.b,
```

#### 403. `bundles/bloxd.io/main.js` (Changed code · before: `L11357` → after: `L11325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11325) · [Before (L11357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11357)

```diff
-                 ...fs.c,
+                 ...ur.b,
```

#### 404. `bundles/bloxd.io/main.js` (Changed code · before: `L11366` → after: `L11334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11334) · [Before (L11366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11366)

```diff
-                 ...fs.c,
+                 ...ur.b,
```

#### 405. `bundles/bloxd.io/main.js` (Changed code · before: `L11374-L11375` → after: `L11342-L11343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11342-L11343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11342-L11343) · [Before (L11374-L11375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11374-L11375)

```diff
-               pvpCiv: sw.c,
-               clutch: Ys.e,
+               pvpCiv: Pr.e,
+               clutch: qr.c,
```

#### 406. `bundles/bloxd.io/main.js` (Changed code · before: `L11377` → after: `L11345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11345) · [Before (L11377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11377)

```diff
-                 ...Ys.e,
+                 ...qr.c,
```

#### 407. `bundles/bloxd.io/main.js` (Changed code · before: `L11381` → after: `L11349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11349) · [Before (L11381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11381)

```diff
-                 ...Ys.e,
+                 ...qr.c,
```

#### 408. `bundles/bloxd.io/main.js` (Changed code · before: `L11385` → after: `L11353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11353) · [Before (L11385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11385)

```diff
-                 ...Ys.e,
+                 ...qr.c,
```

#### 409. `bundles/bloxd.io/main.js` (Changed code · before: `L11430-L11432` → after: `L11398-L11400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11398-L11400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11398-L11400) · [Before (L11430-L11432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11430-L11432)

```diff
-           uw.e.localGameName && void 0 === Jw[uw.e.localGameName] && (Jw[uw.e.localGameName] = {
-             ...Ks.c,
-             title: uw.e.localGameName
+           WW.d.localGameName && void 0 === xW[WW.d.localGameName] && (xW[WW.d.localGameName] = {
+             ...dr.e,
+             title: WW.d.localGameName
```

#### 410. `bundles/bloxd.io/main.js` (Changed code · before: `L11459` → after: `L11427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11427) · [Before (L11459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11459)

```diff
-             return null !== (ws = (0, us.b)(Jw, ss)) && void 0 !== ws ? ws : null
+             return null !== (Wr = (0, mr.d)(xW, rr)) && void 0 !== Wr ? Wr : null
```

#### 411. `bundles/bloxd.io/main.js` (Changed code · before: `L11469` → after: `L11437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11437) · [Before (L11469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11469)

```diff
-             return null !== (ws = null === (Gs = jw(ss)) || void 0 === Gs ? void 0 : Gs.shaderPackPolicy) && void 0 !== ws ? ws : "strict"
+             return null !== (Wr = null === (or = ZW(rr)) || void 0 === or ? void 0 : or.shaderPackPolicy) && void 0 !== Wr ? Wr : "strict"
```

#### 412. `bundles/bloxd.io/main.js` (Changed code · before: `L11471` → after: `L11439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11439) · [Before (L11471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11471)

```diff
-         }, , , , , , (ss, ws, Gs) => {
+         }, , , (rr, Wr, or) => {
```

#### 413. `bundles/bloxd.io/main.js` (Changed code · before: `L11490-L11491` → after: `L11458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11458) · [Before (L11490-L11491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11490-L11491)

```diff
-             b: () => ns,
-             f: () => us,
+             d: () => xr,
```

#### 414. `bundles/bloxd.io/main.js` (Changed code · before: `L11493` → after: `L11460-L11461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11460-L11461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11460-L11461) · [Before (L11493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11493)

```diff
-             i: () => Es
+             j: () => Vr,
+             k: () => Zr
```

#### 415. `bundles/bloxd.io/main.js` (Changed code · before: `L11495` → after: `L11463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11463) · [Before (L11495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11495)

```diff
-         }, , (ss, ws, Gs) => {
+         }, , , , , (rr, Wr, or) => {
```

#### 416. `bundles/bloxd.io/main.js` (Changed code · before: `L11497` → after: `L11465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11465) · [Before (L11497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11497)

```diff
-             b: () => us
+             c: () => mr
```

#### 417. `bundles/bloxd.io/main.js` (Changed code · before: `L11522` → after: `L11490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11490) · [Before (L11522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11522)

```diff
-             b: () => us
+             e: () => mr
```

#### 418. `bundles/bloxd.io/main.js` (Changed code · before: `L11537` → after: `L11505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11505) · [Before (L11537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11537)

```diff
-         }, , , , , , , (ss, ws, Gs) => {
+         }, , , (rr, Wr, or) => {
```

#### 419. `bundles/bloxd.io/main.js` (Changed code · before: `L11539` → after: `L11507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11507) · [Before (L11539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11539)

```diff
-             b: () => us
+             c: () => mr
```

#### 420. `bundles/bloxd.io/main.js` (Changed code · before: `L11556` → after: `L11524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11524) · [Before (L11556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11556)

```diff
-         }, , , , , , (ss, ws, Gs) => {
+         }, , , , , , , (rr, Wr, or) => {
```

#### 421. `bundles/bloxd.io/main.js` (Changed code · before: `L11558` → after: `L11526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11526) · [Before (L11558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11558)

```diff
-             c: () => us
+             e: () => mr
```

#### 422. `bundles/bloxd.io/main.js` (Changed code · before: `L11580` → after: `L11548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11548) · [Before (L11580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11580)

```diff
-         }, , , (ss, ws, Gs) => {
+         }, , , , , , , (rr, Wr, or) => {
```

#### 423. `bundles/bloxd.io/main.js` (Changed code · before: `L11582` → after: `L11550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11550) · [Before (L11582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11582)

```diff
-             e: () => us
+             c: () => mr
```

#### 424. `bundles/bloxd.io/main.js` (Changed code · before: `L11606` → after: `L11574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11574) · [Before (L11606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11606)

```diff
-         }, , , , , , , , , (ss, ws, Gs) => {
+         }, , , , , (rr, Wr, or) => {
```

#### 425. `bundles/bloxd.io/main.js` (Changed code · before: `L11608` → after: `L11576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11576) · [Before (L11608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11608)

```diff
-             b: () => us
+             d: () => mr
```

#### 426. `bundles/bloxd.io/main.js` (Changed code · before: `L11636` → after: `L11604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11604) · [Before (L11636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11636)

```diff
-         }, , , , (ss, ws, Gs) => {
+         }, , , , , , , , (rr, Wr, or) => {
```

#### 427. `bundles/bloxd.io/main.js` (Changed code · before: `L11638` → after: `L11606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11606) · [Before (L11638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11638)

```diff
-             b: () => us
+             d: () => mr
```

#### 428. `bundles/bloxd.io/main.js` (Changed code · before: `L11660` → after: `L11628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11628) · [Before (L11660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11660)

```diff
-         }, , , (ss, ws, Gs) => {
+         }, , , , , , , (rr, Wr, or) => {
```

#### 429. `bundles/bloxd.io/main.js` (Changed code · before: `L11662` → after: `L11630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11630) · [Before (L11662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11662)

```diff
-             d: () => us
+             b: () => mr
```

#### 430. `bundles/bloxd.io/main.js` (Changed code · before: `L11688` → after: `L11656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11656) · [Before (L11688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11688)

```diff
-         }, , , , , , (ss, ws, Gs) => {
+         }, , , , , , , , (rr, Wr, or) => {
```

#### 431. `bundles/bloxd.io/main.js` (Changed code · before: `L11703` → after: `L11671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11671) · [Before (L11703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11703)

```diff
-               dateAdded: Gs(180).g
+               dateAdded: or(195).e
```

#### 432. `bundles/bloxd.io/main.js` (Changed code · before: `L11707` → after: `L11675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11675) · [Before (L11707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11707)

```diff
-         }, , (ss, ws, Gs) => {
+         }, , , , , , , , (rr, Wr, or) => {
```

#### 433. `bundles/bloxd.io/main.js` (Changed code · before: `L11709-L11710` → after: `L11677-L11678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11677-L11678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11677-L11678) · [Before (L11709-L11710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11709-L11710)

```diff
-             e: () => us,
-             g: () => ns
+             d: () => mr,
+             e: () => xr
```

#### 434. `bundles/bloxd.io/main.js` (Changed code · before: `L11715` → after: `L11683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11683) · [Before (L11715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11715)

```diff
-         }, , , , (ss, ws, Gs) => {
+         }, , , , , , , , (rr, Wr, or) => {
```

#### 435. `bundles/bloxd.io/main.js` (Changed code · before: `L11717` → after: `L11685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11685) · [Before (L11717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11717)

```diff
-             c: () => us
+             d: () => mr
```

#### 436. `bundles/bloxd.io/main.js` (Changed code · before: `L11783` → after: `L11751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11751) · [Before (L11783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11783)

```diff
-         }, , , (ss, ws, Gs) => {
+         }, , , , , , , , (rr, Wr, or) => {
```

#### 437. `bundles/bloxd.io/main.js` (Changed code · before: `L11808` → after: `L11776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11776) · [Before (L11808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11808)

```diff
-         }, , , , , (ss, ws, Gs) => {
+         }, , , (rr, Wr, or) => {
```

#### 438. `bundles/bloxd.io/main.js` (Changed code · before: `L11810` → after: `L11778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11778) · [Before (L11810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11810)

```diff
-             e: () => us
+             c: () => mr
```

#### 439. `bundles/bloxd.io/main.js` (Changed code · before: `L11825` → after: `L11793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11793) · [Before (L11825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11825)

```diff
-         }, , (ss, ws, Gs) => {
+         }, , , , , , , (rr, Wr, or) => {
```

#### 440. `bundles/bloxd.io/main.js` (Changed code · before: `L11827` → after: `L11795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11795) · [Before (L11827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11827)

```diff
-             e: () => us
+             c: () => mr
```

#### 441. `bundles/bloxd.io/main.js` (Changed code · before: `L11843` → after: `L11811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11811) · [Before (L11843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11843)

```diff
-         }, , , , , , (ss, ws, Gs) => {
+         }, , , , , , , (rr, Wr, or) => {
```

#### 442. `bundles/bloxd.io/main.js` (Changed code · before: `L11845` → after: `L11813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11813) · [Before (L11845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11845)

```diff
-             b: () => us
+             e: () => mr
```

#### 443. `bundles/bloxd.io/main.js` (Changed code · before: `L11871` → after: `L11839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11839) · [Before (L11871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11871)

```diff
-         }, , , , , , , , , (ss, ws, Gs) => {
+         }, , , , , , , , (rr, Wr, or) => {
```

#### 444. `bundles/bloxd.io/main.js` (Changed code · before: `L11873` → after: `L11841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11841) · [Before (L11873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11873)

```diff
-             e: () => us
+             c: () => mr
```

#### 445. `bundles/bloxd.io/main.js` (Changed code · before: `L11898` → after: `L11866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11866) · [Before (L11898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11898)

```diff
-         }, , (ss, ws, Gs) => {
+         }, , , , , , , (rr, Wr, or) => {
```

#### 446. `bundles/bloxd.io/main.js` (Changed code · before: `L11925` → after: `L11893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11893) · [Before (L11925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11925)

```diff
-         }, , (ss, ws, Gs) => {
+         }, , , , , , (rr, Wr, or) => {
```

#### 447. `bundles/bloxd.io/main.js` (Changed code · before: `L11927` → after: `L11895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11895) · [Before (L11927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11927)

```diff
-             e: () => us
+             d: () => mr
```

#### 448. `bundles/bloxd.io/main.js` (Changed code · before: `L11948` → after: `L11916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11916) · [Before (L11948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11948)

```diff
-         }, , , , (ss, ws, Gs) => {
+         }, , (rr, Wr, or) => {
```

#### 449. `bundles/bloxd.io/main.js` (Changed code · before: `L11950` → after: `L11918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11918) · [Before (L11950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11950)

```diff
-             c: () => us
+             b: () => mr
```

#### 450. `bundles/bloxd.io/main.js` (Changed code · before: `L11964` → after: `L11932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11932) · [Before (L11964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11964)

```diff
-         }, , , , , (ss, ws, Gs) => {
+         }, , , , (rr, Wr, or) => {
```

#### 451. `bundles/bloxd.io/main.js` (Changed code · before: `L11966-L11967` → after: `L11934-L11935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11934-L11935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11934-L11935) · [Before (L11966-L11967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11966-L11967)

```diff
-             b: () => us,
-             f: () => ns
+             e: () => mr,
+             g: () => xr
```

#### 452. `bundles/bloxd.io/main.js` (Changed code · before: `L11992` → after: `L11960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11960) · [Before (L11992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L11992)

```diff
-             b: () => us
+             e: () => mr
```

#### 453. `bundles/bloxd.io/main.js` (Changed code · before: `L12007` → after: `L11975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11975) · [Before (L12007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12007)

```diff
-         }, , , , , , (ss, ws, Gs) => {
+         }, , , (rr, Wr, or) => {
```

#### 454. `bundles/bloxd.io/main.js` (Changed code · before: `L12025` → after: `L11993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L11993) · [Before (L12025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12025)

```diff
-             e: () => us
+             c: () => mr
```

#### 455. `bundles/bloxd.io/main.js` (Changed code · before: `L12051` → after: `L12019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12019) · [Before (L12051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12051)

```diff
-         }, , , , , , (ss, ws, Gs) => {
+         }, , , , , , , , (rr, Wr, or) => {
```

#### 456. `bundles/bloxd.io/main.js` (Changed code · before: `L12053` → after: `L12021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12021) · [Before (L12053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12053)

```diff
-             d: () => us
+             c: () => mr
```

#### 457. `bundles/bloxd.io/main.js` (Changed code · before: `L12069` → after: `L12037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12037) · [Before (L12069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12069)

```diff
-         }, , , , , , (ss, ws, Gs) => {
+         }, , , (rr, Wr, or) => {
```

#### 458. `bundles/bloxd.io/main.js` (Changed code · before: `L12071` → after: `L12039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12039) · [Before (L12071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12071)

```diff
-             c: () => us
+             b: () => mr
```

#### 459. `bundles/bloxd.io/main.js` (Changed code · before: `L12088` → after: `L12056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12056) · [Before (L12088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12088)

```diff
-         }, , , , , , , (ss, ws, Gs) => {
+         }, , , , , , (rr, Wr, or) => {
```

#### 460. `bundles/bloxd.io/main.js` (Changed code · before: `L12090` → after: `L12058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12058) · [Before (L12090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12090)

```diff
-             b: () => us
+             c: () => mr
```

#### 461. `bundles/bloxd.io/main.js` (Changed code · before: `L12108` → after: `L12076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12076) · [Before (L12108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12108)

```diff
-         }, , , , , (ss, ws, Gs) => {
+         }, , (rr, Wr, or) => {
```

#### 462. `bundles/bloxd.io/main.js` (Changed code · before: `L12110` → after: `L12078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12078) · [Before (L12110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12110)

```diff
-             c: () => us
+             e: () => mr
```

#### 463. `bundles/bloxd.io/main.js` (Changed code · before: `L12126` → after: `L12094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12094) · [Before (L12126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12126)

```diff
-         }, , (ss, ws, Gs) => {
+         }, , , , , , , , (rr, Wr, or) => {
```

#### 464. `bundles/bloxd.io/main.js` (Changed code · before: `L12128` → after: `L12096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12096) · [Before (L12128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12128)

```diff
-             c: () => us
+             d: () => mr
```

#### 465. `bundles/bloxd.io/main.js` (Changed code · before: `L12148` → after: `L12116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12116) · [Before (L12148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12148)

```diff
-         }, , , (ss, ws, Gs) => {
+         }, , , , , , , , (rr, Wr, or) => {
```

#### 466. `bundles/bloxd.io/main.js` (Changed code · before: `L12150` → after: `L12118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12118) · [Before (L12150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12150)

```diff
-             d: () => us
+             e: () => mr
```

#### 467. `bundles/bloxd.io/main.js` (Changed code · before: `L12167` → after: `L12135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12135) · [Before (L12167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12167)

```diff
-         }, , , , , (ss, ws, Gs) => {
+         }, , , , , , (rr, Wr, or) => {
```

#### 468. `bundles/bloxd.io/main.js` (Changed code · before: `L12169` → after: `L12137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12137) · [Before (L12169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12169)

```diff
-             b: () => us
+             c: () => mr
```

#### 469. `bundles/bloxd.io/main.js` (Changed code · before: `L12203` → after: `L12171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12171) · [Before (L12203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12203)

```diff
-         }, , , , , , , , (ss, ws, Gs) => {
+         }, , , (rr, Wr, or) => {
```

#### 470. `bundles/bloxd.io/main.js` (Changed code · before: `L12205` → after: `L12173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12173) · [Before (L12205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12205)

```diff
-             b: () => us
+             c: () => mr
```

#### 471. `bundles/bloxd.io/main.js` (Changed code · before: `L12221` → after: `L12189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12189) · [Before (L12221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12221)

```diff
-         }, , , , , , , , , (ss, ws, Gs) => {
+         }, , , , , , , (rr, Wr, or) => {
```

#### 472. `bundles/bloxd.io/main.js` (Changed code · before: `L12223` → after: `L12191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12191) · [Before (L12223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12223)

```diff
-             b: () => us
+             c: () => mr
```

#### 473. `bundles/bloxd.io/main.js` (Changed code · before: `L12237` → after: `L12205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12205) · [Before (L12237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12237)

```diff
-         }, , , , , , , , , (ss, ws, Gs) => {
+         }, , , (rr, Wr, or) => {
```

#### 474. `bundles/bloxd.io/main.js` (Changed code · before: `L12254` → after: `L12222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12222) · [Before (L12254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12254)

```diff
-             b: () => us
+             d: () => mr
```

#### 475. `bundles/bloxd.io/main.js` (Changed code · before: `L12268` → after: `L12236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12236) · [Before (L12268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12268)

```diff
-         }, , , , , , (ss, ws, Gs) => {
+         }, , , , (rr, Wr, or) => {
```

#### 476. `bundles/bloxd.io/main.js` (Changed code · before: `L12270` → after: `L12238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12238) · [Before (L12270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12270)

```diff
-             e: () => us
+             c: () => mr
```

#### 477. `bundles/bloxd.io/main.js` (Changed code · before: `L12290` → after: `L12258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12258) · [Before (L12290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12290)

```diff
-         }, , , (ss, ws, Gs) => {
+         }, , , , (rr, Wr, or) => {
```

#### 478. `bundles/bloxd.io/main.js` (Changed code · before: `L12292` → after: `L12260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12260) · [Before (L12292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12292)

```diff
-             b: () => us
+             c: () => mr
```

#### 479. `bundles/bloxd.io/main.js` (Changed code · before: `L12306` → after: `L12274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12274) · [Before (L12306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12306)

```diff
-         }, , , , (ss, ws, Gs) => {
+         }, , , , , , , (rr, Wr, or) => {
```

#### 480. `bundles/bloxd.io/main.js` (Changed code · before: `L12308` → after: `L12276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12276) · [Before (L12308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12308)

```diff
-             c: () => us
+             b: () => mr
```

#### 481. `bundles/bloxd.io/main.js` (Changed code · before: `L12328` → after: `L12296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12296) · [Before (L12328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12328)

```diff
-             c: () => us
+             e: () => mr
```

#### 482. `bundles/bloxd.io/main.js` (Changed code · before: `L12346` → after: `L12314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12314) · [Before (L12346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12346)

```diff
-             b: () => us
+             c: () => mr
```

#### 483. `bundles/bloxd.io/main.js` (Changed code · before: `L12362` → after: `L12330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12330) · [Before (L12362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12362)

```diff
-             c: () => us
+             b: () => mr
```

#### 484. `bundles/bloxd.io/main.js` (Changed code · before: `L12381` → after: `L12349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12349) · [Before (L12381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12381)

```diff
-             c: () => us
+             d: () => mr
```

#### 485. `bundles/bloxd.io/main.js` (Changed code · before: `L12396` → after: `L12364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12364) · [Before (L12396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12396)

```diff
-         }, , , , , , , , , (ss, ws, Gs) => {
+         }, , , , , , (rr, Wr, or) => {
```

#### 486. `bundles/bloxd.io/main.js` (Changed code · before: `L12398` → after: `L12366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12366) · [Before (L12398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12398)

```diff
-             c: () => us
+             e: () => mr
```

#### 487. `bundles/bloxd.io/main.js` (Changed code · before: `L12415` → after: `L12383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12383) · [Before (L12415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12415)

```diff
-             b: () => us
+             d: () => mr
```

#### 488. `bundles/bloxd.io/main.js` (Changed code · before: `L12428` → after: `L12396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12396) · [Before (L12428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12428)

```diff
-         }, , , , , , , , , (ss, ws, Gs) => {
+         }, , , , (rr, Wr, or) => {
```

#### 489. `bundles/bloxd.io/main.js` (Changed code · before: `L12444` → after: `L12412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12412) · [Before (L12444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12444)

```diff
-         }, , , , , , , , (ss, ws, Gs) => {
+         }, , , (rr, Wr, or) => {
```

#### 490. `bundles/bloxd.io/main.js` (Changed code · before: `L12446` → after: `L12414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12414) · [Before (L12446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12446)

```diff
-             e: () => Es
+             d: () => Zr
```

#### 491. `bundles/bloxd.io/main.js` (Changed code · before: `L12448-L12450` → after: `L12416-L12418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12416-L12418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12416-L12418) · [Before (L12448-L12450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12448-L12450)

```diff
-           var us = Gs(129),
-             ns = Gs(370),
-             cs = Gs(381);
+           var mr = or(128),
+             xr = or(382),
+             Vr = or(393);
```

#### 492. `bundles/bloxd.io/main.js` (Changed code · before: `L12468` → after: `L12436-L12437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12436-L12437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12436-L12437) · [Before (L12468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12468)

```diff
-             localCountry: null
+             localCountry: null,
+             devlinkRoute: !0
```

#### 493. `bundles/bloxd.io/main.js` (Changed code · before: `L12470` → after: `L12439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12439) · [Before (L12470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12470)

```diff
-           (0, ns.l)() && (! function(ss) {
+           (0, xr.j)() && (! function(rr) {
```

#### 494. `bundles/bloxd.io/main.js` (Changed code · before: `L12472` → after: `L12441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12441) · [Before (L12472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12472)

```diff
-               const Gs = (0, us.b)({
+               const or = (0, mr.d)({
```

#### 495. `bundles/bloxd.io/main.js` (Changed code · before: `L12476` → after: `L12445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12445) · [Before (L12476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12476)

```diff
-               if (void 0 !== Gs) throw new Error(`Rename ${ws} to ${Gs} in packages/shared/src/localConfigValues.ts`);
+               if (void 0 !== or) throw new Error(`Rename ${Wr} to ${or} in packages/shared/src/localConfigValues.ts`);
```

#### 496. `bundles/bloxd.io/main.js` (Changed code · before: `L12479` → after: `L12448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12448) · [Before (L12479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12479)

```diff
-             if (null !== Es.localCountry && !cs.c.includes(Es.localCountry)) throw new Error(`Set localCountry in packages/shared/src/localConfigValues.ts to a country code such as "GB", not ${String(Es.localCountry)}`)
+             if (null !== Zr.localCountry && !Vr.c.includes(Zr.localCountry)) throw new Error(`Set localCountry in packages/shared/src/localConfigValues.ts to a country code such as "GB", not ${String(Zr.localCountry)}`)
```

#### 497. `bundles/bloxd.io/main.js` (Changed code · before: `L12482` → after: `L12451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12451) · [Before (L12482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12482)

```diff
-               const ss = Gs(386);
+               const rr = or(395);
```

#### 498. `bundles/bloxd.io/main.js` (Changed code · before: `L12502` → after: `L12471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12471) · [Before (L12502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12502)

```diff
-         }, , , (ss, ws, Gs) => {
+         }, , (rr, Wr, or) => {
```

#### 499. `bundles/bloxd.io/main.js` (Changed code · before: `L12504` → after: `L12473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12473) · [Before (L12504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12504)

```diff
-             d: () => ns,
+             b: () => xr,
```

#### 500. `bundles/bloxd.io/main.js` (Changed code · before: `L12506-L12507` → after: `L12475-L12476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12475-L12476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12475-L12476) · [Before (L12506-L12507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12506-L12507)

```diff
-             j: () => Qs,
-             l: () => cs
+             i: () => Ur,
+             j: () => Vr
```

#### 501. `bundles/bloxd.io/main.js` (Changed code · before: `L12509` → after: `L12478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12478) · [Before (L12509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12509)

```diff
-           var us = Gs(373);
+           var mr = or(388);
```

#### 502. `bundles/bloxd.io/main.js` (Changed code · before: `L12520` → after: `L12489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12489) · [Before (L12520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12520)

```diff
-               return ss.includes("preprod") || ss.includes(us.c)
+               return rr.includes("preprod") || rr.includes(mr.f)
```

#### 503. `bundles/bloxd.io/main.js` (Changed code · before: `L12531` → after: `L12500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12500) · [Before (L12531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12531)

```diff
-               if (!os.includes(ws)) throw new Error(`Invalid port offset "${ss}". Must be one of: ${os.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
+               if (!gr.includes(Wr)) throw new Error(`Invalid port offset "${rr}". Must be one of: ${gr.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
```

#### 504. `bundles/bloxd.io/main.js` (Changed code · before: `L12609` → after: `L12578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12578) · [Before (L12609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12609)

```diff
-             const ws = Es() ? xs : qs;
+             const Wr = Zr() ? Er : Br;
```

#### 505. `bundles/bloxd.io/main.js` (Changed code · before: `L12621` → after: `L12590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12590) · [Before (L12621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12621)

```diff
-         }, , , (ss, ws, Gs) => {
+         }, , , , , , (rr, Wr, or) => {
```

#### 506. `bundles/bloxd.io/main.js` (Changed code · before: `L12623-L12625` → after: `L12592-L12594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12592-L12594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12592-L12594) · [Before (L12623-L12625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12623-L12625)

```diff
-             b: () => cs,
-             c: () => ns,
-             d: () => us
+             d: () => Vr,
+             f: () => xr,
+             h: () => mr
```

#### 507. `bundles/bloxd.io/main.js` (Changed code · before: `L12633` → after: `L12602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12602) · [Before (L12633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12633)

```diff
-         }, , , , , , , , (ss, ws, Gs) => {
+         }, , , , , (rr, Wr, or) => {
```

#### 508. `bundles/bloxd.io/main.js` (Changed code · before: `L12636` → after: `L12605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12605) · [Before (L12636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12636)

```diff
-             f: () => us
+             d: () => mr
```

#### 509. `bundles/bloxd.io/main.js` (Changed code · before: `L12640` → after: `L12609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12609) · [Before (L12640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12640)

```diff
-         }, , , , , ss => {
+         }, , rr => {
```

#### 510. `bundles/bloxd.io/main.js` (Changed code · before: `L12645-L12646` → after: `L12614-L12615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12614-L12615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12614-L12615) · [Before (L12645-L12646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12645-L12646)

```diff
-           ws.keys = () => [], ws.resolve = ws, ws.id = 386, ss.exports = ws
-         }, , , , , , , , (ss, ws, Gs) => {
+           Wr.keys = () => [], Wr.resolve = Wr, Wr.id = 395, rr.exports = Wr
+         }, , , , , (rr, Wr, or) => {
```

#### 511. `bundles/bloxd.io/main.js` (Changed code · before: `L12648-L12649` → after: `L12617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12617) · [Before (L12648-L12649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12648-L12649)

```diff
-             B: () => ys,
-             C: () => Ms,
+             A: () => Nr,
```

#### 512. `bundles/bloxd.io/main.js` (Changed code · before: `L12651` → after: `L12619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12619) · [Before (L12651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12651)

```diff
-             H: () => ks,
+             G: () => cr,
```

#### 513. `bundles/bloxd.io/main.js` (Changed code · before: `L12657-L12660` → after: `L12626-L12628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12626-L12628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12626-L12628) · [Before (L12657-L12660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12657-L12660)

```diff
-             T: () => Qs,
-             W: () => ts,
-             _: () => ow,
-             b: () => ps,
+             V: () => hr,
+             Z: () => fr,
+             ab: () => Ar,
```

#### 514. `bundles/bloxd.io/main.js` (Changed code · before: `L12663` → after: `L12631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12631) · [Before (L12663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12663)

```diff
-             f: () => ms,
+             e: () => xW,
```

#### 515. `bundles/bloxd.io/main.js` (Changed code · before: `L12665-L12670` → after: `L12633-L12636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12633-L12636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12633-L12636) · [Before (L12665-L12670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12665-L12670)

```diff
-             h: () => Uw,
-             ib: () => Is,
-             kb: () => Os,
-             l: () => Zw,
-             mb: () => rs,
-             n: () => Hs,
+             hb: () => wr,
+             i: () => mW,
+             k: () => kr,
+             m: () => Lr,
```

#### 516. `bundles/bloxd.io/main.js` (Changed code · before: `L12672-L12673` → after: `L12638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12638) · [Before (L12672-L12673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12672-L12673)

```diff
-             p: () => gs,
-             qb: () => Vs,
+             q: () => Ir,
```

#### 517. `bundles/bloxd.io/main.js` (Changed code · before: `L12675-L12677` → after: `L12640-L12641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12640-L12641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12640-L12641) · [Before (L12675-L12677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12675-L12677)

```diff
-             sb: () => Ds,
-             v: () => vs,
-             vb: () => es,
+             s: () => Dr,
+             u: () => Fr,
```

#### 518. `bundles/bloxd.io/main.js` (Changed code · before: `L12679` → after: `L12643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12643) · [Before (L12679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12679)

```diff
-             y: () => ls
+             x: () => pr
```

#### 519. `bundles/bloxd.io/main.js` (Changed code · before: `L12681-L12689` → after: `L12645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12645) · [Before (L12681-L12689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12681-L12689)

```diff
-           var us = Gs(725),
-             ns = Gs(401),
-             cs = Gs(123),
-             Es = Gs(418),
-             Ks = Gs(716),
-             bs = Gs(734),
-             os = Gs(701),
-             Zs = Gs(743),
-             Us = Gs(674),
+           var mr = or(715),
```

#### 520. `bundles/bloxd.io/main.js` (Changed code · before: `L12691-L12692` → after: `L12647-L12656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12647-L12656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12647-L12656) · [Before (L12691-L12692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12691-L12692)

```diff
-             xs = Gs(710),
-             qs = Gs(129);
+             Vr = or(125),
+             Zr = or(423),
+             dr = or(707),
+             Rr = or(721),
+             gr = or(699),
+             Xr = or(727),
+             nr = or(682),
+             Sr = or(412),
+             Er = or(705),
+             Br = or(128);
```

#### 521. `bundles/bloxd.io/main.js` (Changed code · before: `L12697` → after: `L12661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12661) · [Before (L12697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12697)

```diff
-             return !(0, os.H)((0, Es.Je)(ss))
+             return !(0, gr.E)((0, Zr.Od)(rr))
```

#### 522. `bundles/bloxd.io/main.js` (Changed code · before: `L12705` → after: `L12669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12669) · [Before (L12705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12705)

```diff
-             return (0, qs.f)(ss)
+             return (0, Br.h)(rr)
```

#### 523. `bundles/bloxd.io/main.js` (Changed code · before: `L12714` → after: `L12678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12678) · [Before (L12714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12714)

```diff
-             return ns.j.lobbyNameIsGuild(ss) ? us.c.DISCORD_GUILD : ns.h.lobbyNameIsDm(ss) ? us.c.DISCORD_DM : us.c.STANDARD
+             return xr.n.lobbyNameIsGuild(rr) ? mr.c.DISCORD_GUILD : xr.l.lobbyNameIsDm(rr) ? mr.c.DISCORD_DM : mr.c.STANDARD
```

#### 524. `bundles/bloxd.io/main.js` (Changed code · before: `L12720` → after: `L12684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12684) · [Before (L12720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12720)

```diff
-               const ns = (0, Es.Je)(ss);
+               const xr = (0, Zr.Od)(rr);
```

#### 525. `bundles/bloxd.io/main.js` (Changed code · before: `L12724-L12725` → after: `L12688-L12689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12688-L12689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12688-L12689) · [Before (L12724-L12725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12724-L12725)

```diff
-                 const cs = (null !== (ws = null === (Gs = ss.match(/^0+\d/)) || void 0 === Gs || null === (us = Gs[0]) || void 0 === us ? void 0 : us.length) && void 0 !== ws ? ws : 1) - 1;
-                 ss = `${"0".repeat(cs)}${ns}`
+                 const Vr = (null !== (Wr = null === (or = rr.match(/^0+\d/)) || void 0 === or || null === (mr = or[0]) || void 0 === mr ? void 0 : mr.length) && void 0 !== Wr ? Wr : 1) - 1;
+                 rr = `${"0".repeat(Vr)}${xr}`
```

#### 526. `bundles/bloxd.io/main.js` (Changed code · before: `L12738` → after: `L12702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12702) · [Before (L12738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12738)

```diff
-             if (ys(us) || ws.push("Game name is not valid"), (0, cs.e)(us) || ws.push("This game does not support creating custom lobbies"), ss.listedOptions.emojis && (ns = ss.listedOptions.emojis, /^[\p{Emoji}]{1,3}$/u.test(ns) || ws.push("You can only choose up to 3 emojis")), … [truncated]
+             if (Fr(mr) || Wr.push("Game name is not valid"), (0, Vr.e)(mr) || Wr.push("This game does not support creating custom lobbies"), rr.listedOptions.emojis && (xr = rr.listedOptions.emojis, /^[\p{Emoji}]{1,3}$/u.test(xr) || Wr.push("You can only choose up to 3 emojis")), … [truncated]
```

#### 527. `bundles/bloxd.io/main.js` (Changed code · before: `L12741` → after: `L12705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12705) · [Before (L12741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12741)

```diff
-               ss.worldOptions.voidDeathHeight && (Gs < Zs.F || Gs > Zs.C) && ws.push(`Void Death Height must be between ${Zs.F} and ${Zs.C}`), ss.worldOptions.worldBorder && (us < Zs.G || us > Zs.E) && ws.push(`World Border must be between ${Zs.G} and ${Zs.E}`), ss.worldOptions.w … [truncated]
+               rr.worldOptions.voidDeathHeight && (or < Xr.G || or > Xr.B) && Wr.push(`Void Death Height must be between ${Xr.G} and ${Xr.B}`), rr.worldOptions.worldBorder && (mr < Xr.K || mr > Xr.D) && Wr.push(`World Border must be between ${Xr.K} and ${Xr.D}`), rr.worldOptions.w … [truncated]
```

#### 528. `bundles/bloxd.io/main.js` (Changed code · before: `L12747` → after: `L12711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12711) · [Before (L12747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12747)

```diff
-             return ss !== us.j && (void 0 !== (0, qs.b)(cs.d, ss) || (0, Ks.l)(ss))
+             return rr !== mr.l && (void 0 !== (0, Br.d)(Vr.c, rr) || (0, dr.l)(rr))
```

#### 529. `bundles/bloxd.io/main.js` (Changed code · before: `L12753` → after: `L12717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12717) · [Before (L12753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12753)

```diff
-               const Gs = /^[a-z]+:\/\//i.test(ss) ? ss : `https://${ss}`;
+               const or = /^[a-z]+:\/\//i.test(rr) ? rr : `https://${rr}`;
```

#### 530. `bundles/bloxd.io/main.js` (Changed code · before: `L12762` → after: `L12726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12726) · [Before (L12762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12762)

```diff
-             const Es = Object.values(Ps.g).find((ss => ss === `${ns}.${cs}`));
+             const Zr = Object.values(Sr.e).find((rr => rr === `${xr}.${Vr}`));
```

#### 531. `bundles/bloxd.io/main.js` (Changed code · before: `L12785` → after: `L12749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12749) · [Before (L12785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12785)

```diff
-             } : ws && (0, bs.b)(ss).length < bs.s ? {
+             } : Wr && (0, Rr.c)(rr).length < Rr.q ? {
```

#### 532. `bundles/bloxd.io/main.js` (Changed code · before: `L12788` → after: `L12752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12752) · [Before (L12788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12788)

```diff
-                 min: String(bs.s)
+                 min: String(Rr.q)
```

#### 533. `bundles/bloxd.io/main.js` (Changed code · before: `L12802` → after: `L12766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12766) · [Before (L12802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12802)

```diff
-                     if ("string" !== typeof ws.type) throw new Error(`Unknown schema type. typeof schema.type: ${typeof ws.type}. schema.type: ${ws.type}`);
+                     if ("string" !== typeof Wr.type) throw new Error(`Unknown schema type. typeof schema.type: ${typeof Wr.type}. schema.type: ${Wr.type}`);
```

#### 534. `bundles/bloxd.io/main.js` (Changed code · before: `L12854-L12855` → after: `L12806-L12807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12806-L12807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12806-L12807) · [Before (L12854-L12855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12854-L12855)

```diff
-           var Ys, as, fs, Ns, Xs, As, ds, is, sw;
-           const ww = [0, 1, 8, 255, "length", "c", 71, 155, 23, "undefined", 166, 63, 6, "fromCodePoint", 7, 12, "push", 213, 3, "g", 45, "b", 4, 93, 5, "e"];
+           var vr, Mr, Jr, qr, Hr, ur, Tr, Yr, sr;
+           const yr = ["b", 0, 1, 8, 3, 241, 9, "g", "e", 6, 4, 255, "length", 117, 2, 175, 150, "undefined", "a", void 0, "c", "d", 136, 146, 63, "fromCodePoint", 7, 12, "push", 84, 79, 5, 54, 134, 245, 91, 98, 8191, 88, 13, 14, 118, 232, 212, 243, 33, !1, 138];
```

#### 535. `bundles/bloxd.io/main.js` (Changed code · before: `L12858-L12863` → after: `L12810-L12813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12810-L12813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12810-L12813) · [Before (L12858-L12863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12858-L12863)

```diff
-             return ss[ww[4]] = ww[1], typeof Ys[ss[ww[0]]] === ww[9] ? Ys[ss[ww[0]]] = function(ss) {
-               var ws, Gs, us, ns, cs, Es, Ks;
-               for (nw(ws = "" + (ss || ""), Gs = ws.length, us = [], ns = ww[0], cs = ww[0], Es = -ww[1]), Ks = ww[0]; Ks < Gs; Ks++) {
-                 var bs = 'MyDecS9$TGf=}Pb`E1X]sl|AOkiBr/:dx7_,CW*F8%Qp~+;&JRY)6Ij2hwNtUH5K0v![g"#4.?uqaV(@z3<Z{m^oLn>'.indexOf(ws[Ks]);
-                 if (bs !== -ww[1])
-                   if (Es < ww[0]) Es = bs;
+             return rr[yr[12]] = yr[2], typeof vr[rr[yr[1]]] === yr[17] ? vr[rr[yr[1]]] = function(...rr) {
+               for (rW(rr[yr[12]] = yr[2], rr[yr[5]] = 'Dcd|ZQrTltANaCxBz}<"~Wh4=$XS3?b!9i#{UHEsv,+`O%[uL>Vo^Ymg@yFeP6GqRJIj)_*k&w(;05p1/fKMn:2.7]8', rr[yr[0]] = "" + (rr[yr[1]] || ""), rr[yr[4]] = rr[yr[0]].length, rr[yr[10]] = [], rr[yr[8]] = yr[1], rr[yr[9]] = yr[1], rr[yr[7]]  … [truncated]
+                 if (rr[yr[6]] = rr[yr[5]].indexOf(rr[yr[0]][rr[yr[3]]]), rr[yr[6]] !== -yr[2])
+                   if (rr[yr[7]] < yr[1]) rr[yr[7]] = rr[yr[6]];
```

#### 536. `bundles/bloxd.io/main.js` (Changed code · before: `L12865` → after: `L12815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12815) · [Before (L12865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12865)

```diff
-                     nw(Es += 91 * bs, ns |= Es << cs, cs += (8191 & Es) > 88 ? 13 : 14);
+                     rW(rr[yr[7]] += rr[yr[6]] * yr[35], rr[yr[8]] |= rr[yr[7]] << rr[yr[9]], rr[yr[9]] += (rr[yr[7]] & yr[37]) > yr[38] ? yr[39] : yr[40]);
```

#### 537. `bundles/bloxd.io/main.js` (Changed code · before: `L12867-L12873` → after: `L12817-L12821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12817-L12821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12817-L12821) · [Before (L12867-L12873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12867-L12873)

```diff
-                       nw(us.push(ns & ww[3]), ns >>= ww[2], cs -= ww[2])
-                     } while (cs > ww[14]);
-                     Es = -ww[1]
-                   }
-               }
-               return Es > -ww[1] && us.push((ns | Es << cs) & ww[3]), uw(us)
-             }(as[ss[ww[0]]]) : Ys[ss[ww[0]]]
+                       rW(rr[yr[10]].push(rr[yr[8]] & yr[11]), rr[yr[8]] >>= yr[3], rr[yr[9]] -= yr[3])
+                     } while (rr[yr[9]] > yr[26]);
+                     rr[yr[7]] = -yr[2]
+                   } return rr[yr[7]] > -yr[2] && rr[yr[10]].push((rr[yr[8]] | rr[yr[7]] << rr[yr[9]]) & yr[11]), Pr(rr[yr[10]])
+             }(Mr[rr[yr[1]]]) : vr[rr[yr[1]]]
```

#### 538. `bundles/bloxd.io/main.js` (Changed code · before: `L12877` → after: `L12825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12825) · [Before (L12877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12877)

```diff
-             return ss[ww[4]] = ww[1], typeof Ns !== ww[9] && Ns ? (new Ns).decode(new Xs(ss[ww[0]])) : typeof As !== ww[9] && As ? As.from(ss[ww[0]]).toString("utf-8") : sw(ss[ww[0]])
+             return rr[yr[12]] = yr[2], typeof qr !== yr[17] && qr ? (new qr).decode(new Hr(rr[yr[1]])) : typeof ur !== yr[17] && ur ? ur.from(rr[yr[1]]).toString("utf-8") : sr(rr[yr[1]])
```

#### 539. `bundles/bloxd.io/main.js` (Changed code · before: `L12896` → after: `L12846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12846) · [Before (L12896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12896)

```diff
-             return ss > 999999 ? `${(ss/1e6).toFixed(ws)}m` : ss > 999 ? `${(ss/1e3).toFixed(ws)}k` : ss.toString()
+             return rr > 999999 ? `${(rr/1e6).toFixed(Wr)}m` : rr > 999 ? `${(rr/1e3).toFixed(Wr)}k` : rr.toString()
```

#### 540. `bundles/bloxd.io/main.js` (Changed code · before: `L12898-L12899` → after: `L12848-L12849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12848-L12849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12848-L12849) · [Before (L12898-L12899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12898-L12899)

```diff
-           nw(Ys = {}, as = ["o#d6e@nAt=1OVOfik4vxG3=PsPDGG.iCby", "MU:GzC:C:l`W;P/:rUO)3a/&phTqvPoEBpJRRWI%pvRaxBCXAv{$mYM", "Dj:GS2UXL1yG^RN/", "7Gd?_?=]at}2Te;BTuda]", ";v2cHJO03GOa%kqF=RT7%&=y", "9gv)N{xO3G5;O4.dHeAGaYqy", "*4_B<aK,QtN!i30QyX%BaJz6gP:.FN?dYdM7kmJN404z~JE8v5dc0 … [truncated]
-             nw(ss[ww[4]] = ww[0], ss[-ww[7]] = [function() {
+           rW(vr = {}, Mr = ["^t{5V@7)Xx^wP=NsR3X&*#MCHRR@as/sP)c", "b)u3/U]4+}%", '=k53]i4",F]9`d94baS5;_?_}B}KzBI4CPS?fGv^r', "1e[TxfFvYRF", ">!q^$k=d", "hkk3Ynva@JbxqKG}PJ0XeYTYjt.*2$C~P3n(Tg;,jPL", "<Xh^h^wCA~sg~S%SaaLt~Vll,Ga&8f9<xXg>xU3U`xvwJ_3{}r0X3Eh(P@X", "Sm@>CV5oMa5?IfI … [truncated]
+             rW(rr[yr[12]] = yr[1], rr[yr[15]] = [function() {
```

#### 541. `bundles/bloxd.io/main.js` (Changed code · before: `L12907` → after: `L12857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12857) · [Before (L12907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12907)

```diff
-             }], ss[ww[1]] = void 0, ss[ww[5]] = []);
+             }], rr[yr[13]] = yr[19], rr[yr[14]] = []);
```

#### 542. `bundles/bloxd.io/main.js` (Changed code · before: `L12909-L12980` → after: `L12859-L12882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12859-L12882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12859-L12882) · [Before (L12909-L12980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12909-L12980)

```diff
-               nw(ss[ww[1]] = Object, ss[ww[5]][ww[16]]("".__proto__.constructor.name))
-             } catch (as) {}
-             ss: for (ss[ww[6]] = ww[0]; ss[ww[6]] < ss[-ww[7]][ww[4]]; ss[ww[6]]++) try {
-               for (ss[ww[1]] = ss[-ww[7]][ss[ww[6]]](), ss[-ww[8]] = ww[0]; ss[-ww[8]] < ss[ww[5]][ww[4]]; ss[-ww[8]]++)
-                 if (typeof ss[ww[1]][ss[ww[5]][ss[-ww[8]]]] === ww[9]) continue ss;
-               return ss[ww[1]]
-             } catch (as) {}
-             return ss[ww[1]] || this
-           }() || {}, Ns = fs.TextDecoder, Xs = fs.Uint8Array, As = fs.oo, ds = fs.String || String, is = fs.Array || Array, sw = function(...ss) {
-             return nw(ss[ww[4]] = ww[0], ss[ww[17]] = new is(128), ss[ww[5]] = ds[ww[13]] || ds.fromCharCode, ss[ww[10]] = []),
-               function(ws) {
-                 var Gs, us, ns, cs;
-                 for (nw(us = void 0, ns = ws[ww[4]], ss[ww[10]][ww[4]] = ww[0]), cs = ww[0]; cs < ns;) nw(us = ws[cs++], us <= 127 ? Gs = us : us <= 223 ? Gs = (31 & us) << ww[12] | ws[cs++] & ww[11] : us <= 239 ? Gs = (15 & us) << ww[15] | (ws[cs++] & ww[11]) << ww[12] | ws[cs++ … [truncated]
-                 return ss[ww[10]].join("")
-               }
-           }()), Gw(78) + "i" in function() {} && function(...ss) {
- ... (56 more removed lines; see GitHub link above)
+               rW(rr[yr[13]] = Object, rr[yr[14]][yr[28]]("".__proto__.constructor.name))
+             } catch (Mr) {}
+             rr: for (rr[yr[4]] = yr[1]; rr[yr[4]] < rr[yr[15]][yr[12]]; rr[yr[4]]++) try {
+               for (rr[yr[13]] = rr[yr[15]][rr[yr[4]]](), rr[-yr[16]] = yr[1]; rr[-yr[16]] < rr[yr[14]][yr[12]]; rr[-yr[16]]++)
+                 if (typeof rr[yr[13]][rr[yr[14]][rr[-yr[16]]]] === yr[17]) continue rr;
+               return rr[yr[13]]
+             } catch (Mr) {}
+             return rr[yr[13]] || this
+           }() || {}, qr = Jr.TextDecoder, Hr = Jr.Uint8Array, ur = Jr.zn, Tr = Jr.String || String, Yr = Jr.Array || Array, sr = function(...rr) {
+             return rW(rr[yr[12]] = yr[1], rr[yr[18]] = new Yr(128), rr[yr[29]] = Tr[yr[25]] || Tr.fromCharCode, rr[yr[20]] = []),
+               function(...Wr) {
+                 for (rW(Wr[yr[12]] = yr[2], Wr[yr[18]] = yr[19], Wr[yr[23]] = yr[19], Wr[-yr[22]] = Wr[yr[1]][yr[12]], rr[yr[20]][yr[12]] = yr[1]), Wr[yr[21]] = yr[1]; Wr[yr[21]] < Wr[-yr[22]];) rW(Wr[yr[23]] = Wr[yr[1]][Wr[yr[21]]++], Wr[yr[23]] <= 127 ? Wr[yr[18]] = Wr[yr[23]]  … [truncated]
+                 return rr[yr[20]].join("")
+               }
+           }()), ir(116) + "l" in jr && function(...rr) {
+             rW(rr[yr[12]] = yr[1], rr[yr[32]] = function(...Wr) {
+ ... (8 more added lines; see GitHub link above)
```

#### 543. `bundles/bloxd.io/main.js` (Changed code · before: `L12984` → after: `L12886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12886) · [Before (L12984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12984)

```diff
-         }, , , , , , , (ss, ws, Gs) => {
+         }, , , , , (rr, Wr, or) => {
```

#### 544. `bundles/bloxd.io/main.js` (Changed code · before: `L12988-L12990` → after: `L12889-L12892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12889-L12892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12889-L12892) · [Before (L12988-L12990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12988-L12990)

```diff
-             h: () => Es,
-             j: () => Ks,
-             l: () => bs
+             i: () => Vr,
+             l: () => Zr,
+             n: () => dr,
+             q: () => Rr
```

#### 545. `bundles/bloxd.io/main.js` (Changed code · before: `L12992` → after: `L12894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12894) · [Before (L12992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L12992)

```diff
-           var us = Gs(405);
+           var mr = or(412);
```

#### 546. `bundles/bloxd.io/main.js` (Changed code · before: `L13010` → after: `L12912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12912) · [Before (L13010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13010)

```diff
-               return `${ss}-${ws=ws.padStart(this.MIN_SNOWFLAKE_LENGTH,"0")}`
+               return `${rr}-${Wr=Wr.padStart(this.MIN_SNOWFLAKE_LENGTH,"0")}`
```

#### 547. `bundles/bloxd.io/main.js` (Changed code · before: `L13019` → after: `L12921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12921) · [Before (L13019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13019)

```diff
-                   throw new Error(`Failed to parse Discord-context parameters: ${JSON.stringify(ss)}`)
+                   throw new Error(`Failed to parse Discord-context parameters: ${JSON.stringify(rr)}`)
```

#### 548. `bundles/bloxd.io/main.js` (Changed code · before: `L13079` → after: `L12981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12981) · [Before (L13079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13079)

```diff
-         }, , , , (ss, ws, Gs) => {
+         }, , , , , , , (rr, Wr, or) => {
```

#### 549. `bundles/bloxd.io/main.js` (Changed code · before: `L13082` → after: `L12984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12984) · [Before (L13082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13082)

```diff
-             $b: () => Hs,
+             A: () => Rr,
```

#### 550. `bundles/bloxd.io/main.js` (Changed code · before: `L13086-L13088` → after: `L12988-L12990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12988-L12990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12988-L12990) · [Before (L13086-L13088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13086-L13088)

```diff
-             Cb: () => fs,
-             Eb: () => Kw,
-             Fb: () => ds,
+             D: () => Kr,
+             Db: () => Br,
+             F: () => pr,
```

#### 551. `bundles/bloxd.io/main.js` (Changed code · before: `L13094-L13095` → after: `L12995-L12996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12995-L12996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12995-L12996) · [Before (L13094-L13095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13094-L13095)

```diff
-             Lb: () => qs,
-             Nb: () => ns,
+             Mb: () => oW,
+             N: () => Cr,
```

#### 552. `bundles/bloxd.io/main.js` (Changed code · before: `L13097-L13098` → after: `L12998-L12999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12998-L12999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L12998-L12999) · [Before (L13097-L13098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13097-L13098)

```diff
-             Qb: () => xs,
-             R: () => Es,
+             Pb: () => mW,
+             Rb: () => kr,
```

#### 553. `bundles/bloxd.io/main.js` (Changed code · before: `L13100` → after: `L13001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13001) · [Before (L13100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13100)

```diff
-             U: () => Cs,
+             T: () => Sr,
```

#### 554. `bundles/bloxd.io/main.js` (Changed code · before: `L13106-L13109` → after: `L13005-L13009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13005-L13009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13005-L13009) · [Before (L13106-L13109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13106-L13109)

```diff
-             ab: () => rs,
-             ac: () => Fs,
-             cb: () => Ps,
-             cc: () => Jw,
+             Yb: () => xW,
+             Z: () => Fr,
+             _b: () => Gr,
+             bb: () => zr,
+             bc: () => jr,
```

#### 555. `bundles/bloxd.io/main.js` (Changed code · before: `L13111-L13113` → after: `L13011-L13017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13011-L13017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13011-L13017) · [Before (L13111-L13113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13111-L13113)

```diff
-             fb: () => Ns,
-             g: () => as,
-             gc: () => ts,
+             db: () => WW,
+             e: () => Hr,
+             eb: () => Ur,
+             fc: () => ir,
+             gb: () => tr,
+             h: () => vr,
+             i: () => Mr,
```

#### 556. `bundles/bloxd.io/main.js` (Changed code · before: `L13119-L13122` → after: `L13021-L13022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13021-L13022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13021-L13022) · [Before (L13119-L13122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13119-L13122)

```diff
-             kc: () => is,
-             mc: () => Gw,
-             n: () => ps,
-             nb: () => Ms,
+             l: () => Jr,
+             o: () => wr,
```

#### 557. `bundles/bloxd.io/main.js` (Changed code · before: `L13124-L13127` → after: `L13024-L13028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13024-L13028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13024-L13028) · [Before (L13124-L13127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13124-L13127)

```diff
-             pb: () => Qs,
-             r: () => vs,
-             tb: () => Rs,
-             u: () => es,
+             q: () => dW,
+             qb: () => ur,
+             rb: () => VW,
+             s: () => er,
+             ub: () => yr,
```

#### 558. `bundles/bloxd.io/main.js` (Changed code · before: `L13129` → after: `L13030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13030) · [Before (L13129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13129)

```diff
-             vb: () => hs,
+             w: () => Or,
```

#### 559. `bundles/bloxd.io/main.js` (Changed code · before: `L13131` → after: `L13032-L13033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13032-L13033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13032-L13033) · [Before (L13131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13131)

```diff
-             xb: () => Ts
+             xb: () => sr,
+             z: () => ZW
```

#### 560. `bundles/bloxd.io/main.js` (Changed code · before: `L13133` → after: `L13035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13035) · [Before (L13133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13133)

```diff
-           var us = Gs(409);
+           var mr = or(420);
```

#### 561. `bundles/bloxd.io/main.js` (Changed code · before: `L13230` → after: `L13132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13132) · [Before (L13230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13230)

```diff
-             return ws.endsWith("games") ? ws : `${ws} Games`
+             return Wr.endsWith("games") ? Wr : `${Wr} Games`
```

#### 562. `bundles/bloxd.io/main.js` (Changed code · before: `L13272` → after: `L13174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13174) · [Before (L13272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13272)

```diff
-             return null !== (ws = Ds[ss]) && void 0 !== ws ? ws : ss
+             return null !== (Wr = Qr[rr]) && void 0 !== Wr ? Wr : rr
```

#### 563. `bundles/bloxd.io/main.js` (Changed code · before: `L13307` → after: `L13209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13209) · [Before (L13307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13307)

```diff
-             return (0, us.h)(null !== (ws = null === ss || void 0 === ss ? void 0 : ss.color) && void 0 !== ws ? ws : null === ss || void 0 === ss ? void 0 : ss.colour)
+             return (0, mr.h)(null !== (Wr = null === rr || void 0 === rr ? void 0 : rr.color) && void 0 !== Wr ? Wr : null === rr || void 0 === rr ? void 0 : rr.colour)
```

#### 564. `bundles/bloxd.io/main.js` (Changed code · before: `L13331` → after: `L13233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13233) · [Before (L13331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13331)

```diff
-               return [us, `${us}s`, `${us}es`].some((ss => cs.endsWith(ss))) ? "" : Gs + us
+               return [mr, `${mr}s`, `${mr}es`].some((rr => Vr.endsWith(rr))) ? "" : or + mr
```

#### 565. `bundles/bloxd.io/main.js` (Changed code · before: `L13370` → after: `L13272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13272) · [Before (L13370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13370)

```diff
-           let as = function(ss) {
+           let Hr = function(rr) {
```

#### 566. `bundles/bloxd.io/main.js` (Changed code · before: `L13459` → after: `L13361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13361) · [Before (L13459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13459)

```diff
-         }, , , , (ss, ws, Gs) => {
+         }, , , , , , , , (rr, Wr, or) => {
```

#### 567. `bundles/bloxd.io/main.js` (Changed code · before: `L13472` → after: `L13374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13374) · [Before (L13472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13472)

```diff
-             return cs(ss) ? ss : void 0
+             return Vr(rr) ? rr : void 0
```

#### 568. `bundles/bloxd.io/main.js` (Changed code · before: `L13474` → after: `L13376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13376) · [Before (L13474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13474)

```diff
-         }, , , , , , , , , (ss, ws, Gs) => {
+         }, , , (rr, Wr, or) => {
```

#### 569. `bundles/bloxd.io/main.js` (Changed code · before: `L13479-L13484` → after: `L13382-L13383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13382-L13383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13382-L13383) · [Before (L13479-L13484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13479-L13484)

```diff
-             Bc: () => Uw,
-             Bd: () => zw,
-             Be: () => OG,
-             Cb: () => nw,
-             Ce: () => Ms,
-             D: () => vs,
+             Bb: () => iW,
+             Cc: () => oW,
```

#### 570. `bundles/bloxd.io/main.js` (Changed code · before: `L13489-L13490` → after: `L13387-L13388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13387-L13388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13387-L13388) · [Before (L13489-L13490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13489-L13490)

```diff
-             Ec: () => Pw,
-             Fd: () => ww,
+             Fb: () => TW,
+             Gc: () => Tr,
```

#### 571. `bundles/bloxd.io/main.js` (Changed code · before: `L13492-L13493` → after: `L13390-L13391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13390-L13391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13390-L13391) · [Before (L13492-L13493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13492-L13493)

```diff
-             Hb: () => CG,
-             He: () => Ns,
+             Hd: () => ro,
+             Ib: () => xW,
```

#### 572. `bundles/bloxd.io/main.js` (Changed code · before: `L13495-L13502` → after: `L13393-L13398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13393-L13398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13393-L13398) · [Before (L13495-L13502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13495-L13502)

```diff
-             Jb: () => ew,
-             Jd: () => Ys,
-             Je: () => mw,
-             L: () => dw,
-             Mc: () => lw,
-             Me: () => Ds,
-             Nb: () => Sw,
-             Nd: () => as,
+             K: () => yW,
+             Lc: () => Ar,
+             Ld: () => Ur,
+             Mb: () => RW,
+             Md: () => fr,
+             Nc: () => Pr,
```

#### 573. `bundles/bloxd.io/main.js` (Changed code · before: `L13504-L13508` → after: `L13400-L13403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13400-L13403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13400-L13403) · [Before (L13504-L13508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13504-L13508)

```diff
-             Ob: () => Hw,
-             Oe: () => ms,
-             P: () => DG,
-             Pc: () => Xw,
-             Q: () => bG,
+             Oc: () => Cr,
+             Od: () => sr,
+             Pb: () => VW,
+             Qb: () => jW,
```

#### 574. `bundles/bloxd.io/main.js` (Changed code · before: `L13510` → after: `L13405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13405) · [Before (L13510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13510)

```diff
-             Rb: () => Bw,
+             Rc: () => jr,
```

#### 575. `bundles/bloxd.io/main.js` (Changed code · before: `L13517` → after: `L13408-L13409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13408-L13409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13408-L13409) · [Before (L13517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13517)

```diff
-             U: () => uG,
+             Td: () => pr,
+             Ub: () => qW,
```

#### 576. `bundles/bloxd.io/main.js` (Changed code · before: `L13519-L13523` → after: `L13411-L13414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13411-L13414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13411-L13414) · [Before (L13519-L13523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13519-L13523)

```diff
-             Ve: () => Is,
-             Wb: () => QG,
-             Wd: () => Vs,
-             We: () => gs,
-             X: () => jG,
+             Vc: () => Yr,
+             W: () => AW,
+             Xd: () => Qr,
+             Yb: () => MW,
```

#### 577. `bundles/bloxd.io/main.js` (Changed code · before: `L13525-L13526` → after: `L13416-L13417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13416-L13417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13416-L13417) · [Before (L13525-L13526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13525-L13526)

```diff
-             Ye: () => hs,
-             Zd: () => Ew,
+             Z: () => CW,
+             Zb: () => JW,
```

#### 578. `bundles/bloxd.io/main.js` (Changed code · before: `L13528-L13533` → after: `L13419-L13421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13419-L13421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13419-L13421) · [Before (L13528-L13533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13528-L13533)

```diff
-             _b: () => qG,
-             _c: () => Ls,
-             ac: () => kG,
-             ae: () => xw,
-             b: () => Lw,
-             cb: () => JG,
+             ab: () => wW,
+             ad: () => WW,
+             c: () => EW,
```

#### 579. `bundles/bloxd.io/main.js` (Changed code · before: `L13535-L13540` → after: `L13423-L13427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13423-L13427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13423-L13427) · [Before (L13535-L13540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13535-L13540)

```diff
-             cd: () => Ss,
-             ce: () => qw,
-             db: () => eG,
-             de: () => aw,
-             f: () => MG,
-             fc: () => Ww,
+             dc: () => XW,
+             dd: () => Nr,
+             eb: () => OW,
+             ed: () => cr,
+             fb: () => oo,
```

#### 580. `bundles/bloxd.io/main.js` (Changed code · before: `L13542` → after: `L13429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13429) · [Before (L13542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13542)

```diff
-             gd: () => yw,
+             gb: () => FW,
```

#### 581. `bundles/bloxd.io/main.js` (Changed code · before: `L13545-L13547` → after: `L13432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13432) · [Before (L13545-L13547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13545-L13547)

```diff
-             hd: () => ds,
-             he: () => Aw,
-             ic: () => Tw,
+             i: () => vW,
```

#### 582. `bundles/bloxd.io/main.js` (Changed code · before: `L13556-L13558` → after: `L13439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13439) · [Before (L13556-L13558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13556-L13558)

```diff
-             md: () => Xs,
-             n: () => Gw,
-             ne: () => bw,
+             nb: () => NW,
```

#### 583. `bundles/bloxd.io/main.js` (Changed code · before: `L13560` → after: `L13441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13441) · [Before (L13560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13560)

```diff
-             oc: () => Iw,
+             od: () => Jr,
```

#### 584. `bundles/bloxd.io/main.js` (Changed code · before: `L13566-L13569` → after: `L13445-L13449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13445-L13449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13445-L13449) · [Before (L13566-L13569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13566-L13569)

```diff
-             re: () => Fs,
-             s: () => Bs,
-             sd: () => Cw,
-             se: () => sw,
+             r: () => sW,
+             rb: () => GW,
+             rc: () => DW,
+             sc: () => zW,
+             t: () => zr,
```

#### 585. `bundles/bloxd.io/main.js` (Changed code · before: `L13571-L13574` → after: `L13451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13451) · [Before (L13571-L13574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13571-L13574)

```diff
-             tc: () => fw,
-             te: () => Mw,
-             ud: () => Vw,
-             v: () => Ws,
+             td: () => Or,
```

#### 586. `bundles/bloxd.io/main.js` (Changed code · before: `L13581-L13583` → after: `L13458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13458) · [Before (L13581-L13583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13581-L13583)

```diff
-             yd: () => rG,
-             zb: () => is,
-             zd: () => Jw
+             zc: () => vr
```

#### 587. `bundles/bloxd.io/main.js` (Changed code · before: `L13585-L13586` → after: `L13460-L13461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13460-L13461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13460-L13461) · [Before (L13585-L13586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13585-L13586)

```diff
-           var us = Gs(427),
-             ns = Gs(431),
+           var mr = or(431),
+             xr = or(440),
```

#### 588. `bundles/bloxd.io/main.js` (Changed code · before: `L13588-L13613` → after: `L13463-L13469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13463-L13469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13463-L13469) · [Before (L13588-L13613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13588-L13613)

```diff
-             Es = Gs(669),
-             Ks = Gs(671),
-             bs = Gs(701),
-             os = Gs(674),
-             Zs = Gs(676),
-             Us = Gs(683),
-             Ps = Gs(405);
- 
-           function xs(ss, ws, Gs, us) {
-             return function(ss, ws) {
-               if (!ss || !ws) return !1;
-               const {
-                 tool: Gs
-               } = ws;
-               return Array.isArray(Gs) ? Gs.includes(ss) : Gs === ss
-             }(us, ws) ? {
- ... (10 more removed lines; see GitHub link above)
+             Zr = or(675),
+             dr = or(677),
+             Rr = or(699),
+             gr = or(682),
+             Xr = or(684),
+             nr = or(691),
+             Sr = or(412);
```

#### 589. `bundles/bloxd.io/main.js` (Changed code · before: `L13620` → after: `L13476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13476) · [Before (L13620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13620)

```diff
-             return Gs > 0 ? `${Gs}:${Qs(us)}:${Qs(ns)}` : `${us}:${Qs(ns)}`
+             return or > 0 ? `${or}:${Nr(mr)}:${Nr(xr)}` : `${mr}:${Nr(xr)}`
```

#### 590. `bundles/bloxd.io/main.js` (Changed code · before: `L13665` → after: `L13521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13521) · [Before (L13665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13665)

```diff
-             return null !== (Gs = gs(ws)) && void 0 !== Gs ? Gs : `item:${ms(ss)}`
+             return null !== (or = Kr(Wr)) && void 0 !== or ? or : `item:${pr(rr)}`
```

#### 591. `bundles/bloxd.io/main.js` (Changed code · before: `L13691-L13692` → after: `L13547-L13548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13547-L13548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13547-L13548) · [Before (L13691-L13692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13691-L13692)

```diff
-           const Os = ["Yellow", "White", "Red", "Purple", "Pink", "Orange", "Magenta", "Lime", "Light Gray", "Light Blue", "Green", "Gray", "Cyan", "Brown", "Blue", "Black"],
-             Is = ["Torch", ...Os.map((ss => `${ss} Torch`))];
+           const Cr = ["Yellow", "White", "Red", "Purple", "Pink", "Orange", "Magenta", "Lime", "Light Gray", "Light Blue", "Green", "Gray", "Cyan", "Brown", "Blue", "Black"];
+           Cr.map((rr => `${rr} Torch`));
```

#### 592. `bundles/bloxd.io/main.js` (Changed code · before: `L13696` → after: `L13552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13552) · [Before (L13696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13696)

```diff
-             return "rock" === ss.heldToolType ? ss.harvestLevel > (null !== (ws = ss.heldToolLevel) && void 0 !== ws ? ws : 0) : "rock" === ss.blockHarvestType && 0 !== ss.blockHarvestLevel
+             return "rock" === rr.heldToolType ? rr.harvestLevel > (null !== (Wr = rr.heldToolLevel) && void 0 !== Wr ? Wr : 0) : "rock" === rr.blockHarvestType && 0 !== rr.blockHarvestLevel
```

#### 593. `bundles/bloxd.io/main.js` (Changed code · before: `L13698-L13699` → after: `L13554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13554) · [Before (L13698-L13699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13698-L13699)

```diff
-           const Bs = ["Arrow", "Arrow of Slowness", "Arrow of Poison", "Arrow of Instant Damage", "Arrow of Instant Healing", "Arrow of Regeneration", "Arrow of Weakness", "Arrow of Strength", "Arrow of Defense", "Arrow of Jumping", "Arrow of Speed", "Arrow of Knockback", "Arrow  … [truncated]
-             Hs = ["Wood Spade", "Stone Spade", "Iron Spade", "Gold Spade", "Diamond Spade", ...us.o.map((ss => `${ss} Spade`))],
+           const fr = ["Wood Spade", "Stone Spade", "Iron Spade", "Gold Spade", "Diamond Spade", ...mr.i.map((rr => `${rr} Spade`))],
```

#### 594. `bundles/bloxd.io/main.js` (Changed code · before: `L13721-L13724` → after: `L13561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13561) · [Before (L13721-L13724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13721-L13724)

```diff
-             uw = ["Chest", "Iron Chest", "Moonstone Chest"],
-             nw = ["Coal"],
-             Ew = ["Strength Potion", "Strength Potion II", "Defense Potion", "Defense Potion II", "Speed Potion", "Speed Potion II", "Jump Potion", "Jump Potion II", "Haste Potion", "Haste Potion II", "Regeneration Potion", "Regeneration Potion II", "Invisibility Potion", "Shield … [truncated]
-             Jw = ["Poison Potion", "Poison Potion II", "Slowness Potion", "Slowness Potion II", "Weakness Potion", "Weakness Potion II", "Knockback Potion"];
+             Gr = ["Chest", "Iron Chest", "Moonstone Chest"];
```

#### 595. `bundles/bloxd.io/main.js` (Changed code · before: `L13729-L13732` → after: `L13566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13566) · [Before (L13729-L13732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13729-L13732)

```diff
-           const jw = ["Messy Stone", "Stone"],
-             bw = ["Poppy", "Red Tulip"],
-             ow = ["Tall Grass", "Grass", "Cactus"],
-             Zw = new Ks.c({
+           const er = new dr.e({
```

#### 596. `bundles/bloxd.io/main.js` (Changed code · before: `L13745` → after: `L13579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13579) · [Before (L13745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13745)

```diff
-             return ss === ws ? 0 !== ss || 0 !== ws || 1 / ss === 1 / ws : ss !== ss && ws !== ws
+             return rr === Wr ? 0 !== rr || 0 !== Wr || 1 / rr === 1 / Wr : rr !== rr && Wr !== Wr
```

#### 597. `bundles/bloxd.io/main.js` (Changed code · before: `L13772` → after: `L13606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13606) · [Before (L13772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13772)

```diff
-             return Number.isInteger(ws) && ws >= 0 && ws < 1e16 ? ws : null
+             return Number.isInteger(Wr) && Wr >= 0 && Wr < 1e16 ? Wr : null
```

#### 598. `bundles/bloxd.io/main.js` (Changed code · before: `L13796` → after: `L13630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13630) · [Before (L13796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13796)

```diff
-               content: null !== ss && void 0 !== ss ? ss : "",
+               content: null !== rr && void 0 !== rr ? rr : "",
```

#### 599. `bundles/bloxd.io/main.js` (Changed code · before: `L13819-L13825` → after: `L13653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13653) · [Before (L13819-L13825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13819-L13825)

```diff
-             const ws = ss.split(" ");
-             let Gs = ws[0];
-             return "Light" === Gs && (Gs += " " + ws[1]), Gs
-           }
- 
-           function Tw(ss) {
-             return `${ss} Spawn Orb`
+             return `${rr} Spawn Orb`
```

#### 600. `bundles/bloxd.io/main.js` (Changed code · before: `L13829` → after: `L13657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13657) · [Before (L13829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13829)

```diff
-             return `${ss} Spawner Block`
+             return `${rr} Spawner Block`
```

#### 601. `bundles/bloxd.io/main.js` (Changed code · before: `L13833` → after: `L13661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13661) · [Before (L13833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13833)

```diff
-             return `Caught Mob ${ss.replaceAll(" ","_")} ${ls(ws)}`
+             return `Caught Mob ${rr.replaceAll(" ","_")} ${zr(Wr)}`
```

#### 602. `bundles/bloxd.io/main.js` (Changed code · before: `L13847` → after: `L13675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13675) · [Before (L13847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13847)

```diff
-             return tw[ss] ? tw[ss] : `${ss} Painting`
+             return gW[rr] ? gW[rr] : `${rr} Painting`
```

#### 603. `bundles/bloxd.io/main.js` (Changed code · before: `L13880` → after: `L13708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13708) · [Before (L13880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13880)

```diff
-             return Gs % 24 === 0 ? us : new Intl.ListFormat(ss).format([us, Yw(ss, "hour", Gs % 24)])
+             return or % 24 === 0 ? mr : new Intl.ListFormat(rr).format([mr, UW(rr, "hour", or % 24)])
```

#### 604. `bundles/bloxd.io/main.js` (Changed code · before: `L13916` → after: `L13735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13735) · [Before (L13916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13916)

```diff
-             return ws in os.y && (ws === os.b || (0, Es.b)(ss))
+             return Wr in gr.y && (Wr === gr.e || (0, Zr.c)(rr))
```

#### 605. `bundles/bloxd.io/main.js` (Changed code · before: `L13930` → after: `L13749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13749) · [Before (L13930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13930)

```diff
-               return ss > 0 && ss < ws ? ss : (ss % ws + ws) % ws
+               return rr > 0 && rr < Wr ? rr : (rr % Wr + Wr) % Wr
```

#### 606. `bundles/bloxd.io/main.js` (Changed code · before: `L13942` → after: `L13761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13761) · [Before (L13942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L13942)

```diff
-               us.min = ss, us.max = "excludeMax" === Gs ? ws : ws + 1;
+               mr.min = rr, mr.max = "excludeMax" === or ? Wr : Wr + 1;
```

#### 607. `bundles/bloxd.io/main.js` (Changed code · before: `L14011` → after: `L13830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13830) · [Before (L14011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14011)

```diff
-           Zs.k.CHAT_MSG, Zs.k.CHAT_MSG, Zs.k.PLAYER_JOIN, Zs.k.PLAYER_REPORT, Zs.k.PLAYER_NAME_CHANGE, Zs.k.ADMIN_ACTIVITY, Zs.k.MODERATION, Zs.k.LOBBY_INFO, Zs.k.TRIBE_NAME, Zs.k.TRIBE_INFO, Zs.k.FACTION_NAME, Zs.k.FACTION_INFO, Zs.k.NAME_TAG, Zs.k.BOOK, Zs.k.BOARD, Zs.k.MULTI_L … [truncated]
+           Xr.j.CHAT_MSG, Xr.j.CHAT_MSG, Xr.j.PLAYER_JOIN, Xr.j.PLAYER_REPORT, Xr.j.PLAYER_NAME_CHANGE, Xr.j.ADMIN_ACTIVITY, Xr.j.MODERATION, Xr.j.LOBBY_INFO, Xr.j.TRIBE_NAME, Xr.j.TRIBE_INFO, Xr.j.FACTION_NAME, Xr.j.FACTION_INFO, Xr.j.NAME_TAG, Xr.j.BOOK, Xr.j.BOARD, Xr.j.MULTI_L … [truncated]
```

#### 608. `bundles/bloxd.io/main.js` (Changed code · before: `L14109` → after: `L13928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13928) · [Before (L14109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14109)

```diff
-             return dw[`${ms(ss)}Team`]
+             return LW[`${pr(rr)}Team`]
```

#### 609. `bundles/bloxd.io/main.js` (Changed code · before: `L14119` → after: `L13938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13938) · [Before (L14119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14119)

```diff
-             const ws = dw[`${ss}UiText`];
+             const Wr = LW[`${rr}UiText`];
```

#### 610. `bundles/bloxd.io/main.js` (Changed code · before: `L14128` → after: `L13947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13947) · [Before (L14128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14128)

```diff
-             return null !== (ws = KG[ss]) && void 0 !== ws ? ws : ss
+             return null !== (Wr = kW[rr]) && void 0 !== Wr ? Wr : rr
```

#### 611. `bundles/bloxd.io/main.js` (Changed code · before: `L14156` → after: `L13975-L13976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13975-L13976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13975-L13976) · [Before (L14156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14156)

```diff
-           const PG = 36e5,
+           const eW = 6e4,
+             IW = 60 * eW,
```

#### 612. `bundles/bloxd.io/main.js` (Changed code · before: `L14160` → after: `L13980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13980) · [Before (L14160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14160)

```diff
-             return void 0 === ws ? ss : `${ss}_${ws}`
+             return void 0 === Wr ? rr : `${rr}_${Wr}`
```

#### 613. `bundles/bloxd.io/main.js` (Changed code · before: `L14175` → after: `L13995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L13995) · [Before (L14175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14175)

```diff
-             return null !== (Gs = null === ss || void 0 === ss || null === (us = ss.attributes) || void 0 === us || null === (ns = us.customAttributes) || void 0 === ns || null === (cs = ns.enchantments) || void 0 === cs ? void 0 : cs[ws]) && void 0 !== Gs ? Gs : null
+             return null !== (or = null === rr || void 0 === rr || null === (mr = rr.attributes) || void 0 === mr || null === (xr = mr.customAttributes) || void 0 === xr || null === (Vr = xr.enchantments) || void 0 === Vr ? void 0 : Vr[Wr]) && void 0 !== or ? or : null
```

#### 614. `bundles/bloxd.io/main.js` (Changed code · before: `L14182` → after: `L14002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14002) · [Before (L14182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14182)

```diff
-               if (Us.b.includes(ss)) return ss
+               if (nr.c.includes(rr)) return rr
```

#### 615. `bundles/bloxd.io/main.js` (Changed code · before: `L14188` → after: `L14008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14008) · [Before (L14188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14188)

```diff
-             return bs.s - Us.b.length + Us.b.indexOf(ss)
+             return Rr.j - nr.c.length + nr.c.indexOf(rr)
```

#### 616. `bundles/bloxd.io/main.js` (Changed code · before: `L14227` → after: `L14042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14042) · [Before (L14227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14227)

```diff
-               return Gs <= ws ? ss + Gs : us
+               return or <= Wr ? rr + or : mr
```

#### 617. `bundles/bloxd.io/main.js` (Changed code · before: `L14262` → after: `L14077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14077) · [Before (L14262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14262)

```diff
-             }] : (0, Ps.xb)(ss) ? [ss] : [{
+             }] : (0, Sr.kb)(rr) ? [rr] : [{
```

#### 618. `bundles/bloxd.io/main.js` (Changed code · before: `L14274` → after: `L14089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14089) · [Before (L14274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14274)

```diff
-             } = null !== ws && void 0 !== ws ? ws : {};
+             } = null !== Wr && void 0 !== Wr ? Wr : {};
```

#### 619. `bundles/bloxd.io/main.js` (Changed code · before: `L14283` → after: `L14098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14098) · [Before (L14283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14283)

```diff
-             } = null !== ss && void 0 !== ss ? ss : {};
+             } = null !== rr && void 0 !== rr ? rr : {};
```

#### 620. `bundles/bloxd.io/main.js` (Changed code · before: `L14321` → after: `L14136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14136) · [Before (L14321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14321)

```diff
-         }, , , , , , , , , (ss, ws, Gs) => {
+         }, , , , , , , , (rr, Wr, or) => {
```

#### 621. `bundles/bloxd.io/main.js` (Changed code · before: `L14324-L14328` → after: `L14140-L14143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14140-L14143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14140-L14143) · [Before (L14324-L14328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14324-L14328)

```diff
-             d: () => Es,
-             g: () => cs,
-             k: () => ns,
-             o: () => us,
-             s: () => Ks
+             e: () => Vr,
+             f: () => xr,
+             i: () => mr,
+             k: () => dr
```

#### 622. `bundles/bloxd.io/main.js` (Changed code · before: `L14332` → after: `L14147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14147) · [Before (L14332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14332)

```diff
-             cs = us.map((ss => `${ss} Boomerang`)),
+             Vr = mr.map((rr => `${rr} Boomerang`)),
```

#### 623. `bundles/bloxd.io/main.js` (Changed code · before: `L14336-L14337` → after: `L14151-L14152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14151-L14152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14151-L14152) · [Before (L14336-L14337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14336-L14337)

```diff
-         }, , , , (ss, ws, Gs) => {
-           var us = Gs(436);
+         }, , , , , , , , , (rr, Wr, or) => {
+           var mr = or(443);
```

#### 624. `bundles/bloxd.io/main.js` (Changed code · before: `L14339` → after: `L14154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14154) · [Before (L14339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14339)

```diff
-             EPSILON: Gs(441),
+             EPSILON: or(450),
```

#### 625. `bundles/bloxd.io/main.js` (Changed code · before: `L14342-L14384` → after: `L14157-L14199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14157-L14199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14157-L14199) · [Before (L14342-L14384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14342-L14384)

```diff
-             clone: Gs(443),
-             angle: Gs(449),
-             sq: Gs(451),
-             copy: Gs(464),
-             set: Gs(473),
-             equals: Gs(482),
-             exactEquals: Gs(489),
-             add: Gs(494),
-             subtract: Gs(498),
-             sub: Gs(507),
-             multiply: Gs(516),
-             mul: Gs(520),
-             divide: Gs(524),
-             div: Gs(526),
-             min: Gs(531),
-             max: Gs(533),
- ... (27 more removed lines; see GitHub link above)
+             clone: or(455),
+             angle: or(458),
+             GS: or(461),
+             copy: or(477),
+             set: or(485),
+             equals: or(493),
+             exactEquals: or(495),
+             add: or(497),
+             subtract: or(506),
+             sub: or(511),
+             multiply: or(514),
+             mul: or(517),
+             divide: or(519),
+             div: or(528),
+             min: or(532),
+             max: or(536),
+ ... (27 more added lines; see GitHub link above)
```

#### 626. `bundles/bloxd.io/main.js` (Changed code · before: `L14386` → after: `L14201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14201) · [Before (L14386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14386)

```diff
-         }, , , , , ss => {
+         }, , , rr => {
```

#### 627. `bundles/bloxd.io/main.js` (Changed code · before: `L14391` → after: `L14206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14206) · [Before (L14391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14391)

```diff
-         }, , , , , ss => {
+         }, , , , , , , rr => {
```

#### 628. `bundles/bloxd.io/main.js` (Changed code · before: `L14393` → after: `L14208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14208) · [Before (L14393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14393)

```diff
-         }, , ss => {
+         }, , , , , rr => {
```

#### 629. `bundles/bloxd.io/main.js` (Changed code · before: `L14398` → after: `L14213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14213) · [Before (L14398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14398)

```diff
-         }, , , , , , (ss, ws, Gs) => {
+         }, , , (rr, Wr, or) => {
```

#### 630. `bundles/bloxd.io/main.js` (Changed code · before: `L14406-L14409` → after: `L14221-L14224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14221-L14224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14221-L14224) · [Before (L14406-L14409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14406-L14409)

```diff
-           var us = Gs(451),
-             ns = Gs(454),
-             cs = Gs(456)
-         }, , ss => {
+           var mr = or(461),
+             xr = or(463),
+             Vr = or(470)
+         }, , , rr => {
```

#### 631. `bundles/bloxd.io/main.js` (Changed code · before: `L14414` → after: `L14229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14229) · [Before (L14414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14414)

```diff
-         }, , , ss => {
+         }, , rr => {
```

#### 632. `bundles/bloxd.io/main.js` (Changed code · before: `L14423` → after: `L14238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14238) · [Before (L14423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14423)

```diff
-         }, , ss => {
+         }, , , , , , , rr => {
```

#### 633. `bundles/bloxd.io/main.js` (Changed code · before: `L14427` → after: `L14242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14242) · [Before (L14427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14427)

```diff
-         }, , , , , , , , ss => {
+         }, , , , , , , rr => {
```

#### 634. `bundles/bloxd.io/main.js` (Changed code · before: `L14431` → after: `L14246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14246) · [Before (L14431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14431)

```diff
-         }, , , , , , , , , ss => {
+         }, , , , , , , , rr => {
```

#### 635. `bundles/bloxd.io/main.js` (Changed code · before: `L14435` → after: `L14250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14250) · [Before (L14435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14435)

```diff
-         }, , , , , , , , , (ss, ws, Gs) => {
+         }, , , , , , , , (rr, Wr, or) => {
```

#### 636. `bundles/bloxd.io/main.js` (Changed code · before: `L14445-L14446` → after: `L14260-L14261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14260-L14261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14260-L14261) · [Before (L14445-L14446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14445-L14446)

```diff
-           var us = Gs(441)
-         }, , , , , , , ss => {
+           var mr = or(450)
+         }, , rr => {
```

#### 637. `bundles/bloxd.io/main.js` (Changed code · before: `L14450` → after: `L14265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14265) · [Before (L14450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14450)

```diff
-         }, , , , , ss => {
+         }, , rr => {
```

#### 638. `bundles/bloxd.io/main.js` (Changed code · before: `L14454` → after: `L14269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14269) · [Before (L14454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14454)

```diff
-         }, , , , ss => {
+         }, , , , , , , , , rr => {
```

#### 639. `bundles/bloxd.io/main.js` (Changed code · before: `L14458-L14460` → after: `L14273-L14275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14273-L14275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14273-L14275) · [Before (L14458-L14460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14458-L14460)

```diff
-         }, , , , , , , , , (ss, ws, Gs) => {
-           ss.exports = Gs(498)
-         }, , , , , , , , , ss => {
+         }, , , , , (rr, Wr, or) => {
+           rr.exports = or(506)
+         }, , , rr => {
```

#### 640. `bundles/bloxd.io/main.js` (Changed code · before: `L14464-L14466` → after: `L14279-L14281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14279-L14281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14279-L14281) · [Before (L14464-L14466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14464-L14466)

```diff
-         }, , , , (ss, ws, Gs) => {
-           ss.exports = Gs(516)
-         }, , , , ss => {
+         }, , , (rr, Wr, or) => {
+           rr.exports = or(514)
+         }, , rr => {
```

#### 641. `bundles/bloxd.io/main.js` (Changed code · before: `L14470-L14472` → after: `L14285-L14287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14285-L14287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14285-L14287) · [Before (L14470-L14472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14470-L14472)

```diff
-         }, , (ss, ws, Gs) => {
-           ss.exports = Gs(524)
-         }, , , , , ss => {
+         }, , , , , , , , , (rr, Wr, or) => {
+           rr.exports = or(519)
+         }, , , , rr => {
```

#### 642. `bundles/bloxd.io/main.js` (Changed code · before: `L14476` → after: `L14291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14291) · [Before (L14476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14476)

```diff
-         }, , ss => {
+         }, , , , rr => {
```

#### 643. `bundles/bloxd.io/main.js` (Changed code · before: `L14480` → after: `L14295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14295) · [Before (L14480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14480)

```diff
-         }, , , ss => {
+         }, , , , , , , rr => {
```

#### 644. `bundles/bloxd.io/main.js` (Changed code · before: `L14484` → after: `L14299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14299) · [Before (L14484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14484)

```diff
-         }, , ss => {
+         }, , , , rr => {
```

#### 645. `bundles/bloxd.io/main.js` (Changed code · before: `L14488` → after: `L14303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14303) · [Before (L14488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14488)

```diff
-         }, , , , ss => {
+         }, , , rr => {
```

#### 646. `bundles/bloxd.io/main.js` (Changed code · before: `L14492` → after: `L14307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14307) · [Before (L14492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14492)

```diff
-         }, , , , , ss => {
+         }, , , rr => {
```

#### 647. `bundles/bloxd.io/main.js` (Changed code · before: `L14496` → after: `L14311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14311) · [Before (L14496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14496)

```diff
-         }, , , , , , , ss => {
+         }, , , , , , , , , rr => {
```

#### 648. `bundles/bloxd.io/main.js` (Changed code · before: `L14500` → after: `L14315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14315) · [Before (L14500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14500)

```diff
-         }, , , , , , ss => {
+         }, , , , , , , , rr => {
```

#### 649. `bundles/bloxd.io/main.js` (Changed code · before: `L14507-L14509` → after: `L14322-L14324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14322-L14324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14322-L14324) · [Before (L14507-L14509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14507-L14509)

```diff
-         }, , , , , , , , (ss, ws, Gs) => {
-           ss.exports = Gs(560)
-         }, , , , , , , ss => {
+         }, , , , , (rr, Wr, or) => {
+           rr.exports = or(570)
+         }, , , , , , , , , rr => {
```

#### 650. `bundles/bloxd.io/main.js` (Changed code · before: `L14516-L14518` → after: `L14331-L14333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14331-L14333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14331-L14333) · [Before (L14516-L14518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14516-L14518)

```diff
-         }, , , , (ss, ws, Gs) => {
-           ss.exports = Gs(575)
-         }, , , , , , , , , ss => {
+         }, , , , , , , (rr, Wr, or) => {
+           rr.exports = or(584)
+         }, , , , rr => {
```

#### 651. `bundles/bloxd.io/main.js` (Changed code · before: `L14525-L14527` → after: `L14340-L14342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14340-L14342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14340-L14342) · [Before (L14525-L14527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14525-L14527)

```diff
-         }, , , , , (ss, ws, Gs) => {
-           ss.exports = Gs(588)
-         }, , , , , ss => {
+         }, , , (rr, Wr, or) => {
+           rr.exports = or(595)
+         }, , rr => {
```

#### 652. `bundles/bloxd.io/main.js` (Changed code · before: `L14534-L14536` → after: `L14349-L14351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14349-L14351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14349-L14351) · [Before (L14534-L14536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14534-L14536)

```diff
-         }, , , , , , (ss, ws, Gs) => {
-           ss.exports = Gs(598)
-         }, , , , , ss => {
+         }, , (rr, Wr, or) => {
+           rr.exports = or(600)
+         }, , , , , , , rr => {
```

#### 653. `bundles/bloxd.io/main.js` (Changed code · before: `L14540` → after: `L14355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14355) · [Before (L14540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14540)

```diff
-         }, , , , , ss => {
+         }, , , , rr => {
```

#### 654. `bundles/bloxd.io/main.js` (Changed code · before: `L14544` → after: `L14359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14359) · [Before (L14544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14544)

```diff
-         }, , , , ss => {
+         }, , rr => {
```

#### 655. `bundles/bloxd.io/main.js` (Changed code · before: `L14554` → after: `L14369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14369) · [Before (L14554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14554)

```diff
-         }, , ss => {
+         }, , , , , , , , rr => {
```

#### 656. `bundles/bloxd.io/main.js` (Changed code · before: `L14561` → after: `L14376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14376) · [Before (L14561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14561)

```diff
-         }, , , ss => {
+         }, , rr => {
```

#### 657. `bundles/bloxd.io/main.js` (Changed code · before: `L14569` → after: `L14384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14384) · [Before (L14569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14569)

```diff
-         }, , , , ss => {
+         }, , , , , , , , rr => {
```

#### 658. `bundles/bloxd.io/main.js` (Changed code · before: `L14577` → after: `L14392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14392) · [Before (L14577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14577)

```diff
-         }, , ss => {
+         }, , , , rr => {
```

#### 659. `bundles/bloxd.io/main.js` (Changed code · before: `L14609` → after: `L14424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14424) · [Before (L14609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14609)

```diff
-         }, , , , , , , , ss => {
+         }, , , , , rr => {
```

#### 660. `bundles/bloxd.io/main.js` (Changed code · before: `L14619` → after: `L14434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14434) · [Before (L14619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14619)

```diff
-         }, , , , , , , , , ss => {
+         }, , , , , , , , rr => {
```

#### 661. `bundles/bloxd.io/main.js` (Changed code · before: `L14629` → after: `L14444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14444) · [Before (L14629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14629)

```diff
-         }, , , , , , , (ss, ws, Gs) => {
+         }, , , , , , , , , (rr, Wr, or) => {
```

#### 662. `bundles/bloxd.io/main.js` (Changed code · before: `L14638` → after: `L14453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14453) · [Before (L14638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14638)

```diff
-           var us = Gs(436)()
+           var mr = or(443)()
```

#### 663. `bundles/bloxd.io/main.js` (Changed code · before: `L14641-L14643` → after: `L14456-L14457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14456-L14457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14456-L14457) · [Before (L14641-L14643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14641-L14643)

```diff
-             b: () => Zs,
-             e: () => cs,
-             i: () => Ks,
+             c: () => Xr,
+             f: () => Vr,
```

#### 664. `bundles/bloxd.io/main.js` (Changed code · before: `L14647` → after: `L14460-L14462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14460-L14462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14460-L14462) · [Before (L14647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14647)

```diff
-             p: () => ns
+             r: () => mr,
+             s: () => Zr,
+             v: () => xr
```

#### 665. `bundles/bloxd.io/main.js` (Changed code · before: `L14683` → after: `L14498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14498) · [Before (L14683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14683)

```diff
-             c: () => us
+             e: () => mr
```

#### 666. `bundles/bloxd.io/main.js` (Changed code · before: `L14691-L14692` → after: `L14506-L14507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14506-L14507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14506-L14507) · [Before (L14691-L14692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14691-L14692)

```diff
-                 if (void 0 !== Gs[ss]) throw new Error(`Duplicate value found in bi-directional table: ${String(ss)}`);
-                 Gs[ss] = "string" === ws ? us : Number(us)
+                 if (void 0 !== or[rr]) throw new Error(`Duplicate value found in bi-directional table: ${String(rr)}`);
+                 or[rr] = "string" === Wr ? mr : Number(mr)
```

#### 667. `bundles/bloxd.io/main.js` (Changed code · before: `L14703` → after: `L14518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14518) · [Before (L14703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14703)

```diff
-         }, , , (ss, ws, Gs) => {
+         }, , , , , (rr, Wr, or) => {
```

#### 668. `bundles/bloxd.io/main.js` (Changed code · before: `L14705-L14706` → after: `L14520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14520) · [Before (L14705-L14706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14705-L14706)

```diff
-             B: () => us,
-             b: () => qs,
+             e: () => Er,
```

#### 669. `bundles/bloxd.io/main.js` (Changed code · before: `L14708-L14710` → after: `L14522-L14523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14522-L14523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14522-L14523) · [Before (L14708-L14710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14708-L14710)

```diff
-             g: () => Ps,
-             i: () => os,
-             l: () => Us,
+             j: () => nr,
+             k: () => gr,
```

#### 670. `bundles/bloxd.io/main.js` (Changed code · before: `L14712-L14714` → after: `L14525-L14528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14525-L14528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14525-L14528) · [Before (L14712-L14714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14712-L14714)

```diff
-             r: () => cs,
-             v: () => Ks,
-             y: () => ks
+             q: () => Vr,
+             u: () => dr,
+             y: () => Br,
+             z: () => mr
```

#### 671. `bundles/bloxd.io/main.js` (Changed code · before: `L14904-L14906` → after: `L14717-L14719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14717-L14719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14717-L14719) · [Before (L14904-L14906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14904-L14906)

```diff
-             A: () => us,
-             D: () => ns,
-             H: () => cs,
+             B: () => mr,
+             F: () => xr,
+             J: () => Vr,
```

#### 672. `bundles/bloxd.io/main.js` (Changed code · before: `L14908-L14922` → after: `L14721-L14735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14721-L14735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14721-L14735) · [Before (L14908-L14922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14908-L14922)

```diff
-             P: () => xs,
-             T: () => Ks,
-             X: () => os,
-             c: () => Zs,
-             db: () => Ms,
-             fb: () => ls,
-             g: () => Cs,
-             jb: () => ms,
-             k: () => qs,
-             o: () => rs,
-             p: () => Us,
-             s: () => gs,
-             t: () => Qs,
-             w: () => Es,
-             x: () => bs
+             O: () => Er,
+             Q: () => dr,
+             S: () => gr,
+             U: () => Nr,
+             Y: () => zr,
+             _: () => Dr,
+             e: () => Xr,
+             h: () => pr,
+             j: () => Br,
+             l: () => lr,
+             m: () => nr,
+             n: () => Lr,
+             r: () => Ur,
+             u: () => Zr,
+             y: () => Rr
```

#### 673. `bundles/bloxd.io/main.js` (Changed code · before: `L14979` → after: `L14792-L14793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14792-L14793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14792-L14793) · [Before (L14979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14979)

```diff
-             b: () => bs,
+             c: () => Rr,
+             d: () => dr,
```

#### 674. `bundles/bloxd.io/main.js` (Changed code · before: `L14981-L14984` → after: `L14795-L14796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14795-L14796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L14795-L14796) · [Before (L14981-L14984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L14981-L14984)

```diff
-             f: () => Zs,
-             h: () => os,
-             j: () => cs,
-             n: () => Es
+             i: () => Vr,
+             k: () => Zr
```
