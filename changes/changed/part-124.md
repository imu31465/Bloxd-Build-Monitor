# Changed — Bundle Modifications Report (Part 124 / 140)

- **Updated at**: `2026-12-30T00:22 JST`
- **Part**: `124 / 140` (**397** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 123](part-123.md) · [Part 125 →](part-125.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (gzjsf9.ce86c1f8 → vzkonn.8dead62b · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (1439 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226)

#### 535. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5723-L5724` → after: `L5734-L5735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5734-L5735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5734-L5735) · [Before (L5723-L5724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5723-L5724)

```diff
-         const Tk = new Uint8Array(ek.buffer, ek.byteOffset, Sk * ck.Hd.PointBytes);
-         (0, ck.pf)(Xk, 0, this.key, Sk, kk, Tk) && (this.emitted = !0)
+         const kh = new Uint8Array(bh.buffer, bh.byteOffset, Vh * Kh.Id.PointBytes);
+         (0, Kh.jf)(xh, 0, this.key, Vh, hh, kh) && (this.emitted = !0)
```

#### 536. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5733` → after: `L5744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5744) · [Before (L5733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5733)

```diff
-         (0, ck.Cf)(Ck, 0, this.key, 0, ho, ho, Xk)
+         (0, Kh.wf)(Bh, 0, this.key, 0, sk, sk, xh)
```

#### 537. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5737` → after: `L5748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5748) · [Before (L5737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5737)

```diff
-         this.stopped = !0, kk && (this.emitted ? (this.rate > 0 && (0, ck.Cf)(kk, 0, this.key, 0, ho, ho, Ho(0)), setTimeout((() => {
+         this.stopped = !0, hh && (this.emitted ? (this.rate > 0 && (0, Kh.wf)(hh, 0, this.key, 0, sk, sk, Gk(0)), setTimeout((() => {
```

#### 538. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5751` → after: `L5762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5762) · [Before (L5751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5751)

```diff
-     const kT = Qk.m,
+     const uk = Hh.i,
```

#### 539. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5762` → after: `L5773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5773) · [Before (L5762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5762)

```diff
-         if (kk !== ck.$c && !nk(Xk[Tk])) {
+         if (hh !== Kh.dd && !Qh(xh[kh])) {
```

#### 540. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5777` → after: `L5788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5788) · [Before (L5777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5777)

```diff
-       return kk.length >= ek ? kk : new Int32Array(Math.max(ek, 2 * kk.length))
+       return hh.length >= bh ? hh : new Int32Array(Math.max(bh, 2 * hh.length))
```

#### 541. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5789-L5791` → after: `L5800-L5802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5800-L5802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5800-L5802) · [Before (L5789-L5791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5789-L5791)

```diff
-         for (let kk = 0; kk + ck.Qb.BYTES <= ik;) {
-           const ek = ck.Qb.len(Gk, kk);
-           Xk(ck.Qb.serverId(Gk, kk), oT(Gk, kk, ek)), kk += ck.Qb.BYTES + (0, Pk.ff)(ek)
+         for (let hh = 0; hh + Kh.Nb.BYTES <= vh;) {
+           const bh = Kh.Nb.len(Zh, hh);
+           xh(Kh.Nb.serverId(Zh, hh), VO(Zh, hh, bh)), hh += Kh.Nb.BYTES + (0, fh.Ce)(bh)
```

#### 542. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5799` → after: `L5810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5810) · [Before (L5799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5799)

```diff
-       const wk = ck.Qb.kind(kk, ek),
+       const Oh = Kh.Nb.kind(hh, bh),
```

#### 543. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5802-L5806` → after: `L5813-L5817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5813-L5817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5813-L5817) · [Before (L5802-L5806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5802-L5806)

```diff
-       const Gk = ck.Qb.variation(kk, ek),
-         Vk = ck.Qb.pose(kk, ek),
-         Yk = ck.Qb.meta(kk, ek),
-         dk = ck.Qb.mesh(kk, ek),
-         uk = 0 !== (ck.Qb.flags(kk, ek) & ck.Nb.HasOpts),
+       const Zh = Kh.Nb.variation(hh, bh),
+         Rh = Kh.Nb.pose(hh, bh),
+         nh = Kh.Nb.meta(hh, bh),
+         oh = Kh.Nb.mesh(hh, bh),
+         Wh = 0 !== (Kh.Nb.flags(hh, bh) & Kh.Mb.HasOpts),
```

#### 544. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5810-L5814` → after: `L5821-L5825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5821-L5825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5821-L5825) · [Before (L5810-L5814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5810-L5814)

```diff
-         variation: Gk === ck.ed ? void 0 : null !== (Xk = null !== (Sk = null === Kk || void 0 === Kk ? void 0 : Kk[Gk]) && void 0 !== Sk ? Sk : null === Kk || void 0 === Kk ? void 0 : Kk[0]) && void 0 !== Xk ? Xk : "default",
-         pose: Vk === ck.gc ? void 0 : null !== (Tk = ck.Ib[Vk]) && void 0 !== Tk ? Tk : ck.Ib[0],
-         metaInfo: Yk === ck.gc ? void 0 : ck.Oc[Yk],
-         meshKind: dk === ck.gc ? void 0 : ck.Lc[dk],
-         meshOpts: uk ? eT.decode(new Uint8Array(kk.buffer, kk.byteOffset + ek + ck.Qb.BYTES, Ck)) : void 0
+         variation: Zh === Kh.gd ? void 0 : null !== (xh = null !== (Vh = null === Th || void 0 === Th ? void 0 : Th[Zh]) && void 0 !== Vh ? Vh : null === Th || void 0 === Th ? void 0 : Th[0]) && void 0 !== xh ? xh : "default",
+         pose: Rh === Kh.hc ? void 0 : null !== (kh = Kh.xb[Rh]) && void 0 !== kh ? kh : Kh.xb[0],
+         metaInfo: nh === Kh.hc ? void 0 : Kh.Tc[nh],
+         meshKind: oh === Kh.hc ? void 0 : Kh.Pc[oh],
+         meshOpts: Wh ? hO.decode(new Uint8Array(hh.buffer, hh.byteOffset + bh + Kh.Nb.BYTES, Bh)) : void 0
```

#### 545. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5827` → after: `L5838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5838) · [Before (L5827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5827)

```diff
-         this.wanted = ek ? this.wanted | kk : this.wanted & ~kk;
+         this.wanted = bh ? this.wanted | hh : this.wanted & ~hh;
```

#### 546. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5831` → after: `L5842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5842) · [Before (L5831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5831)

```diff
-         null !== Xk ? (0, ck.Kg)(Xk, 0, Ck ? 1 : 0) ? (this.held = Ck, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
+         null !== xh ? (0, Kh.Jg)(xh, 0, Bh ? 1 : 0) ? (this.held = Bh, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
```

#### 547. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5840` → after: `L5851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5851) · [Before (L5840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5840)

```diff
-         return this.complete || this.fill(), null !== (ek = this.entries.get("string" === typeof kk ? kk : String(kk))) && void 0 !== ek ? ek : null
+         return this.complete || this.fill(), null !== (bh = this.entries.get("string" === typeof hh ? hh : String(hh))) && void 0 !== bh ? bh : null
```

#### 548. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5899` → after: `L5910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5910) · [Before (L5899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5899)

```diff
-     var VT = Ck(8612);
+     var RO = Bh(8393);
```

#### 549. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5902-L5903` → after: `L5913-L5914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5913-L5914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5913-L5914) · [Before (L5902-L5903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5902-L5903)

```diff
-       if ("message" !== kk.type || kk.Qw !== VT.Wc.NewClientOptions || kk.payloadKind !== Pk.Qc.Msgpack) return null;
-       const ek = (0, nC.c)(kk.payload);
+       if ("message" !== hh.type || hh.kv !== RO.Mc.NewClientOptions || hh.payloadKind !== fh.Bc.Msgpack) return null;
+       const bh = (0, QB.e)(hh.payload);
```

#### 550. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5907-L5909` → after: `L5918-L5920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5918-L5920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5918-L5920) · [Before (L5907-L5909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5907-L5909)

```diff
-     var dT = Ck(758),
-       uT = Ck(1817),
-       KT = Ck(43088);
+     var oO = Bh(747),
+       WO = Bh(1757),
+       TO = Bh(42860);
```

#### 551. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5916` → after: `L5927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5927) · [Before (L5916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5916)

```diff
-           const kk = null !== (uk = ck.K[ek]) && void 0 !== uk ? uk : null;
+           const hh = null !== (Wh = Kh.z[bh]) && void 0 !== Wh ? Wh : null;
```

#### 552. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5921` → after: `L5932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5932) · [Before (L5921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5921)

```diff
-           }, Sk.g.toggleDialog("inventory", kk);
+           }, Vh.f.toggleDialog("inventory", hh);
```

#### 553. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5925` → after: `L5936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5936) · [Before (L5925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5925)

```diff
-           Gk.k.Xd("EditBoard", {
+           Zh.i.OW("EditBoard", {
```

#### 554. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5931` → after: `L5942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5942) · [Before (L5931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5931)

```diff
-           Gk.k.Xd("EditCodeBlock", {
+           Zh.i.OW("EditCodeBlock", {
```

#### 555. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5938` → after: `L5949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5949) · [Before (L5938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5938)

```diff
-           Gk.k.Xd("EditCustomLobbyBlock", {
+           Zh.i.OW("EditCustomLobbyBlock", {
```

#### 556. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5947` → after: `L5958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5958) · [Before (L5947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5947)

```diff
-           }, Gk.k.Xd("OpenIronChest", {
+           }, Zh.i.OW("OpenIronChest", {
```

#### 557. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5952` → after: `L5963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5963) · [Before (L5952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5952)

```diff
-           Gk.k.Xd("EditNameTag", null !== (Vk = null === (Yk = Tk.held()) || void 0 === Yk || null === (dk = Yk.attributes.customAttributes) || void 0 === dk ? void 0 : dk.text) && void 0 !== Vk ? Vk : "");
+           Zh.i.OW("EditNameTag", null !== (Rh = null === (nh = kh.held()) || void 0 === nh || null === (oh = nh.attributes.customAttributes) || void 0 === oh ? void 0 : oh.text) && void 0 !== Rh ? Rh : "");
```

#### 558. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5955` → after: `L5966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5966) · [Before (L5955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5955)

```diff
-           var Kk, Qk, Jk;
+           var Th, Hh, th;
```

#### 559. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5957-L5959` → after: `L5968-L5970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5968-L5970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5968-L5970) · [Before (L5957-L5959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5957-L5959)

```diff
-           Gk.k.Xd("EditBook", {
-             pages: (0, dT.R)(null === kk || void 0 === kk || null === (Qk = kk.customAttributes) || void 0 === Qk ? void 0 : Qk.pages),
-             title: null !== (Jk = null === kk || void 0 === kk ? void 0 : kk.customDisplayName) && void 0 !== Jk ? Jk : "Title",
+           Zh.i.OW("EditBook", {
+             pages: (0, oO.Y)(null === hh || void 0 === hh || null === (Hh = hh.customAttributes) || void 0 === Hh ? void 0 : Hh.pages),
+             title: null !== (th = null === hh || void 0 === hh ? void 0 : hh.customDisplayName) && void 0 !== th ? th : "Title",
```

#### 560. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5965` → after: `L5976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5976) · [Before (L5965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5965)

```diff
-           0 === ek && (0, uT.j)(),
+           0 === bh && (0, WO.i)(),
```

#### 561. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5969-L5970` → after: `L5980-L5981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5980-L5981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5980-L5981) · [Before (L5969-L5970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5969-L5970)

```diff
-                 Sk = kk ? Ck : Xk;
-               (ek.getClientOption("canChange") || Sk || "You cannot modify this block" !== Ck) && Gk.k.Xd("showBottomMessage", {
+                 Vh = hh ? Bh : xh;
+               (bh.getClientOption("canChange") || Vh || "You cannot modify this block" !== Bh) && Zh.i.OW("showBottomMessage", {
```

#### 562. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5977` → after: `L5988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5988) · [Before (L5977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5977)

```diff
-           Gk.k.Xd("middleScreenBarInitiate", {
+           Zh.i.OW("middleScreenBarInitiate", {
```

#### 563. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5979` → after: `L5990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5990) · [Before (L5979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5979)

```diff
-             IT: 1 === Ck[0],
+             SO: 1 === Bh[0],
```

#### 564. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5984` → after: `L5995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5995) · [Before (L5984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5984)

```diff
-           Gk.k.Xd("middleScreenBarRemove");
+           Zh.i.OW("middleScreenBarRemove");
```

#### 565. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5987-L5988` → after: `L5998-L5999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5998-L5999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5998-L5999) · [Before (L5987-L5988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5987-L5988)

```diff
-           Gk.k.Xd("localGunHitmarker", {
-             Oo: 1 === ek
+           Zh.i.OW("localGunHitmarker", {
+             ck: 1 === bh
```

#### 566. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5992` → after: `L6003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6003) · [Before (L5992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5992)

```diff
-           Gk.k.Xd("localPlayerNewShotsLeft", Xk);
+           Zh.i.OW("localPlayerNewShotsLeft", xh);
```

#### 567. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5995` → after: `L6006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6006) · [Before (L5995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5995)

```diff
-           Gk.k.Xd("aimingOverlay", 3 === (3 & ek) ? "sniper" : "none");
+           Zh.i.OW("aimingOverlay", 3 === (3 & bh) ? "sniper" : "none");
```

#### 568. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5998` → after: `L6009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6009) · [Before (L5998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5998)

```diff
-           Gk.k.Xd("showBottomMessage", JSON.parse(ik()));
+           Zh.i.OW("showBottomMessage", JSON.parse(vh()));
```

#### 569. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6001` → after: `L6012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6012) · [Before (L6001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6001)

```diff
-           Tk.inaccuracy = (0, fC.c)(Xk), (0, KT.c)().crosshairAccuracy(Tk.inaccuracy);
+           kh.inaccuracy = (0, LB.e)(xh), (0, TO.b)().crosshairAccuracy(kh.inaccuracy);
```

#### 570. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6006` → after: `L6017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6017) · [Before (L6006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6006)

```diff
-           Gk.k.Xd("requestEmoteWheelClose");
+           Zh.i.OW("requestEmoteWheelClose");
```

#### 571. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6009` → after: `L6020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6020) · [Before (L6009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6009)

```diff
-           Gk.k.Xd("localBlockMined");
+           Zh.i.OW("localBlockMined");
```

#### 572. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6012` → after: `L6023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6023) · [Before (L6012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6012)

```diff
-           throw new xk.d(`UiEvent of no kind: what ${kk}`)
+           throw new Xh.c(`UiEvent of no kind: what ${hh}`)
```

#### 573. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6019` → after: `L6030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6030) · [Before (L6019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6019)

```diff
-       const Xk = null !== (Ck = ek.customAttributes) && void 0 !== Ck ? Ck : {};
+       const xh = null !== (Bh = bh.customAttributes) && void 0 !== Bh ? Bh : {};
```

#### 574. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6021` → after: `L6032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6032) · [Before (L6021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6021)

```diff
-       "Gun" === (null === kk || void 0 === kk ? void 0 : kk.type) && (Xk.shotsLeft = null !== (Sk = null !== (Tk = Xk.shotsLeft) && void 0 !== Tk ? Tk : null === (wk = Xk.gunStats) || void 0 === wk ? void 0 : wk.clipSize) && void 0 !== Sk ? Sk : kk.clipSize);
+       "Gun" === (null === hh || void 0 === hh ? void 0 : hh.type) && (xh.shotsLeft = null !== (Vh = null !== (kh = xh.shotsLeft) && void 0 !== kh ? kh : null === (Oh = xh.gunStats) || void 0 === Oh ? void 0 : Oh.clipSize) && void 0 !== Vh ? Vh : hh.clipSize);
```

#### 575. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6041-L6042` → after: `L6052-L6053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6052-L6053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6052-L6053) · [Before (L6041-L6042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6041-L6042)

```diff
-           if ("string" !== typeof ek) Xk.enchantmentData[dk].icon = null !== (ik = null === ek || void 0 === ek || null === (Gk = ek.toString) || void 0 === Gk ? void 0 : Gk.call(ek)) && void 0 !== ik ? ik : void 0;
-           if ("string" !== typeof Ck) Xk.enchantmentData[dk].description = null !== (Vk = null === Ck || void 0 === Ck || null === (Yk = Ck.toString) || void 0 === Yk ? void 0 : Yk.call(Ck)) && void 0 !== Vk ? Vk : void 0
+           if ("string" !== typeof bh) xh.enchantmentData[oh].icon = null !== (vh = null === bh || void 0 === bh || null === (Zh = bh.toString) || void 0 === Zh ? void 0 : Zh.call(bh)) && void 0 !== vh ? vh : void 0;
+           if ("string" !== typeof Bh) xh.enchantmentData[oh].description = null !== (Rh = null === Bh || void 0 === Bh || null === (nh = Bh.toString) || void 0 === nh ? void 0 : nh.call(Bh)) && void 0 !== Rh ? Rh : void 0
```

#### 576. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6046-L6050` → after: `L6057-L6061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6057-L6061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6057-L6061) · [Before (L6046-L6050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6046-L6050)

```diff
-     var PT = Ck(40101),
-       xT = Ck(2797),
-       cT = Ck(43151),
-       AT = Ck(40128),
-       yT = Ck(8602);
+     var fO = Bh(39766),
+       XO = Bh(2692),
+       KO = Bh(42923),
+       mO = Bh(39790),
+       wO = Bh(8378);
```

#### 577. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6075` → after: `L6086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6086) · [Before (L6075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6075)

```diff
-       const Tk = () => (Ck = (0, xT.i)(Ck, ek()), Ck);
+       const kh = () => (Bh = (0, XO.k)(Bh, bh()), Bh);
```

#### 578. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6083` → after: `L6094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6094) · [Before (L6083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6083)

```diff
-           return null !== Xk && wk.push((0, xT.k)((kk => {
+           return null !== xh && Oh.push((0, XO.o)((hh => {
```

#### 579. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6128` → after: `L6139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6139) · [Before (L6128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6128)

```diff
-             displayName: null !== (Xk = Yk.attributes.customDisplayName) && void 0 !== Xk ? Xk : ek.getDisplayName(dk),
+             displayName: null !== (xh = nh.attributes.customDisplayName) && void 0 !== xh ? xh : bh.getDisplayName(oh),
```

#### 580. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6130` → after: `L6141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6141) · [Before (L6130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6130)

```diff
-             clipSize: null !== (Sk = null !== (Tk = null === (wk = Yk.attributes.customAttributes) || void 0 === wk || null === (ik = wk.gunStats) || void 0 === ik ? void 0 : ik.clipSize) && void 0 !== Tk ? Tk : null === (Gk = ek.getGunStats(dk)) || void 0 === Gk ? void 0 : Gk.cl … [truncated]
+             clipSize: null !== (Vh = null !== (kh = null === (Oh = nh.attributes.customAttributes) || void 0 === Oh || null === (vh = Oh.gunStats) || void 0 === vh ? void 0 : vh.clipSize) && void 0 !== kh ? kh : null === (Zh = bh.getGunStats(oh)) || void 0 === Zh ? void 0 : Zh.cl … [truncated]
```

#### 581. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6162` → after: `L6173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6173) · [Before (L6162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6162)

```diff
-               const uk = kk.craftingView(Ck.station, dk, null !== (ik = null === (Gk = Ck.recipe) || void 0 === Gk ? void 0 : Gk.eG) && void 0 !== ik ? ik : 0);
+               const Wh = hh.craftingView(Bh.station, oh, null !== (vh = null === (Zh = Bh.recipe) || void 0 === Zh ? void 0 : Zh.sZ) && void 0 !== vh ? vh : 0);
```

#### 582. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6169` → after: `L6180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6180) · [Before (L6169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6169)

```diff
-                     let Ck = ck.nb.BYTES;
+                     let Bh = Kh._.BYTES;
```

#### 583. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6171-L6172` → after: `L6182-L6183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6182-L6183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6182-L6183) · [Before (L6171-L6172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6171-L6172)

```diff
-                     for (let Sk = ck.nb.recipes(kk, 0); Sk > 0; Sk--) {
-                       const Sk = ck.eb.flags(kk, Ck),
+                     for (let Vh = Kh._.recipes(hh, 0); Vh > 0; Vh--) {
+                       const Vh = Kh.U.flags(hh, Bh),
```

#### 584. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6174-L6175` → after: `L6185-L6186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6185-L6186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6185-L6186) · [Before (L6174-L6175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6174-L6175)

```diff
-                           name: ek.nameOfId(ck.eb.item(kk, Ck)),
-                           eG: ck.eb.recipe(kk, Ck),
+                           name: bh.nameOfId(Kh.U.item(hh, Bh)),
+                           sZ: Kh.U.recipe(hh, Bh),
```

#### 585. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6177-L6179` → after: `L6188-L6190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6188-L6190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6188-L6190) · [Before (L6177-L6179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6177-L6179)

```diff
-                           produces: ck.eb.produces(kk, Ck),
-                           haveIngredients: 0 !== (Sk & ck.db.HaveIngredients),
-                           listed: 0 !== (Sk & ck.db.Listed)
+                           produces: Kh.U.produces(hh, Bh),
+                           haveIngredients: 0 !== (Vh & Kh.T.HaveIngredients),
+                           listed: 0 !== (Vh & Kh.T.Listed)
```

#### 586. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6202-L6203` → after: `L6213-L6214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6213-L6214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6213-L6214) · [Before (L6202-L6203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6202-L6203)

```diff
-                 const ik = ck.nb.flags(kk, 0);
-                 if (null === Ck.recipe || 0 === (ik & ck.lb.Detail)) return {
+                 const vh = Kh._.flags(hh, 0);
+                 if (null === Bh.recipe || 0 === (vh & Kh.Z.Detail)) return {
```

#### 587. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6210-L6215` → after: `L6221-L6226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6221-L6226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6221-L6226) · [Before (L6210-L6215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6210-L6215)

```diff
-                 for (let uk = ck.nb.ingredients(kk, 0); uk > 0; uk--) {
-                   const Ck = ck.$.item(kk, wk),
-                     Xk = ck.$.from(kk, wk),
-                     Sk = ck.$.amount(kk, wk);
-                   wk += ck.$.BYTES;
-                   const Tk = Xk === ck.H ? null : MT(kk, wk, Xk, ek);
+                 for (let Wh = Kh._.ingredients(hh, 0); Wh > 0; Wh--) {
+                   const Bh = Kh.S.item(hh, Oh),
+                     xh = Kh.S.from(hh, Oh),
+                     Vh = Kh.S.amount(hh, Oh);
+                   Oh += Kh.S.BYTES;
+                   const kh = xh === Kh.y ? null : aO(hh, Oh, xh, bh);
```

#### 588. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6222` → after: `L6233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6233) · [Before (L6222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6222)

```diff
-                   eG: dk
+                   sZ: oh
```

#### 589. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6229-L6231` → after: `L6240-L6242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6240-L6242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6240-L6242) · [Before (L6229-L6231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6229-L6231)

```diff
-                     eG: dk,
-                     craftAllTimes: ck.nb.craftAllTimes(kk, 0),
-                     roomForOne: 0 !== (ik & ck.lb.RoomForOne),
+                     sZ: oh,
+                     craftAllTimes: Kh._.craftAllTimes(hh, 0),
+                     roomForOne: 0 !== (vh & Kh.Z.RoomForOne),
```

#### 590. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6254` → after: `L6265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6265) · [Before (L6254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6254)

```diff
-             for (let ek = 0; ek < ck.qd; ek++) Xk.push(fT(kk.slot(ek)));
+             for (let bh = 0; bh < Kh.td; bh++) xh.push(LO(hh.slot(bh)));
```

#### 591. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6261` → after: `L6272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6272) · [Before (L6261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6261)

```diff
-             const wk = (0, Mk.g)((kk => ek.getClientOption(kk)));
+             const Oh = (0, ah.d)((hh => bh.getClientOption(hh)));
```

#### 592. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6264-L6265` → after: `L6275-L6276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6275-L6276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6275-L6276) · [Before (L6264-L6265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6264-L6265)

```diff
-             if (Ck > ck.qd) {
-               for (let ek = ck.qd; ek < Ck; ek++) ik.push(fT(kk.slot(ek)));
+             if (Bh > Kh.td) {
+               for (let bh = Kh.td; bh < Bh; bh++) vh.push(LO(hh.slot(bh)));
```

#### 593. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6268-L6269` → after: `L6279-L6280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6279-L6280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6279-L6280) · [Before (L6268-L6269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6268-L6269)

```diff
-                 pos: [...kk.CT],
-                 numSlots: Ck - ck.qd,
+                 pos: [...hh.yk],
+                 numSlots: Bh - Kh.td,
```

#### 594. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6281` → after: `L6292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6292) · [Before (L6281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6281)

```diff
-           }), (0, xT.g)(...Mk.d)),
+           }), (0, XO.f)(...ah.c)),
```

#### 595. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6291` → after: `L6302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6302) · [Before (L6291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6291)

```diff
-           }), (0, xT.f)("DisplayName", "GunStats")),
+           }), (0, XO.d)("DisplayName", "GunStats")),
```

#### 596. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6307` → after: `L6318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6318) · [Before (L6307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6307)

```diff
-             return (0, yT.w)((() => {
+             return (0, wO.r)((() => {
```

#### 597. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6324` → after: `L6335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6335) · [Before (L6324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6324)

```diff
-               Ei: Xk
+               iZ: xh
```

#### 598. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6369` → after: `L6380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6380) · [Before (L6369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6369)

```diff
-             kk.closeChest(), kk.flush(Xk), Gk.k.Xd("chestClosedByPlayer")
+             hh.closeChest(), hh.flush(xh), Zh.i.OW("chestClosedByPlayer")
```

#### 599. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6377` → after: `L6388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6388) · [Before (L6377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6377)

```diff
-               eG: Xk,
+               sZ: xh,
```

#### 600. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6407` → after: `L6418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6418) · [Before (L6407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6407)

```diff
-               if (!Sk || !ek.getClientOption("canCraft") || !(0, PT.n)(Xk) || (0, PT.k)(Sk.attributes)) return bT;
+               if (!Vh || !bh.getClientOption("canCraft") || !(0, fO.n)(xh) || (0, fO.m)(Vh.attributes)) return JO;
```

#### 601. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6411` → after: `L6422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6422) · [Before (L6411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6411)

```diff
-               for (let ik = 0; ik < cT.h; ik++) {
+               for (let vh = 0; vh < KO.i; vh++) {
```

#### 602. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6419` → after: `L6430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6430) · [Before (L6419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6419)

```diff
-                 } = (0, PT.b)(Xk, ik);
+                 } = (0, fO.d)(xh, vh);
```

#### 603. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6453-L6454` → after: `L6464-L6465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6464-L6465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6464-L6465) · [Before (L6453-L6454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6453-L6454)

```diff
-       let ek = ck.nb.BYTES;
-       for (let Ck = ck.nb.recipes(kk, 0); Ck > 0; Ck--) ek = LT(kk, ek);
+       let bh = Kh._.BYTES;
+       for (let Bh = Kh._.recipes(hh, 0); Bh > 0; Bh--) bh = gO(hh, bh);
```

#### 604. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6459-L6462` → after: `L6470-L6473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6470-L6473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6470-L6473) · [Before (L6459-L6462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6459-L6462)

```diff
-       let Xk = ck.eb.requires(kk, ek);
-       for (ek += ck.eb.BYTES; Xk > 0; Xk--) {
-         const Xk = ck.hb.items(kk, ek);
-         null === Ck || void 0 === Ck || Ck(Xk, ek + ck.hb.BYTES, ck.hb.amount(kk, ek)), ek += ck.hb.BYTES + 2 * Xk
+       let xh = Kh.U.requires(hh, bh);
+       for (bh += Kh.U.BYTES; xh > 0; xh--) {
+         const xh = Kh.V.items(hh, bh);
+         null === Bh || void 0 === Bh || Bh(xh, bh + Kh.V.BYTES, Kh.V.amount(hh, bh)), bh += Kh.V.BYTES + 2 * xh
```

#### 605. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6469` → after: `L6480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6480) · [Before (L6469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6469)

```diff
-           jH: 0,
+           lG: 0,
```

#### 606. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6472` → after: `L6483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6483) · [Before (L6472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6472)

```diff
-           iL: [0, 0, 0]
+           bS: [0, 0, 0]
```

#### 607. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6488-L6489` → after: `L6499-L6500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6499-L6500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6499-L6500) · [Before (L6488-L6489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6488-L6489)

```diff
-         if (this.refreshTarget(), this.isBreaking = 0 !== (ck.u.playerFlags(kk, 0) & ck.Id.Breaking) && ck.u.breakingProgress(kk, 0) >= 0, this.isBreaking)
-           for (let ek = 0; ek < 3; ek++) this.breaking[ek] = ck.u.breakingPos(kk, 0, ek)
+         if (this.refreshTarget(), this.isBreaking = 0 !== (Kh.r.playerFlags(hh, 0) & Kh.Ld.Breaking) && Kh.r.breakingProgress(hh, 0) >= 0, this.isBreaking)
+           for (let bh = 0; bh < 3; bh++) this.breaking[bh] = Kh.r.breakingPos(hh, 0, bh)
```

#### 608. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6493-L6494` → after: `L6504-L6505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6504-L6505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6504-L6505) · [Before (L6493-L6494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6493-L6494)

```diff
-           ek = ck.u.targetBlockId(kk, 0);
-         if (this.hasTarget = ek !== ck.cd, this.hasTarget) {
+           bh = Kh.r.targetBlockId(hh, 0);
+         if (this.hasTarget = bh !== Kh.ed, this.hasTarget) {
```

#### 609. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6496-L6497` → after: `L6507-L6508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6507-L6508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6507-L6508) · [Before (L6496-L6497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6496-L6497)

```diff
-           Ck.jH = ek;
-           for (let ek = 0; ek < 3; ek++) Ck.position[ek] = ck.u.targetBlock(kk, 0, ek), Ck.normal[ek] = ck.u.targetNormal(kk, 0, ek), Ck.iL[ek] = ck.u.targetAdjacent(kk, 0, ek)
+           Bh.lG = bh;
+           for (let bh = 0; bh < 3; bh++) Bh.position[bh] = Kh.r.targetBlock(hh, 0, bh), Bh.normal[bh] = Kh.r.targetNormal(hh, 0, bh), Bh.bS[bh] = Kh.r.targetAdjacent(hh, 0, bh)
```

#### 610. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6505-L6508` → after: `L6516-L6519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6516-L6519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6516-L6519) · [Before (L6505-L6508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6505-L6508)

```diff
-     var hT = Ck(44680),
-       DT = Ck(44657),
-       ET = Ck(42797),
-       sT = Ck(39850);
+     var sO = Bh(44424),
+       qO = Bh(44411),
+       zO = Bh(42588),
+       cO = Bh(39514);
```

#### 611. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6533` → after: `L6544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6544) · [Before (L6533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6533)

```diff
-         return (this.game._getTotalBooleanVal() ? IT : 0) | (this.client._getTotalBooleanVal() ? tT : 0)
+         return (this.game._getTotalBooleanVal() ? DO : 0) | (this.client._getTotalBooleanVal() ? jO : 0)
```

#### 612. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6541-L6542` → after: `L6552-L6553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6552-L6553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6552-L6553) · [Before (L6541-L6542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6541-L6542)

```diff
-         let Xk = ck.Ub.Keep;
-         return null !== Ck && (Xk = Ck ? ck.Ub.On : ck.Ub.Off), !(!kk || !(0, ck.Ee)(kk, 0, Xk, ek, Ck ? 1 : 0)) && (this.held = ek, this.movesFly = null, !0)
+         let xh = Kh.Rb.Keep;
+         return null !== Bh && (xh = Bh ? Kh.Rb.On : Kh.Rb.Off), !(!hh || !(0, Kh.Ie)(hh, 0, xh, bh, Bh ? 1 : 0)) && (this.held = bh, this.movesFly = null, !0)
```

#### 613. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6545` → after: `L6556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6556) · [Before (L6545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6545)

```diff
-     var HT = Ck(44913);
+     var GO = Bh(44654);
```

#### 614. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6550` → after: `L6561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6561) · [Before (L6550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6550)

```diff
-           x: Vk.b,
+           x: Rh.e,
```

#### 615. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6558` → after: `L6569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6569) · [Before (L6558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6558)

```diff
-           ek = ck.u.viewProj;
+           bh = Kh.r.viewProj;
```

#### 616. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6566` → after: `L6577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6577) · [Before (L6566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6566)

```diff
-         for (let Ck = 0; Ck < 3; Ck++) ek[Ck] = ck.u.eye(kk, 0, Ck);
+         for (let Bh = 0; Bh < 3; Bh++) bh[Bh] = Kh.r.eye(hh, 0, Bh);
```

#### 617. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6571` → after: `L6582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6582) · [Before (L6571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6571)

```diff
-           ek = ck.u.viewProj,
+           bh = Kh.r.viewProj,
```

#### 618. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6582` → after: `L6593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6593) · [Before (L6582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6582)

```diff
-         return ck.u.heading(this.api.apiView, 0)
+         return Kh.r.heading(this.api.apiView, 0)
```

#### 619. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6585` → after: `L6596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6596) · [Before (L6585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6585)

```diff
-         return ck.u.pitch(this.api.apiView, 0)
+         return Kh.r.pitch(this.api.apiView, 0)
```

#### 620. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6588` → after: `L6599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6599) · [Before (L6588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6588)

```diff
-         return ck.u.tanHalfFovX(this.api.apiView, 0)
+         return Kh.r.tanHalfFovX(this.api.apiView, 0)
```

#### 621. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6591` → after: `L6602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6602) · [Before (L6591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6591)

```diff
-         return ck.u.tanHalfFovY(this.api.apiView, 0)
+         return Kh.r.tanHalfFovY(this.api.apiView, 0)
```

#### 622. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6614-L6616` → after: `L6625-L6627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6625-L6627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6625-L6627) · [Before (L6614-L6616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6614-L6616)

```diff
-           Gk = ck.u.viewProj,
-           Vk = wk > 0 ? Ck / wk : 0,
-           Yk = wk > 0 ? -Xk / wk : 0,
+           Zh = Kh.r.viewProj,
+           Rh = Oh > 0 ? Bh / Oh : 0,
+           nh = Oh > 0 ? -xh / Oh : 0,
```

#### 623. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6643` → after: `L6654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6654) · [Before (L6643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6643)

```diff
-         ek && (0, HT.e)();
+         bh && (0, GO.b)();
```

#### 624. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6645-L6648` → after: `L6656-L6659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6656-L6659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6656-L6659) · [Before (L6645-L6648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6645-L6648)

```diff
-           Xk = kk[0] - ck.u.origin(Ck, 0, 0),
-           Sk = kk[1] - ck.u.origin(Ck, 0, 1),
-           Tk = kk[2] - ck.u.origin(Ck, 0, 2),
-           wk = ck.u.viewProj;
+           xh = hh[0] - Kh.r.origin(Bh, 0, 0),
+           Vh = hh[1] - Kh.r.origin(Bh, 0, 1),
+           kh = hh[2] - Kh.r.origin(Bh, 0, 2),
+           Oh = Kh.r.viewProj;
```

#### 625. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6652` → after: `L6663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6663) · [Before (L6652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6652)

```diff
-         return (0, Vk.f)(kk, ek, this.screenBandPct.x, this.screenBandPct.y)
+         return (0, Rh.h)(hh, bh, this.screenBandPct.x, this.screenBandPct.y)
```

#### 626. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6655` → after: `L6666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6666) · [Before (L6655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6655)

```diff
-     var mT = Ck(8623);
+     var PO = Bh(8408);
```

#### 627. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6657` → after: `L6668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6668) · [Before (L6657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6657)

```diff
-       gT = new Uint8Array(ck.S * ck.O);
+       UO = new Uint8Array(Kh.F * Kh.D);
```

#### 628. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6670-L6671` → after: `L6681-L6682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6681-L6682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6681-L6682) · [Before (L6670-L6671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6670-L6671)

```diff
-         const ek = new Uint8Array(ck.S),
-           Ck = new Uint8Array(ck.S);
+         const bh = new Uint8Array(Kh.F),
+           Bh = new Uint8Array(Kh.F);
```

#### 629. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6679` → after: `L6690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6690) · [Before (L6679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6679)

```diff
-           if (Xk === ck.S) break;
+           if (xh === Kh.F) break;
```

#### 630. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6683` → after: `L6694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6694) · [Before (L6683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6683)

```diff
-           } = OT.encodeInto(Tk, gT.subarray(Sk, Sk + ck.O));
+           } = rO.encodeInto(kh, UO.subarray(Vh, Vh + Kh.D));
```

#### 631. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6685-L6686` → after: `L6696-L6697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6696-L6697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6696-L6697) · [Before (L6685-L6686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6685-L6686)

```diff
-           const Gk = mT.q[wk];
-           ek[Xk] = "number" === typeof Gk ? Gk : 0, Ck[Xk] = ik, Xk++, Sk += ik
+           const Zh = PO.k[Oh];
+           bh[xh] = "number" === typeof Zh ? Zh : 0, Bh[xh] = vh, xh++, Vh += vh
```

#### 632. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6688` → after: `L6699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6699) · [Before (L6688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6688)

```diff
-         this.held = (0, ck.pe)(kk, 0, Xk, ek, Ck, gT.subarray(0, Sk))
+         this.held = (0, Kh.re)(hh, 0, xh, bh, Bh, UO.subarray(0, Vh))
```

#### 633. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6694-L6695` → after: `L6705-L6706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6705-L6706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6705-L6706) · [Before (L6694-L6695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6694-L6695)

```diff
-       return Xk.length <= ck.O && function(kk, ek, Ck, Xk) {
-         return (0, To.c)(), (0, ck.Ff)(kk, ek, Ck, Xk)
+       return xh.length <= Kh.D && function(hh, bh, Bh, xh) {
+         return (0, Ok.c)(), (0, Kh.Df)(hh, bh, Bh, xh)
```

#### 634. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6710-L6712` → after: `L6721-L6723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6721-L6723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6721-L6723) · [Before (L6710-L6712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6710-L6712)

```diff
-         off: ck.Ld.Off,
-         key: ck.Ld.Key,
-         touch: ck.Ld.Touch
+         off: Kh.Md.Off,
+         key: Kh.Md.Key,
+         touch: Kh.Md.Touch
```

#### 635. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6717-L6718` → after: `L6728-L6729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6728-L6729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6728-L6729) · [Before (L6717-L6718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6717-L6718)

```diff
-         this.options = kk, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tic … [truncated]
-           if ((0, xk.i)(kk)) throw kk;
+         this.options = hh, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tic … [truncated]
+           if ((0, Xh.g)(hh)) throw hh;
```

#### 636. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6720` → after: `L6731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6731) · [Before (L6720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6720)

```diff
-         }, this.api = kk.api, this.tables = kk.tables, this.onError = null !== (ek = kk.onError) && void 0 !== ek ? ek : kk => {
+         }, this.api = hh.api, this.tables = hh.tables, this.onError = null !== (bh = hh.onError) && void 0 !== bh ? bh : hh => {
```

#### 637. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6726` → after: `L6737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6737) · [Before (L6726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6726)

```diff
-             joins: kk => "message" === kk.type && kk.Qw === VT.Wc.NewClientOptions,
+             joins: hh => "message" === hh.type && hh.kv === RO.Mc.NewClientOptions,
```

#### 638. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6826` → after: `L6837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6837) · [Before (L6826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6826)

```diff
-         return null !== ek && (Ck = ek, Xk = 0, Sk = kk[0], Tk = kk[1], wk = kk[2], (0, To.c)(), (0, ck.we)(Ck, Xk, Sk, Tk, wk));
+         return null !== bh && (Bh = bh, xh = 0, Vh = hh[0], kh = hh[1], Oh = hh[2], (0, Ok.c)(), (0, Kh.ze)(Bh, xh, Vh, kh, Oh));
```

#### 639. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6834` → after: `L6845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6845) · [Before (L6834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6834)

```diff
-         return null === ek ? (this.pendingZoom = kk, !1) : (this.pendingZoom = null, (0, ck.Ag)(ek, 0, kk, 1))
+         return null === bh ? (this.pendingZoom = hh, !1) : (this.pendingZoom = null, (0, Kh.Eg)(bh, 0, hh, 1))
```

#### 640. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6838` → after: `L6849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6849) · [Before (L6838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6838)

```diff
-         return null !== ek && (0, ck.wg)(ek, 0, kk ? 1 : 0)
+         return null !== bh && (0, Kh.zg)(bh, 0, hh ? 1 : 0)
```

#### 641. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6842` → after: `L6853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6853) · [Before (L6842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6842)

```diff
-         return null !== kk && (ek = kk, Ck = 0, (0, To.c)(), (0, ck.Sf)(ek, Ck));
+         return null !== hh && (bh = hh, Bh = 0, (0, Ok.c)(), (0, Kh.Vf)(bh, Bh));
```

#### 642. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6857` → after: `L6868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6868) · [Before (L6857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6857)

```diff
-         return null !== wk && (0, ck.kf)(wk, 0, kk, ek, Ck, Xk, Sk, Tk)
+         return null !== Oh && (0, Kh.cf)(Oh, 0, hh, bh, Bh, xh, Vh, kh)
```

#### 643. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6861` → after: `L6872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6872) · [Before (L6861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6861)

```diff
-         return null !== ek && (0, ck.Gg)(ek, 0, null !== kk && void 0 !== kk ? kk : 1 / 0)
+         return null !== bh && (0, Kh.Hg)(bh, 0, null !== hh && void 0 !== hh ? hh : 1 / 0)
```

#### 644. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6865` → after: `L6876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6876) · [Before (L6865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6865)

```diff
-         return null !== Ck && (0, ck.Df)(Ck, 0, kk, ek, 0)
+         return null !== Bh && (0, Kh.zf)(Bh, 0, hh, bh, 0)
```

#### 645. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6869` → after: `L6880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6880) · [Before (L6869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6869)

```diff
-         return null !== kk && (0, ck.Df)(kk, 0, 0, 0, 1)
+         return null !== hh && (0, Kh.zf)(hh, 0, 0, 0, 1)
```

#### 646. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6874` → after: `L6885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6885) · [Before (L6874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6874)

```diff
-         return null !== Xk && wo(Xk, Ck ? Pk.Zd : 0, kk, (0, nC.f)(ek))
+         return null !== xh && vk(xh, Bh ? fh.Ad : 0, hh, (0, QB.i)(bh))
```

#### 647. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6895` → after: `L6906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6906) · [Before (L6895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6895)

```diff
-         this.overflowGen = ck.u.eventOverflowGen(Ck, 0), this.resyncOwed = 0 !== ck.u.eventOverflowMask(Ck, 0), kk.setGameHost(this), kk.setEventWalker((kk => {
+         this.overflowGen = Kh.r.eventOverflowGen(Bh, 0), this.resyncOwed = 0 !== Kh.r.eventOverflowMask(Bh, 0), hh.setGameHost(this), hh.setEventWalker((hh => {
```

#### 648. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6903` → after: `L6914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6914) · [Before (L6903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6903)

```diff
-         return "off" === this.promptWatch || this.stopped() ? null : Tw(ck.u.promptEntity(this.api.apiView, 0))
+         return "off" === this.promptWatch || this.stopped() ? null : kv(Kh.r.promptEntity(this.api.apiView, 0))
```

#### 649. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6906` → after: `L6917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6917) · [Before (L6906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6906)

```diff
-         return "touch" !== this.promptWatch || this.stopped() ? ck.qc.None : ck.u.interactLabel(this.api.apiView, 0)
+         return "touch" !== this.promptWatch || this.stopped() ? Kh.sc.None : Kh.r.interactLabel(this.api.apiView, 0)
```

#### 650. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6909` → after: `L6920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6920) · [Before (L6909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6909)

```diff
-         return "touch" !== this.promptWatch || this.stopped() ? 0 : ck.u.interactIcon(this.api.apiView, 0)
+         return "touch" !== this.promptWatch || this.stopped() ? 0 : Kh.r.interactIcon(this.api.apiView, 0)
```

#### 651. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6919` → after: `L6930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6930) · [Before (L6919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6919)

```diff
-         "connection" === kk.type ? kk.phase === Pk._.Activated && kk.conn !== this.activeConn && kk.conn > this.closedThrough ? (this.endSession(), this.activeConn = kk.conn, this.endGameGrants(), this.dropGameCamera()) : kk.phase !== Pk._.Left && kk.phase !== Pk._.Closed || kk.c … [truncated]
+         "connection" === hh.type ? hh.phase === fh.T.Activated && hh.conn !== this.activeConn && hh.conn > this.closedThrough ? (this.endSession(), this.activeConn = hh.conn, this.endGameGrants(), this.dropGameCamera()) : hh.phase !== fh.T.Left && hh.phase !== fh.T.Closed || hh.c … [truncated]
```

#### 652. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6940-L6941` → after: `L6951-L6952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6951-L6952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6951-L6952) · [Before (L6940-L6941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6940-L6941)

```diff
-             if ("message" !== kk.type || kk.Qw !== VT.Wc.GameCodeMessage || kk.payloadKind !== Pk.Qc.Msgpack) return null;
-             const ek = (0, nC.c)(kk.payload);
+             if ("message" !== hh.type || hh.kv !== RO.Mc.GameCodeMessage || hh.payloadKind !== fh.Bc.Msgpack) return null;
+             const bh = (0, QB.e)(hh.payload);
```

#### 653. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6953-L6954` → after: `L6964-L6965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6964-L6965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6964-L6965) · [Before (L6953-L6954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6953-L6954)

```diff
-           if ((0, Lk.g)(kk)) return void this.guard((() => {
-             (0, Lk.e)(kk, Ck)
+           if ((0, gh.e)(hh)) return void this.guard((() => {
+             (0, gh.c)(hh, Bh)
```

#### 654. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7001` → after: `L7012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7012) · [Before (L7001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7001)

```diff
-           Sk = kk.gameNameWithVariation, Tk = null !== (Vk = (0, wk.Db)(Sk)) && void 0 !== Vk ? Vk : void 0, ik = (0, rk.n)(kk.lobbyName), Gk = (0, rk.B)(kk.lobbyName)
+           Vh = hh.gameNameWithVariation, kh = null !== (Rh = (0, Oh.ob)(Vh)) && void 0 !== Rh ? Rh : void 0, vh = (0, Sh.k)(hh.lobbyName), Zh = (0, Sh.t)(hh.lobbyName)
```

#### 655. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7012` → after: `L7023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7023) · [Before (L7012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7012)

```diff
-           dk = null !== (Kk = null === (Qk = this.options.gameFactory((0, wk.Kb)(Sk))) || void 0 === Qk ? void 0 : Qk(Gk, ik, Tk, Yk)) && void 0 !== Kk ? Kk : {}
+           oh = null !== (Th = null === (Hh = this.options.gameFactory((0, Oh.wb)(Vh))) || void 0 === Hh ? void 0 : Hh(Zh, vh, kh, nh)) && void 0 !== Th ? Th : {}
```

#### 656. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7028` → after: `L7039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7039) · [Before (L7028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7028)

```diff
-         this.owners = xk, this.tickers = xk.filter((kk => void 0 !== kk.pd)), this.renderers = xk.filter((kk => void 0 !== kk.onAfterRender)), this.receivers = xk.filter((kk => void 0 !== kk.onReceivedMessageFromServer)), this.writeAltVeto(xk), this.writeHooks(xk), this.writePubl … [truncated]
+         this.owners = Xh, this.tickers = Xh.filter((hh => void 0 !== hh.pW)), this.renderers = Xh.filter((hh => void 0 !== hh.onAfterRender)), this.receivers = Xh.filter((hh => void 0 !== hh.onReceivedMessageFromServer)), this.writeAltVeto(Xh), this.writeHooks(Xh), this.writePubl … [truncated]
```

#### 657. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7035` → after: `L7046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7046) · [Before (L7035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7035)

```diff
-           (0, Mk.g)((kk => this.tables.getClientOption(kk))) && aT(this.tables)
+           (0, ah.d)((hh => this.tables.getClientOption(hh))) && dO(this.tables)
```

#### 658. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7040` → after: `L7051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7051) · [Before (L7040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7040)

```diff
-         "arrived" === wk ? (0, jk.h)() : "reset" === wk && (0, jk.d)()
+         "arrived" === Oh ? (0, Nh.d)() : "reset" === Oh && (0, Nh.b)()
```

#### 659. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7066-L7068` → after: `L7077-L7079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7077-L7079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7077-L7079) · [Before (L7066-L7068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7066-L7068)

```diff
-           Xk = ck.u.frameMs(Ck, 0);
-         ET.q.frame(Xk, ck.u.heading(Ck, 0), ck.u.pitch(Ck, 0), ET.j[kk]);
-         const Sk = (0, yT.o)(kk, Xk);
+           xh = Kh.r.frameMs(Bh, 0);
+         zO.k.frame(xh, Kh.r.heading(Bh, 0), Kh.r.pitch(Bh, 0), zO.f[hh]);
+         const Vh = (0, wO.i)(hh, xh);
```

#### 660. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7072` → after: `L7083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7083) · [Before (L7072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7072)

```diff
-             (0, KT.c)().turnDamageIndicators(kk.cameraHeading), (0, KT.c)().turnSoundCues(kk.cameraHeading)
+             (0, TO.b)().turnDamageIndicators(hh.cameraHeading), (0, TO.b)().turnSoundCues(hh.cameraHeading)
```

#### 661. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7087` → after: `L7098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7098) · [Before (L7087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7087)

```diff
-         this.ticks = 0, (0, yT.k)(Tk, kk, Sk, this.report)
+         this.ticks = 0, (0, wO.h)(kh, hh, Vh, this.report)
```

#### 662. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7094` → after: `L7105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7105) · [Before (L7094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7094)

```diff
-           ek = ck.u.eventOverflowGen(kk, 0),
+           bh = Kh.r.eventOverflowGen(hh, 0),
```

#### 663. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7098` → after: `L7109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7109) · [Before (L7098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7098)

```diff
-         const Xk = ck.u.eventOverflowMask(kk, 0),
+         const xh = Kh.r.eventOverflowMask(hh, 0),
```

#### 664. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7100` → after: `L7111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7111) · [Before (L7100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7100)

```diff
-         0 === Xk || null === Sk || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, ck.Ce)(Sk, 0, Xk);
+         0 === xh || null === Vh || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, Kh.Fe)(Vh, 0, xh);
```

#### 665. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7107` → after: `L7118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7118) · [Before (L7107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7107)

```diff
-         if (kk === ck.cc.Director) try {
+         if (hh === Kh.dc.Director) try {
```

#### 666. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7110` → after: `L7121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7121) · [Before (L7110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7110)

```diff
-           return this.report(Vk), ck.pb.None
+           return this.report(Rh), Kh.cb.None
```

#### 667. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7112` → after: `L7123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7123) · [Before (L7112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7112)

```diff
-         if (!this.sessionLive || void 0 !== this.fault) return kk === ck.cc.AltVeto ? ck.l.Allow : 0;
+         if (!this.sessionLive || void 0 !== this.fault) return hh === Kh.dc.AltVeto ? Kh.k.Allow : 0;
```

#### 668. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7116` → after: `L7127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7127) · [Before (L7116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7116)

```diff
-           throw (0, xk.i)(Vk) && (this.fault = Vk), Vk
+           throw (0, Xh.g)(Rh) && (this.fault = Rh), Rh
```

#### 669. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7129-L7130` → after: `L7140-L7141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7140-L7141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7140-L7141) · [Before (L7129-L7130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7129-L7130)

```diff
-           case ck.cc.AltVeto:
-           case ck.cc.AltAction: {
+           case Kh.dc.AltVeto:
+           case Kh.dc.AltAction: {
```

#### 670. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7135` → after: `L7146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7146) · [Before (L7135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7135)

```diff
-             if (kk === ck.cc.AltAction) return this.first((kk => {
+             if (hh === Kh.dc.AltAction) return this.first((hh => {
```

#### 671. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7143` → after: `L7154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7154) · [Before (L7143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7143)

```diff
-             return "preventAction" === Jk ? ck.l.Prevent : "preventPlacement" === Jk ? ck.l.PreventPlacement : ck.l.Allow
+             return "preventAction" === th ? Kh.k.Prevent : "preventPlacement" === th ? Kh.k.PreventPlacement : Kh.k.Allow
```

#### 672. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7145` → after: `L7156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7156) · [Before (L7145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7145)

```diff
-           case ck.cc.Click: {
+           case Kh.dc.Click: {
```

#### 673. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7147-L7148` → after: `L7158-L7159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7158-L7159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7158-L7159) · [Before (L7147-L7148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7147-L7148)

```diff
-               Yk = 0 !== (kk & ck.X.Alt),
-               dk = 0 !== (kk & ck.X.HasPos),
+               nh = 0 !== (hh & Kh.L.Alt),
+               oh = 0 !== (hh & Kh.L.HasPos),
```

#### 674. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7152` → after: `L7163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7163) · [Before (L7152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7152)

```diff
-               xk = 0 !== (kk & ck.X.Up),
+               Xh = 0 !== (hh & Kh.L.Up),
```

#### 675. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7154` → after: `L7165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7165) · [Before (L7154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7154)

```diff
-             if (0 === (kk & ck.X.AttackOnly) && this.first((kk => {
+             if (0 === (hh & Kh.L.AttackOnly) && this.first((hh => {
```

#### 676. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7167` → after: `L7178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7178) · [Before (L7167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7167)

```diff
-           case ck.cc.ChangeBlock: {
+           case Kh.dc.ChangeBlock: {
```

#### 677. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7175` → after: `L7186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7186) · [Before (L7175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7175)

```diff
-           case ck.cc.DropItem: {
+           case Kh.dc.DropItem: {
```

#### 678. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7183` → after: `L7194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7194) · [Before (L7183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7183)

```diff
-             return this.onError(new Error(`Unknown game call kind ${kk}`)), 0
+             return this.onError(new Error(`Unknown game call kind ${hh}`)), 0
```

#### 679. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7187` → after: `L7198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7198) · [Before (L7187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7187)

```diff
-         const ik = Sk === ck.Wc ? null : kw.decode(this.api.eventBytes(Tk, Math.min(Sk, wk)));
+         const vh = Vh === Kh.Zc ? null : uO.decode(this.api.eventBytes(kh, Math.min(Vh, Oh)));
```

#### 680. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7189-L7191` → after: `L7200-L7202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7200-L7202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7200-L7202) · [Before (L7189-L7191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7189-L7191)

```diff
-           Dk: [kk, ek, Ck],
-           Ek: Xk,
-           sk: ik
+           eh: [hh, bh, Bh],
+           Gh: xh,
+           yh: vh
```

#### 681. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7199` → after: `L7210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7210) · [Before (L7199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7199)

```diff
-         })), this.Xd("blockChangeRefused", null), this.Xd("EditBoard", {
+         })), this.OW("blockChangeRefused", null), this.OW("EditBoard", {
```

#### 682. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7201` → after: `L7212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7212) · [Before (L7201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7201)

```diff
-         }), this.Xd("EditCodeBlock", {
+         }), this.OW("EditCodeBlock", {
```

#### 683. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7213` → after: `L7224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7224) · [Before (L7213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7213)

```diff
-                   Dk: ek
+                   eh: bh
```

#### 684. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7218-L7219` → after: `L7229-L7230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7229-L7230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7229-L7230) · [Before (L7218-L7219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7218-L7219)

```diff
-             const ik = Sk.g.topDialog();
-             (null === ik || void 0 === ik ? void 0 : ik.menu) === Ck.menu && ik.opt === Ck.opt && Sk.g.closeDialog()
+             const vh = Vh.f.topDialog();
+             (null === vh || void 0 === vh ? void 0 : vh.menu) === Bh.menu && vh.opt === Bh.opt && Vh.f.closeDialog()
```

#### 685. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7224` → after: `L7235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7235) · [Before (L7224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7224)

```diff
-         kk === ck.xc.ChestOpened ? this.items.chestOpened(Ck, Xk, Sk) : kk !== ck.xc.Synced && kk !== ck.xc.ChestClosed && kk !== ck.xc.ChestRefreshed || this.items.touch(), this.guard((() => {
+         hh === Kh.uc.ChestOpened ? this.items.chestOpened(Bh, xh, Vh) : hh !== Kh.uc.Synced && hh !== Kh.uc.ChestClosed && hh !== Kh.uc.ChestRefreshed || this.items.touch(), this.guard((() => {
```

#### 686. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7227-L7228` → after: `L7238-L7239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7238-L7239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7238-L7239) · [Before (L7227-L7228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7227-L7228)

```diff
-               case ck.xc.Synced:
-                 Gk.k.Xd("syncedInvenFromServer");
+               case Kh.uc.Synced:
+                 Zh.i.OW("syncedInvenFromServer");
```

#### 687. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7230-L7232` → after: `L7241-L7243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7241-L7243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7241-L7243) · [Before (L7230-L7232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7230-L7232)

```diff
-               case ck.xc.ChestOpened:
-               case ck.xc.ChestClosed:
-                 Gk.k.Xd("chestToggleFromServer", kk === ck.xc.ChestOpened, !0);
+               case Kh.uc.ChestOpened:
+               case Kh.uc.ChestClosed:
+                 Zh.i.OW("chestToggleFromServer", hh === Kh.uc.ChestOpened, !0);
```

#### 688. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7234-L7235` → after: `L7245-L7246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7245-L7246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7245-L7246) · [Before (L7234-L7235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7234-L7235)

```diff
-               case ck.xc.ChestRefreshed:
-                 Gk.k.Xd("chestRefreshedFromServer");
+               case Kh.uc.ChestRefreshed:
+                 Zh.i.OW("chestRefreshedFromServer");
```

#### 689. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7237-L7239` → after: `L7248-L7250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7248-L7250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7248-L7250) · [Before (L7237-L7239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7237-L7239)

```diff
-               case ck.xc.EnchantingTable:
-                 Gk.k.Xd("enchantingTable", {
-                   Ei: Xk,
+               case Kh.uc.EnchantingTable:
+                 Zh.i.OW("enchantingTable", {
+                   iZ: xh,
```

#### 690. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7243-L7244` → after: `L7254-L7255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7254-L7255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7254-L7255) · [Before (L7243-L7244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7243-L7244)

```diff
-               case ck.xc.HotbarRequest:
-                 Gk.k.Xd("setSelectedInventorySlotI", ek, !0);
+               case Kh.uc.HotbarRequest:
+                 Zh.i.OW("setSelectedInventorySlotI", bh, !0);
```

#### 691. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7246-L7247` → after: `L7257-L7258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7257-L7258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7257-L7258) · [Before (L7246-L7247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7246-L7247)

```diff
-               case ck.xc.Scrolled:
-                 Gk.k.Xd("ScrollInventorySlot", ek);
+               case Kh.uc.Scrolled:
+                 Zh.i.OW("ScrollInventorySlot", bh);
```

#### 692. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7249-L7250` → after: `L7260-L7261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7260-L7261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7260-L7261) · [Before (L7249-L7250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7249-L7250)

```diff
-               case ck.xc.NumberKey:
-                 Gk.k.Xd("numkeyPressed", ek + 1);
+               case Kh.uc.NumberKey:
+                 Zh.i.OW("numkeyPressed", bh + 1);
```

#### 693. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7252-L7253` → after: `L7263-L7264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7263-L7264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7263-L7264) · [Before (L7252-L7253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7252-L7253)

```diff
-               case ck.xc.DropRequested:
-                 Gk.k.Xd("DropInvenItem", 0 !== ek);
+               case Kh.uc.DropRequested:
+                 Zh.i.OW("DropInvenItem", 0 !== bh);
```

#### 694. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7256` → after: `L7267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7267) · [Before (L7256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7256)

```diff
-                 throw new xk.d(`InventoryEvent of no kind: what ${kk}`)
+                 throw new Xh.c(`InventoryEvent of no kind: what ${hh}`)
```

#### 695. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7265` → after: `L7276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7276) · [Before (L7265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7265)

```diff
-         this.Xd("shotPlayer", {
+         this.OW("shotPlayer", {
```

#### 696. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7273-L7274` → after: `L7284-L7285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7284-L7285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7284-L7285) · [Before (L7273-L7274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7273-L7274)

```diff
-         if (0 === (Ck & Pk.nc.Watched)) this.Xd("closeShopOnDamaged", null);
-         else if (!(0, hk.i)()) return;
+         if (0 === (Bh & fh.$b.Watched)) this.OW("closeShopOnDamaged", null);
+         else if (!(0, sh.k)()) return;
```

#### 697. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7276-L7277` → after: `L7287-L7288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7287-L7288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7287-L7288) · [Before (L7276-L7277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7276-L7277)

```diff
-           Gk.k.Xd("damagedByOtherPlayer", {
-             JT: null,
+           Zh.i.OW("damagedByOtherPlayer", {
+             OO: null,
```

#### 698. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7279` → after: `L7290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7290) · [Before (L7279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7279)

```diff
-             MT: kk
+             YO: hh
```

#### 699. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7285-L7286` → after: `L7296-L7297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7296-L7297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7296-L7297) · [Before (L7285-L7286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7285-L7286)

```diff
-           Gk.k.Xd("yourAttackHit", {
-             Oo: Xk,
+           Zh.i.OW("yourAttackHit", {
+             ck: xh,
```

#### 700. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7293` → after: `L7304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7304) · [Before (L7293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7293)

```diff
-         this.localPhysicsType = kk, this.Xd("PlayerPhysicsTypeUpdate", kk)
+         this.localPhysicsType = hh, this.OW("PlayerPhysicsTypeUpdate", hh)
```

#### 701. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7297` → after: `L7308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7308) · [Before (L7297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7297)

```diff
-           kk === Pk.te.UPDATE ? (0, Dk.e)(ek, {
+           hh === fh.Nd.UPDATE ? (0, qh.l)(bh, {
```

#### 702. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7302` → after: `L7313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7313) · [Before (L7302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7302)

```diff
-           }) : zk.e.remove(ek)
+           }) : Fh.d.remove(bh)
```

#### 703. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7309` → after: `L7320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7320) · [Before (L7309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7309)

```diff
-         this.Xd("showBottomMessage", {
+         this.OW("showBottomMessage", {
```

#### 704. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7316` → after: `L7327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7327) · [Before (L7316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7316)

```diff
-         this.Xd("showBottomMessage", FT)
+         this.OW("showBottomMessage", EO)
```

#### 705. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7320` → after: `L7331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7331) · [Before (L7320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7320)

```diff
-         !this.zoomUnshown || kk && this.zoomHeld || (this.zoomUnshown = !1, this.Xd("cameraZoomSet", this.zoom)), this.zoomHeld = kk
+         !this.zoomUnshown || hh && this.zoomHeld || (this.zoomUnshown = !1, this.OW("cameraZoomSet", this.zoom)), this.zoomHeld = hh
```

#### 706. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7325-L7329` → after: `L7336-L7340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7336-L7340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7336-L7340) · [Before (L7325-L7329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7325-L7329)

```diff
-             JT: ek,
-             PT: Ck
-           } = (0, hT.e)(DT.u, kk);
-           Gk.k.Xd("damagedByOtherPlayer", {
-             JT: ek,
+             OO: bh,
+             vO: Bh
+           } = (0, sO.e)(qO.s, hh);
+           Zh.i.OW("damagedByOtherPlayer", {
+             OO: bh,
```

#### 707. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7350` → after: `L7361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7361) · [Before (L7350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7350)

```diff
-                   mode: ck.ie.All,
+                   mode: Kh.je.All,
```

#### 708. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7354-L7355` → after: `L7365-L7366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7365-L7366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7365-L7366) · [Before (L7354-L7355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7354-L7355)

```diff
-               } return Xk ? Ck.size > ck.Hc ? {
-               mode: ck.ie.All,
+               } return xh ? Bh.size > Kh.Lc ? {
+               mode: Kh.je.All,
```

#### 709. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7358` → after: `L7369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7369) · [Before (L7358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7358)

```diff
-               mode: ck.ie.Filter,
+               mode: Kh.je.Filter,
```

#### 710. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7361` → after: `L7372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7372) · [Before (L7361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7361)

```diff
-               mode: ck.ie.Off,
+               mode: Kh.je.Off,
```

#### 711. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7367` → after: `L7378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7378) · [Before (L7367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7367)

```diff
-             mode: ck.ie.All,
+             mode: Kh.je.All,
```

#### 712. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7371` → after: `L7382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7382) · [Before (L7371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7371)

```diff
-         if (Ck.mode === ck.ie.Off && !this.vetoSet) return;
+         if (Bh.mode === Kh.je.Off && !this.vetoSet) return;
```

#### 713. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7373` → after: `L7384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7384) · [Before (L7373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7373)

```diff
-         (0, ck.$f)(ek, 0, Ck.mode, Ck.roots.length, Xk) ? this.vetoSet = Ck.mode !== ck.ie.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
+         (0, Kh.eg)(bh, 0, Bh.mode, Bh.roots.length, xh) ? this.vetoSet = Bh.mode !== Kh.je.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
```

#### 714. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7386` → after: `L7397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7397) · [Before (L7386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7386)

```diff
-           for (const Ck of kk) Ck.onPlayerAltAction && (ek |= 1 << ck.cc.AltAction), (Ck.onPlayerClick || Ck.onPlayerClickUp || Ck.onPlayerAttackEntity) && (ek |= 1 << ck.cc.Click), Ck.onPlayerChangeBlock && (ek |= 1 << ck.cc.ChangeBlock), Ck.onPlayerDropItem && (ek |= 1 << ck.cc … [truncated]
+           for (const Bh of hh) Bh.onPlayerAltAction && (bh |= 1 << Kh.dc.AltAction), (Bh.onPlayerClick || Bh.onPlayerClickUp || Bh.onPlayerAttackEntity) && (bh |= 1 << Kh.dc.Click), Bh.onPlayerChangeBlock && (bh |= 1 << Kh.dc.ChangeBlock), Bh.onPlayerDropItem && (bh |= 1 << Kh.dc … [truncated]
```

#### 715. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7389` → after: `L7400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7400) · [Before (L7389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7389)

```diff
-         (0 !== Ck || this.hooksSet) && ((0, ck.ig)(ek, 0, Ck) ? this.hooksSet = 0 !== Ck : this.onError(new Error("SetHooks didn't fit the command ring")))
+         (0 !== Bh || this.hooksSet) && ((0, Kh.pg)(bh, 0, Bh) ? this.hooksSet = 0 !== Bh : this.onError(new Error("SetHooks didn't fit the command ring")))
```

#### 716. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7398` → after: `L7409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7409) · [Before (L7398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7398)

```diff
-         ek !== this.promptWatchSent && kk && !this.stopped() && (0, ck.Ng)(kk, 0, Sw[ek]) && (this.promptWatchSent = ek)
+         bh !== this.promptWatchSent && hh && !this.stopped() && (0, Kh.Mg)(hh, 0, xv[bh]) && (this.promptWatchSent = bh)
```

#### 717. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7402` → after: `L7413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7413) · [Before (L7402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7402)

```diff
-         ek && kk !== this.writtenPublicLobby && ((0, ck.zg)(ek, 0, kk ? 1 : 0) ? this.writtenPublicLobby = kk : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
+         bh && hh !== this.writtenPublicLobby && ((0, Kh.Cg)(bh, 0, hh ? 1 : 0) ? this.writtenPublicLobby = hh : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
```

#### 718. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7406` → after: `L7417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7417) · [Before (L7406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7406)

```diff
-         ek && ((0, ck.pg)(ek, 0, null === kk ? 0 : 1, null === kk ? Cw : ew.encode(kk)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
+         bh && ((0, Kh.ug)(bh, 0, null === hh ? 0 : 1, null === hh ? bv : hv.encode(hh)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
```

#### 719. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7422` → after: `L7433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7433) · [Before (L7422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7422)

```diff
-           Gk.k.Xd(kk, ek)
+           Zh.i.OW(hh, bh)
```

#### 720. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7441` → after: `L7452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7452) · [Before (L7441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7441)

```diff
-         this.sessionLive = !1, this.localPhysicsType = bk.p.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
+         this.sessionLive = !1, this.localPhysicsType = Jh.r.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
```

#### 721. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7495` → after: `L7506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7506) · [Before (L7495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7495)

```diff
-       return kk === ck.Xc ? null : String(kk)
+       return hh === Kh.ad ? null : String(hh)
```

#### 722. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7499` → after: `L7510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7510) · [Before (L7499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7499)

```diff
-       kk.pd(Pk.je)
+       hh.pW(fh.Hd)
```

#### 723. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7528-L7531` → after: `L7539-L7542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7539-L7542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7539-L7542) · [Before (L7528-L7531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7528-L7531)

```diff
-     var Qw = Ck(14299),
-       Jw = Ck(39839),
-       Pw = Ck(14288),
-       xw = Ck(14282);
+     var Hv = Bh(14162),
+       tv = Bh(39497),
+       fv = Bh(14148),
+       Xv = Bh(14142);
```

#### 724. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7535` → after: `L7546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7546) · [Before (L7535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7535)

```diff
-           src: [...(0, Pw.q)(kk).src],
+           src: [...(0, fv.r)(hh).src],
```

#### 725. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7540` → after: `L7551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7551) · [Before (L7540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7540)

```diff
-       return ek.load = () => (ek._preload = !0, (0, xw.h)(kk), Ck()), ek
+       return bh.load = () => (bh._preload = !0, (0, Xv.e)(hh), Bh()), bh
```

#### 726. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7600` → after: `L7611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7611) · [Before (L7600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7600)

```diff
-     var lw = Ck(4191);
+     var Cv = Bh(4642);
```

#### 727. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7612` → after: `L7623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7623) · [Before (L7612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7612)

```diff
-         this.hidesHud !== kk && (this.hidesHud = kk, HX.b.set({
+         this.hidesHud !== hh && (this.hidesHud = hh, Gx.d.set({
```

#### 728. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7625` → after: `L7636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7636) · [Before (L7625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7625)

```diff
-       return fw ??= new pw(new lw.f(Zw)), fw
+       return Qv ??= new iv(new Cv.h(Lv)), Qv
```

#### 729. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7634` → after: `L7645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7645) · [Before (L7634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7634)

```diff
-       HX.b.get("scriptedCameraFacing") !== kk && HX.b.set({
+       Gx.d.get("scriptedCameraFacing") !== hh && Gx.d.set({
```

#### 730. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7638-L7643` → after: `L7649-L7654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7649-L7654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7649-L7654) · [Before (L7638-L7643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7638-L7643)

```diff
-     var rw = Ck(10682),
-       Mw = Ck(10602),
-       jw = Ck(44714),
-       Lw = Ck(45098),
-       zw = Ck(6931);
-     const hw = Object.entries(ck._b).reduce(((kk, ek) => {
+     var Jv = Bh(10422),
+       Sv = Bh(10324),
+       av = Bh(44450),
+       Nv = Bh(44839),
+       gv = Bh(6797);
+     const Fv = Object.entries(Kh.ac).reduce(((hh, bh) => {
```

#### 731. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7650` → after: `L7661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7661) · [Before (L7650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7650)

```diff
-       return 0 !== ((null !== (Ck = kk.itemFlags[ek]) && void 0 !== Ck ? Ck : 0) & ck.zc.Stackable)
+       return 0 !== ((null !== (Bh = hh.itemFlags[bh]) && void 0 !== Bh ? Bh : 0) & Kh.yc.Stackable)
```

#### 732. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7665` → after: `L7676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7676) · [Before (L7665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7665)

```diff
-           return Ck === ck.Bc ? void 0 : Ck
+           return Bh === Kh.Dc ? void 0 : Bh
```

#### 733. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7669` → after: `L7680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7680) · [Before (L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7669)

```diff
-           const Xk = null !== (Ck = kk.itemHarvests[ek]) && void 0 !== Ck ? Ck : 0;
+           const xh = null !== (Bh = hh.itemHarvests[bh]) && void 0 !== Bh ? Bh : 0;
```

#### 734. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7674-L7675` → after: `L7685-L7686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7685-L7686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7685-L7686) · [Before (L7674-L7675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7674-L7675)

```diff
-           const Sk = null !== (Ck = kk.itemLevels[ek]) && void 0 !== Ck ? Ck : ck.Bc;
-           return Sk !== ck.Bc ? Sk : null !== (Xk = (0, AT.harvestsNullLevelOf)(ek)) && void 0 !== Xk ? Xk : void 0
+           const Vh = null !== (Bh = hh.itemLevels[bh]) && void 0 !== Bh ? Bh : Kh.Dc;
+           return Vh !== Kh.Dc ? Vh : null !== (xh = (0, mO.harvestsNullLevelOf)(bh)) && void 0 !== xh ? xh : void 0
```

#### 735. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7696` → after: `L7707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7707) · [Before (L7696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7696)

```diff
-           if (void 0 === ek) throw new Error(`No item is named ${kk}, an item's root`);
+           if (void 0 === bh) throw new Error(`No item is named ${hh}, an item's root`);
```

#### 736. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7707-L7714` → after: `L7718-L7725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7718-L7725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7718-L7725) · [Before (L7707-L7714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7707-L7714)

```diff
-           blockFlags: Iw(Sk, ck.D.BYTES, ck.D.flags),
-           blockHarvestTypes: Iw(Sk, ck.D.BYTES, ck.D.harvestType),
-           blockHarvestLevels: Iw(Sk, ck.D.BYTES, ck.D.harvestLevel),
-           blockAttachedTops: tw(Sk, ck.D.BYTES, ck.D.attachedTop),
-           itemFlags: Iw(Tk, ck.Ac.BYTES, ck.Ac.flags),
-           itemHarvests: Iw(Tk, ck.Ac.BYTES, ck.Ac.harvests),
-           itemLevels: Iw(Tk, ck.Ac.BYTES, ck.Ac.level)
-         }, (0, zw.i)(Object.freeze(Xk)), (0, Lw.e)()
+           blockFlags: cv(Vh, Kh.v.BYTES, Kh.v.flags),
+           blockHarvestTypes: cv(Vh, Kh.v.BYTES, Kh.v.harvestType),
+           blockHarvestLevels: cv(Vh, Kh.v.BYTES, Kh.v.harvestLevel),
+           blockAttachedTops: Dv(Vh, Kh.v.BYTES, Kh.v.attachedTop),
+           itemFlags: cv(kh, Kh.Cc.BYTES, Kh.Cc.flags),
+           itemHarvests: cv(kh, Kh.Cc.BYTES, Kh.Cc.harvests),
+           itemLevels: cv(kh, Kh.Cc.BYTES, Kh.Cc.level)
+         }, (0, gv.f)(Object.freeze(xh)), (0, Nv.d)()
```

#### 737. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7717-L7719` → after: `L7728-L7730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7728-L7730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7728-L7730) · [Before (L7717-L7719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7717-L7719)

```diff
-         if ("number" === typeof kk) return void 0 === (0, zw.g)(kk) ? void 0 : kk;
-         const ek = (0, zw.d)(kk);
-         return void 0 === ek && Ew.test(kk) ? void 0 === (0, zw.g)(+kk) ? void 0 : +kk : ek
+         if ("number" === typeof hh) return void 0 === (0, gv.d)(hh) ? void 0 : hh;
+         const bh = (0, gv.b)(hh);
+         return void 0 === bh && qv.test(hh) ? void 0 === (0, gv.d)(+hh) ? void 0 : +hh : bh
```

#### 738. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7722` → after: `L7733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7733) · [Before (L7722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7722)

```diff
-         if (!kk || kk === rw.d) return rw.e;
+         if (!hh || hh === Jv.d) return Jv.g;
```

#### 739. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7724` → after: `L7735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7735) · [Before (L7724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7724)

```diff
-         if (void 0 === ek) throw new Error(`Item ${kk} not found in registry`);
+         if (void 0 === bh) throw new Error(`Item ${hh} not found in registry`);
```

#### 740. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7728` → after: `L7739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7739) · [Before (L7728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7728)

```diff
-         return 0 !== kk && void 0 !== (0, zw.g)(kk) ? this.metaOf(kk).rootId : kk
+         return 0 !== hh && void 0 !== (0, gv.d)(hh) ? this.metaOf(hh).rootId : hh
```

#### 741. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7731` → after: `L7742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7742) · [Before (L7731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7731)

```diff
-         return this.metas[kk] ??= (0, Mw.p)((0, zw.g)(kk), kk, this.rootIdOf, (0, AT.rootMetaDescOf)(kk))
+         return this.metas[hh] ??= (0, Sv.g)((0, gv.d)(hh), hh, this.rootIdOf, (0, mO.rootMetaDescOf)(hh))
```

#### 742. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7736` → after: `L7747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7747) · [Before (L7736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7736)

```diff
-         if (void 0 === ek) throw new Error(`Invalid block name. You sent ${kk}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
+         if (void 0 === bh) throw new Error(`Invalid block name. You sent ${hh}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
```

#### 743. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7742-L7743` → after: `L7753-L7754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7753-L7754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7753-L7754) · [Before (L7742-L7743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7742-L7743)

```diff
-         if (void 0 === ek) throw new Error(`Item ${kk} not found in registry`);
-         return (0, zw.g)(ek)
+         if (void 0 === bh) throw new Error(`Item ${hh} not found in registry`);
+         return (0, gv.d)(bh)
```

#### 744. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7751-L7752` → after: `L7762-L7763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7762-L7763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7762-L7763) · [Before (L7751-L7752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7751-L7752)

```diff
-             Xk = ek > 0 ? (0, zw.d)(kk.slice(0, ek)) : void 0;
-           Ck = void 0 !== Xk && this.isBlockId(Xk) && (0, AT.rootMetaDescOf)(Xk) === kk ? Xk : void 0
+             xh = bh > 0 ? (0, gv.b)(hh.slice(0, bh)) : void 0;
+           Bh = void 0 !== xh && this.isBlockId(xh) && (0, mO.rootMetaDescOf)(xh) === hh ? xh : void 0
```

#### 745. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7755` → after: `L7766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7766) · [Before (L7755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7755)

```diff
-         if (!ek) throw new Error(`Invalid block name. You sent ${kk}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
+         if (!bh) throw new Error(`Invalid block name. You sent ${hh}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
```

#### 746. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7762` → after: `L7773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7773) · [Before (L7762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7762)

```diff
-         return 0 !== kk && (0, zw.g)(kk) || rw.d
+         return 0 !== hh && (0, gv.d)(hh) || Jv.d
```

#### 747. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7770` → after: `L7781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7781) · [Before (L7770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7770)

```diff
-           name: (0, zw.g)(ek),
+           name: (0, gv.d)(bh),
```

#### 748. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7782` → after: `L7793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7793) · [Before (L7782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7782)

```diff
-             Xk = this.options.get((0, jw.f)(Ck, ek));
+             xh = this.options.get((0, av.e)(Bh, bh));
```

#### 749. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7796-L7797` → after: `L7807-L7808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7807-L7808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7807-L7808) · [Before (L7796-L7797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7796-L7797)

```diff
-           throw new Error(`ClientApi.${kk} is not available yet in the wasm client (${ek})`)
-         }(`getItemStat("${kk}")`, `a table of the stat: the wasm client answers ${Object.keys(sw).join(", ")}`), ek
+           throw new Error(`ClientApi.${hh} is not available yet in the wasm client (${bh})`)
+         }(`getItemStat("${hh}")`, `a table of the stat: the wasm client answers ${Object.keys(zv).join(", ")}`), bh
```

#### 750. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7802` → after: `L7813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7813) · [Before (L7802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7802)

```diff
-         return null !== Sk && void 0 !== Sk || "displayName" !== ek ? Sk : this.getItemName(kk)
+         return null !== Vh && void 0 !== Vh || "displayName" !== bh ? Vh : this.getItemName(hh)
```

#### 751. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7808` → after: `L7819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7819) · [Before (L7808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7808)

```diff
-         return this.getClientOption(`${kk}GunStats`)
+         return this.getClientOption(`${hh}GunStats`)
```

#### 752. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7815` → after: `L7826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7826) · [Before (L7815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7815)

```diff
-         return 0 !== ((null !== (ek = this.props.blockFlags[kk]) && void 0 !== ek ? ek : 0) & ck.z.Solid)
+         return 0 !== ((null !== (bh = this.props.blockFlags[hh]) && void 0 !== bh ? bh : 0) & Kh.t.Solid)
```

#### 753. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7822` → after: `L7833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7833) · [Before (L7822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7822)

```diff
-         return 0 !== ((null !== (ek = this.props.blockFlags[kk]) && void 0 !== ek ? ek : 0) & ck.z.Fluid)
+         return 0 !== ((null !== (bh = this.props.blockFlags[hh]) && void 0 !== bh ? bh : 0) & Kh.t.Fluid)
```

#### 754. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7826` → after: `L7837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7837) · [Before (L7826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7826)

```diff
-         return 0 !== ((null !== (ek = this.props.blockFlags[kk]) && void 0 !== ek ? ek : 0) & ck.z.PlaceOver)
+         return 0 !== ((null !== (bh = this.props.blockFlags[hh]) && void 0 !== bh ? bh : 0) & Kh.t.PlaceOver)
```

#### 755. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7830` → after: `L7841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7841) · [Before (L7830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7830)

```diff
-         return null !== (ek = this.props.blockAttachedTops[kk]) && void 0 !== ek ? ek : 0
+         return null !== (bh = this.props.blockAttachedTops[hh]) && void 0 !== bh ? bh : 0
```

#### 756. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7847-L7849` → after: `L7858-L7860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7858-L7860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7858-L7860) · [Before (L7847-L7849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7847-L7849)

```diff
-               for (let kk = 0; kk + ck._d.BYTES <= Tk; kk += ck._d.BYTES) ik.push(Object.freeze({
-                 item: ek.nameOfId(ck._d.item(wk, kk)),
-                 amt: ck._d.amount(wk, kk)
+               for (let hh = 0; hh + Kh.Wd.BYTES <= kh; hh += Kh.Wd.BYTES) vh.push(Object.freeze({
+                 item: bh.nameOfId(Kh.Wd.item(Oh, hh)),
+                 amt: Kh.Wd.amount(Oh, hh)
```

#### 757. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7869-L7878` → after: `L7880-L7889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7880-L7889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7880-L7889) · [Before (L7869-L7878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7869-L7878)

```diff
-     var mw = Ck(42551),
-       Ow = Ck(1635),
-       gw = Ck(40073),
-       Nw = Ck(10993),
-       Bw = Ck(10969),
-       Fw = Ck(42937),
-       ki = Ck(1218),
-       ei = Ck(6611),
-       Ci = Ck(43558),
-       Xi = Ck(54926);
+     var yv = Bh(42337),
+       Pv = Bh(1594),
+       rv = Bh(39730),
+       Uv = Bh(10701),
+       Av = Bh(10688),
+       Mv = Bh(42727),
+       Ev = Bh(1181),
+       uv = Bh(6479),
+       hZ = Bh(43273),
+       bZ = Bh(54799);
```

#### 758. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7886` → after: `L7897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7897) · [Before (L7886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7886)

```diff
-       return ek.byteLength < Pk.nd ? ek : ek.subarray(0, Pk.nd - 1)
+       return bh.byteLength < fh.Zc ? bh : bh.subarray(0, fh.Zc - 1)
```

#### 759. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7894` → after: `L7905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7905) · [Before (L7894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7894)

```diff
-         this.keyframesVersion = Si, this.reloadFrom = null !== (kk = null === (ek = this.view()) || void 0 === ek ? void 0 : ek.version) && void 0 !== kk ? kk : Si
+         this.keyframesVersion = BZ, this.reloadFrom = null !== (hh = null === (bh = this.view()) || void 0 === bh ? void 0 : bh.version) && void 0 !== hh ? hh : BZ
```

#### 760. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7897` → after: `L7908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7908) · [Before (L7897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7897)

```diff
-         const ek = 1 === this.deps.core.jkk(kk);
+         const bh = 1 === this.deps.core.dhh(hh);
```

#### 761. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7922` → after: `L7933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7933) · [Before (L7922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7922)

```diff
-         this.deps.replay.setCameraMode(Xi.b.indexOf(kk))
+         this.deps.replay.setCameraMode(bZ.c.indexOf(hh))
```

#### 762. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7926` → after: `L7937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7937) · [Before (L7926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7926)

```diff
-         const ek = ck.u.replayViewPtr(this.deps.apiView(), 0);
+         const bh = Kh.r.replayViewPtr(this.deps.apiView(), 0);
```

#### 763. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7928-L7929` → after: `L7939-L7940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7939-L7940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7939-L7940) · [Before (L7928-L7929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7928-L7929)

```diff
-         const Ck = new DataView(this.deps.buffer(), ek, ck.Qd.BYTES),
-           Xk = ck.Qd.version(Ck, 0),
+         const Bh = new DataView(this.deps.buffer(), bh, Kh.Rd.BYTES),
+           xh = Kh.Rd.version(Bh, 0),
```

#### 764. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7932` → after: `L7943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7943) · [Before (L7932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7932)

```diff
-         const Tk = ck.Qd.markIn(Ck, 0),
+         const kh = Kh.Rd.markIn(Bh, 0),
```

#### 765. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7935-L7940` → after: `L7946-L7951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7946-L7951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7946-L7951) · [Before (L7935-L7940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7935-L7940)

```diff
-             state: ck.Qd.state(Ck, 0),
-             cameraMode: null !== (kk = Xi.b[ck.Qd.cameraMode(Ck, 0)]) && void 0 !== kk ? kk : "recording",
-             pd: ck.Qd.pd(Ck, 0),
-             totalTicks: ck.Qd.totalTicks(Ck, 0),
-             speed: ck.Qd.speed(Ck, 0),
-             mark: Tk === ck.Pd ? null : {
+             state: Kh.Rd.state(Bh, 0),
+             cameraMode: null !== (hh = bZ.c[Kh.Rd.cameraMode(Bh, 0)]) && void 0 !== hh ? hh : "recording",
+             pW: Kh.Rd.pW(Bh, 0),
+             totalTicks: Kh.Rd.totalTicks(Bh, 0),
+             speed: Kh.Rd.speed(Bh, 0),
+             mark: kh === Kh.Nd ? null : {
```

#### 766. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7942` → after: `L7953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7953) · [Before (L7942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7942)

```diff
-               outTick: ck.Qd.markOut(Ck, 0)
+               outTick: Kh.Rd.markOut(Bh, 0)
```

#### 767. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7944` → after: `L7955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7955) · [Before (L7944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7944)

```diff
-             editVersion: ck.Qd.editVersion(Ck, 0)
+             editVersion: Kh.Rd.editVersion(Bh, 0)
```

#### 768. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7952` → after: `L7963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7963) · [Before (L7952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7952)

```diff
-         const ek = this.reloadFrom === Si && kk.state !== Pk.Rd.Cropping && kk.state !== Pk.Rd.None,
+         const bh = this.reloadFrom === BZ && hh.state !== fh.yd.Cropping && hh.state !== fh.yd.None,
```

#### 769. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7957` → after: `L7968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7968) · [Before (L7957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7957)

```diff
-         } = this.deps, Sk = Xk.Pkk(), Tk = Xk.YK(), wk = [];
+         } = this.deps, Vh = xh.ohh(), kh = xh.aH(), Oh = [];
```

#### 770. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7959` → after: `L7970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7970) · [Before (L7959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7959)

```diff
-           const kk = new DataView(this.deps.buffer(), Tk, Sk * Pk.ad);
+           const hh = new DataView(this.deps.buffer(), kh, Vh * fh.Nc);
```

#### 771. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7961` → after: `L7972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7972) · [Before (L7961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7961)

```diff
-             const Ck = ek * Pk.ad,
+             const Bh = bh * fh.Nc,
```

#### 772. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7964-L7967` → after: `L7975-L7978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7975-L7978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7975-L7978) · [Before (L7964-L7967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7964-L7967)

```diff
-               pd: kk.getUint32(Ck + Pk.jd, !0),
-               position: [Xk(Pk.gd), Xk(Pk.gd + 8), Xk(Pk.gd + 16)],
-               direction: [Xk(Pk.cd), Xk(Pk.cd + 8), Xk(Pk.cd + 16)],
-               easing: [Xk(Pk.dd), Xk(Pk.dd + 8), Xk(Pk.dd + 16), Xk(Pk.dd + 24)]
+               pW: hh.getUint32(Bh + fh.Xc, !0),
+               position: [xh(fh.Vc), xh(fh.Vc + 8), xh(fh.Vc + 16)],
+               direction: [xh(fh.Qc), xh(fh.Qc + 8), xh(fh.Qc + 16)],
+               easing: [xh(fh.Rc), xh(fh.Rc + 8), xh(fh.Rc + 16), xh(fh.Rc + 24)]
```

#### 773. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7975` → after: `L7986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7986) · [Before (L7975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7975)

```diff
-           ek = [ck.u.eye(kk, 0, 0), ck.u.eye(kk, 0, 1), ck.u.eye(kk, 0, 2)];
+           bh = [Kh.r.eye(hh, 0, 0), Kh.r.eye(hh, 0, 1), Kh.r.eye(hh, 0, 2)];
```

#### 774. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7979` → after: `L7990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7990) · [Before (L7979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7979)

```diff
-         }(ck.u.heading(kk, 0), ck.u.pitch(kk, 0)))
+         }(Kh.r.heading(hh, 0), Kh.r.pitch(hh, 0)))
```

#### 775. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7982` → after: `L7993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R7993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L7993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7993) · [Before (L7982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7982)

```diff
-         return this.deps.replay.setKeyframe(kk.pd, Float64Array.from([...kk.position, ...kk.direction, ...kk.easing]))
+         return this.deps.replay.setKeyframe(hh.pW, Float64Array.from([...hh.position, ...hh.direction, ...hh.easing]))
```

#### 776. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7992` → after: `L8003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8003) · [Before (L7992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L7992)

```diff
-         return this.deps.replay.setMark(null !== (ek = null === kk || void 0 === kk ? void 0 : kk.inTick) && void 0 !== ek ? ek : -1, null !== (Ck = null === kk || void 0 === kk ? void 0 : kk.outTick) && void 0 !== Ck ? Ck : -1)
+         return this.deps.replay.setMark(null !== (bh = null === hh || void 0 === hh ? void 0 : hh.inTick) && void 0 !== bh ? bh : -1, null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.outTick) && void 0 !== Bh ? Bh : -1)
```

#### 777. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8009` → after: `L8020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8020) · [Before (L8009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8009)

```diff
-         return null !== Ck && (0, ck.Mf)(Ck, 0, kk, null === ek ? oi : Ti.encode(ek))
+         return null !== Bh && (0, Kh.Of)(Bh, 0, hh, null === bh ? xZ : VZ.encode(bh))
```

#### 778. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8018` → after: `L8029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8029) · [Before (L8018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8018)

```diff
-         return null !== Sk && (0, ck.Of)(Sk, 0, kk, ek, Math.max(0, Ck), Ti.encode(Xk))
+         return null !== Vh && (0, Kh.Sf)(Vh, 0, hh, bh, Math.max(0, Bh), VZ.encode(xh))
```

#### 779. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8026` → after: `L8037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8037) · [Before (L8026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8026)

```diff
-                 return kk + VT.lc + (null !== (Ck = null === ek || void 0 === ek ? void 0 : ek.byteLength) && void 0 !== Ck ? Ck : 0)
+                 return hh + RO.Rb + (null !== (Bh = null === bh || void 0 === bh ? void 0 : bh.byteLength) && void 0 !== Bh ? Bh : 0)
```

#### 780. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8033` → after: `L8044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8044) · [Before (L8033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8033)

```diff
-               Xk.setUint16(Sk, null !== (Tk = null === wk || void 0 === wk ? void 0 : wk.byteLength) && void 0 !== Tk ? Tk : Pk.nd, !0), Sk += VT.lc, null !== wk && (Ck.set(wk, Sk), Sk += wk.byteLength)
+               xh.setUint16(Vh, null !== (kh = null === Oh || void 0 === Oh ? void 0 : Oh.byteLength) && void 0 !== kh ? kh : fh.Zc, !0), Vh += RO.Rb, null !== Oh && (Bh.set(Oh, Vh), Vh += Oh.byteLength)
```

#### 781. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8037` → after: `L8048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8048) · [Before (L8037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8037)

```diff
-         return null !== Tk && (0, ck.Kf)(Tk, 0, null !== (Xk = kk.id) && void 0 !== Xk ? Xk : ck.$c, null !== (Sk = ek.id) && void 0 !== Sk ? Sk : ck.$c, wk)
+         return null !== kh && (0, Kh.Lf)(kh, 0, null !== (xh = hh.id) && void 0 !== xh ? xh : Kh.dd, null !== (Vh = bh.id) && void 0 !== Vh ? Vh : Kh.dd, Oh)
```

#### 782. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8048` → after: `L8059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8059) · [Before (L8048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8048)

```diff
-         this.deps.core.ukk()
+         this.deps.core.vhh()
```

#### 783. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8061` → after: `L8072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8072) · [Before (L8061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8061)

```diff
-         this.deps = kk, this.state = cT.e, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (ek = kk.now) && void 0 !== ek ? ek : () => performance.now()
+         this.deps = hh, this.state = KO.e, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (bh = hh.now) && void 0 !== bh ? bh : () => performance.now()
```

#### 784. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8072` → after: `L8083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8083) · [Before (L8072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8072)

```diff
-         this.live && (this.viewerShown(!0 === (null === (ek = (Ck = this.deps).viewerOpen) || void 0 === ek ? void 0 : ek.call(Ck))), this.deps.client.recorderSession(kk, (0, Xi.d)()))
+         this.live && (this.viewerShown(!0 === (null === (bh = (Bh = this.deps).viewerOpen) || void 0 === bh ? void 0 : bh.call(Bh))), this.deps.client.recorderSession(hh, (0, bZ.f)()))
```

#### 785. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8079` → after: `L8090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8090) · [Before (L8079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8079)

```diff
-         this.live && (this.state.recording || !0 !== (null === (kk = (ek = this.deps).viewerOpen) || void 0 === kk ? void 0 : kk.call(ek))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(Pk.zd.ToggleRecording)) : this. … [truncated]
+         this.live && (this.state.recording || !0 !== (null === (hh = (bh = this.deps).viewerOpen) || void 0 === hh ? void 0 : hh.call(bh))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(fh.gd.ToggleRecording)) : this. … [truncated]
```

#### 786. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8082` → after: `L8093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8093) · [Before (L8082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8082)

```diff
-         this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(Pk.zd.SaveClip) : this.deps.notify(Bw.d.appCantSave) : this.deps.notify(Bw.d.clippingNotOn)
+         this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(fh.gd.SaveClip) : this.deps.notify(Av.d.appCantSave) : this.deps.notify(Av.d.clippingNotOn)
```

#### 787. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8085` → after: `L8096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8096) · [Before (L8085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8085)

```diff
-         this.live && this.deps.client.recorderControl(kk ? Pk.zd.ViewerOpened : Pk.zd.ViewerClosed)
+         this.live && this.deps.client.recorderControl(hh ? fh.gd.ViewerOpened : fh.gd.ViewerClosed)
```

#### 788. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8111` → after: `L8122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8122) · [Before (L8111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8111)

```diff
-         this.deps.client.recorderOption(kk, void 0 === ek || null === ek ? null : null !== (Ck = JSON.stringify(ek)) && void 0 !== Ck ? Ck : null)
+         this.deps.client.recorderOption(hh, void 0 === bh || null === bh ? null : null !== (Bh = JSON.stringify(bh)) && void 0 !== Bh ? Bh : null)
```

#### 789. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8142` → after: `L8153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8153) · [Before (L8142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8142)

```diff
-           case Pk.xd.RecordingStarted:
+           case fh.fd.RecordingStarted:
```

#### 790. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8149-L8150` → after: `L8160-L8161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8160-L8161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8160-L8161) · [Before (L8149-L8150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8149-L8150)

```diff
-           case Pk.xd.RecordingStopped:
-             this.stopRecording(), this.deps.canDownload() && Xk(Sk.recordingStopped), this.saveState(Pk.Id.Recording, "saving");
+           case fh.fd.RecordingStopped:
+             this.stopRecording(), this.deps.canDownload() && xh(Vh.recordingStopped), this.saveState(fh.sd.Recording, "saving");
```

#### 791. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8152` → after: `L8163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8163) · [Before (L8152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8152)

```diff
-           case Pk.xd.RecordingDiscarded:
+           case fh.fd.RecordingDiscarded:
```

#### 792. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8155` → after: `L8166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8166) · [Before (L8155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8155)

```diff
-           case Pk.xd.RecordingTurnedOff:
+           case fh.fd.RecordingTurnedOff:
```

#### 793. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8158` → after: `L8169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8169) · [Before (L8158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8158)

```diff
-           case Pk.xd.LimitReached:
+           case fh.fd.LimitReached:
```

#### 794. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8161-L8162` → after: `L8172-L8173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8172-L8173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8172-L8173) · [Before (L8161-L8162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8161-L8162)

```diff
-           case Pk.xd.ClipSaved:
-             this.saveState(Pk.Id.Clip, "saving");
+           case fh.fd.ClipSaved:
+             this.saveState(fh.sd.Clip, "saving");
```

#### 795. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8164` → after: `L8175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8175) · [Before (L8164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8164)

```diff
-           case Pk.xd.ClipEmpty:
+           case fh.fd.ClipEmpty:
```

#### 796. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8167` → after: `L8178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8178) · [Before (L8167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8167)

```diff
-           case Pk.xd.ClippingNotOn:
+           case fh.fd.ClippingNotOn:
```

#### 797. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8170` → after: `L8181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8181) · [Before (L8170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8170)

```diff
-           case Pk.xd.Disallowed:
+           case fh.fd.Disallowed:
```

#### 798. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8173` → after: `L8184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8184) · [Before (L8173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8173)

```diff
-           case Pk.xd.ClippingOn:
+           case fh.fd.ClippingOn:
```

#### 799. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8180` → after: `L8191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8191) · [Before (L8180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8180)

```diff
-           case Pk.xd.ClippingOff:
+           case fh.fd.ClippingOff:
```

#### 800. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8187` → after: `L8198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8198) · [Before (L8187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8187)

```diff
-           case Pk.xd.ClipSettingsChanged:
+           case fh.fd.ClipSettingsChanged:
```

#### 801. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8193` → after: `L8204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8204) · [Before (L8193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8193)

```diff
-           case Pk.xd.SaveBusy:
+           case fh.fd.SaveBusy:
```

#### 802. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8196` → after: `L8207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8207) · [Before (L8196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8196)

```diff
-           case Pk.xd.CloseViewerFirst:
+           case fh.fd.CloseViewerFirst:
```

#### 803. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8202` → after: `L8213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8213) · [Before (L8202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8202)

```diff
-         this.deps.download(ek), this.saveState(kk, "done"), this.deps.notify(kk === Pk.Id.Clip ? Bw.d.clipSaved : Bw.d.recordingSaved)
+         this.deps.download(bh), this.saveState(hh, "done"), this.deps.notify(hh === fh.sd.Clip ? Av.d.clipSaved : Av.d.recordingSaved)
```

#### 804. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8205` → after: `L8216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8216) · [Before (L8205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8205)

```diff
-         this.saveState(kk, "failed"), this.deps.notify(kk === Pk.Id.Clip ? Bw.d.clipFailed : Bw.d.recordingFailed)
+         this.saveState(hh, "failed"), this.deps.notify(hh === fh.sd.Clip ? Av.d.clipFailed : Av.d.recordingFailed)
```

#### 805. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8230` → after: `L8241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8241) · [Before (L8230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8230)

```diff
-         if (ek + VT.lc > Ck) return null;
+         if (bh + RO.Rb > Bh) return null;
```

#### 806. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8232` → after: `L8243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8243) · [Before (L8232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8232)

```diff
-         if (ek += VT.lc, Xk !== Pk.nd) {
+         if (bh += RO.Rb, xh !== fh.Zc) {
```

#### 807. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8237` → after: `L8248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8248) · [Before (L8237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8237)

```diff
-       return ek === Ck ? Sk : null
+       return bh === Bh ? Vh : null
```

#### 808. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8254` → after: `L8265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8265) · [Before (L8254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8254)

```diff
-               case Pk.Md.Cleared:
+               case fh.wd.Cleared:
```

#### 809. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8256` → after: `L8267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8267) · [Before (L8256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8256)

```diff
-               case Pk.Md.Text:
+               case fh.wd.Text:
```

#### 810. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8258` → after: `L8269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8269) · [Before (L8258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8258)

```diff
-               case Pk.Md.Int:
+               case fh.wd.Int:
```

#### 811. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8260` → after: `L8271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8271) · [Before (L8260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8260)

```diff
-               case Pk.Md.Double:
+               case fh.wd.Double:
```

#### 812. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8275` → after: `L8286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8286) · [Before (L8275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8275)

```diff
-               case Pk.Nd.FlyingText: {
+               case fh.xd.FlyingText: {
```

#### 813. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8279-L8280` → after: `L8290-L8291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8290-L8291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8290-L8291) · [Before (L8279-L8280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8279-L8280)

```diff
-                   wX: Ck,
-                   TX: Xk,
+                   kx: Bh,
+                   Vx: xh,
```

#### 814. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8285` → after: `L8296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8296) · [Before (L8285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8285)

```diff
-               case Pk.Nd.PlayerKilled: {
+               case fh.xd.PlayerKilled: {
```

#### 815. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8295` → after: `L8306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8306) · [Before (L8295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8295)

```diff
-               case Pk.Nd.Killfeed: {
+               case fh.xd.Killfeed: {
```

#### 816. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8337` → after: `L8348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8348) · [Before (L8337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8337)

```diff
-       return (kk, ek, Tk, wk) => !(kk < Pk.sb.ReplayFailed || kk > Pk.sb.RecorderEvent) && (Ck = ek, Xk = !0, (0, ck.ne)(kk, ek, Tk, wk, Sk) && Xk)
+       return (hh, bh, kh, Oh) => !(hh < fh.lb.ReplayFailed || hh > fh.lb.RecorderEvent) && (Bh = bh, xh = !0, (0, Kh.ne)(hh, bh, kh, Oh, Vh) && xh)
```

#### 817. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8353` → after: `L8364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8364) · [Before (L8353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8353)

```diff
-               if (Sk + Pk.pb > Ck.byteLength) throw new Error(`the recorder module's events end mid-head at ${Sk}`);
+               if (Vh + fh.jb > Bh.byteLength) throw new Error(`the recorder module's events end mid-head at ${Vh}`);
```

#### 818. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8357-L8359` → after: `L8368-L8370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8368-L8370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8368-L8370) · [Before (L8357-L8359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8357-L8359)

```diff
-                 ik = Sk + Pk.pb;
-               if (ik + wk > Ck.byteLength || !ek(Tk, Xk, ik, wk)) throw new Error(`the recorder module wrote a malformed event ${Tk} (${wk} bytes) at ${Sk}`);
-               Sk = ik + (0, Pk.ff)(wk)
+                 vh = Vh + fh.jb;
+               if (vh + Oh > Bh.byteLength || !bh(kh, xh, vh, Oh)) throw new Error(`the recorder module wrote a malformed event ${kh} (${Oh} bytes) at ${Vh}`);
+               Vh = vh + (0, fh.Ce)(Oh)
```

#### 819. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8377` → after: `L8388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8388) · [Before (L8377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8377)

```diff
-         const Ck = null !== (ek = this.parts.get(kk.save)) && void 0 !== ek ? ek : [];
+         const Bh = null !== (bh = this.parts.get(hh.save)) && void 0 !== bh ? bh : [];
```

#### 820. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8401` → after: `L8412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8412) · [Before (L8401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8401)

```diff
-       return Ck.e(86).then((() => Ck(66100)))
+       return Bh.e(86).then((() => Bh(65954)))
```

#### 821. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8422` → after: `L8433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8433) · [Before (L8422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8422)

```diff
-           canDownload: null !== (ek = kk.canDownload) && void 0 !== ek ? ek : () => !0,
+           canDownload: null !== (bh = hh.canDownload) && void 0 !== bh ? bh : () => !0,
```

#### 822. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8428` → after: `L8439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8439) · [Before (L8428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8428)

```diff
-             ek === Pk.Id.Edited ? null === (Xk = this.viewer) || void 0 === Xk || Xk.saveDone(Ck) : this.recorder.fileReady(ek, Ck)
+             bh === fh.sd.Edited ? null === (xh = this.viewer) || void 0 === xh || xh.saveDone(Bh) : this.recorder.fileReady(bh, Bh)
```

#### 823. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8460` → after: `L8471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8471) · [Before (L8460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8460)

```diff
-               case Pk.xd.FileDiscarded:
+               case fh.fd.FileDiscarded:
```

#### 824. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8463` → after: `L8474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8474) · [Before (L8463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8463)

```diff
-               case Pk.xd.SaveFailed:
+               case fh.fd.SaveFailed:
```

#### 825. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8466` → after: `L8477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8477) · [Before (L8466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8466)

```diff
-               case Pk.xd.SaveBusy:
+               case fh.fd.SaveBusy:
```

#### 826. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8489` → after: `L8500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8500) · [Before (L8489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8489)

```diff
-         return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (kk = this.deps.loadViewer) && void 0 !== kk ? kk : Ji)().catch((kk => {
+         return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (hh = this.deps.loadViewer) && void 0 !== hh ? hh : HZ)().catch((hh => {
```

#### 827. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8507` → after: `L8518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8518) · [Before (L8507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8507)

```diff
-           kk > 0 && this.recorder.pd()
+           hh > 0 && this.recorder.pW()
```

#### 828. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8519` → after: `L8530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8530) · [Before (L8519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8519)

```diff
-         kk === Pk.Id.Edited ? null === (ek = this.viewer) || void 0 === ek || ek.saveFailed(!1) : this.recorder.failed(kk)
+         hh === fh.sd.Edited ? null === (bh = this.viewer) || void 0 === bh || bh.saveFailed(!1) : this.recorder.failed(hh)
```

#### 829. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8522-L8525` → after: `L8533-L8536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8533-L8536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8533-L8536) · [Before (L8522-L8525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8522-L8525)

```diff
-     var xi = Ck(44664),
-       ci = Ck(44683),
-       Ai = Ck(8620),
-       yi = Ck(44917);
+     var fZ = Bh(44414),
+       XZ = Bh(44431),
+       KZ = Bh(8399),
+       mZ = Bh(44657);
```

#### 830. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8532` → after: `L8543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8543) · [Before (L8532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8532)

```diff
-         const Ck = (0, fC.n)(0, performance.now()),
+         const Bh = (0, LB.o)(0, performance.now()),
```

#### 831. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8534-L8535` → after: `L8545-L8546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8545-L8546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8545-L8546) · [Before (L8534-L8535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8534-L8535)

```diff
-         (0, yi.e)((() => {
-           (0, fC.q)(Pk.Wb.MouseDown, 0, 0, 0, Ck), (0, fC.q)(Pk.Wb.MouseMove, 0, kk * Xk, ek * Xk, 0), (0, fC.q)(Pk.Wb.MouseUp, 0, 0, 0, Ck)
+         (0, mZ.i)((() => {
+           (0, LB.w)(fh.Kb.MouseDown, 0, 0, 0, Bh), (0, LB.w)(fh.Kb.MouseMove, 0, hh * xh, bh * xh, 0), (0, LB.w)(fh.Kb.MouseUp, 0, 0, 0, Bh)
```

#### 832. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8540` → after: `L8551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8551) · [Before (L8540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8540)

```diff
-         this.analogue[0] = null !== (ek = null === kk || void 0 === kk ? void 0 : kk.x) && void 0 !== ek ? ek : 0, this.analogue[1] = null !== (Ck = null === kk || void 0 === kk ? void 0 : kk.y) && void 0 !== Ck ? Ck : 0, this.send()
+         this.analogue[0] = null !== (bh = null === hh || void 0 === hh ? void 0 : hh.x) && void 0 !== bh ? bh : 0, this.analogue[1] = null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.y) && void 0 !== Bh ? Bh : 0, this.send()
```

#### 833. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8543-L8544` → after: `L8554-L8555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8554-L8555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8554-L8555) · [Before (L8543-L8544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8543-L8544)

```diff
-         const Ck = "freeCamUp" === kk ? ck.Vb.Up : ck.Vb.Down;
-         this.keys = ek ? this.keys | Ck : this.keys & ~Ck, this.send()
+         const Bh = "freeCamUp" === hh ? Kh.Sb.Up : Kh.Sb.Down;
+         this.keys = bh ? this.keys | Bh : this.keys & ~Bh, this.send()
```

#### 834. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8551` → after: `L8562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8562) · [Before (L8551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8551)

```diff
-         this.unsent = null !== kk && !(0, ck.Ge)(kk, 0, this.analogue, this.keys)
+         this.unsent = null !== hh && !(0, Kh.Je)(hh, 0, this.analogue, this.keys)
```

#### 835. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8554-L8560` → after: `L8565-L8571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8565-L8571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8565-L8571) · [Before (L8554-L8560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8554-L8560)

```diff
-     var Ri = Ck(7202),
-       li = Ck(1165),
-       ni = Ck(116),
-       fi = Ck(13933),
-       Zi = Ck(40029),
-       ai = Ck(13844),
-       qi = Ck(6506);
+     var lZ = Bh(7045),
+       CZ = Bh(1109),
+       iZ = Bh(87),
+       YZ = Bh(13758),
+       QZ = Bh(39663),
+       LZ = Bh(13664),
+       pZ = Bh(6360);
```

#### 836. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8563-L8564` → after: `L8574-L8575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8574-L8575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8574-L8575) · [Before (L8563-L8564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8563-L8564)

```diff
-       const kk = HX.b.get("clientEscMenuOptions"),
-         ek = (0, li.u)(kk);
+       const hh = Gx.d.get("clientEscMenuOptions"),
+         bh = (0, CZ.v)(hh);
```

#### 837. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8566` → after: `L8577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8577) · [Before (L8566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8566)

```diff
-         mouse: (0, ni.isMobile)() ? ek : kk.mouseSensitivity,
+         mouse: (0, iZ.isMobile)() ? bh : hh.mouseSensitivity,
```

#### 838. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8568` → after: `L8579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8579) · [Before (L8568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8568)

```diff
-         fovPercent: (0, li.l)(kk)
+         fovPercent: (0, CZ.n)(hh)
```

#### 839. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8573` → after: `L8584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8584) · [Before (L8573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8573)

```diff
-       const kk = (0, fi.d)(),
+       const hh = (0, YZ.b)(),
```

#### 840. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8575` → after: `L8586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8586) · [Before (L8575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8575)

```diff
-       return ek > 0 ? kk / ek : 1
+       return bh > 0 ? hh / bh : 1
```

#### 841. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8580` → after: `L8591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8591) · [Before (L8580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8580)

```diff
-         kk.setSoundPrefs(HX.b.get("soundVolume"), HX.b.get("soundOnFromAd"))
+         hh.setSoundPrefs(Gx.d.get("soundVolume"), Gx.d.get("soundOnFromAd"))
```

#### 842. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8589` → after: `L8600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8600) · [Before (L8589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8589)

```diff
-         } = HX.b.get("clientEscMenuOptions"), wk = {
+         } = Gx.d.get("clientEscMenuOptions"), Oh = {
```

#### 843. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8594` → after: `L8605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8605) · [Before (L8594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8594)

```diff
-           cellLight: (0, Ri.m)("cellLight") ? (0, Ri.m)("cellLightUnlit") ? "all" : "lit" : "off"
+           cellLight: (0, lZ.k)("cellLight") ? (0, lZ.k)("cellLightUnlit") ? "all" : "lit" : "off"
```

#### 844. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8596` → after: `L8607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8607) · [Before (L8596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8596)

```diff
-         Ck && (0, Pk.Ue)(Ck) === (0, Pk.Ue)(wk) && Ck.fogChunks === Sk || (Ck = wk, kk.setEnvPrefs(Ck))
+         Bh && (0, fh.re)(Bh) === (0, fh.re)(Oh) && Bh.fogChunks === Vh || (Bh = Oh, hh.setEnvPrefs(Bh))
```

#### 845. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8601` → after: `L8612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8612) · [Before (L8601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8601)

```diff
-           const kk = HX.b.get("clientEscMenuOptions");
+           const hh = Gx.d.get("clientEscMenuOptions");
```

#### 846. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8603` → after: `L8614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8614) · [Before (L8603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8603)

```diff
-             nametagsHidden: HX.b.get("areNametagsHidden"),
+             nametagsHidden: Gx.d.get("areNametagsHidden"),
```

#### 847. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8616` → after: `L8627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8627) · [Before (L8616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8616)

```diff
-         (0, wk.cd)(Sk, ek) || (Sk = ek, kk.setUiPrefs(ek))
+         (0, Oh.Wc)(Vh, bh) || (Vh = bh, hh.setUiPrefs(bh))
```

#### 848. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8621` → after: `L8632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8632) · [Before (L8621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8621)

```diff
-         (0, wk.cd)(ik, ek) || (ik = ek, kk.setLookPrefs(ek))
+         (0, Oh.Wc)(vh, bh) || (vh = bh, hh.setLookPrefs(bh))
```

#### 849. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8624` → after: `L8635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8635) · [Before (L8624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8624)

```diff
-       const Yk = [(0, Gk.l)("appManagerUpdated|soundVolume", ek), (0, Gk.l)("appManagerUpdated|soundOnFromAd", ek), (0, Gk.l)("appManagerUpdated|clientEscMenuOptions", (() => {
+       const nh = [(0, Zh.m)("appManagerUpdated|soundVolume", bh), (0, Zh.m)("appManagerUpdated|soundOnFromAd", bh), (0, Zh.m)("appManagerUpdated|clientEscMenuOptions", (() => {
```

#### 850. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8626` → after: `L8637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8637) · [Before (L8626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8626)

```diff
-       })), (0, Gk.l)(ai.d, Tk), (0, Gk.l)("appManagerUpdated|enabledDebugFeatures", Xk), (0, Gk.l)("appManagerUpdated|areNametagsHidden", Tk), (0, Gk.l)("appManagerUpdated|showDistantNametags", Tk), (0, li.y)(Vk)];
+       })), (0, Zh.m)(LZ.b, kh), (0, Zh.m)("appManagerUpdated|enabledDebugFeatures", xh), (0, Zh.m)("appManagerUpdated|areNametagsHidden", kh), (0, Zh.m)("appManagerUpdated|showDistantNametags", kh), (0, CZ.y)(Rh)];
```

#### 851. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8631-L8636` → after: `L8642-L8647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8642-L8647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8642-L8647) · [Before (L8631-L8636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8631-L8636)

```diff
-     var ji = Ck(44880),
-       Li = Ck(44883);
-     var zi = (0, Li.b)("lend"),
-       Di = (0, Li.b)("starting"),
-       Ei = (0, Li.b)("generation"),
-       si = (0, Li.b)("end");
+     var SZ = Bh(44623),
+       aZ = Bh(44625);
+     var NZ = (0, aZ.e)("lend"),
+       gZ = (0, aZ.e)("starting"),
+       FZ = (0, aZ.e)("generation"),
+       sZ = (0, aZ.e)("end");
```

#### 852. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8653` → after: `L8664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8664) · [Before (L8653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8653)

```diff
-         return null !== (0, ji.d)(this, zi)[zi] || (0, ji.d)(this, Di)[Di]
+         return null !== (0, SZ.e)(this, NZ)[NZ] || (0, SZ.e)(this, gZ)[gZ]
```

#### 853. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8657-L8658` → after: `L8668-L8669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8668-L8669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8668-L8669) · [Before (L8657-L8658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8657-L8658)

```diff
-         const ek = (0, ji.d)(this, Ei)[Ei];
-         (0, ji.d)(this, Di)[Di] = !0;
+         const bh = (0, SZ.e)(this, FZ)[FZ];
+         (0, SZ.e)(this, gZ)[gZ] = !0;
```

#### 854. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8662` → after: `L8673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8673) · [Before (L8662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8662)

```diff
-           (0, ji.d)(this, Di)[Di] = !1
+           (0, SZ.e)(this, gZ)[gZ] = !1
```

#### 855. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8664` → after: `L8675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8675) · [Before (L8664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8664)

```diff
-         if (ek !== (0, ji.d)(this, Ei)[Ei]) return "refused";
+         if (bh !== (0, SZ.e)(this, FZ)[FZ]) return "refused";
```

#### 856. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8673-L8674` → after: `L8684-L8685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8684-L8685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8684-L8685) · [Before (L8673-L8674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8673-L8674)

```diff
-           0 !== ik ? (new Uint8Array(ek.buffer, ik, wk.length).set(wk), kk.tek(Ck.headLen, Xk, Sk) && (Tk = "sealing")) : Tk = "tooLarge"
-         }), !0), "sealing" !== Tk ? (Ck.end(), Tk) : ((0, ji.d)(this, zi)[zi] = Ck, "sealing")
+           0 !== vh ? (new Uint8Array(bh.buffer, vh, Oh.length).set(Oh), hh.Sbh(Bh.headLen, xh, Vh) && (kh = "sealing")) : kh = "tooLarge"
+         }), !0), "sealing" !== kh ? (Bh.end(), kh) : ((0, SZ.e)(this, NZ)[NZ] = Bh, "sealing")
```

#### 857. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8677` → after: `L8688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8688) · [Before (L8677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8677)

```diff
-         const kk = (0, ji.d)(this, zi)[zi];
+         const hh = (0, SZ.e)(this, NZ)[NZ];
```

#### 858. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8682-L8684` → after: `L8693-L8695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8693-L8695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8693-L8695) · [Before (L8682-L8684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8682-L8684)

```diff
-             ek = kk.Wek(), ek > 0 && (Ck = kk.Hek())
-           }))) return (0, ji.d)(this, si)[si](kk, "stopped");
-         if (ek < 0) return (0, ji.d)(this, si)[si](kk, "read");
+             bh = hh.abh(), bh > 0 && (Bh = hh.Nbh())
+           }))) return (0, SZ.e)(this, sZ)[sZ](hh, "stopped");
+         if (bh < 0) return (0, SZ.e)(this, sZ)[sZ](hh, "read");
```

#### 859. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8694` → after: `L8705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8705) · [Before (L8694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8694)

```diff
-           kk.vek()
+           hh.gbh()
```

#### 860. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8696` → after: `L8707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8707) · [Before (L8696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8696)

```diff
-         const wk = (0, ji.d)(this, si)[si](kk, Tk ? "givenUp" : "stopped");
+         const Oh = (0, SZ.e)(this, sZ)[sZ](hh, kh ? "givenUp" : "stopped");
```

#### 861. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8700-L8701` → after: `L8711-L8712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8711-L8712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8711-L8712) · [Before (L8700-L8701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8700-L8701)

```diff
-         (0, ji.d)(this, Ei)[Ei]++;
-         const kk = (0, ji.d)(this, zi)[zi];
+         (0, SZ.e)(this, FZ)[FZ]++;
+         const hh = (0, SZ.e)(this, NZ)[NZ];
```

#### 862. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8703-L8704` → after: `L8714-L8715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8714-L8715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8714-L8715) · [Before (L8703-L8704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8703-L8704)

```diff
-           kk.vek()
-         })), (0, ji.d)(this, si)[si](kk, "stopped"))
+           hh.gbh()
+         })), (0, SZ.e)(this, sZ)[sZ](hh, "stopped"))
```

#### 863. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8709` → after: `L8720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8720) · [Before (L8709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8709)

```diff
-       return (0, ji.d)(this, zi)[zi] = null, kk.end(), ek
+       return (0, SZ.e)(this, NZ)[NZ] = null, hh.end(), bh
```

#### 864. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8730` → after: `L8741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8741) · [Before (L8730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8730)

```diff
-         if (kk.busy() || !Hi(kk.memoryBytes(), kk.clipSeconds())) return "od";
+         if (hh.busy() || !DZ(hh.memoryBytes(), hh.clipSeconds())) return "ZW";
```

#### 865. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8738` → after: `L8749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8749) · [Before (L8738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8738)

```diff
-         if (!Ck) return kk.trapped() ? "trapped" : kk.pK() ? "pK" : "failed";
+         if (!Bh) return hh.trapped() ? "trapped" : hh.UH() ? "UH" : "failed";
```

#### 866. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8746` → after: `L8757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8757) · [Before (L8746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8746)

```diff
-       Ni = new Set([Pk.zd.ToggleRecording, Pk.zd.SaveClip]);
+       PZ = new Set([fh.gd.ToggleRecording, fh.gd.SaveClip]);
```

#### 867. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8749-L8797` → after: `L8760-L8808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8760-L8808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8760-L8808) · [Before (L8749-L8797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8749-L8797)

```diff
-     var kG = (0, Li.b)("bindings"),
-       eG = (0, Li.b)("module"),
-       CG = (0, Li.b)("memory"),
-       XG = (0, Li.b)("trapped"),
-       SG = (0, Li.b)("busyAtStep"),
-       oG = (0, Li.b)("pK"),
-       TG = (0, Li.b)("recycleDue"),
-       wG = (0, Li.b)("loading"),
-       iG = (0, Li.b)("generation"),
-       GG = (0, Li.b)("viewDrawn"),
-       VG = (0, Li.b)("refusedByGame"),
-       YG = (0, Li.b)("loadedAhead"),
-       dG = (0, Li.b)("clip"),
-       uG = (0, Li.b)("session"),
-       KG = (0, Li.b)("control"),
-       QG = (0, Li.b)("deferred"),
- ... (33 more removed lines; see GitHub link above)
+     var AZ = (0, aZ.e)("bindings"),
+       MZ = (0, aZ.e)("module"),
+       EZ = (0, aZ.e)("memory"),
+       uZ = (0, aZ.e)("trapped"),
+       hR = (0, aZ.e)("busyAtStep"),
+       bR = (0, aZ.e)("UH"),
+       BR = (0, aZ.e)("recycleDue"),
+       xR = (0, aZ.e)("loading"),
+       VR = (0, aZ.e)("generation"),
+       kR = (0, aZ.e)("viewDrawn"),
+       OR = (0, aZ.e)("refusedByGame"),
+       vR = (0, aZ.e)("loadedAhead"),
+       ZR = (0, aZ.e)("clip"),
+       RR = (0, aZ.e)("session"),
+       nR = (0, aZ.e)("control"),
+       oR = (0, aZ.e)("deferred"),
+ ... (33 more added lines; see GitHub link above)
```

#### 868. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8918-L8919` → after: `L8929-L8930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8929-L8930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8929-L8930) · [Before (L8918-L8919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8918-L8919)

```diff
-         }), (0, ji.d)(this, cG)[cG] = new Ii({
-           ensureLoaded: () => (0, ji.d)(this, qG)[qG]("edited"),
+         }), (0, SZ.e)(this, tR)[tR] = new qZ({
+           ensureLoaded: () => (0, SZ.e)(this, LR)[LR]("edited"),
```

#### 869. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8921-L8922` → after: `L8932-L8933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8932-L8933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8932-L8933) · [Before (L8921-L8922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8921-L8922)

```diff
-             ek && (0, ji.d)(this, yG)[yG]("an edited save's stage");
-             const Ck = (0, ji.d)(this, mG)[mG](((ek, Ck) => (kk(ek, Ck), !0)));
+             bh && (0, SZ.e)(this, XR)[XR]("an edited save's stage");
+             const Bh = (0, SZ.e)(this, eR)[eR](((bh, Bh) => (hh(bh, Bh), !0)));
```

#### 870. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8930` → after: `L8941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8941) · [Before (L8930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8930)

```diff
-         return null !== (0, ji.d)(this, eG)[eG]
+         return null !== (0, SZ.e)(this, MZ)[MZ]
```

#### 871. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8933` → after: `L8944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8944) · [Before (L8933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8933)

```diff
-         return (0, ji.d)(this, XG)[XG]
+         return (0, SZ.e)(this, uZ)[uZ]
```

#### 872. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8936` → after: `L8947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8947) · [Before (L8936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8936)

```diff
-         return (0, ji.d)(this, SG)[SG]
+         return (0, SZ.e)(this, hR)[hR]
```

#### 873. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8939` → after: `L8950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8950) · [Before (L8939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8939)

```diff
-         return null !== (0, ji.d)(this, wG)[wG]
+         return null !== (0, SZ.e)(this, xR)[xR]
```

#### 874. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8942` → after: `L8953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8953) · [Before (L8942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8942)

```diff
-         (0, ji.d)(this, oG)[oG] || (0, ji.d)(this, XG)[XG] || (0, ji.d)(this, eG)[eG] || (0, ji.d)(this, wG)[wG] || this.deps.prefetch()
+         (0, SZ.e)(this, bR)[bR] || (0, SZ.e)(this, uZ)[uZ] || (0, SZ.e)(this, MZ)[MZ] || (0, SZ.e)(this, xR)[xR] || this.deps.prefetch()
```

#### 875. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8945` → after: `L8956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8956) · [Before (L8945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8945)

```diff
-         (0, ji.d)(this, GG)[GG] = !0, (0, ji.d)(this, lG)[lG]("clip")
+         (0, SZ.e)(this, kR)[kR] = !0, (0, SZ.e)(this, wR)[wR]("clip")
```

#### 876. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8948` → after: `L8959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8959) · [Before (L8948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8948)

```diff
-         (0, ji.d)(this, VG)[VG] && (0, ji.d)(this, lG)[lG]("gate")
+         (0, SZ.e)(this, OR)[OR] && (0, SZ.e)(this, wR)[wR]("gate")
```

#### 877. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8951` → after: `L8962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8962) · [Before (L8951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8951)

```diff
-         (0, ji.d)(this, ZG)[ZG]()
+         (0, SZ.e)(this, YR)[YR]()
```

#### 878. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8954` → after: `L8965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8965) · [Before (L8954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8954)

```diff
-         (0, ji.d)(this, dG)[dG] = {
+         (0, SZ.e)(this, ZR)[ZR] = {
```

#### 879. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8957` → after: `L8968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8968) · [Before (L8957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8957)

```diff
-         }, (0, ji.d)(this, DG)[DG](Pk.ud.Prefs, Wi(kk, ek)), kk || (0, ji.d)(this, ZG)[ZG](), (0, ji.d)(this, lG)[lG]("clip")
+         }, (0, SZ.e)(this, gR)[gR](fh.ed.Prefs, cZ(hh, bh)), hh || (0, SZ.e)(this, YR)[YR](), (0, SZ.e)(this, wR)[wR]("clip")
```

#### 880. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8964` → after: `L8975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8975) · [Before (L8964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8964)

```diff
-           if (!(0, ji.d)(this, XG)[XG]) return (0, ji.d)(this, eG)[eG] ? void(0, ji.d)(this, DG)[DG](Pk.ud.Control, ek) : ((0, ji.d)(this, KG)[KG] = ek, void(0, ji.d)(this, aG)[aG]("press"));
+           if (!(0, SZ.e)(this, uZ)[uZ]) return (0, SZ.e)(this, MZ)[MZ] ? void(0, SZ.e)(this, gR)[gR](fh.ed.Control, bh) : ((0, SZ.e)(this, nR)[nR] = bh, void(0, SZ.e)(this, QR)[QR]("press"));
```

#### 881. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8966` → after: `L8977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8977) · [Before (L8966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8966)

```diff
-         } else(0, ji.d)(this, oG)[oG] || this.deps.coreCommand(Pk.ud.Control, ek)
+         } else(0, SZ.e)(this, bR)[bR] || this.deps.coreCommand(fh.ed.Control, bh)
```

#### 882. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8969` → after: `L8980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8980) · [Before (L8969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8969)

```diff
-         (0, ji.d)(this, uG)[uG] = kk, (0, ji.d)(this, AG)[AG](kk)
+         (0, SZ.e)(this, RR)[RR] = hh, (0, SZ.e)(this, fR)[fR](hh)
```

#### 883. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8972` → after: `L8983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8983) · [Before (L8972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8972)

```diff
-         (0, ji.d)(this, DG)[DG](Pk.ud.FilePartDone, function(kk, ek) {
+         (0, SZ.e)(this, gR)[gR](fh.ed.FilePartDone, function(hh, bh) {
```

#### 884. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8979` → after: `L8990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8990) · [Before (L8979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8979)

```diff
-         return (0, ji.d)(this, DG)[DG](Pk.ud.FileDone, function(kk) {
+         return (0, SZ.e)(this, gR)[gR](fh.ed.FileDone, function(hh) {
```

#### 885. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8982` → after: `L8993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8993) · [Before (L8982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8982)

```diff
-         }(kk)), (0, ji.d)(this, rG)[rG]()
+         }(hh)), (0, SZ.e)(this, dR)[dR]()
```

#### 886. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8985` → after: `L8996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8996) · [Before (L8985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8985)

```diff
-         return (0, ji.d)(this, yG)[yG]("saveEdited"), (0, ji.d)(this, cG)[cG].start(kk)
+         return (0, SZ.e)(this, XR)[XR]("saveEdited"), (0, SZ.e)(this, tR)[tR].start(hh)
```

#### 887. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8988-L8994` → after: `L8999-L9005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R8999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L8999-L9005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8999-L9005) · [Before (L8988-L8994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8988-L8994)

```diff
-         if (!(0, ji.d)(this, eG)[eG]) return;
-         "read" === (0, ji.d)(this, cG)[cG].beforeRecorderStep() && (0, ji.d)(this, rG)[rG]();
-         const kk = (0, ji.d)(this, TG)[TG];
-         (0, ji.d)(this, TG)[TG] = null;
-         const ek = (0, ji.d)(this, eG)[eG],
-           Ck = (0, ji.d)(this, CG)[CG];
-         if (!ek || !Ck) return void(null === kk || void 0 === kk || kk.resolve((0, ji.d)(this, XG)[XG] ? "trapped" : "od"));
+         if (!(0, SZ.e)(this, MZ)[MZ]) return;
+         "read" === (0, SZ.e)(this, tR)[tR].beforeRecorderStep() && (0, SZ.e)(this, dR)[dR]();
+         const hh = (0, SZ.e)(this, BR)[BR];
+         (0, SZ.e)(this, BR)[BR] = null;
+         const bh = (0, SZ.e)(this, MZ)[MZ],
+           Bh = (0, SZ.e)(this, EZ)[EZ];
+         if (!bh || !Bh) return void(null === hh || void 0 === hh || hh.resolve((0, SZ.e)(this, uZ)[uZ] ? "trapped" : "ZW"));
```

#### 888. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8997` → after: `L9008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9008) · [Before (L8997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L8997)

```diff
-         } = this.deps, Sk = Xk.Vkk(2);
+         } = this.deps, Vh = xh.khh(2);
```

#### 889. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9002-L9003` → after: `L9013-L9014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9013-L9014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9013-L9014) · [Before (L9002-L9003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9002-L9003)

```diff
-           const kk = (0, ji.d)(this, WG)[WG]();
-           Vk = null !== (dk = kk[Sk >>> 2]) && void 0 !== dk ? dk : 0, Yk = null !== (uk = kk[1 + (Sk >>> 2)]) && void 0 !== uk ? uk : 0
+           const hh = (0, SZ.e)(this, cR)[cR]();
+           Rh = null !== (oh = hh[Vh >>> 2]) && void 0 !== oh ? oh : 0, nh = null !== (Wh = hh[1 + (Vh >>> 2)]) && void 0 !== Wh ? Wh : 0
```

#### 890. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9008` → after: `L9019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9019) · [Before (L9008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9008)

```diff
-             0 !== kk && (0, ji.d)(this, HG)[HG](Ck).set((0, ji.d)(this, tG)[tG]().subarray(Vk, Vk + Yk), kk)
+             0 !== hh && (0, SZ.e)(this, DR)[DR](Bh).set((0, SZ.e)(this, zR)[zR]().subarray(Rh, Rh + nh), hh)
```

#### 891. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9010` → after: `L9021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9021) · [Before (L9010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9010)

```diff
-           Tk = ek.step(), wk = ek.Nek(), ik = ek.Bek(), Gk = ek.Fek()
+           kh = bh.step(), Oh = bh.zbh(), vh = bh.cbh(), Zh = bh.Dbh()
```

#### 892. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9012` → after: `L9023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9023) · [Before (L9012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9012)

```diff
-           if (!(0, ji.d)(this, gG)[gG](Qk)) throw null === kk || void 0 === kk || kk.resolve("od"), Qk;
+           if (!(0, SZ.e)(this, yR)[yR](Hh)) throw null === hh || void 0 === hh || hh.resolve("ZW"), Hh;
```

#### 893. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9016-L9017` → after: `L9027-L9028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9027-L9028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9027-L9028) · [Before (L9016-L9017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9016-L9017)

```diff
-           const kk = Xk.wkk(2, Tk);
-           0 !== kk && (0, ji.d)(this, tG)[tG]().set((0, ji.d)(this, HG)[HG](Ck).subarray(wk, wk + Tk), kk)
+           const hh = xh.xhh(2, kh);
+           0 !== hh && (0, SZ.e)(this, zR)[zR]().set((0, SZ.e)(this, DR)[DR](Bh).subarray(Oh, Oh + kh), hh)
```

#### 894. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9020` → after: `L9031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9031) · [Before (L9020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9020)

```diff
-           (0, ji.d)(this, QG)[QG] = [];
+           (0, SZ.e)(this, oR)[oR] = [];
```

#### 895. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9024` → after: `L9035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9035) · [Before (L9024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9024)

```diff
-             throw null === kk || void 0 === kk || kk.resolve("od"), Qk
+             throw null === hh || void 0 === hh || hh.resolve("ZW"), Hh
```

#### 896. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9026-L9028` → after: `L9037-L9039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9037-L9039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9037-L9039) · [Before (L9026-L9028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9026-L9028)

```diff
-             const kk = (0, ji.d)(this, QG)[QG];
-             (0, ji.d)(this, QG)[QG] = null;
-             for (const [ek, Ck] of kk)(0, ji.d)(this, DG)[DG](ek, Ck)
+             const hh = (0, SZ.e)(this, oR)[oR];
+             (0, SZ.e)(this, oR)[oR] = null;
+             for (const [bh, Bh] of hh)(0, SZ.e)(this, gR)[gR](bh, Bh)
```

#### 897. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9031-L9033` → after: `L9042-L9044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9042-L9044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9042-L9044) · [Before (L9031-L9033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9031-L9033)

```diff
-         const Kk = (0, ji.d)(this, RG)[RG]();
-         if (!(0, ji.d)(this, UG)[UG]() && !Kk) return (0, ji.d)(this, EG)[EG](), void(null === kk || void 0 === kk || kk.resolve("od"));
-         Kk !== (0, ji.d)(this, SG)[SG] && null !== (0, ji.d)(this, eG)[eG] && ((0, ji.d)(this, SG)[SG] = Kk, this.deps.busyOrModuleChanged()), null === kk || void 0 === kk || kk.resolve((0, ji.d)(this, hG)[hG]())
+         const Th = (0, SZ.e)(this, mR)[mR]();
+         if (!(0, SZ.e)(this, KR)[KR]() && !Th) return (0, SZ.e)(this, FR)[FR](), void(null === hh || void 0 === hh || hh.resolve("ZW"));
+         Th !== (0, SZ.e)(this, hR)[hR] && null !== (0, SZ.e)(this, MZ)[MZ] && ((0, SZ.e)(this, hR)[hR] = Th, this.deps.busyOrModuleChanged()), null === hh || void 0 === hh || hh.resolve((0, SZ.e)(this, NR)[NR]())
```

#### 898. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9036` → after: `L9047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9047) · [Before (L9036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9036)

```diff
-         (0, ji.d)(this, oG)[oG] = !0, (0, ji.d)(this, EG)[EG]()
+         (0, SZ.e)(this, bR)[bR] = !0, (0, SZ.e)(this, FR)[FR]()
```

#### 899. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9041` → after: `L9052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9052) · [Before (L9041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9041)

```diff
-       (0, ji.d)(this, DG)[DG](Pk.ud.Session, function(kk) {
+       (0, SZ.e)(this, gR)[gR](fh.ed.Session, function(hh) {
```

#### 900. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9063` → after: `L9074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9074) · [Before (L9063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9063)

```diff
-       return null !== (kk = null === (ek = (0, ji.d)(this, dG)[dG]) || void 0 === ek ? void 0 : ek.on) && void 0 !== kk && kk
+       return null !== (hh = null === (bh = (0, SZ.e)(this, ZR)[ZR]) || void 0 === bh ? void 0 : bh.on) && void 0 !== hh && hh
```

#### 901. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9067` → after: `L9078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9078) · [Before (L9067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9067)

```diff
-       const kk = (0, ji.d)(this, eG)[eG];
+       const hh = (0, SZ.e)(this, MZ)[MZ];
```

#### 902. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9072` → after: `L9083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9083) · [Before (L9072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9072)

```diff
-         if (!(0, ji.d)(this, gG)[gG](Ck)) throw Ck
+         if (!(0, SZ.e)(this, yR)[yR](Bh)) throw Bh
```

#### 903. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9074` → after: `L9085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9085) · [Before (L9074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9074)

```diff
-       return ek || (0, ji.d)(this, cG)[cG].active
+       return bh || (0, SZ.e)(this, tR)[tR].active
```

#### 904. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9078` → after: `L9089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9089) · [Before (L9078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9078)

```diff
-       (0, ji.d)(this, UG)[UG]() && ((0, ji.d)(this, GG)[GG] ? (0, ji.d)(this, aG)[aG](kk) : (0, ji.d)(this, pG)[pG]())
+       (0, SZ.e)(this, KR)[KR]() && ((0, SZ.e)(this, kR)[kR] ? (0, SZ.e)(this, QR)[QR](hh) : (0, SZ.e)(this, lR)[lR]())
```

#### 905. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9082-L9084` → after: `L9093-L9095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9093-L9095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9093-L9095) · [Before (L9082-L9084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9082-L9084)

```diff
-       if ((0, ji.d)(this, YG)[YG] || (0, ji.d)(this, oG)[oG] || (0, ji.d)(this, XG)[XG] || (0, ji.d)(this, eG)[eG] || (0, ji.d)(this, wG)[wG] || !this.deps.loadsAhead()) return;
-       (0, ji.d)(this, YG)[YG] = !0;
-       const kk = (0, ji.d)(this, iG)[iG],
+       if ((0, SZ.e)(this, vR)[vR] || (0, SZ.e)(this, bR)[bR] || (0, SZ.e)(this, uZ)[uZ] || (0, SZ.e)(this, MZ)[MZ] || (0, SZ.e)(this, xR)[xR] || !this.deps.loadsAhead()) return;
+       (0, SZ.e)(this, vR)[vR] = !0;
+       const hh = (0, SZ.e)(this, VR)[VR],
```

#### 906. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9088` → after: `L9099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9099) · [Before (L9088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9088)

```diff
-         (0, ji.d)(this, nG)[nG](Xk, "clip", "loading", Ck), kk !== (0, ji.d)(this, iG)[iG] && (0, ji.d)(this, fG)[fG](ek)
+         (0, SZ.e)(this, CR)[CR](xh, "clip", "loading", Bh), hh !== (0, SZ.e)(this, VR)[VR] && (0, SZ.e)(this, iR)[iR](bh)
```

#### 907. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9096` → after: `L9107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9107) · [Before (L9096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9096)

```diff
-         const Sk = kk.mek();
+         const Vh = hh.Fbh();
```

#### 908. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9109` → after: `L9120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9120) · [Before (L9109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9109)

```diff
-       !(0, ji.d)(this, YG)[YG] || (0, ji.d)(this, eG)[eG] || (0, ji.d)(this, wG)[wG] || (0, ji.d)(this, EG)[EG]()
+       !(0, SZ.e)(this, vR)[vR] || (0, SZ.e)(this, MZ)[MZ] || (0, SZ.e)(this, xR)[xR] || (0, SZ.e)(this, FR)[FR]()
```

#### 909. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9112-L9113` → after: `L9123-L9124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9123-L9124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9123-L9124) · [Before (L9112-L9113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9112-L9113)

```diff
-       if (!(0, ji.d)(this, oG)[oG]) return this.deps.allowed() ? void await (0, ji.d)(this, qG)[qG](kk) : ((0, ji.d)(this, KG)[KG] = null, void((0, ji.d)(this, VG)[VG] = !0));
-       (0, ji.d)(this, KG)[KG] = null
+       if (!(0, SZ.e)(this, bR)[bR]) return this.deps.allowed() ? void await (0, SZ.e)(this, LR)[LR](hh) : ((0, SZ.e)(this, nR)[nR] = null, void((0, SZ.e)(this, OR)[OR] = !0));
+       (0, SZ.e)(this, nR)[nR] = null
```

#### 910. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9117` → after: `L9128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9128) · [Before (L9117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9117)

```diff
-       return (0, ji.d)(this, XG)[XG] || (0, ji.d)(this, oG)[oG] ? Promise.resolve(!1) : (0, ji.d)(this, eG)[eG] ? Promise.resolve(!0) : ((0, ji.d)(this, VG)[VG] = !1, (0, ji.d)(this, wG)[wG] ??= (0, ji.d)(this, bG)[bG](kk), (0, ji.d)(this, wG)[wG])
+       return (0, SZ.e)(this, uZ)[uZ] || (0, SZ.e)(this, bR)[bR] ? Promise.resolve(!1) : (0, SZ.e)(this, MZ)[MZ] ? Promise.resolve(!0) : ((0, SZ.e)(this, OR)[OR] = !1, (0, SZ.e)(this, xR)[xR] ??= (0, SZ.e)(this, pR)[pR](hh), (0, SZ.e)(this, xR)[xR])
```

#### 911. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9122` → after: `L9133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9133) · [Before (L9122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9122)

```diff
-         return ek = await (0, ji.d)(this, jG)[jG](kk), ek
+         return bh = await (0, SZ.e)(this, JR)[JR](hh), bh
```

#### 912. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9124` → after: `L9135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9135) · [Before (L9124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9124)

```diff
-         ek || ((0, ji.d)(this, KG)[KG] = null), (0, ji.d)(this, wG)[wG] = null
+         bh || ((0, SZ.e)(this, nR)[nR] = null), (0, SZ.e)(this, xR)[xR] = null
```

#### 913. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9129-L9130` → after: `L9140-L9141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9140-L9141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9140-L9141) · [Before (L9129-L9130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9129-L9130)

```diff
-       if (!(0, ji.d)(this, eG)[eG]) return Promise.resolve((0, ji.d)(this, XG)[XG] ? "trapped" : "od");
-       if (!(0, ji.d)(this, TG)[TG]) {
+       if (!(0, SZ.e)(this, MZ)[MZ]) return Promise.resolve((0, SZ.e)(this, uZ)[uZ] ? "trapped" : "ZW");
+       if (!(0, SZ.e)(this, BR)[BR]) {
```

#### 914. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9135` → after: `L9146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9146) · [Before (L9135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9135)

```diff
-         (0, ji.d)(this, TG)[TG] = {
+         (0, SZ.e)(this, BR)[BR] = {
```

#### 915. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9140` → after: `L9151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9151) · [Before (L9140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9140)

```diff
-       return (0, ji.d)(this, TG)[TG].promise
+       return (0, SZ.e)(this, BR)[BR].promise
```

#### 916. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9144-L9145` → after: `L9155-L9156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9155-L9156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9155-L9156) · [Before (L9144-L9145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9144-L9145)

```diff
-       const ek = (0, ji.d)(this, TG)[TG];
-       (0, ji.d)(this, TG)[TG] = null, null === ek || void 0 === ek || ek.resolve(kk)
+       const bh = (0, SZ.e)(this, BR)[BR];
+       (0, SZ.e)(this, BR)[BR] = null, null === bh || void 0 === bh || bh.resolve(hh)
```

#### 917. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9148` → after: `L9159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9159) · [Before (L9148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9148)

```diff
-       let ek = (0, ji.d)(this, kG)[kG];
+       let bh = (0, SZ.e)(this, AZ)[AZ];
```

#### 918. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9150` → after: `L9161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9161) · [Before (L9150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9150)

```diff
-         const Ck = (0, ji.d)(this, iG)[iG],
+         const Bh = (0, SZ.e)(this, VR)[VR],
```

#### 919. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9152` → after: `L9163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9163) · [Before (L9152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9152)

```diff
-           Tk = (0, ji.d)(this, GG)[GG] ? "in_game" : "loading",
+           kh = (0, SZ.e)(this, kR)[kR] ? "in_game" : "loading",
```

#### 920. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9157` → after: `L9168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9168) · [Before (L9157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9157)

```diff
-           return Ck === (0, ji.d)(this, iG)[iG] && await (0, ji.d)(this, vG)[vG](Xk), !1
+           return Bh === (0, SZ.e)(this, VR)[VR] && await (0, SZ.e)(this, jR)[jR](xh), !1
```

#### 921. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9159` → after: `L9170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9170) · [Before (L9159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9159)

```diff
-         if ((0, ji.d)(this, nG)[nG](ek, kk, Tk, wk), Ck !== (0, ji.d)(this, iG)[iG]) return (0, ji.d)(this, fG)[fG](Sk), !1;
+         if ((0, SZ.e)(this, CR)[CR](bh, hh, kh, Oh), Bh !== (0, SZ.e)(this, VR)[VR]) return (0, SZ.e)(this, iR)[iR](Vh), !1;
```

#### 922. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9161` → after: `L9172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9172) · [Before (L9161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9161)

```diff
-           Gk = (0, ji.d)(this, OG)[OG]((() => ik.xkk()));
+           Zh = (0, SZ.e)(this, GR)[GR]((() => vh.Whh()));
```

#### 923. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9163-L9165` → after: `L9174-L9176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9174-L9176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9174-L9176) · [Before (L9163-L9165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9163-L9165)

```diff
-         const Vk = this.deps.core.ckk();
-         if (Gk !== Vk) return await (0, ji.d)(this, vG)[vG](new Error(`recorder port version ${Gk}, the core's ${Vk}`)), !1;
-         (0, ji.d)(this, kG)[kG] = ek
+         const Rh = this.deps.core.Thh();
+         if (Zh !== Rh) return await (0, SZ.e)(this, jR)[jR](new Error(`recorder port version ${Zh}, the core's ${Rh}`)), !1;
+         (0, SZ.e)(this, AZ)[AZ] = bh
```

#### 924. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9169-L9172` → after: `L9180-L9183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9180-L9183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9180-L9183) · [Before (L9169-L9172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9169-L9172)

```diff
-         if (!(0, ji.d)(this, OG)[OG]((() => ((0, ji.d)(this, eG)[eG] = new Ck.gek, (0, ji.d)(this, CG)[CG] = Ck.mek(), !0)))) return !1;
-         (0, ji.d)(this, zG)[zG]();
-         const kk = (0, ji.d)(this, KG)[KG];
-         return (0, ji.d)(this, KG)[KG] = null, kk && (0, ji.d)(this, DG)[DG](Pk.ud.Control, kk), (0, ji.d)(this, LG)[LG]()
+         if (!(0, SZ.e)(this, GR)[GR]((() => ((0, SZ.e)(this, MZ)[MZ] = new Bh.qbh, (0, SZ.e)(this, EZ)[EZ] = Bh.Fbh(), !0)))) return !1;
+         (0, SZ.e)(this, aR)[aR]();
+         const hh = (0, SZ.e)(this, nR)[nR];
+         return (0, SZ.e)(this, nR)[nR] = null, hh && (0, SZ.e)(this, gR)[gR](fh.ed.Control, hh), (0, SZ.e)(this, SR)[SR]()
```

#### 925. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9174` → after: `L9185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9185) · [Before (L9174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9174)

```diff
-         return (0, ji.d)(this, EG)[EG](), await (0, ji.d)(this, vG)[vG](Xk), !1
+         return (0, SZ.e)(this, FR)[FR](), await (0, SZ.e)(this, jR)[jR](xh), !1
```

#### 926. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9179` → after: `L9190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9190) · [Before (L9179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9179)

```diff
-       return this.deps.core.Gkk(0), 1 === this.deps.core.Gkk(1) || ((0, ji.d)(this, EG)[EG](), this.deps.failed(Oi), !1)
+       return this.deps.core.Vhh(0), 1 === this.deps.core.Vhh(1) || ((0, SZ.e)(this, FR)[FR](), this.deps.failed(GZ), !1)
```

#### 927. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9183` → after: `L9194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9194) · [Before (L9183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9183)

```diff
-       (0, ji.d)(this, dG)[dG] && (0, ji.d)(this, DG)[DG](Pk.ud.Prefs, Wi((0, ji.d)(this, dG)[dG].on, (0, ji.d)(this, dG)[dG].seconds)), (0, ji.d)(this, uG)[uG] && (0, ji.d)(this, AG)[AG]((0, ji.d)(this, uG)[uG])
+       (0, SZ.e)(this, ZR)[ZR] && (0, SZ.e)(this, gR)[gR](fh.ed.Prefs, cZ((0, SZ.e)(this, ZR)[ZR].on, (0, SZ.e)(this, ZR)[ZR].seconds)), (0, SZ.e)(this, RR)[RR] && (0, SZ.e)(this, fR)[fR]((0, SZ.e)(this, RR)[RR])
```

#### 928. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9191` → after: `L9202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9202) · [Before (L9191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9191)

```diff
-           return null !== (kk = null === (ek = (0, ji.d)(this, dG)[dG]) || void 0 === ek ? void 0 : ek.seconds) && void 0 !== kk ? kk : 0
+           return null !== (hh = null === (bh = (0, SZ.e)(this, ZR)[ZR]) || void 0 === bh ? void 0 : bh.seconds) && void 0 !== hh ? hh : 0
```

#### 929. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9193-L9196` → after: `L9204-L9207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9204-L9207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9204-L9207) · [Before (L9193-L9196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9193-L9196)

```diff
-         trapped: () => (0, ji.d)(this, XG)[XG],
-         busy: () => (0, ji.d)(this, RG)[RG](),
-         loadInFlight: () => (0, ji.d)(this, wG)[wG],
-         pK: () => (0, ji.d)(this, oG)[oG],
+         trapped: () => (0, SZ.e)(this, uZ)[uZ],
+         busy: () => (0, SZ.e)(this, mR)[mR](),
+         loadInFlight: () => (0, SZ.e)(this, xR)[xR],
+         UH: () => (0, SZ.e)(this, bR)[bR],
```

#### 930. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9198` → after: `L9209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9209) · [Before (L9198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9198)

```diff
-           (0, ji.d)(this, EG)[EG]()
+           (0, SZ.e)(this, FR)[FR]()
```

#### 931. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9200` → after: `L9211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R9211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L9211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9211) · [Before (L9200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L9200)

```diff
-         load: () => (0, ji.d)(this, qG)[qG]("recycle")
+         load: () => (0, SZ.e)(this, LR)[LR]("recycle")
```
