# Changed — Bundle Modifications Report (Part 112 / 165)

- **Updated at**: `2026-12-08T03:49 JST`
- **Part**: `112 / 165` (**426** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 111](part-111.md) · [Part 113 →](part-113.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/99.js` (c6caxy.bad429cd → 0b7cto.2022fe5f · continued)

- **File**: `bundles/bloxd.io/chunks/js/99.js` (4977 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae)

#### 3671. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28781-L28782` → after: `L27768-L27769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27768-L27769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27768-L27769) · [Before (L28781-L28782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28781-L28782)

```diff
-       const Gb = (0, rb.e)(Yb.map((bb => [kb(bb), bb.getWorldMatrix().m]))),
-         Tb = `${mb.name}_merged`,
+       const Nx = (0, Fx.g)(Zx.map((xx => [Ix(xx), xx.getWorldMatrix().m]))),
+         lx = `${zx.name}_merged`,
```

#### 3672. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28784-L28785` → after: `L27771-L27772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27771-L27772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27771-L27772) · [Before (L28784-L28785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28784-L28785)

```diff
-         Nb = Int32Array.from(Xb, ((bb, Lb) => Lb % 4 === 2 ? 0 : Lb % 4 === 3 ? ab : bb)),
-         sb = lb(mb.eF, Tb, Gb, Vb.d, Lb ? Nb : void 0);
+         Yx = Int32Array.from(wx, ((xx, px) => px % 4 === 2 ? 0 : px % 4 === 3 ? vx : xx)),
+         qx = dx(zx.Ts, lx, Nx, Px.b, px ? Yx : void 0);
```

#### 3673. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28796-L28797` → after: `L27783-L27784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27783-L27784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27783-L27784) · [Before (L28796-L28797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28796-L28797)

```diff
-         uniqueId: mb.N_().getUniqueId(),
-         DYb: wb,
+         uniqueId: zx.pG().getUniqueId(),
+         Sgx: ax,
```

#### 3674. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28805` → after: `L27792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27792) · [Before (L28805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28805)

```diff
-       const rb = (0, Sb.j)(Qb);
+       const Fx = (0, bx.m)(gx);
```

#### 3675. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28807-L28808` → after: `L27794-L27795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27794-L27795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27794-L27795) · [Before (L28807-L28808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28807-L28808)

```diff
-       const fb = new Vb(bb, Lb, bb.N_().getUniqueId(), rb, !0, Hb);
-       return (0, Yb.b)(), fb
+       const fx = new Px(xx, px, xx.pG().getUniqueId(), Fx, !0, Ux);
+       return (0, Zx.d)(), fx
```

#### 3676. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28811` → after: `L27798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27798) · [Before (L28811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28811)

```diff
-   40765: (bb, Lb, Qb) => {
+   40791: (xx, px, gx) => {
```

#### 3677. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28815-L28817` → after: `L27803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27803) · [Before (L28815-L28817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28815-L28817)

```diff
-       B: () => Pb,
-       Bb: () => eb,
-       C: () => ob,
+       Cb: () => Bx,
```

#### 3678. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28819-L28820` → after: `L27805-L27807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27805-L27807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27805-L27807) · [Before (L28819-L28820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28819-L28820)

```diff
-       G: () => Eb,
-       J: () => Ib,
+       Gb: () => Ix,
+       Hb: () => dx,
+       I: () => Xx,
```

#### 3679. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28822-L28823` → after: `L27809-L27811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27809-L27811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27809-L27811) · [Before (L28822-L28823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28822-L28823)

```diff
-       L: () => Kb,
-       N: () => Mb,
+       Kb: () => Tx,
+       O: () => Jx,
+       Ob: () => Cx,
```

#### 3680. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28826` → after: `L27814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27814) · [Before (L28826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28826)

```diff
-       X: () => jb,
+       W: () => Hx,
```

#### 3681. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28829` → after: `L27817-L27818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27817-L27818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27817-L27818) · [Before (L28829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28829)

```diff
-       d: () => Yb,
+       cb: () => yx,
+       e: () => Zx,
```

#### 3682. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28831-L28834` → after: `L27820-L27823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27820-L27823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27820-L27823) · [Before (L28831-L28834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28831-L28834)

```diff
-       g: () => Tb,
-       h: () => gb,
-       hb: () => xb,
-       l: () => ab,
+       fb: () => Mx,
+       i: () => lx,
+       ib: () => nx,
+       j: () => Lx,
```

#### 3683. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28836-L28838` → after: `L27825-L27826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27825-L27826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27825-L27826) · [Before (L28836-L28838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28836-L28838)

```diff
-       mb: () => cb,
-       nb: () => tb,
-       p: () => fb,
+       m: () => vx,
+       n: () => fx,
```

#### 3684. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28844-L28849` → after: `L27832-L27836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27832-L27836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27832-L27836) · [Before (L28844-L28849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28844-L28849)

```diff
-       ub: () => pb,
-       w: () => wb,
-       xb: () => kb,
-       y: () => Xb,
-       yb: () => lb,
-       z: () => Fb
+       tb: () => tx,
+       v: () => wx,
+       wb: () => qx,
+       x: () => sx,
+       xb: () => zx
```

#### 3685. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28861` → after: `L27848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27848) · [Before (L28861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28861)

```diff
-       return Vb(bb) ? Qb : Lb
+       return Px(xx) ? gx : px
```

#### 3686. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28877` → after: `L27864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27864) · [Before (L28877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28877)

```diff
-       if (!Qb) throw new Error(`No WGSL name for shader type "${Lb}"`);
+       if (!gx) throw new Error(`No WGSL name for shader type "${px}"`);
```

#### 3687. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28883` → after: `L27870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27870) · [Before (L28883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28883)

```diff
-       return `${rb(bb,Lb)}(${Yb.join(", ")})`
+       return `${Fx(xx,px)}(${Zx.join(", ")})`
```

#### 3688. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28891` → after: `L27878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27878) · [Before (L28891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28891)

```diff
-       return Vb(bb) ? `var ${Qb}: ${rb(bb,Lb)} = ${Yb};` : `${Gb(bb,Hb)}${Lb} ${Qb} = ${Yb};`
+       return Px(xx) ? `var ${gx}: ${Fx(xx,px)} = ${Zx};` : `${Nx(xx,Ux)}${px} ${gx} = ${Zx};`
```

#### 3689. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28895` → after: `L27882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27882) · [Before (L28895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28895)

```diff
-       return Vb(bb) ? `var ${Qb}: ${rb(bb,Lb)};` : `${Lb} ${Qb};`
+       return Px(xx) ? `var ${gx}: ${Fx(xx,px)};` : `${px} ${gx};`
```

#### 3690. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28899` → after: `L27886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27886) · [Before (L28899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28899)

```diff
-       return Vb(bb) ? `const ${Qb}: ${rb(bb,Lb)} = ${Yb};` : `const ${Lb} ${Qb} = ${Yb};`
+       return Px(xx) ? `const ${gx}: ${Fx(xx,px)} = ${Zx};` : `const ${px} ${gx} = ${Zx};`
```

#### 3691. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28904` → after: `L27891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27891) · [Before (L28904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28904)

```diff
-         return `fn ${Qb}(${Yb.map((Lb=>`${Lb.name}: ${rb(bb,Lb.type)}`)).join(", ")}) -> ${rb(bb,Lb)} {${Hb}}`
+         return `fn ${gx}(${Zx.map((px=>`${px.name}: ${Fx(xx,px.type)}`)).join(", ")}) -> ${Fx(xx,px)} {${Ux}}`
```

#### 3692. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28906` → after: `L27893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27893) · [Before (L28906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28906)

```diff
-       return `${Lb} ${Qb}(${Yb.map((bb=>`${bb.type} ${bb.name}`)).join(", ")}) {${Hb}}`
+       return `${px} ${gx}(${Zx.map((xx=>`${xx.type} ${xx.name}`)).join(", ")}) {${Ux}}`
```

#### 3693. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28910` → after: `L27897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27897) · [Before (L28910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28910)

```diff
-       return !Lb || Vb(bb) ? "" : `${Lb} `
+       return !px || Px(xx) ? "" : `${px} `
```

#### 3694. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28914` → after: `L27901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27901) · [Before (L28914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28914)

```diff
-       return Vb(bb) ? `attribute ${Lb}: ${rb(bb,Qb)};` : `attribute ${Gb(bb,Yb)}${Qb} ${Lb};`
+       return Px(xx) ? `attribute ${px}: ${Fx(xx,gx)};` : `attribute ${Nx(xx,Zx)}${gx} ${px};`
```

#### 3695. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28918` → after: `L27905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27905) · [Before (L28918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28918)

```diff
-       return Vb(bb) ? `varying ${Lb}: ${rb(bb,Qb)};` : `varying ${Gb(bb,Yb)}${Qb} ${Lb};`
+       return Px(xx) ? `varying ${px}: ${Fx(xx,gx)};` : `varying ${Nx(xx,Zx)}${gx} ${px};`
```

#### 3696. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28922` → after: `L27909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27909) · [Before (L28922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28922)

```diff
-       return Vb(bb) ? `uniform ${Lb}: ${rb(bb,Qb)};` : `uniform ${Qb} ${Lb};`
+       return Px(xx) ? `uniform ${px}: ${Fx(xx,gx)};` : `uniform ${gx} ${px};`
```

#### 3697. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28930` → after: `L27917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27917) · [Before (L28930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28930)

```diff
-       return Vb(bb) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${Lb}}` : `void main() {${Lb}}`
+       return Px(xx) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${px}}` : `void main() {${px}}`
```

#### 3698. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28934` → after: `L27921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27921) · [Before (L28934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28934)

```diff
-       return Vb(bb) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${Lb}}` : `void main() {${Lb}}`
+       return Px(xx) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${px}}` : `void main() {${px}}`
```

#### 3699. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28939` → after: `L27926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27926) · [Before (L28939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28939)

```diff
-         return [`var ${Lb}Sampler: sampler;`, `var ${Lb}: ${"2dArray"===Qb?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
+         return [`var ${px}Sampler: sampler;`, `var ${px}: ${"2dArray"===gx?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
```

#### 3700. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28941` → after: `L27928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27928) · [Before (L28941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28941)

```diff
-       return `uniform highp ${"2dArray"===Qb?"sampler2DArray":"sampler2D"} ${Lb};`
+       return `uniform highp ${"2dArray"===gx?"sampler2DArray":"sampler2D"} ${px};`
```

#### 3701. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28945` → after: `L27932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27932) · [Before (L28945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28945)

```diff
-       return Vb(bb) ? `textureSample(${Lb}, ${Lb}Sampler, ${Qb})` : `texture2D(${Lb}, ${Qb})`
+       return Px(xx) ? `textureSample(${px}, ${px}Sampler, ${gx})` : `texture2D(${px}, ${gx})`
```

#### 3702. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28950` → after: `L27937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27937) · [Before (L28950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28950)

```diff
-         return `${Hb?"textureSampleLevel":"textureSample"}(${Lb}, ${Lb}Sampler, ${Qb}, ${mb(bb,`round(${Yb})`)}${Hb?`, ${Hb}`:""})`
+         return `${Ux?"textureSampleLevel":"textureSample"}(${px}, ${px}Sampler, ${gx}, ${zx(xx,`round(${Zx})`)}${Ux?`, ${Ux}`:""})`
```

#### 3703. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28953` → after: `L27940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27940) · [Before (L28953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28953)

```diff
-       return Hb ? `textureLod(${Lb}, ${Sb}, ${Hb})` : `texture(${Lb}, ${Sb})`
+       return Ux ? `textureLod(${px}, ${bx}, ${Ux})` : `texture(${px}, ${bx})`
```

#### 3704. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28969` → after: `L27956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27956) · [Before (L28969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28969)

```diff
-       return Vb(bb) ? `vertexInputs.${Lb}` : Lb
+       return Px(xx) ? `vertexInputs.${px}` : px
```

#### 3705. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28973` → after: `L27960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27960) · [Before (L28973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28973)

```diff
-       return Vb(bb) ? `vertexOutputs.${Lb}` : Lb
+       return Px(xx) ? `vertexOutputs.${px}` : px
```

#### 3706. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28977` → after: `L27964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27964) · [Before (L28977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28977)

```diff
-       return Vb(bb) ? `fragmentInputs.${Lb}` : Lb
+       return Px(xx) ? `fragmentInputs.${px}` : px
```

#### 3707. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28981` → after: `L27968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27968) · [Before (L28981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28981)

```diff
-       return Vb(bb) ? `uniforms.${Lb}` : Lb
+       return Px(xx) ? `uniforms.${px}` : px
```

#### 3708. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L28985` → after: `L27972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27972) · [Before (L28985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L28985)

```diff
-       return Vb(bb) ? `frame.${Lb}` : Qb
+       return Px(xx) ? `frame.${px}` : gx
```

#### 3709. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29005` → after: `L27992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27992) · [Before (L29005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29005)

```diff
-       return Vb(bb) ? `dpdx(${Lb})` : `dFdx(${Lb})`
+       return Px(xx) ? `dpdx(${px})` : `dFdx(${px})`
```

#### 3710. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29009` → after: `L27996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR27996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L27996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L27996) · [Before (L29009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29009)

```diff
-       return Vb(bb) ? `dpdy(${Lb})` : `dFdy(${Lb})`
+       return Px(xx) ? `dpdy(${px})` : `dFdy(${px})`
```

#### 3711. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29013` → after: `L28000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28000) · [Before (L29013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29013)

```diff
-       return Vb(bb) ? `inverseSqrt(${Lb})` : `inversesqrt(${Lb})`
+       return Px(xx) ? `inverseSqrt(${px})` : `inversesqrt(${px})`
```

#### 3712. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29017` → after: `L28004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28004) · [Before (L29017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29017)

```diff
-       return Vb(bb) ? `select(${Yb}, ${Qb}, ${Lb})` : `((${Lb}) ? (${Qb}) : (${Yb}))`
+       return Px(xx) ? `select(${Zx}, ${gx}, ${px})` : `((${px}) ? (${gx}) : (${Zx}))`
```

#### 3713. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29021` → after: `L28008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28008) · [Before (L29021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29021)

```diff
-       return Vb(bb) ? `((${Lb}) - (${Qb}) * floor((${Lb}) / (${Qb})))` : `mod(${Lb}, ${Qb})`
+       return Px(xx) ? `((${px}) - (${gx}) * floor((${px}) / (${gx})))` : `mod(${px}, ${gx})`
```

#### 3714. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29025` → after: `L28012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28012) · [Before (L29025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29025)

```diff
-       return Vb(bb) ? `${Lb} = vec4f(${Qb}, ${Lb}.a);` : `${Lb}.rgb = ${Qb};`
+       return Px(xx) ? `${px} = vec4f(${gx}, ${px}.a);` : `${px}.rgb = ${gx};`
```

#### 3715. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29029` → after: `L28016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28016) · [Before (L29029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29029)

```diff
-       return Vb(bb) ? `${Lb} = vec4f(${Lb}.rgb * (${Qb}), ${Lb}.a);` : `${Lb}.rgb *= ${Qb};`
+       return Px(xx) ? `${px} = vec4f(${px}.rgb * (${gx}), ${px}.a);` : `${px}.rgb *= ${gx};`
```

#### 3716. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29033` → after: `L28020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28020) · [Before (L29033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29033)

```diff
-       return Vb(bb) ? `${Lb} = vec4f(${Qb}, ${Lb}.w);` : `${Lb}.xyz = ${Qb};`
+       return Px(xx) ? `${px} = vec4f(${gx}, ${px}.w);` : `${px}.xyz = ${gx};`
```

#### 3717. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29036` → after: `L28023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28023) · [Before (L29036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29036)

```diff
-   40997: (bb, Lb, Qb) => {
+   41053: (xx, px, gx) => {
```

#### 3718. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29039-L29040` → after: `L28026-L28027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28026-L28027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28026-L28027) · [Before (L29039-L29040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29039-L29040)

```diff
-       e: () => Vb,
-       f: () => Sb
+       d: () => Px,
+       e: () => bx
```

#### 3719. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29042` → after: `L28029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28029) · [Before (L29042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29042)

```diff
-     var Yb = Qb(40976);
+     var Zx = gx(41032);
```

#### 3720. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29047` → after: `L28034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28034) · [Before (L29047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29047)

```diff
-       return null !== (Lb = bb.vertexCount) && void 0 !== Lb ? Lb : bb.vertices.byteLength / (0, Yb.j)(bb.usesAtlas)
+       return null !== (px = xx.vertexCount) && void 0 !== px ? px : xx.vertices.byteLength / (0, Zx.i)(xx.usesAtlas)
```

#### 3721. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29052` → after: `L28039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28039) · [Before (L29052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29052)

```diff
-       return [Qb, Lb[0], Lb[1], Lb[2]].map((Lb => bb ? (0, Yb.l)(Lb) : 255))
+       return [gx, px[0], px[1], px[2]].map((px => xx ? (0, Zx.k)(px) : 255))
```

#### 3722. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29055` → after: `L28042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28042) · [Before (L29055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29055)

```diff
-   40994: (bb, Lb, Qb) => {
+   41047: (xx, px, gx) => {
```

#### 3723. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29057-L29058` → after: `L28044-L28045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28044-L28045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28044-L28045) · [Before (L29057-L29058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29057-L29058)

```diff
-       e: () => fb,
-       i: () => rb
+       d: () => fx,
+       h: () => Fx
```

#### 3724. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29070` → after: `L28057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28057) · [Before (L29070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29070)

```diff
-       (null !== (Lb = null === (Qb = bb.getBuffer()) || void 0 === Qb ? void 0 : Qb.capacity) && void 0 !== Lb ? Lb : 0) > 0 && (Yb.add(bb), 0 === Vb ? Sb(bb, null) : Hb.add(bb))
+       (null !== (px = null === (gx = xx.getBuffer()) || void 0 === gx ? void 0 : gx.capacity) && void 0 !== px ? px : 0) > 0 && (Zx.add(xx), 0 === Px ? bx(xx, null) : Ux.add(xx))
```

#### 3725. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29079` → after: `L28066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28066) · [Before (L29079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29079)

```diff
-             for (const Vb of Object.values(null !== (Qb = null === bb || void 0 === bb ? void 0 : bb.getVertexBuffers()) && void 0 !== Qb ? Qb : {})) {
+             for (const Px of Object.values(null !== (gx = null === xx || void 0 === xx ? void 0 : xx.getVertexBuffers()) && void 0 !== gx ? gx : {})) {
```

#### 3726. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29104` → after: `L28091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28091) · [Before (L29104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29104)

```diff
-   40999: (bb, Lb, Qb) => {
+   41060: (xx, px, gx) => {
```

#### 3727. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29106-L29112` → after: `L28093-L28099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28093-L28099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28093-L28099) · [Before (L29106-L29112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29106-L29112)

```diff
-       c: () => Sb,
-       g: () => Hb,
-       j: () => fb,
-       m: () => Yb,
-       q: () => rb,
-       u: () => Vb,
-       x: () => mb
+       d: () => bx,
+       f: () => Ux,
+       h: () => fx,
+       l: () => Zx,
+       n: () => Fx,
+       o: () => Px,
+       s: () => zx
```

#### 3728. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29131` → after: `L28118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28118) · [Before (L29131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29131)

```diff
-   41069: (bb, Lb, Qb) => {
+   41115: (xx, px, gx) => {
```

#### 3729. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29133-L29134` → after: `L28120-L28121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28120-L28121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28120-L28121) · [Before (L29133-L29134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29133-L29134)

```diff
-       c: () => rb,
-       d: () => Yb
+       e: () => Fx,
+       g: () => Zx
```

#### 3730. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29139` → after: `L28126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28126) · [Before (L29139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29139)

```diff
-       for (const Vb of null !== (Lb = bb._drawWrappers) && void 0 !== Lb ? Lb : []) {
+       for (const Px of null !== (px = xx._drawWrappers) && void 0 !== px ? px : []) {
```

#### 3731. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29146` → after: `L28133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28133) · [Before (L29146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29146)

```diff
-       for (const Qb of null !== (Lb = bb.bC) && void 0 !== Lb ? Lb : []) {
+       for (const gx of null !== (px = xx.iH) && void 0 !== px ? px : []) {
```

#### 3732. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29148` → after: `L28135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28135) · [Before (L29148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29148)

```diff
-         const bb = Qb.OG();
+         const xx = gx.jN();
```

#### 3733. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29163` → after: `L28150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28150) · [Before (L29163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29163)

```diff
-           if (Lb.nC()) {
+           if (px.Iy()) {
```

#### 3734. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29178` → after: `L28165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28165) · [Before (L29178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29178)

```diff
-   41410: (bb, Lb, Qb) => {
+   41428: (xx, px, gx) => {
```

#### 3735. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29182-L29183` → after: `L28170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28170) · [Before (L29182-L29183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29182-L29183)

```diff
-       h: () => sb,
-       j: () => kb,
+       i: () => Ix,
```

#### 3736. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29186-L29195` → after: `L28173-L28182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28173-L28182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28173-L28182) · [Before (L29186-L29195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29186-L29195)

```diff
-     var Yb = Qb(41415),
-       Vb = Qb(41420),
-       Hb = Qb(41424),
-       Sb = Qb(41432),
-       rb = Qb(40877),
-       fb = Qb(40792),
-       mb = Qb(40811),
-       Ab = Qb(41040),
-       Fb = Qb(41437),
-       wb = Qb(40822);
+     var Zx = gx(41434),
+       Px = gx(41442),
+       Ux = gx(41447),
+       bx = gx(41455),
+       Fx = gx(40933),
+       fx = gx(40822),
+       zx = gx(40835),
+       kx = gx(41093),
+       sx = gx(41460),
+       ax = gx(40844);
```

#### 3737. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29198` → after: `L28185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28185) · [Before (L29198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29198)

```diff
-         this.gw = bb, this._defaultMat = void 0, this.allMaterials = void 0, this._blockMatIDtoTerrainID = void 0, this._idCounter = void 0, this._terrainIDtoMatObject = void 0, this._texURLtoTerrainID = void 0, this._renderMatToTerrainID = void 0, this._defaultMat = zb(bb, "base … [truncated]
+         this.Va = xx, this._defaultMat = void 0, this.allMaterials = void 0, this._blockMatIDtoTerrainID = void 0, this._idCounter = void 0, this._terrainIDtoMatObject = void 0, this._texURLtoTerrainID = void 0, this._renderMatToTerrainID = void 0, this._defaultMat = nx(xx, "base … [truncated]
```

#### 3738. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29200` → after: `L28187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28187) · [Before (L29200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29200)

```diff
-       cQb(bb) {
+       Vpx(xx) {
```

#### 3739. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29202-L29203` → after: `L28189-L28190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28189-L28190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28189-L28190) · [Before (L29202-L29203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29202-L29203)

```diff
-         const Lb = this.gw.XF.FT(bb);
-         "atlasLayer" === ab(Lb) && (0, rb.u)(this.gw.eF).add(Lb.EQb);
+         const px = this.Va.ks.ol(xx);
+         "atlasLayer" === vx(px) && (0, Fx.F)(this.Va.Ts).add(px.epx);
```

#### 3740. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29205-L29208` → after: `L28192-L28195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28192-L28195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28192-L28195) · [Before (L29205-L29208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29205-L29208)

```diff
-           var Qb = bb.gw.XF.FT(Lb);
-           if (Qb.wT) {
-             var Yb = Qb.wT;
-             return bb._renderMatToTerrainID.has(Yb) || ((0, wb.d)(Yb), bb._renderMatToTerrainID.set(Yb, bb._idCounter++), Nb.add(Yb)), bb._renderMatToTerrainID.get(Yb)
+           var gx = xx.Va.ks.ol(px);
+           if (gx.Ll) {
+             var Zx = gx.Ll;
+             return xx._renderMatToTerrainID.has(Zx) || ((0, ax.h)(Zx), xx._renderMatToTerrainID.set(Zx, xx._idCounter++), Yx.add(Zx)), xx._renderMatToTerrainID.get(Zx)
```

#### 3741. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29210-L29212` → after: `L28197-L28199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28197-L28199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28197-L28199) · [Before (L29210-L29212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29210-L29212)

```diff
-           if (Qb.pQb.length) {
-             var Vb = Qb.pQb[0];
-             return (Vb = (0, Ab.d)(bb.gw, Qb, Vb)) in bb._texURLtoTerrainID || (bb._texURLtoTerrainID[Vb] = bb._idCounter++), bb._texURLtoTerrainID[Vb]
+           if (gx.Lpx.length) {
+             var Px = gx.Lpx[0];
+             return (Px = (0, kx.e)(xx.Va, gx, Px)) in xx._texURLtoTerrainID || (xx._texURLtoTerrainID[Px] = xx._idCounter++), xx._texURLtoTerrainID[Px]
```

#### 3742. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29219` → after: `L28206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28206) · [Before (L29219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29219)

```diff
-               gw: Qb
+               Va: gx
```

#### 3743. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29221-L29223` → after: `L28208-L28210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28208-L28210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28208-L28210) · [Before (L29221-L29223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29221-L29223)

```diff
-             var Hb = Qb.XF.FT(Lb);
-             if (Hb.wT) return Hb.wT;
-             if (0 === Hb.pQb.length) {
+             var Ux = gx.ks.ol(px);
+             if (Ux.Ll) return Ux.Ll;
+             if (0 === Ux.Lpx.length) {
```

#### 3744. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29226` → after: `L28213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28213) · [Before (L29226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29226)

```diff
-                 (0, fb.ob)(bb, {
+                 (0, fx.kb)(xx, {
```

#### 3745. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29233-L29234` → after: `L28220-L28221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28220-L28221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28220-L28221) · [Before (L29233-L29234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29233-L29234)

```diff
-               const Lb = Hb.pQb,
-                 Sb = Hb.EQb >= 0,
+               const px = Ux.Lpx,
+                 bx = Ux.epx >= 0,
```

#### 3746. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29236-L29240` → after: `L28223-L28227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28223-L28227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28223-L28227) · [Before (L29236-L29240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29236-L29240)

```diff
-                 mb = !!Hb.oQb,
-                 wb = !rb && !mb && (Hb.MQb || Sb && Lb.some((bb => Qb.XF.nQb(bb)))),
-                 Xb = Lb.map((bb => xb(bb, Qb.eF.hT, wb))),
-                 Gb = rb ? fb.t.opaque : wb ? fb.t.alphaTest : null;
-               (0, fb.ob)(bb, {
+                 zx = !!Ux.Cpx,
+                 ax = !Fx && !zx && (Ux.Tpx || bx && px.some((xx => gx.ks.rpx(xx)))),
+                 wx = px.map((xx => hx(xx, gx.Ts.Rl, ax))),
+                 Nx = Fx ? fx.r.opaque : ax ? fx.r.alphaTest : null;
+               (0, fx.kb)(xx, {
```

#### 3747. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29249` → after: `L28236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28236) · [Before (L29249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29249)

```diff
-                 wk: Tb
+                 LI: lx
```

#### 3748. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29255-L29256` → after: `L28242-L28243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28242-L28243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28242-L28243) · [Before (L29255-L29256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29255-L29256)

```diff
-                   pixels: null !== (kb = Hb.OQb) && void 0 !== kb ? kb : null,
-                   layerWidth: null !== (ib = Hb.BQb) && void 0 !== ib ? ib : null
+                   pixels: null !== (Ix = Ux.Xpx) && void 0 !== Ix ? Ix : null,
+                   layerWidth: null !== (cx = Ux.Dpx) && void 0 !== cx ? cx : null
```

#### 3749. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29258-L29259` → after: `L28245-L28246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28245-L28246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28245-L28246) · [Before (L29258-L29259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29258-L29259)

```diff
-                 (0, fb.v)(bb, Vb.f, (0, Fb.e)(Yb, Xb, Tb, Qb.eF.HT(), !0))
-               } else Tb && (0, fb.v)(bb, Yb.b, (0, Yb.d)(Tb[0] + 1, Tb[2]))
+                 (0, fx.v)(xx, Px.g, (0, sx.h)(Zx, wx, lx, gx.Ts.vl(), !0))
+               } else lx && (0, fx.v)(xx, Zx.d, (0, Zx.i)(lx[0] + 1, lx[2]))
```

#### 3750. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29262` → after: `L28249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28249) · [Before (L29262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29262)

```diff
-               return Gb(bb) || !bb.wT && bb.pQb.length > 0 && !!bb.oQb && !!bb.jQb
+               return Nx(xx) || !xx.Ll && xx.Lpx.length > 0 && !!xx.Cpx && !!xx.Hpx
```

#### 3751. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29275` → after: `L28262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28262) · [Before (L29275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29275)

```diff
-         return (0, fb.cb)(this._terrainIDtoMatObject[bb])
+         return (0, fx.db)(this._terrainIDtoMatObject[xx])
```

#### 3752. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29278-L29280` → after: `L28265-L28267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28265-L28267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28265-L28267) · [Before (L29278-L29280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29278-L29280)

```diff
-         const Lb = (0, fb.cb)(bb).diffuseTexture;
-         Lb.mirror && (Lb.mirror.hasAlpha = !0), Lb.hasAlpha = !0, (0, wb.T)(bb, {
-           transparencyMode: fb.t.alphaTest,
+         const px = (0, fx.db)(xx).diffuseTexture;
+         px.mirror && (px.mirror.hasAlpha = !0), px.hasAlpha = !0, (0, ax.S)(xx, {
+           transparencyMode: fx.r.alphaTest,
```

#### 3753. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29287` → after: `L28274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28274) · [Before (L29287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29287)

```diff
-       return !bb.wT && 0 === bb.pQb.length && bb.alpha > 0 && bb.alpha < 1
+       return !xx.Ll && 0 === xx.Lpx.length && xx.alpha > 0 && xx.alpha < 1
```

#### 3754. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29297` → after: `L28284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28284) · [Before (L29297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29297)

```diff
-       return bb.IQb ? bb.EQb >= 0 ? "atlasLayer" : "ownMaterial" : null
+       return xx.Bpx ? xx.epx >= 0 ? "atlasLayer" : "ownMaterial" : null
```

#### 3755. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29310` → after: `L28297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28297) · [Before (L29310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29310)

```diff
-       return (0, mb.A)(Lb, {
+       return (0, zx.t)(px, {
```

#### 3756. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29314` → after: `L28301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28301) · [Before (L29314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29314)

```diff
-         samplingMode: mb.k.nearestNearestMipLinear,
+         samplingMode: zx.h.nearestNearestMipLinear,
```

#### 3757. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29324-L29326` → after: `L28311-L28313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28311-L28313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28311-L28313) · [Before (L29324-L29326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29324-L29326)

```diff
-         eF: Vb
-       } = bb, rb = (0, fb.y)(Lb, Vb.hT);
-       (0, fb.ob)(rb, wb.b), null === Qb || void 0 === Qb || Qb(rb);
+         Ts: Px
+       } = xx, Fx = (0, fx.w)(px, Px.Rl);
+       (0, fx.kb)(Fx, ax.d), null === gx || void 0 === gx || gx(Fx);
```

#### 3758. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29328` → after: `L28315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28315) · [Before (L29328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29328)

```diff
-       return Yb && ib.add(mb), (0, fb.v)(rb, Sb.g, (0, Sb.j)(Vb, mb, Yb)), (0, Hb.d)(rb, (0, Ab.c)(bb)), (0, wb.l)(mb), mb
+       return Zx && cx.add(zx), (0, fx.v)(Fx, bx.j, (0, bx.k)(Px, zx, Zx)), (0, Ux.c)(Fx, (0, kx.b)(xx)), (0, ax.o)(zx), zx
```

#### 3759. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29331` → after: `L28318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28318) · [Before (L29331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29331)

```diff
-   40970: (bb, Lb, Qb) => {
+   41026: (xx, px, gx) => {
```

#### 3760. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29333-L29334` → after: `L28320-L28321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28320-L28321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28320-L28321) · [Before (L29333-L29334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29333-L29334)

```diff
-       c: () => ab,
-       f: () => fb
+       d: () => vx,
+       e: () => fx
```

#### 3761. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29336-L29340` → after: `L28323-L28327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28323-L28327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28323-L28327) · [Before (L29336-L29340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29336-L29340)

```diff
-     var Yb = Qb(4968),
-       Vb = Qb(40976),
-       Hb = Qb(40981),
-       Sb = Qb(40988),
-       rb = Qb(40994);
+     var Zx = gx(4984),
+       Px = gx(41032),
+       Ux = gx(41040),
+       bx = gx(41044),
+       Fx = gx(41047);
```

#### 3762. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29348` → after: `L28335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28335) · [Before (L29348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29348)

```diff
-       const Yb = bb.MG(),
+       const Zx = xx.uN(),
```

#### 3763. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29356` → after: `L28343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28343) · [Before (L29356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29356)

```diff
-             Vb = (0, Hb.h)(new Uint32Array(6 * Yb), Yb),
+             Px = (0, Ux.e)(new Uint32Array(6 * Zx), Zx),
```

#### 3764. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29361` → after: `L28348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28348) · [Before (L29361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29361)

```diff
-           return Qb ? bb._releaseBuffer(Qb.buffer) : bb.pG.addOnce((() => {
+           return gx ? xx._releaseBuffer(gx.buffer) : xx.SN.addOnce((() => {
```

#### 3765. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29388` → after: `L28375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28375) · [Before (L29388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29388)

```diff
-         this.terrainMatManager = bb, this.babylon = Lb, this.aF = Qb, this.releasesCpuCopies = Yb
+         this.terrainMatManager = xx, this.babylon = px, this.Is = gx, this.releasesCpuCopies = Zx
```

#### 3766. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29394` → after: `L28381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28381) · [Before (L29394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29394)

```diff
-             Qb && (0, rb.i)(Qb.getWrapperBuffer())
+             gx && (0, Fx.h)(gx.getWrapperBuffer())
```

#### 3767. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29400` → after: `L28387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28387) · [Before (L29400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29400)

```diff
-           jG: Lb
+           rN: px
```

#### 3768. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29402` → after: `L28389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28389) · [Before (L29402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29402)

```diff
-           aF: Qb
+           Is: gx
```

#### 3769. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29411` → after: `L28398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28398) · [Before (L29411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29411)

```diff
-           IG: Ab,
+           mN: kx,
```

#### 3770. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29415-L29416` → after: `L28402-L28403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28402-L28403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28402-L28403) · [Before (L29415-L29416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29415-L29416)

```diff
-         bb.EG || console.warn(`assignMeshData: chunk mesh "${bb.name}" missing doNotSyncBoundingInfo`), bb.name = `chunk_${Ab}_${Fb}`;
-         const Xb = (0, Vb.j)(rb),
+         xx.EN || console.warn(`assignMeshData: chunk mesh "${xx.name}" missing doNotSyncBoundingInfo`), xx.name = `chunk_${kx}_${sx}`;
+         const wx = (0, Px.i)(Fx),
```

#### 3771. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29418-L29419` → after: `L28405-L28406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28405-L28406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28405-L28406) · [Before (L29418-L29419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29418-L29419)

```diff
-           Tb = Lb.GG ? (0, Sb.c)(Lb.GG) : Gb > 0 ? function(bb) {
-             return (!mb || mb.length < bb) && (mb = new Float32Array(bb).fill(Yb.i)), mb.subarray(0, bb)
+           lx = px.HN ? (0, bx.c)(px.HN) : Nx > 0 ? function(xx) {
+             return (!zx || zx.length < xx) && (zx = new Float32Array(xx).fill(Zx.h)), zx.subarray(0, xx)
```

#### 3772. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29423` → after: `L28410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28410) · [Before (L29423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29423)

```diff
-         bb.material = null !== kb && void 0 !== kb ? kb : this.terrainMatManager.OG(Fb)
+         xx.material = null !== Ix && void 0 !== Ix ? Ix : this.terrainMatManager.jN(sx)
```

#### 3773. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29434` → after: `L28421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28421) · [Before (L29434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29434)

```diff
-             return Yb ? Yb.getWrapperBuffer() === fb : !Qb
+             return Zx ? Zx.getWrapperBuffer() === fx : !gx
```

#### 3774. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29446` → after: `L28433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28433) · [Before (L29446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29446)

```diff
-           VF: fb,
+           xs: fx,
```

#### 3775. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29448` → after: `L28435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28435) · [Before (L29448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29448)

```diff
-         } = this.babylon, Fb = bb.MG(), wb = function(bb) {
+         } = this.babylon, sx = xx.uN(), ax = function(xx) {
```

#### 3776. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29460` → after: `L28447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28447) · [Before (L29460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29460)

```diff
-           EL: ib,
+           Gp: cx,
```

#### 3777. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29465` → after: `L28452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28452) · [Before (L29465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29465)

```diff
-         } = Vb.i;
+         } = Px.g;
```

#### 3778. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29470` → after: `L28457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28457) · [Before (L29470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29470)

```diff
-         xb.useBoundingInfoFromGeometry || (xb.useBoundingInfoFromGeometry = !0, xb._boundingInfo = this.newChunkBoundingInfo()), bb.setVerticesBuffer(Tb("position", ib, 3, mb.FLOAT, !1), !0, Yb), Xb(bb, Yb, Sb.length), bb.BG(), rb && bb.setVerticesData("aPackedLightLevels", kb(rb … [truncated]
+         hx.useBoundingInfoFromGeometry || (hx.useBoundingInfoFromGeometry = !0, hx._boundingInfo = this.newChunkBoundingInfo()), xx.setVerticesBuffer(lx("position", cx, 3, zx.FLOAT, !1), !0, Zx), wx(xx, Zx, bx.length), xx.RN(), Fx && xx.setVerticesData("aPackedLightLevels", Ix(Fx … [truncated]
```

#### 3779. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29474` → after: `L28461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28461) · [Before (L29474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29474)

```diff
-   40953: (bb, Lb, Qb) => {
+   41019: (xx, px, gx) => {
```

#### 3780. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29479` → after: `L28465-L28466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28465-L28466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28465-L28466) · [Before (L29479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29479)

```diff
-       i: () => pb
+       i: () => Xx,
+       l: () => Bx
```

#### 3781. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29483` → after: `L28470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28470) · [Before (L29483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29483)

```diff
-         this.Uw = new Float64Array(54), this.useSeed = !1, this.seed = null
+         this.fw = new Float64Array(54), this.useSeed = !1, this.seed = null
```

#### 3782. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29495` → after: `L28482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28482) · [Before (L29495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29495)

```diff
-         Uw: bb.Uw,
+         fw: xx.fw,
```

#### 3783. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29502` → after: `L28489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28489) · [Before (L29502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29502)

```diff
-         this.enabled = !0, this.SF = new WeakMap, this.inFlight = new WeakMap
+         this.enabled = !0, this.gs = new WeakMap, this.inFlight = new WeakMap
```

#### 3784. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29505-L29508` → after: `L28492-L28495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28492-L28495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28492-L28495) · [Before (L29505-L29508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29505-L29508)

```diff
-         const Yb = this.SF.get(bb);
-         return !!Yb && (Yb.GG !== Lb ? (this.SF.delete(bb), !1) : this.enabled && function(bb, Lb) {
-           const Qb = bb.Uw,
-             Yb = Lb.Uw;
+         const Zx = this.gs.get(xx);
+         return !!Zx && (Zx.HN !== px ? (this.gs.delete(xx), !1) : this.enabled && function(xx, px) {
+           const gx = xx.fw,
+             Zx = px.fw;
```

#### 3785. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29521-L29522` → after: `L28508-L28509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28508-L28509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28508-L28509) · [Before (L29521-L29522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29521-L29522)

```diff
-         const Qb = this.SF.get(bb);
-         if (Qb && Qb.GG === Lb) return Qb.inputs.seed
+         const gx = this.gs.get(xx);
+         if (gx && gx.HN === px) return gx.inputs.seed
```

#### 3786. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29533` → after: `L28520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28520) · [Before (L29533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29533)

```diff
-           if (this.inFlight.delete(bb), "clientBfs" === Qb) return void this.SF.set(bb, {
+           if (this.inFlight.delete(xx), "clientBfs" === gx) return void this.gs.set(xx, {
```

#### 3787. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29535` → after: `L28522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28522) · [Before (L29535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29535)

```diff
-             GG: Yb
+             HN: Zx
```

#### 3788. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29537-L29538` → after: `L28524-L28525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28524-L28525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28524-L28525) · [Before (L29537-L29538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29537-L29538)

```diff
-           const Lb = this.SF.get(bb);
-           if ("reused" === Qb && Lb) return void this.SF.set(bb, {
+           const px = this.gs.get(xx);
+           if ("reused" === gx && px) return void this.gs.set(xx, {
```

#### 3789. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29540` → after: `L28527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28527) · [Before (L29540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29540)

```diff
-             GG: Yb
+             HN: Zx
```

#### 3790. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29543` → after: `L28530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28530) · [Before (L29543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29543)

```diff
-         this.SF.delete(bb)
+         this.gs.delete(xx)
```

#### 3791. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29546-L29548` → after: `L28533-L28535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28533-L28535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28533-L28535) · [Before (L29546-L29548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29546-L29548)

```diff
-     var Sb = Qb(4965),
-       rb = Qb(4968),
-       fb = Qb(40961);
+     var bx = gx(4982),
+       Fx = gx(4984),
+       fx = gx(41024);
```

#### 3792. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29561-L29563` → after: `L28548-L28550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28548-L28550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28548-L28550) · [Before (L29561-L29563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29561-L29563)

```diff
-     var Ab = Qb(40970),
-       Fb = Qb(40988),
-       wb = Qb(40997);
+     var kx = gx(41026),
+       sx = gx(41044),
+       ax = gx(41053);
```

#### 3793. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29567` → after: `L28554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28554) · [Before (L29567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29567)

```diff
-         this.material = null, this.visibility = 1, this.vertexCount = 0, this.metadata = {}, this.bC = Xb, this.lG = !1
+         this.material = null, this.visibility = 1, this.vertexCount = 0, this.metadata = {}, this.iH = wx, this.DN = !1
```

#### 3794. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29570` → after: `L28557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28557) · [Before (L29570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29570)

```diff
-         return this.lG
+         return this.DN
```

#### 3795. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29573` → after: `L28560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28560) · [Before (L29573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29573)

```diff
-         this.lG = !0
+         this.DN = !0
```

#### 3796. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29576-L29577` → after: `L28563-L28564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28563-L28564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28563-L28564) · [Before (L29576-L29577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29576-L29577)

```diff
-     var Tb = Qb(40999),
-       kb = Qb(41008);
+     var lx = gx(41060),
+       Ix = gx(41069);
```

#### 3797. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29651-L29654` → after: `L28638-L28641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28638-L28641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28638-L28641) · [Before (L29651-L29654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29651-L29654)

```diff
-     var ab = Qb(41019),
-       lb = Qb(41028);
-     var Nb = Qb(41033),
-       sb = Qb(41040);
+     var vx = gx(41080),
+       dx = gx(41083);
+     var Yx = gx(41091),
+       qx = gx(41093);
```

#### 3798. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29659` → after: `L28646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28646) · [Before (L29659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29659)

```diff
-         this.budget = bb, this.zA = new Map, this.heldBytes = 0, this.jobs = 0, this.forgotten = [], this.forgetAll = !1
+         this.budget = xx, this.vk = new Map, this.heldBytes = 0, this.jobs = 0, this.forgotten = [], this.forgetAll = !1
```

#### 3799. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29675-L29676` → after: `L28662-L28663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28662-L28663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28662-L28663) · [Before (L29675-L29676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29675-L29676)

```diff
-           const Fb = fb.UG;
-           let wb = this.zA.get(Ab);
+           const sx = fx.fl;
+           let ax = this.vk.get(kx);
```

#### 3800. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29686` → after: `L28673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28673) · [Before (L29686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29686)

```diff
-           }, this.zA.set(Ab, wb)), wb.version = Fb, wb.bytes = Xb.byteLength, wb.used = Yb, this.heldBytes += Xb.byteLength, Hb.push(Ab), Sb.push(Xb)
+           }, this.vk.set(kx, ax)), ax.version = sx, ax.bytes = wx.byteLength, ax.used = Zx, this.heldBytes += wx.byteLength, Ux.push(kx), bx.push(wx)
```

#### 3801. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29688` → after: `L28675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28675) · [Before (L29688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29688)

```diff
-         this.heldBytes > this.budget && this.zA.size > xb && this.forgetOldest(Yb);
+         this.heldBytes > this.budget && this.vk.size > hx && this.forgetOldest(Zx);
```

#### 3802. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29699` → after: `L28686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28686) · [Before (L29699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29699)

```diff
-         const Lb = [...this.zA].sort(((bb, Lb) => {
+         const px = [...this.vk].sort(((xx, px) => {
```

#### 3803. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29708` → after: `L28695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28695) · [Before (L29708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29708)

```diff
-           this.zA.delete(Qb), this.heldBytes -= Yb, this.forgotten.push(Qb)
+           this.vk.delete(gx), this.heldBytes -= Zx, this.forgotten.push(gx)
```

#### 3804. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29712-L29713` → after: `L28699-L28700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28699-L28700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28699-L28700) · [Before (L29712-L29713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29712-L29713)

```diff
-         const Lb = this.zA.get(bb);
-         Lb && (this.zA.delete(bb), this.heldBytes -= Lb.bytes, this.forgotten.push(bb))
+         const px = this.vk.get(xx);
+         px && (this.vk.delete(xx), this.heldBytes -= px.bytes, this.forgotten.push(xx))
```

#### 3805. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29716` → after: `L28703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28703) · [Before (L29716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29716)

```diff
-         this.zA.clear(), this.heldBytes = 0, this.forgotten = [], this.forgetAll = !0
+         this.vk.clear(), this.heldBytes = 0, this.forgotten = [], this.forgetAll = !0
```

#### 3806. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29719` → after: `L28706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28706) · [Before (L29719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29719)

```diff
-         return this.zA.size
+         return this.vk.size
```

#### 3807. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29728` → after: `L28715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28715) · [Before (L29728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29728)

```diff
-         this.capacity = bb, this.zA = new Map, this.job = 1, this.forgotten = [], this.forgetAll = !1
+         this.capacity = xx, this.vk = new Map, this.job = 1, this.forgotten = [], this.forgetAll = !1
```

#### 3808. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29731` → after: `L28718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28718) · [Before (L29731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29731)

```diff
-         const Qb = this.zA.get(bb);
+         const gx = this.vk.get(xx);
```

#### 3809. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29741-L29743` → after: `L28728-L28730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28728-L28730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28728-L28730) · [Before (L29741-L29743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29741-L29743)

```diff
-           }] of this.zA) {
-           if (this.zA.size <= this.capacity) break;
-           Vb !== this.job && (this.zA.delete(Yb), this.forgotten.push(Yb))
+           }] of this.vk) {
+           if (this.vk.size <= this.capacity) break;
+           Px !== this.job && (this.vk.delete(Zx), this.forgotten.push(Zx))
```

#### 3810. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29752` → after: `L28739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28739) · [Before (L29752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29752)

```diff
-         Lb.job = this.job, this.zA.delete(bb), this.zA.set(bb, Lb)
+         px.job = this.job, this.vk.delete(xx), this.vk.set(xx, px)
```

#### 3811. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29755` → after: `L28742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28742) · [Before (L29755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29755)

```diff
-         this.zA.delete(bb) && this.forgotten.push(bb)
+         this.vk.delete(xx) && this.forgotten.push(xx)
```

#### 3812. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29759` → after: `L28746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28746) · [Before (L29759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29759)

```diff
-         (null === (Qb = this.zA.get(bb)) || void 0 === Qb ? void 0 : Qb.tag) === Lb && this.drop(bb)
+         (null === (gx = this.vk.get(xx)) || void 0 === gx ? void 0 : gx.tag) === px && this.drop(xx)
```

#### 3813. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29762` → after: `L28749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28749) · [Before (L29762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29762)

```diff
-         this.zA.clear(), this.forgotten = [], this.forgetAll = !0
+         this.vk.clear(), this.forgotten = [], this.forgetAll = !0
```

#### 3814. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29765` → after: `L28752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28752) · [Before (L29765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29765)

```diff
-         return this.zA.size
+         return this.vk.size
```

#### 3815. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29811` → after: `L28798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28798) · [Before (L29811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29811)

```diff
-         return null !== (bb = null === (Lb = this.busynessTracker) || void 0 === Lb ? void 0 : Lb.totalInFlightCount) && void 0 !== bb ? bb : 0
+         return null !== (xx = null === (px = this.busynessTracker) || void 0 === px ? void 0 : px.totalInFlightCount) && void 0 !== xx ? xx : 0
```

#### 3816. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29827` → after: `L28814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28814) · [Before (L29827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29827)

```diff
-         this.gw = bb, this.terrainMatManager = Lb, this.babylon = Qb, this.opts = Yb, this.allTerrainMaterials = void 0, this._defaultMaterial = void 0, this.meshBuilder = void 0, this.workers = [], this.busynessTracker = null, this.workersStopped = !1, this.workerScanStartIndex  … [truncated]
+         this.Va = xx, this.terrainMatManager = px, this.babylon = gx, this.opts = Zx, this.allTerrainMaterials = void 0, this._defaultMaterial = void 0, this.meshBuilder = void 0, this.workers = [], this.busynessTracker = null, this.workersStopped = !1, this.workerScanStartIndex  … [truncated]
```

#### 3817. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29830` → after: `L28817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28817) · [Before (L29830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29830)

```diff
-             return !(null === (Lb = this.currentChunkOf(bb)) || void 0 === Lb || !Lb.ZG)
+             return !(null === (px = this.currentChunkOf(xx)) || void 0 === px || !px.zl)
```

#### 3818. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29843` → after: `L28830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28830) · [Before (L29843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29843)

```diff
-           IG: null,
+           mN: null,
```

#### 3819. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29845-L29848` → after: `L28832-L28835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28832-L28835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28832-L28835) · [Before (L29845-L29848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29845-L29848)

```diff
-           kG: !1,
-           wG: !1,
-           uX: null,
-           NG: null
+           eN: !1,
+           TN: !1,
+           PN: null,
+           JN: null
```

#### 3820. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29852-L29854` → after: `L28839-L28841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28839-L28841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28839-L28841) · [Before (L29852-L29854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29852-L29854)

```diff
-           return (null === (Lb = Qb) || void 0 === Lb ? void 0 : Lb.version) !== bb.UG && (Qb = {
-             version: bb.UG,
-             runs: this.gw.IF.vG.encode(bb.Uw)
+           return (null === (px = gx) || void 0 === px ? void 0 : px.version) !== xx.fl && (gx = {
+             version: xx.fl,
+             runs: this.Va.ys.sl.encode(xx.fw)
```

#### 3821. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29856` → after: `L28843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28843) · [Before (L29856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29856)

```diff
-         }, this.allTerrainMaterials = Lb.allMaterials, this._defaultMaterial = Lb._defaultMat, this.aF = null !== (Vb = Yb.aF) && void 0 !== Vb ? Vb : 32
+         }, this.allTerrainMaterials = px.allMaterials, this._defaultMaterial = px._defaultMat, this.Is = null !== (Px = Zx.Is) && void 0 !== Px ? Px : 32
```

#### 3822. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29862-L29870` → after: `L28849-L28857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28849-L28857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28849-L28857) · [Before (L29862-L29870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29862-L29870)

```diff
-           XF: Vb,
-           eF: Hb
-         } = this.gw;
-         this.chunkStandIns = !(null === (bb = Hb.dG) || void 0 === bb || !bb.terrain);
-         const Sb = Vb.gX,
-           rb = Hb.bT,
-           fb = Hb.eG === Hb.JG[0],
-           mb = Vb.LT,
-           Fb = Vb.QT,
+           ks: Px,
+           Ts: Ux
+         } = this.Va;
+         this.chunkStandIns = !(null === (xx = Ux.al) || void 0 === xx || !xx.terrain);
+         const bx = Px.Vw,
+           Fx = Ux.wl,
+           fx = Ux.MN === Ux.VN[0],
+           zx = Px.Nl,
+           sx = Px.ll,
```

#### 3823. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29872-L29876` → after: `L28859-L28863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28859-L28863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28859-L28863) · [Before (L29872-L29876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29872-L29876)

```diff
-           Xb = Hb.JG,
-           Gb = Hb.eG,
-           kb = Vb.YT,
-           ib = Vb.VT,
-           ab = this.gw.FG ? function(bb, Lb) {
+           wx = Ux.VN,
+           Nx = Ux.MN,
+           Ix = Px.Il,
+           cx = Px.cl,
+           vx = this.Va.LN ? function(xx, px) {
```

#### 3824. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29885-L29887` → after: `L28872-L28874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28872-L28874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28872-L28874) · [Before (L29885-L29887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29885-L29887)

```diff
-           }(Fb, Vb.qG) : null,
-           Nb = (Hb.dG ? !(null === (Lb = Hb.dG.terrain) || void 0 === Lb || !Lb.faceGroups) : Hb.HT()) ? this.listFaceGroupTerrainIds(wb) : [],
-           sb = Hb.dG ? Tb.u : Tb.c;
+           }(sx, Px.gl) : null,
+           Yx = (Ux.al ? !(null === (px = Ux.al.terrain) || void 0 === px || !px.faceGroups) : Ux.vl()) ? this.listFaceGroupTerrainIds(ax) : [],
+           qx = Ux.al ? lx.o : lx.d;
```

#### 3825. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29889-L29891` → after: `L28876-L28878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28876-L28878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28876-L28878) · [Before (L29889-L29891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29889-L29891)

```diff
-         (Hb.dG ? !(null === (Qb = Hb.dG.terrain) || void 0 === Qb || !Qb.visibilityGraph) : Hb.HT()) && (xb = this.listVisOccluders(mb, Fb, wb), this.visibility = new lb.b(xb, mb, ((bb, Lb, Qb, Yb) => this.settledAirStamp(bb, Lb, Qb, Yb)), this.visAirSource()), this.visibility.bu … [truncated]
-         const zb = Hb.dG ? null : Hb.engine,
-           Pb = !!zb && (null !== (Yb = zb.ST) && void 0 !== Yb ? Yb : 0) >= 2;
+         (Ux.al ? !(null === (gx = Ux.al.terrain) || void 0 === gx || !gx.visibilityGraph) : Ux.vl()) && (hx = this.listVisOccluders(zx, sx, ax), this.visibility = new dx.b(hx, zx, ((xx, px, gx, Zx) => this.settledAirStamp(xx, px, gx, Zx)), this.visAirSource()), this.visibility.bu … [truncated]
+         const nx = Ux.al ? null : Ux.engine,
+           ox = !!nx && (null !== (Zx = nx.dl) && void 0 !== Zx ? Zx : 0) >= 2;
```

#### 3826. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29903` → after: `L28890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28890) · [Before (L29903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29903)

```diff
-         this.meshBuilder = new Ab.c(this.terrainMatManager, this.babylon, this.aF, Pb);
+         this.meshBuilder = new kx.d(this.terrainMatManager, this.babylon, this.Is, ox);
```

#### 3827. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29905-L29907` → after: `L28892-L28894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28892-L28894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28892-L28894) · [Before (L29905-L29907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29905-L29907)

```diff
-           rT: gb,
-           fT: Jb,
-           mT: eb
+           Yl: Lx,
+           ql: Tx,
+           hl: Cx
```

#### 3828. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29909` → after: `L28896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28896) · [Before (L29909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29909)

```diff
-           aF: this.aF,
+           Is: this.Is,
```

#### 3829. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29916-L29917` → after: `L28903-L28904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28903-L28904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28903-L28904) · [Before (L29916-L29917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29916-L29917)

```diff
-           JG: Xb,
-           eG: Gb,
+           VN: wx,
+           MN: Nx,
```

#### 3830. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29938-L29939` → after: `L28925-L28926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28925-L28926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28925-L28926) · [Before (L29938-L29939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29938-L29939)

```diff
-         const Lb = null !== (bb = this.opts.meshingWorkerCount) && void 0 !== bb ? bb : 1;
-         this.busynessTracker = new fb.d(Lb), this.busynessTracker.markWindowStart(), this.endWorkers();
+         const px = null !== (xx = this.opts.meshingWorkerCount) && void 0 !== xx ? xx : 1;
+         this.busynessTracker = new fx.b(px), this.busynessTracker.markWindowStart(), this.endWorkers();
```

#### 3831. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29949` → after: `L28936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28936) · [Before (L29949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29949)

```diff
-         null !== this.busynessTracker && (this.endWorkers(), this.workersStopped || (this.resultQueue.drainAll(), this.lostWorkers.clear(), this.retiredWorkers.clear(), this.workerReplacements.length = 0, this.jobsTowardRefill.length = 0, this.lostCauses.length = 0, this.workerSc … [truncated]
+         null !== this.busynessTracker && (this.endWorkers(), this.workersStopped || (this.resultQueue.drainAll(), this.lostWorkers.clear(), this.retiredWorkers.clear(), this.workerReplacements.length = 0, this.jobsTowardRefill.length = 0, this.lostCauses.length = 0, this.workerSc … [truncated]
```

#### 3832. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29953` → after: `L28940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28940) · [Before (L29953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29953)

```diff
-         for (const Qb of new Set(Object.values(bb)))(0, Tb.x)(this.terrainMatManager.getModel(Qb)) && Lb.push(Qb);
+         for (const gx of new Set(Object.values(xx)))(0, lx.s)(this.terrainMatManager.getModel(gx)) && px.push(gx);
```

#### 3833. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29966` → after: `L28953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28953) · [Before (L29966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29966)

```diff
-               const bb = this.gw.XF.FT(Yb),
+               const xx = this.Va.ks.ol(Zx),
```

#### 3834. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29969` → after: `L28956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28956) · [Before (L29969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29969)

```diff
-               rb = !!bb && (0, ab.q)(Hb, (0, sb.m)(bb), !!bb.wT), Vb.set(Yb, rb)
+               Fx = !!xx && (0, vx.p)(Ux, (0, qx.j)(xx), !!xx.Ll), Px.set(Zx, Fx)
```

#### 3835. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29981-L29982` → after: `L28968-L28969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28968-L28969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28968-L28969) · [Before (L29981-L29982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29981-L29982)

```diff
-         const Hb = bb.NG,
-           Sb = (null !== (Lb = Hb.get(-1, 0, 0)) && void 0 !== Lb && Lb.Uw ? 1 : 0) | (null !== (Qb = Hb.get(0, -1, 0)) && void 0 !== Qb && Qb.Uw ? 2 : 0) | (null !== (Yb = Hb.get(0, 0, -1)) && void 0 !== Yb && Yb.Uw ? 4 : 0),
+         const Ux = xx.JN,
+           bx = (null !== (px = Ux.get(-1, 0, 0)) && void 0 !== px && px.fw ? 1 : 0) | (null !== (gx = Ux.get(0, -1, 0)) && void 0 !== gx && gx.fw ? 2 : 0) | (null !== (Zx = Ux.get(0, 0, -1)) && void 0 !== Zx && Zx.fw ? 4 : 0),
```

#### 3836. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29986-L29988` → after: `L28973-L28975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28973-L28975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28973-L28975) · [Before (L29986-L29988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29986-L29988)

```diff
-           const Lb = bb.Uw.data;
-           fb = (0, ab.s)(Lb, bb.kG, bb.size, Vb.occluders, this.visScratch, bb.uX), this.visKept.set(bb, {
-             voxelVersion: bb.UG,
+           const px = xx.fw.data;
+           fx = (0, vx.r)(px, xx.eN, xx.size, Px.occluders, this.visScratch, xx.PN), this.visKept.set(xx, {
+             voxelVersion: xx.fl,
```

#### 3837. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L29996` → after: `L28983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28983) · [Before (L29996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L29996)

```diff
-         return Lb && Lb.voxelVersion === bb.UG ? Lb.graphs : void 0
+         return px && px.voxelVersion === xx.fl ? px.graphs : void 0
```

#### 3838. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30003` → after: `L28990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28990) · [Before (L30003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30003)

```diff
-         void 0 === Hb ? Hb = Vb && null !== (Sb = Vb.graphs) && void 0 !== Sb ? Sb : null : Vb && this.visKept.set(bb, {
+         void 0 === Ux ? Ux = Px && null !== (bx = Px.graphs) && void 0 !== bx ? bx : null : Px && this.visKept.set(xx, {
```

#### 3839. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30007` → after: `L28994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28994) · [Before (L30007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30007)

```diff
-         this.visibility.setChunk(bb.i, bb.j, bb.k, Hb, Qb, null !== (Yb = null === Vb || void 0 === Vb ? void 0 : Vb.stamps) && void 0 !== Yb ? Yb : Kb)
+         this.visibility.setChunk(xx.i, xx.j, xx.k, Ux, gx, null !== (Zx = null === Px || void 0 === Px ? void 0 : Px.stamps) && void 0 !== Zx ? Zx : Hx)
```

#### 3840. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30010` → after: `L28997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR28997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L28997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L28997) · [Before (L30010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30010)

```diff
-         return this.chunkObjectId(bb) * 2 ** 24 + bb.XT[Lb] % 2 ** 24
+         return this.chunkObjectId(xx) * 2 ** 24 + xx.Tl[px] % 2 ** 24
```

#### 3841. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30018` → after: `L29005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29005) · [Before (L30018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30018)

```diff
-           Qb = bb.NG,
+           gx = xx.JN,
```

#### 3842. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30023` → after: `L29010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29010) · [Before (L30023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30023)

```diff
-           Lb[3 + Vb] = null !== Qb && void 0 !== Qb && Qb.Uw ? this.visStamp(Qb, Vb) : -1
+           px[3 + Px] = null !== gx && void 0 !== gx && gx.fw ? this.visStamp(gx, Px) : -1
```

#### 3843. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30030` → after: `L29017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29017) · [Before (L30030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30030)

```diff
-         null !== Qb && (bb.kG || Lb) && Qb(bb.i, bb.j, bb.k)
+         null !== gx && (xx.eN || px) && gx(xx.i, xx.j, xx.k)
```

#### 3844. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30033-L30034` → after: `L29020-L29021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29020-L29021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29020-L29021) · [Before (L30033-L30034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30033-L30034)

```diff
-         const Vb = this.gw.IF.kT.iT(bb, Lb, Qb);
-         return !Vb || !Vb.kG || Vb.GT || Vb.yG ? -1 : this.visStamp(Vb, Yb)
+         const Px = this.Va.ys.Bl.el(xx, px, gx);
+         return !Px || !Px.eN || Px.Cl || Px.Ul ? -1 : this.visStamp(Px, Zx)
```

#### 3845. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30037` → after: `L29024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29024) · [Before (L30037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30037)

```diff
-         const bb = this.gw.IF.kT;
+         const xx = this.Va.ys.Bl;
```

#### 3846. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30040` → after: `L29027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29027) · [Before (L30040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30040)

```diff
-           chunkAt: (Lb, Qb, Yb) => bb.iT(Lb, Qb, Yb),
+           chunkAt: (px, gx, Zx) => xx.el(px, gx, Zx),
```

#### 3847. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30044` → after: `L29031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29031) · [Before (L30044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30044)

```diff
-             if (!Yb.kG || Yb.GT || Yb.yG) Qb[0] = Qb[1] = Qb[2] = -1;
+             if (!Zx.eN || Zx.Cl || Zx.Ul) gx[0] = gx[1] = gx[2] = -1;
```

#### 3848. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30046` → after: `L29033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29033) · [Before (L30046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30046)

```diff
-               for (let Vb = 0; Vb < 3; Vb++) Qb[Vb] = Lb * 2 ** 24 + Yb.XT[Vb] % 2 ** 24
+               for (let Px = 0; Px < 3; Px++) gx[Px] = px * 2 ** 24 + Zx.Tl[Px] % 2 ** 24
```

#### 3849. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30071` → after: `L29058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29058) · [Before (L30071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30071)

```diff
-           null === (Yb = this.meshProbe) || void 0 === Yb || Yb.received(Vb), this.busynessTracker.onJobCompleted(bb), this.jobsInFlight[bb].delete(Vb.meshJobId), this._meshJobsDone++, this.queueBudget.jobDone(Vb.jobMs), this.refillReplacements(bb), !1 === Vb.lightOnlyUpdate && ( … [truncated]
+           null === (Zx = this.meshProbe) || void 0 === Zx || Zx.received(Px), this.busynessTracker.onJobCompleted(xx), this.jobsInFlight[xx].delete(Px.meshJobId), this._meshJobsDone++, this.queueBudget.jobDone(Px.jobMs), this.refillReplacements(xx), !1 === Px.lightOnlyUpdate && ( … [truncated]
```

#### 3850. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30087` → after: `L29074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29074) · [Before (L30087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30087)

```diff
-         return ++this.workerScanStartIndex >= Qb && (this.workerScanStartIndex = 0), bb >= 0 && bb < Qb && Yb(bb) === Sb ? bb : Hb
+         return ++this.workerScanStartIndex >= gx && (this.workerScanStartIndex = 0), xx >= 0 && xx < gx && Zx(xx) === bx ? xx : Ux
```

#### 3851. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30092` → after: `L29079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29079) · [Before (L30092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30092)

```diff
-         console.warn(`Meshing worker ${bb} was lost (${Qb}): queueing its ${Yb.size} jobs in flight again`);
+         console.warn(`Meshing worker ${xx} was lost (${gx}): queueing its ${Zx.size} jobs in flight again`);
```

#### 3852. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30095` → after: `L29082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29082) · [Before (L30095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30095)

```diff
-           this.busynessTracker.onJobCancelled(bb), null === (Vb = this.meshProbe) || void 0 === Vb || Vb.failed(Hb), Sb.yG === Hb && this.gw.IF.kT.iT(Sb.i, Sb.j, Sb.k) === Sb && (Sb.yG = 0, Sb.GT = !0, Sb.lT = !0, this.gw.IF.TT(Sb, !0))
+           this.busynessTracker.onJobCancelled(xx), null === (Px = this.meshProbe) || void 0 === Px || Px.failed(Ux), bx.Ul === Ux && this.Va.ys.Bl.el(bx.i, bx.j, bx.k) === bx && (bx.Ul = 0, bx.Cl = !0, bx.yl = !0, this.Va.ys.Hl(bx, !0))
```

#### 3853. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30106-L30107` → after: `L29093-L29094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29093-L29094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29093-L29094) · [Before (L30106-L30107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30106-L30107)

```diff
-           Yb = null !== (Lb = this.workerReplacements[bb]) && void 0 !== Lb ? Lb : 0;
-         if (Yb >= 3) this.retireWorker(bb, `3 replacements used: ${Qb}`);
+           Zx = null !== (px = this.workerReplacements[xx]) && void 0 !== px ? px : 0;
+         if (Zx >= 3) this.retireWorker(xx, `3 replacements used: ${gx}`);
```

#### 3854. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30113` → after: `L29100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29100) · [Before (L30113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30113)

```diff
-             return void this.retireWorker(bb, `no new worker (${Vb instanceof Error?Vb.message:String(Vb)}): ${Qb}`)
+             return void this.retireWorker(xx, `no new worker (${Px instanceof Error?Px.message:String(Px)}): ${gx}`)
```

#### 3855. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30115` → after: `L29102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29102) · [Before (L30115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30115)

```diff
-           this.lostWorkers.delete(bb), this.gw.NT(`Meshing worker ${bb} replaced (${Yb+1} of 3): ${Qb}`)
+           this.lostWorkers.delete(xx), this.Va.Dl(`Meshing worker ${xx} replaced (${Zx+1} of 3): ${gx}`)
```

#### 3856. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30121-L30122` → after: `L29108-L29109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29108-L29109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29108-L29109) · [Before (L30121-L30122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30121-L30122)

```diff
-         const Qb = (null !== (Lb = this.jobsTowardRefill[bb]) && void 0 !== Lb ? Lb : 0) + 1;
-         Qb < 1e3 ? this.jobsTowardRefill[bb] = Qb : (this.jobsTowardRefill[bb] = 0, this.workerReplacements[bb]--)
+         const gx = (null !== (px = this.jobsTowardRefill[xx]) && void 0 !== px ? px : 0) + 1;
+         gx < 1e3 ? this.jobsTowardRefill[xx] = gx : (this.jobsTowardRefill[xx] = 0, this.workerReplacements[xx]--)
```

#### 3857. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30125` → after: `L29112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29112) · [Before (L30125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30125)

```diff
-         if (this.workers[bb].terminate(), this.retiredWorkers.add(bb), this.gw.NT(`Meshing worker ${bb} is out for good, ${Lb}`), this.retiredWorkers.size === this.workers.length) {
+         if (this.workers[xx].terminate(), this.retiredWorkers.add(xx), this.Va.Dl(`Meshing worker ${xx} is out for good, ${px}`), this.retiredWorkers.size === this.workers.length) {
```

#### 3858. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30131` → after: `L29118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29118) · [Before (L30131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30131)

```diff
-         null !== Lb.message && this.gw.NT(`Meshing worker ${bb}: ${Lb.message}`);
+         null !== px.message && this.Va.Dl(`Meshing worker ${xx}: ${px.message}`);
```

#### 3859. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30136` → after: `L29123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29123) · [Before (L30136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30136)

```diff
-           const bb = null !== (Yb = Lb.message) && void 0 !== Yb ? Yb : `Wasm light failure: ${Qb}`,
+           const xx = null !== (Zx = px.message) && void 0 !== Zx ? Zx : `Wasm light failure: ${gx}`,
```

#### 3860. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30138` → after: `L29125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29125) · [Before (L30138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30138)

```diff
-           this.gw.sT(new Error(bb), {
+           this.Va.Jl(new Error(xx), {
```

#### 3861. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30141` → after: `L29128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29128) · [Before (L30141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30141)

```diff
-             deviceMemory: String(null !== Sb && void 0 !== Sb ? Sb : "unreported")
+             deviceMemory: String(null !== bx && void 0 !== bx ? bx : "unreported")
```

#### 3862. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30148` → after: `L29135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29135) · [Before (L30148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30148)

```diff
-         Lb.lost && this.markLost(bb, null !== (Sb = Lb.message) && void 0 !== Sb ? Sb : "no message")
+         px.lost && this.markLost(xx, null !== (bx = px.message) && void 0 !== bx ? bx : "no message")
```

#### 3863. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30162-L30166` → after: `L29149-L29153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29149-L29153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29149-L29153) · [Before (L30162-L30166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30162-L30166)

```diff
-         this.gw.NT(`Meshing worker ${bb} failed chunk (${Vb}, ${Hb}, ${rb}): ${mb}`), this.jobEnded(bb, fb), null === (Qb = this.meshProbe) || void 0 === Qb || Qb.failed(fb), Ab ? this.lightUnused(Vb, Hb, rb, fb) : (this.chunkMirrors[bb].reset(), this.lightMirrors[bb].reset()), F … [truncated]
-         const Gb = this.gw.IF.kT.iT(Vb, Hb, rb);
-         if (!Gb || Gb.yG !== fb) return;
-         Gb.yG = 0, Gb.GT = !0, Gb.lT = !0;
-         const Tb = null !== (Yb = this.meshFailures.get(Gb)) && void 0 !== Yb ? Yb : {
+         this.Va.Dl(`Meshing worker ${xx} failed chunk (${Px}, ${Ux}, ${Fx}): ${zx}`), this.jobEnded(xx, fx), null === (gx = this.meshProbe) || void 0 === gx || gx.failed(fx), kx ? this.lightUnused(Px, Ux, Fx, fx) : (this.chunkMirrors[xx].reset(), this.lightMirrors[xx].reset()), s … [truncated]
+         const Nx = this.Va.ys.Bl.el(Px, Ux, Fx);
+         if (!Nx || Nx.Ul !== fx) return;
+         Nx.Ul = 0, Nx.Cl = !0, Nx.yl = !0;
+         const lx = null !== (Zx = this.meshFailures.get(Nx)) && void 0 !== Zx ? Zx : {
```

#### 3864. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30173-L30175` → after: `L29160-L29162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29160-L29162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29160-L29162) · [Before (L30173-L30175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30173-L30175)

```diff
-           const bb = Tb.lostMesher >= 2 ? `lost its worker's mesher ${Tb.lostMesher} times` : Tb.refused >= 6 ? `was refused memory ${Tb.refused} times` : `failed ${Tb.failed} times in a row`;
-           this.gw.NT(`Meshing chunk (${Vb}, ${Hb}, ${rb}) ${bb}, so it is dropped until it reloads: ${mb}`)
-         } else this.meshFailures.set(Gb, Tb), this.gw.IF.TT(Gb, !0)
+           const xx = lx.lostMesher >= 2 ? `lost its worker's mesher ${lx.lostMesher} times` : lx.refused >= 6 ? `was refused memory ${lx.refused} times` : `failed ${lx.failed} times in a row`;
+           this.Va.Dl(`Meshing chunk (${Px}, ${Ux}, ${Fx}) ${xx}, so it is dropped until it reloads: ${zx}`)
+         } else this.meshFailures.set(Nx, lx), this.Va.ys.Hl(Nx, !0)
```

#### 3865. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30178` → after: `L29165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29165) · [Before (L30178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30178)

```diff
-         this.droppedChunks.add(bb), bb.GT = !1, bb.lT = !1, this.DG(bb)
+         this.droppedChunks.add(xx), xx.Cl = !1, xx.yl = !1, this.Fl(xx)
```

#### 3866. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30194-L30195` → after: `L29181-L29182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29181-L29182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29181-L29182) · [Before (L30194-L30195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30194-L30195)

```diff
-           IF: Lb
-         } = this.gw, {
+           ys: px
+         } = this.Va, {
```

#### 3867. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30199-L30200` → after: `L29186-L29187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29186-L29187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29186-L29187) · [Before (L30199-L30200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30199-L30200)

```diff
-         } = bb, Hb = Lb.kT.iT(Qb, Yb, Vb);
-         return Hb && Hb.yG === bb.meshJobId ? Lb.zT.includes(Qb, Yb, Vb) || Lb.PT.includes(Qb, Yb, Vb) ? null : Hb : null
+         } = xx, Ux = px.Bl.el(gx, Zx, Px);
+         return Ux && Ux.Ul === xx.meshJobId ? px.Kl.includes(gx, Zx, Px) || px.Wl.includes(gx, Zx, Px) ? null : Ux : null
```

#### 3868. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30203` → after: `L29190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29190) · [Before (L30203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30203)

```diff
-         bb.computedLightData && (0, Sb.m)(bb.computedLightData), this.lightUnused(bb.i, bb.j, bb.k, bb.meshJobId)
+         xx.computedLightData && (0, bx.u)(xx.computedLightData), this.lightUnused(xx.i, xx.j, xx.k, xx.meshJobId)
```

#### 3869. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30206` → after: `L29193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29193) · [Before (L30206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30206)

```diff
-         const Vb = this.gw.IF.kT.iT(bb, Lb, Qb);
+         const Px = this.Va.ys.Bl.el(xx, px, gx);
```

#### 3870. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30214` → after: `L29201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29201) · [Before (L30214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30214)

```diff
-           if (this.remeshesLostContext && (0, Nb.b)(this.gw.eF.engine)) return this.dropResult(bb), Lb.yG = 0, void this.chunksToRemeshOnRestore.add(Lb);
+           if (this.remeshesLostContext && (0, Yx.b)(this.Va.Ts.engine)) return this.dropResult(xx), px.Ul = 0, void this.chunksToRemeshOnRestore.add(px);
```

#### 3871. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30218` → after: `L29205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29205) · [Before (L30218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30218)

```diff
-             this.gw.NT(`Applying the mesh of chunk (${bb.i}, ${bb.j}, ${bb.k}) failed`, Qb)
+             this.Va.Dl(`Applying the mesh of chunk (${xx.i}, ${xx.j}, ${xx.k}) failed`, gx)
```

#### 3872. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30227` → after: `L29214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29214) · [Before (L30227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30227)

```diff
-         if (bb.yG = 0, this.meshFailures.delete(bb), bb.gT = !!Vb || bb.wG || bb.kG, !0 === Lb.lightOnlyUpdate) this.assignLightOnlyData(bb, Lb.lightDataArrays) || (bb.GT = !0, bb.lT = !0);
+         if (xx.Ul = 0, this.meshFailures.delete(xx), xx.tl = !!Px || xx.TN || xx.eN, !0 === px.lightOnlyUpdate) this.assignLightOnlyData(xx, px.lightDataArrays) || (xx.Cl = !0, xx.yl = !0);
```

#### 3873. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30230-L30231` → after: `L29217-L29218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29217-L29218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29217-L29218) · [Before (L30230-L30231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30230-L30231)

```diff
-           const Qb = this.gw.IF;
-           !Qb.JT && Lb.vertexDataInfo.length > 0 && (Qb.JT = !0, Qb.emit("JT")), this.visibility && void 0 !== Lb.visNegNeighbours && this.setVisibilityFromWorker(bb, Lb.visGraphs, Lb.visNegNeighbours)
+           const gx = this.Va.ys;
+           !gx.Ol && px.vertexDataInfo.length > 0 && (gx.Ol = !0, gx.emit("Ol")), this.visibility && void 0 !== px.visNegNeighbours && this.setVisibilityFromWorker(xx, px.visGraphs, px.visNegNeighbours)
```

#### 3874. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30233` → after: `L29220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29220) · [Before (L30233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30233)

```diff
-         if (bb.eT = null !== (Qb = Lb.faceLayout) && void 0 !== Qb ? Qb : null, Vb && "clientBfs" === Lb.lightSource || this.lightUnused(Lb.i, Lb.j, Lb.k, Lb.meshJobId), Vb) {
+         if (xx.Vl = null !== (gx = px.faceLayout) && void 0 !== gx ? gx : null, Px && "clientBfs" === px.lightSource || this.lightUnused(px.i, px.j, px.k, px.meshJobId), Px) {
```

#### 3875. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30239-L30241` → after: `L29226-L29228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29226-L29228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29226-L29228) · [Before (L30239-L30241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30239-L30241)

```diff
-           this.storeAndPropagateLight(bb, Vb, Lb.lb, "server" === Lb.lightSource), this.lightReuse.lightStored(bb, Lb.meshJobId, Lb.lightSource, Vb, Lb.lightSeedColumnsRead), Lb.lightSeedColumnsRead && (0, Sb.n)(Lb.lightSeedColumnsRead)
-         } else this.gw.KT.pT(bb);
-         bb.GT ? this.gw.IF.TT(bb, !0) : bb.ZG = !1, this.checkSkySeedAtReply(bb, !bb.GT), this.DG(bb), null === (Yb = this.meshProbe) || void 0 === Yb || Yb.applied(bb, Lb.meshJobId)
+           this.storeAndPropagateLight(xx, Px, px.Tx, "server" === px.lightSource), this.lightReuse.lightStored(xx, px.meshJobId, px.lightSource, Px, px.lightSeedColumnsRead), px.lightSeedColumnsRead && (0, bx.y)(px.lightSeedColumnsRead)
+         } else this.Va.Ml.Gl(xx);
+         xx.Cl ? this.Va.ys.Hl(xx, !0) : xx.zl = !1, this.checkSkySeedAtReply(xx, !xx.Cl), this.Fl(xx), null === (Zx = this.meshProbe) || void 0 === Zx || Zx.applied(xx, px.meshJobId)
```

#### 3876. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30244` → after: `L29231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29231) · [Before (L30244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30244)

```diff
-         bb.oT.length = 0
+         xx.ul.length = 0
```

#### 3877. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30248-L30251` → after: `L29235-L29238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29235-L29238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29235-L29238) · [Before (L30248-L30251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30248-L30251)

```diff
-         const Qb = null === (Lb = this.gw.eF.dG) || void 0 === Lb ? void 0 : Lb.terrain;
-         bb.oT.forEach((bb => {
-           this.gw.emit("removingTerrainMesh", bb), null === Qb || void 0 === Qb || Qb.removeChunkMesh(bb), bb.dispose()
-         })), bb.oT.length = 0, bb.eT = null
+         const gx = null === (px = this.Va.Ts.al) || void 0 === px ? void 0 : px.terrain;
+         xx.ul.forEach((xx => {
+           this.Va.emit("removingTerrainMesh", xx), null === gx || void 0 === gx || gx.removeChunkMesh(xx), xx.dispose()
+         })), xx.ul.length = 0, xx.Vl = null
```

#### 3878. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30265` → after: `L29252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29252) · [Before (L30265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30265)

```diff
-         if (this.lazyInitMeshingObjs(), bb.yG) return !1;
+         if (this.lazyInitMeshingObjs(), xx.Ul) return !1;
```

#### 3879. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30268-L30269` → after: `L29255-L29256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29255-L29256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29255-L29256) · [Before (L30268-L30269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30268-L30269)

```diff
-             if (!bb.wG) return !1;
-             const Lb = bb.NG,
+             if (!xx.TN) return !1;
+             const px = xx.JN,
```

#### 3880. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30271` → after: `L29258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29258) · [Before (L30271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30271)

```diff
-             if (Qb && !Qb.wG) return !1;
+             if (gx && !gx.TN) return !1;
```

#### 3881. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30273` → after: `L29260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29260) · [Before (L30273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30273)

```diff
-             if (Yb && !Yb.wG) return !1;
+             if (Zx && !Zx.TN) return !1;
```

#### 3882. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30275` → after: `L29262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29262) · [Before (L30275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30275)

```diff
-             if (Vb && !Vb.wG) return !1;
+             if (Px && !Px.TN) return !1;
```

#### 3883. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30277-L30278` → after: `L29264-L29265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29264-L29265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29264-L29265) · [Before (L30277-L30278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30277-L30278)

```diff
-           }(bb)) return this.meshFailures.delete(bb), this.assignMeshDataToChunk(bb, []), this.setVisibilityOnThisThread(bb), bb.gT = !0, this.gw.KT.pT(bb), this.checkHeldSkySeedReaders(bb), !0;
-         const Vb = this.gw.eF.jT;
+           }(xx)) return this.meshFailures.delete(xx), this.assignMeshDataToChunk(xx, []), this.setVisibilityOnThisThread(xx), xx.tl = !0, this.Va.Ml.Gl(xx), this.checkHeldSkySeedReaders(xx), !0;
+         const Px = this.Va.Ts.il;
```

#### 3884. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30281` → after: `L29268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29268) · [Before (L30281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30281)

```diff
-         Vb && (Hb = this.gw.IF.sG(bb.i, bb.k), fb = (0, rb.x)(bb.kG, bb.j, Hb));
+         Px && (Ux = this.Va.ys.QN(xx.i, xx.k), fx = (0, Fx.C)(xx.eN, xx.j, Ux));
```

#### 3885. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30284` → after: `L29271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29271) · [Before (L30284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30284)

```diff
-         this.providedLightEligible(bb, Hb) && bb.IT && bb.GG && (mb = bb.GG, Ab = bb.iG);
+         this.providedLightEligible(xx, Ux) && xx.rl && xx.HN && (zx = xx.HN, kx = xx.XN);
```

#### 3886. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30288` → after: `L29275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29275) · [Before (L30288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30288)

```diff
-         !Vb || fb || bb.wG || mb || (Xb = (0, Sb.g)(bb, rb.l), Fb = function(bb, Lb, Qb, Vb) {
+         !Px || fx || xx.TN || zx || (wx = (0, bx.i)(xx, Fx.k), sx = function(xx, px, gx, Px) {
```

#### 3887. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30290` → after: `L29277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29277) · [Before (L30290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30290)

```diff
-             Sb = Hb.Uw;
+             bx = Ux.fw;
```

#### 3888. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30296` → after: `L29283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29283) · [Before (L30296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30296)

```diff
-                 !Hb || Hb.kG && 0 !== (Yb | Qb | Vb) ? (Sb[rb] = -1, Sb[rb + 1] = -1) : (Sb[rb] = Lb(Hb), Sb[rb + 1] = Hb.UG)
+                 !Ux || Ux.eN && 0 !== (Zx | gx | Px) ? (bx[Fx] = -1, bx[Fx + 1] = -1) : (bx[Fx] = px(Ux), bx[Fx + 1] = Ux.fl)
```

#### 3889. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30299` → after: `L29286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29286) · [Before (L30299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30299)

```diff
-         }(bb.NG, this.chunkObjectIdOf, (0, rb.E)(bb.j, Hb), Xb), this.lightReuse.canReuse(bb, bb.GG, Fb) && (mb = bb.GG, Ab = bb.iG, wb = !0, (0, Sb.n)(Xb), Xb = null));
+         }(xx.JN, this.chunkObjectIdOf, (0, Fx.L)(xx.j, Ux), wx), this.lightReuse.canReuse(xx, xx.HN, sx) && (zx = xx.HN, kx = xx.XN, ax = !0, (0, bx.y)(wx), wx = null));
```

#### 3890. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30301` → after: `L29288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29288) · [Before (L30301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30301)

```diff
-           Tb = null === mb && bb.ET;
+           lx = null === zx && xx.ml;
```

#### 3891. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30303-L30304` → after: `L29290-L29291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29290-L29291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29290-L29291) · [Before (L30303-L30304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30303-L30304)

```diff
-             if (!bb.kG) return !1;
-             const Lb = bb.NG,
+             if (!xx.eN) return !1;
+             const px = xx.JN,
```

#### 3892. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30308` → after: `L29295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29295) · [Before (L30308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30308)

```diff
-             if (Vb && !Vb.kG && 0 !== Vb.uX[Qb - 1]) return !1;
+             if (Px && !Px.eN && 0 !== Px.PN[gx - 1]) return !1;
```

#### 3893. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30310` → after: `L29297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29297) · [Before (L30310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30310)

```diff
-             if (Hb && !Hb.kG && tb(Hb.Uw.data, (Qb - 1) * Yb, 1, Yb)) return !1;
+             if (Ux && !Ux.eN && tx(Ux.fw.data, (gx - 1) * Zx, 1, Zx)) return !1;
```

#### 3894. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30312` → after: `L29299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29299) · [Before (L30312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30312)

```diff
-             if (Sb && !Sb.kG && tb(Sb.Uw.data, Qb - 1, Qb, Yb)) return !1;
+             if (bx && !bx.eN && tx(bx.fw.data, gx - 1, gx, Zx)) return !1;
```

#### 3895. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30314-L30315` → after: `L29301-L29302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29301-L29302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29301-L29302) · [Before (L30314-L30315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30314-L30315)

```diff
-           }(bb)) return this.meshFailures.delete(bb), this.assignMeshDataToChunk(bb, []), this.setVisibilityOnThisThread(bb), bb.gT = !0, bb.eT = null, this.gw.KT.pT(bb), this.checkHeldSkySeedReaders(bb), !0;
-         const kb = this.getLeastLoadedWorkerIndex(null !== (Lb = this.stateWorkerOf.get(bb)) && void 0 !== Lb ? Lb : -1),
+           }(xx)) return this.meshFailures.delete(xx), this.assignMeshDataToChunk(xx, []), this.setVisibilityOnThisThread(xx), xx.tl = !0, xx.Vl = null, this.Va.Ml.Gl(xx), this.checkHeldSkySeedReaders(xx), !0;
+         const Ix = this.getLeastLoadedWorkerIndex(null !== (px = this.stateWorkerOf.get(xx)) && void 0 !== px ? px : -1),
```

#### 3896. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30321` → after: `L29308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29308) · [Before (L30321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30321)

```diff
-             IG: sb,
+             mN: qx,
```

#### 3897. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30323-L30325` → after: `L29310-L29312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29310-L29312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29310-L29312) · [Before (L30323-L30325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30323-L30325)

```diff
-             kG: zb,
-             wG: Pb,
-             uX: gb
+             eN: nx,
+             TN: ox,
+             PN: Lx
```

#### 3898. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30327` → after: `L29314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29314) · [Before (L30327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30327)

```diff
-         this.tempChunk.i = ab, this.tempChunk.j = lb, this.tempChunk.k = Nb, this.tempChunk.IG = sb, this.tempChunk.size = xb, this.tempChunk.kG = zb, this.tempChunk.wG = Pb, this.tempChunk.uX = gb, this.tempChunk.NG = null;
+         this.tempChunk.i = vx, this.tempChunk.j = dx, this.tempChunk.k = Yx, this.tempChunk.mN = qx, this.tempChunk.size = hx, this.tempChunk.eN = nx, this.tempChunk.TN = ox, this.tempChunk.PN = Lx, this.tempChunk.JN = null;
```

#### 3899. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30337-L30339` → after: `L29324-L29326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29324-L29326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29324-L29326) · [Before (L30337-L30339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30337-L30339)

```diff
-               Qb = (0, Sb.d)(bb, this.gw.IF, (bb => {
-                 const Qb = this.lightTags.get(bb.GG);
-                 return Lb.holds(this.chunkObjectId(bb), Qb) ? Qb : 0
+               gx = (0, bx.e)(xx, this.Va.ys, (xx => {
+                 const gx = this.lightTags.get(xx.HN);
+                 return px.holds(this.chunkObjectId(xx), gx) ? gx : 0
```

#### 3900. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30345` → after: `L29332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29332) · [Before (L30345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30345)

```diff
-           ob = (0, Sb.b)();
+           Xx = (0, bx.c)();
```

#### 3901. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30348-L30349` → after: `L29335-L29336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29335-L29336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29335-L29336) · [Before (L30348-L30349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30348-L30349)

```diff
-         let jb = bb.eT;
-         const Ib = Vb && !bb.lT && bb.gT && bb.oT.length > 0 && !!jb;
+         let yx = xx.Vl;
+         const Dx = Px && !xx.yl && xx.tl && xx.ul.length > 0 && !!yx;
```

#### 3902. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30351` → after: `L29338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29338) · [Before (L30351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30351)

```diff
-           for (const Qb of Lb) bb.push(Qb.is.buffer), bb.push(Qb.js.buffer), bb.push(Qb.ks.buffer), bb.push(Qb.wids.buffer), bb.push(Qb.hts.buffer), bb.push(Qb.IQ.buffer), bb.push(Qb.diagonals.buffer)
+           for (const gx of px) xx.push(gx.is.buffer), xx.push(gx.js.buffer), xx.push(gx.ks.buffer), xx.push(gx.wids.buffer), xx.push(gx.hts.buffer), xx.push(gx.Gg.buffer), xx.push(gx.diagonals.buffer)
```

#### 3903. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30355` → after: `L29342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29342) · [Before (L30355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30355)

```diff
-         if (bb.yG = Eb, this.jobsInFlight[kb].set(Eb, bb), Fb && this.lightReuse.dispatched(bb, Eb, Fb), this.visibility) {
+         if (xx.Ul = Jx, this.jobsInFlight[Ix].set(Jx, xx), sx && this.lightReuse.dispatched(xx, Jx, sx), this.visibility) {
```

#### 3904. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30359` → after: `L29346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29346) · [Before (L30359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30359)

```diff
-             voxelVersion: bb.UG,
+             voxelVersion: xx.fl,
```

#### 3905. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30395` → after: `L29382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29382) · [Before (L30395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30395)

```diff
-             type: "uG",
+             type: "Zl",
```

#### 3906. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30399` → after: `L29386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29386) · [Before (L30399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30399)

```diff
-           return this.gw.NT(`Meshing worker ${kb} postMessage failed`, ub), bb.yG = 0, this.jobEnded(kb, Eb), this.chunkMirrors[kb].reset(), this.lightMirrors[kb].reset(), (0, Sb.k)(ob), Mb && (0, Sb.n)(Mb), bb.GT = !0, this.gw.IF.TT(bb, !0), !1
+           return this.Va.Dl(`Meshing worker ${Ix} postMessage failed`, Mx), xx.Ul = 0, this.jobEnded(Ix, Jx), this.chunkMirrors[Ix].reset(), this.lightMirrors[Ix].reset(), (0, bx.n)(Xx), ex && (0, bx.y)(ex), xx.Cl = !0, this.Va.ys.Hl(xx, !0), !1
```

#### 3907. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30401` → after: `L29388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29388) · [Before (L30401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30401)

```diff
-         return Ib && (bb.eT = null), null === (Qb = this.meshProbe) || void 0 === Qb || Qb.sent(bb, Eb, this.busynessTracker.inFlightCounts[kb] - 1, this.workerInFlightCount, this.jobCapacity()), !0
+         return Dx && (xx.Vl = null), null === (gx = this.meshProbe) || void 0 === gx || gx.sent(xx, Jx, this.busynessTracker.inFlightCounts[Ix] - 1, this.workerInFlightCount, this.jobCapacity()), !0
```

#### 3908. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30407` → after: `L29394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29394) · [Before (L30407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30407)

```diff
-           const [Lb, Vb, Sb] = eb(Hb), rb = bb.NG.get(Lb, Vb, Sb);
+           const [px, Px, bx] = Cx(Ux), Fx = xx.JN.get(px, Px, bx);
```

#### 3909. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30420` → after: `L29407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29407) · [Before (L30420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30420)

```diff
-         const mb = Vb ? this.lightTags.get(bb.GG) : void 0;
+         const zx = Px ? this.lightTags.get(xx.HN) : void 0;
```

#### 3910. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30428` → after: `L29415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29415) · [Before (L30428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30428)

```diff
-         } = Sb.dispatched(Yb ? rb : -1, Qb);
+         } = bx.dispatched(Zx ? Fx : -1, gx);
```

#### 3911. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30439-L30441` → after: `L29426-L29428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29426-L29428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29426-L29428) · [Before (L30439-L30441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30439-L30441)

```diff
-         const Yb = !bb.OT && this.gw.eF.BT() ? performance.now() : 0;
-         bb.OT = !0;
-         const Vb = null === (Qb = this.gw.eF.dG) || void 0 === Qb ? void 0 : Qb.terrain;
+         const Zx = !xx.El && this.Va.Ts.jl() ? performance.now() : 0;
+         xx.El = !0;
+         const Px = null === (gx = this.Va.Ts.al) || void 0 === gx ? void 0 : gx.terrain;
```

#### 3912. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30443` → after: `L29430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29430) · [Before (L30443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30443)

```diff
-         const Hb = bb.oT;
+         const Ux = xx.ul;
```

#### 3913. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30447` → after: `L29434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29434) · [Before (L30447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30447)

```diff
-           Qb && (rb = new this.babylon.Mesh("TEMP_CHUNK_NAME", this.gw.eF.hT), rb.EG = !0, rb._updateBoundingInfo = jb, rb._refreshBoundingInfo = jb, Hb.push(rb)), this.meshBuilder.assignMeshData(rb, Lb[Sb]), Vb || (0, kb.j)(rb, Lb[Sb].faceGroups), Qb || this.gw.eF.tT(rb), null = … [truncated]
+           gx && (Fx = new this.babylon.Mesh("TEMP_CHUNK_NAME", this.Va.Ts.Rl), Fx.EN = !0, Fx._updateBoundingInfo = yx, Fx._refreshBoundingInfo = yx, Ux.push(Fx)), this.meshBuilder.assignMeshData(Fx, px[bx]), Px || (0, Ix.d)(Fx, px[bx].faceGroups), gx || this.Va.Ts.Al(Fx), null = … [truncated]
```

#### 3914. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30451` → after: `L29438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29438) · [Before (L30451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30451)

```diff
-           this.gw.emit("removingTerrainMesh", bb), null === Vb || void 0 === Vb || Vb.removeChunkMesh(bb), bb.dispose()
+           this.Va.emit("removingTerrainMesh", xx), null === Px || void 0 === Px || Px.removeChunkMesh(xx), xx.dispose()
```

#### 3915. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30455` → after: `L29442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29442) · [Before (L30455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30455)

```diff
-         const Vb = bb.oT;
+         const Px = xx.ul;
```

#### 3916. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30459-L30462` → after: `L29446-L29449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29446-L29449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29446-L29449) · [Before (L30459-L30462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30459-L30462)

```diff
-             fb = rb ? new Gb : Vb[Hb];
-           rb && Vb.push(fb), fb.vertexCount = (0, wb.e)(Sb);
-           const mb = fb.metadata[Ab.f];
-           fb.material = null !== mb && void 0 !== mb ? mb : this.terrainMatManager.OG(Sb.terrainID), Qb.setChunkMesh(fb, (0, Fb.g)(Sb), bb.pos), rb && (fb.metadata[Mb] = bb.i, fb.metadata[ob] = bb.k, fb.metadata[pb] = !0, Yb && this.gw.eF.cT(fb, Yb), this.gw.emit("addingTerrainMe … [truncated]
+             fx = Fx ? new Nx : Px[Ux];
+           Fx && Px.push(fx), fx.vertexCount = (0, ax.d)(bx);
+           const zx = fx.metadata[kx.e];
+           fx.material = null !== zx && void 0 !== zx ? zx : this.terrainMatManager.jN(bx.terrainID), gx.setChunkMesh(fx, (0, sx.f)(bx), xx.pos), Fx && (fx.metadata[ex] = xx.i, fx.metadata[Xx] = xx.k, fx.metadata[Bx] = !0, Zx && this.Va.Ts.ZI(fx, Zx), this.Va.emit("addingTerrainMe … [truncated]
```

#### 3917. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30466` → after: `L29453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29453) · [Before (L30466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30466)

```diff
-           this.gw.emit("removingTerrainMesh", bb), Qb.removeChunkMesh(bb), bb.dispose()
+           this.Va.emit("removingTerrainMesh", xx), gx.removeChunkMesh(xx), xx.dispose()
```

#### 3918. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30470-L30471` → after: `L29457-L29458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29457-L29458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29457-L29458) · [Before (L30470-L30471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30470-L30471)

```diff
-         const Qb = bb.oT;
-         if (Lb.length !== Qb.length) return console.warn(`Light-only update submesh count mismatch: ${Lb.length} light arrays vs ${Qb.length} meshes`), !1;
+         const gx = xx.ul;
+         if (px.length !== gx.length) return console.warn(`Light-only update submesh count mismatch: ${px.length} light arrays vs ${gx.length} meshes`), !1;
```

#### 3919. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30476` → after: `L29463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29463) · [Before (L30476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30476)

```diff
-           if (fb.length !== mb) return console.warn(`Light-only update vertex count mismatch on submesh ${rb}: ${fb.length} vs ${mb}`), !1;
+           if (fx.length !== zx) return console.warn(`Light-only update vertex count mismatch on submesh ${Fx}: ${fx.length} vs ${zx}`), !1;
```

#### 3920. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30478` → after: `L29465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29465) · [Before (L30478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30478)

```diff
-           if (bb instanceof Gb) fb.length > 0 && (null === (Yb = this.gw.eF.dG) || void 0 === Yb || null === (Vb = Yb.terrain) || void 0 === Vb || Vb.setChunkMeshLight(bb, (0, Fb.i)(fb)));
+           if (xx instanceof Nx) fx.length > 0 && (null === (Zx = this.Va.Ts.al) || void 0 === Zx || null === (Px = Zx.terrain) || void 0 === Px || Px.setChunkMeshLight(xx, (0, sx.j)(fx)));
```

#### 3921. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30483` → after: `L29470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29470) · [Before (L30483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30483)

```diff
-             Qb && Qb.isUpdatable() ? Qb.updateDirectly(Lb, 0) : bb.setVerticesData("aPackedLightLevels", Lb, !0, 1), this.meshBuilder.releaseCpuCopies(bb), null === (Hb = this.gw.eF.dG) || void 0 === Hb || null === (Sb = Hb.terrain) || void 0 === Sb || Sb.setChunkMeshLight(bb, (0 … [truncated]
+             gx && gx.isUpdatable() ? gx.updateDirectly(px, 0) : xx.setVerticesData("aPackedLightLevels", px, !0, 1), this.meshBuilder.releaseCpuCopies(xx), null === (Ux = this.Va.Ts.al) || void 0 === Ux || null === (bx = Ux.terrain) || void 0 === bx || bx.setChunkMeshLight(xx, (0 … [truncated]
```

#### 3922. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30489` → after: `L29476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29476) · [Before (L30489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30489)

```diff
-         return this.gw.eF.jT && !bb.wG && !(0, rb.x)(bb.kG, bb.j, Lb)
+         return this.Va.Ts.il && !xx.TN && !(0, Fx.C)(xx.eN, xx.j, px)
```

#### 3923. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30492` → after: `L29479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29479) · [Before (L30492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30492)

```diff
-         this.providedLightEligible(bb, this.gw.IF.sG(bb.i, bb.k)) && (bb.ET = !0, this.storeAndPropagateLight(bb, Lb, Qb, !0), bb.IT = !0)
+         this.providedLightEligible(xx, this.Va.ys.QN(xx.i, xx.k)) && (xx.ml = !0, this.storeAndPropagateLight(xx, px, gx, !0), xx.rl = !0)
```

#### 3924. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30496-L30498` → after: `L29483-L29485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29483-L29485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29483-L29485) · [Before (L30496-L30498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30496-L30498)

```diff
-         const Vb = bb.GG,
-           Hb = bb.iG;
-         if ((0, Sb.l)(bb, Lb, Qb), !bb.wG) {
+         const Px = xx.HN,
+           Ux = xx.XN;
+         if ((0, bx.q)(xx, px, gx), !xx.TN) {
```

#### 3925. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30502` → after: `L29489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29489) · [Before (L30502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30502)

```diff
-             const [Qb, Vb, Hb] = rb.h[Lb], mb = bb.NG.get(Qb, Vb, Hb);
+             const [gx, Px, Ux] = Fx.e[px], zx = xx.JN.get(gx, Px, Ux);
```

#### 3926. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30505-L30506` → after: `L29492-L29493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29492-L29493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29492-L29493) · [Before (L30505-L30506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30505-L30506)

```diff
-             mb.DT > 0 && (mb.GT ? this.gw.IF.TT(mb) : Ab = !0);
-             const Fb = !Yb && mb.IT;
+             zx.FI > 0 && (zx.Cl ? this.Va.ys.Hl(zx) : kx = !0);
+             const sx = !Zx && zx.rl;
```

#### 3927. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30510` → after: `L29497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29497) · [Before (L30510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30510)

```diff
-             const mb = (0, rb.q)(bb.size, Vb, Hb, Lb, Qb, Sb);
+             const zx = (0, Fx.s)(xx.size, Px, Ux, px, gx, bx);
```

#### 3928. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30514` → after: `L29501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29501) · [Before (L30514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30514)

```diff
-               Qb && (Yb || this.invalidateProvidedLightFrom(bb, Qb), Qb.DT > 0 && (Qb.GT = !0, bb.ZG && (Qb.ZG = !0), this.gw.IF.TT(Qb, bb.ZG)))
+               gx && (Zx || this.invalidateProvidedLightFrom(xx, gx), gx.FI > 0 && (gx.Cl = !0, xx.zl && (gx.zl = !0), this.Va.ys.Hl(gx, xx.zl)))
```

#### 3929. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30518-L30519` → after: `L29505-L29506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29505-L29506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29505-L29506) · [Before (L30518-L30519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30518-L30519)

```diff
-         const fb = (0, rb.B)(bb.size, rb.l, Vb, Hb, Lb, Qb);
-         this.requeueSkySeedReaders(bb, fb, !Yb, !bb.GT), Vb && (0, Sb.m)(Vb), this.gw.KT.pT(bb)
+         const fx = (0, Fx.I)(xx.size, Fx.k, Px, Ux, px, gx);
+         this.requeueSkySeedReaders(xx, fx, !Zx, !xx.Cl), Px && (0, bx.u)(Px), this.Va.Ml.Gl(xx)
```

#### 3930. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30522` → after: `L29509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29509) · [Before (L30522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30522)

```diff
-         Lb.IT = !1, bb.ET || (Lb.ET = !1)
+         px.rl = !1, xx.ml || (px.ml = !1)
```

#### 3931. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30528-L30529` → after: `L29515-L29516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29515-L29516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29515-L29516) · [Before (L30528-L30529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30528-L30529)

```diff
-               const Yb = Lb >> 3 * (Hb + 1) + Qb + 1 & 1 ? bb.NG.get(Hb, -1, Qb) : null;
-               null !== Yb && void 0 !== Yb && Yb.IT && this.invalidateProvidedLightFrom(bb, Yb)
+               const Zx = px >> 3 * (Ux + 1) + gx + 1 & 1 ? xx.JN.get(Ux, -1, gx) : null;
+               null !== Zx && void 0 !== Zx && Zx.rl && this.invalidateProvidedLightFrom(xx, Zx)
```

#### 3932. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30532` → after: `L29519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29519) · [Before (L30532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30532)

```diff
-         if (Vb && (Lb = rb.d), Lb)
+         if (Px && (px = Fx.b), px)
```

#### 3933. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30538-L30539` → after: `L29525-L29526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29525-L29526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29525-L29526) · [Before (L30538-L30539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30538-L30539)

```diff
-                 const Vb = bb.NG.get(Qb, -1, Yb);
-                 Vb && 0 !== Vb.DT && !Vb.GT && (Vb.yG ? this.skySeedRecheck.add(Vb) : this.skySeedStale(Vb, bb) && (Vb.GT = !0, this.gw.IF.TT(Vb)))
+                 const Px = xx.JN.get(gx, -1, Zx);
+                 Px && 0 !== Px.FI && !Px.Cl && (Px.Ul ? this.skySeedRecheck.add(Px) : this.skySeedStale(Px, xx) && (Px.Cl = !0, this.Va.ys.Hl(Px)))
```

#### 3934. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30548` → after: `L29535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29535) · [Before (L30548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30548)

```diff
-         this.skySeedRecheck.delete(bb), Lb && (this.checkHeldSkySeedReaders(bb), Qb && this.skySeedStale(bb, null) && (bb.GT = !0, this.gw.IF.TT(bb)))
+         this.skySeedRecheck.delete(xx), px && (this.checkHeldSkySeedReaders(xx), gx && this.skySeedStale(xx, null) && (xx.Cl = !0, this.Va.ys.Hl(xx)))
```

#### 3935. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30551` → after: `L29538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29538) · [Before (L30551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30551)

```diff
-         this.requeueSkySeedReaders(bb, rb.d, !1, !bb.GT)
+         this.requeueSkySeedReaders(xx, Fx.b, !1, !xx.Cl)
```

#### 3936. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30554-L30555` → after: `L29541-L29542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29541-L29542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29541-L29542) · [Before (L30554-L30555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30554-L30555)

```diff
-         const Qb = bb.GG;
-         if (!Qb || bb.wG) return !1;
+         const gx = xx.HN;
+         if (!gx || xx.TN) return !1;
```

#### 3937. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30557` → after: `L29544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29544) · [Before (L30557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30557)

```diff
-         if (void 0 === Yb) return !bb.IT;
+         if (void 0 === Zx) return !xx.rl;
```

#### 3938. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30563-L30564` → after: `L29550-L29551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29550-L29551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29550-L29551) · [Before (L30563-L30564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30563-L30564)

```diff
-             const fb = bb.NG.get(Sb, 1, Qb);
-             if ((!Lb || fb === Lb) && (0, rb.A)(Yb, null !== (Hb = null === fb || void 0 === fb ? void 0 : fb.GG) && void 0 !== Hb ? Hb : null, !(null === fb || void 0 === fb || !fb.iG), Sb, Qb, Vb, rb.l, 255)) return !0
+             const fx = xx.JN.get(bx, 1, gx);
+             if ((!px || fx === px) && (0, Fx.G)(Zx, null !== (Ux = null === fx || void 0 === fx ? void 0 : fx.HN) && void 0 !== Ux ? Ux : null, !(null === fx || void 0 === fx || !fx.XN), bx, gx, Px, Fx.k, 255)) return !0
```

#### 3939. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30574` → after: `L29561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29561) · [Before (L30574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30574)

```diff
-         const Qb = null !== (bb = null === (Lb = this.busynessTracker) || void 0 === Lb ? void 0 : Lb.sample()) && void 0 !== bb ? bb : null,
+         const gx = null !== (xx = null === (px = this.busynessTracker) || void 0 === px ? void 0 : px.sample()) && void 0 !== xx ? xx : null,
```

#### 3940. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30605-L30607` → after: `L29592-L29594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29592-L29594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29592-L29594) · [Before (L30605-L30607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30605-L30607)

```diff
-         this.gw.IF.ZT.mF.forEach((bb => {
-           const Lb = this.gw.IF.kT.iT(bb[0], bb[1], bb[2]);
-           Lb && Lb.oT.length > 0 && (this.disposeChunkMeshes(Lb), this.chunksToRemeshOnRestore.add(Lb))
+         this.Va.ys.zI.Us.forEach((xx => {
+           const px = this.Va.ys.Bl.el(xx[0], xx[1], xx[2]);
+           px && px.ul.length > 0 && (this.disposeChunkMeshes(px), this.chunksToRemeshOnRestore.add(px))
```

#### 3941. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30612` → after: `L29599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29599) · [Before (L30612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30612)

```diff
-         this.chunksToRemeshOnRestore.clear(), this.requeueKnownChunks((Lb => !(!bb.has(Lb) && 0 === Lb.oT.length) && (this.retryDroppedChunk(Lb), !0)), !0)
+         this.chunksToRemeshOnRestore.clear(), this.requeueKnownChunks((px => !(!xx.has(px) && 0 === px.ul.length) && (this.retryDroppedChunk(px), !0)), !0)
```

#### 3942. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30615` → after: `L29602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29602) · [Before (L30615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30615)

```diff
-         this.requeueKnownChunks((bb => 0 !== bb.oT.length && (this.retryDroppedChunk(bb), !0)), !0)
+         this.requeueKnownChunks((xx => 0 !== xx.ul.length && (this.retryDroppedChunk(xx), !0)), !0)
```

#### 3943. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30625` → after: `L29612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29612) · [Before (L30625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30625)

```diff
-         this.requeueKnownChunks((bb => !bb.gT && bb.DT > 0), !1)
+         this.requeueKnownChunks((xx => !xx.tl && xx.FI > 0), !1)
```

#### 3944. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30628-L30630` → after: `L29615-L29617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29615-L29617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29615-L29617) · [Before (L30628-L30630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30628-L30630)

```diff
-         this.gw.IF.ZT.mF.forEach((Qb => {
-           const Yb = this.gw.IF.kT.iT(Qb[0], Qb[1], Qb[2]);
-           Yb && bb(Yb) && (Yb.GT = !0, Lb && (Yb.lT = !0), this.gw.IF.TT(Yb))
+         this.Va.ys.zI.Us.forEach((gx => {
+           const Zx = this.Va.ys.Bl.el(gx[0], gx[1], gx[2]);
+           Zx && xx(Zx) && (Zx.Cl = !0, px && (Zx.yl = !0), this.Va.ys.Hl(Zx))
```

#### 3945. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30641` → after: `L29628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29628) · [Before (L30641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30641)

```diff
-   40981: (bb, Lb, Qb) => {
+   41040: (xx, px, gx) => {
```

#### 3946. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30643-L30644` → after: `L29630-L29631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29630-L29631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29630-L29631) · [Before (L30643-L30644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30643-L30644)

```diff
-       e: () => Vb,
-       h: () => Hb
+       d: () => Px,
+       e: () => Ux
```

#### 3947. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30658` → after: `L29645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29645) · [Before (L30658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30658)

```diff
-   40976: (bb, Lb, Qb) => {
+   41032: (xx, px, gx) => {
```

#### 3948. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30660` → after: `L29647-L29648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29647-L29648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29647-L29648) · [Before (L30660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30660)

```diff
-       e: () => Sb,
+       d: () => bx,
+       g: () => Zx,
```

#### 3949. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30662-L30663` → after: `L29650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29650) · [Before (L30662-L30663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30662-L30663)

```diff
-       j: () => Vb,
-       l: () => Hb
+       k: () => Ux
```

#### 3950. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30666` → after: `L29653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29653) · [Before (L30666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30666)

```diff
-       EL: 0,
+       Gp: 0,
```

#### 3951. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30684` → after: `L29671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29671) · [Before (L30684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30684)

```diff
-   41355: (bb, Lb, Qb) => {
+   41380: (xx, px, gx) => {
```

#### 3952. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30686-L30687` → after: `L29673-L29674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29673-L29674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29673-L29674) · [Before (L30686-L30687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30686-L30687)

```diff
-       b: () => Vb,
-       d: () => Hb
+       d: () => Px,
+       g: () => Ux
```

#### 3953. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30689` → after: `L29676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29676) · [Before (L30689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30689)

```diff
-     var Yb = Qb(40936);
+     var Zx = gx(41002);
```

#### 3954. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30692-L30693` → after: `L29679-L29680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29679-L29680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29679-L29680) · [Before (L30692-L30693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30692-L30693)

```diff
-       const Qb = bb.gF,
-         Vb = bb.metadata[Yb.A] * Math.max(Math.abs(Qb.x), Math.abs(Qb.y), Math.abs(Qb.z)),
+       const gx = xx.os,
+         Px = xx.metadata[Zx.C] * Math.max(Math.abs(gx.x), Math.abs(gx.y), Math.abs(gx.z)),
```

#### 3955. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30705` → after: `L29692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29692) · [Before (L30705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30705)

```diff
-       return void 0 !== (null === (Qb = bb.metadata) || void 0 === Qb ? void 0 : Qb[Yb.A]) ? Vb(bb, Lb) : (bb.computeWorldMatrix(), bb.isInFrustum(Lb))
+       return void 0 !== (null === (gx = xx.metadata) || void 0 === gx ? void 0 : gx[Zx.C]) ? Px(xx, px) : (xx.computeWorldMatrix(), xx.isInFrustum(px))
```

#### 3956. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30708` → after: `L29695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29695) · [Before (L30708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30708)

```diff
-   41261: (bb, Lb, Qb) => {
+   41281: (xx, px, gx) => {
```

#### 3957. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30732` → after: `L29719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29719) · [Before (L30732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30732)

```diff
-       return "function" === typeof bb && null !== (Lb = bb[Vb]) && void 0 !== Lb ? Lb : null
+       return "function" === typeof xx && null !== (px = xx[Px]) && void 0 !== px ? px : null
```

#### 3958. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30735` → after: `L29722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29722) · [Before (L30735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30735)

```diff
-   40961: (bb, Lb, Qb) => {
+   41024: (xx, px, gx) => {
```

#### 3959. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30737` → after: `L29724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29724) · [Before (L30737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30737)

```diff
-       d: () => Yb
+       b: () => Zx
```

#### 3960. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30783` → after: `L29770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29770) · [Before (L30783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30783)

```diff
-   41512: (bb, Lb, Qb) => {
+   41541: (xx, px, gx) => {
```

#### 3961. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30785` → after: `L29772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29772) · [Before (L30785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30785)

```diff
-       d: () => Fb
+       b: () => sx
```

#### 3962. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30787-L30792` → after: `L29774-L29779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29774-L29779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29774-L29779) · [Before (L30787-L30792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30787-L30792)

```diff
-     var Yb = Qb(40620),
-       Vb = Qb(41507),
-       Hb = Qb(40895),
-       Sb = Qb(40792),
-       rb = Qb(40919),
-       fb = Qb(41500);
+     var Zx = gx(40660),
+       Px = gx(41539),
+       Ux = gx(40961),
+       bx = gx(40822),
+       Fx = gx(40989),
+       fx = gx(41525);
```

#### 3963. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30794-L30795` → after: `L29781-L29782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29781-L29782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29781-L29782) · [Before (L30794-L30795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30794-L30795)

```diff
-     var Ab = Qb(40886);
-     class Fb extends Ab.b {
+     var kx = gx(40945);
+     class sx extends kx.c {
```

#### 3964. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30797` → after: `L29784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29784) · [Before (L30797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30797)

```diff
-         super(bb, Lb, Qb), this.model = Yb, this.owned = Vb, this.mk = Sb, this.sideOrientation = void 0, this.o9 = {}, this._userInstancedBuffersStorage = void 0, this.P_ = !1, this.rFb = null, this.instances = [], this._thinInstanceDataStorage = {
+         super(xx, px, gx), this.model = Zx, this.owned = Px, this.hI = bx, this.sideOrientation = void 0, this.Qm = {}, this._userInstancedBuffersStorage = void 0, this.wG = !1, this.Mzx = null, this.instances = [], this._thinInstanceDataStorage = {
```

#### 3965. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30802` → after: `L29789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29789) · [Before (L30802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30802)

```diff
-         }, this.oHb = !1, this.forcedInstanceCount = 0, this.isUnIndexed = !1, this.hasVertexAlpha = !1, this.applyFog = !0, this.useVertexColors = !0, this.EG = !1, this.receiveShadows = !1, this.skeleton = null, this.morphTargetManager = null, this.isBlocked = !1, this.geometry … [truncated]
+         }, this.CPx = !1, this.forcedInstanceCount = 0, this.isUnIndexed = !1, this.hasVertexAlpha = !1, this.applyFog = !0, this.useVertexColors = !0, this.EN = !1, this.receiveShadows = !1, this.skeleton = null, this.morphTargetManager = null, this.isBlocked = !1, this.geometry … [truncated]
```

#### 3966. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30806` → after: `L29793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29793) · [Before (L30806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30806)

```diff
-         rb.create(this.row, 0, Hb.d.isVisible), Yb && rb.setBounds(this.row, Yb.boundsMin, Yb.boundsMax), this.materialIndices = new Array(Sb.length / 4).fill(0), this.sideOrientation = bb.N_().useRightHandedSystem ? 0 : 1, this.material = null
+         Fx.create(this.row, 0, Ux.d.isVisible), Zx && Fx.setBounds(this.row, Zx.boundsMin, Zx.boundsMax), this.materialIndices = new Array(bx.length / 4).fill(0), this.sideOrientation = xx.pG().useRightHandedSystem ? 0 : 1, this.material = null
```

#### 3967. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30812` → after: `L29799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29799) · [Before (L30812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30812)

```diff
-         this.eF.model.meshes.setFlag(this.row, Hb.d.alwaysSelect, bb)
+         this.Ts.model.meshes.setFlag(this.row, Ux.d.alwaysSelect, xx)
```

#### 3968. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30818` → after: `L29805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29805) · [Before (L30818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30818)

```diff
-         this.eF.model.meshes.setFlag(this.row, Hb.d.isVisible, bb)
+         this.Ts.model.meshes.setFlag(this.row, Ux.d.isVisible, xx)
```

#### 3969. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30820` → after: `L29807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29807) · [Before (L30820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30820)

```diff
-       get SFb() {
+       get Vzx() {
```

#### 3970. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30824` → after: `L29811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29811) · [Before (L30824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30824)

```diff
-         return this.eF.model.meshes.visibility[this.row]
+         return this.Ts.model.meshes.visibility[this.row]
```

#### 3971. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30827` → after: `L29814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29814) · [Before (L30827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30827)

```diff
-         for (const Lb of [this, ...this.instances]) this.eF.model.meshes.setVisibility(Lb.row, bb)
+         for (const px of [this, ...this.instances]) this.Ts.model.meshes.setVisibility(px.row, xx)
```

#### 3972. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30830` → after: `L29817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29817) · [Before (L30830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30830)

```diff
-         return this.eF.model.meshes.layer[this.row]
+         return this.Ts.model.meshes.layer[this.row]
```

#### 3973. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30833` → after: `L29820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29820) · [Before (L30833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30833)

```diff
-         for (const Lb of [this, ...this.instances]) this.eF.model.meshes.setLayer(Lb.row, bb)
+         for (const px of [this, ...this.instances]) this.Ts.model.meshes.setLayer(px.row, xx)
```

#### 3974. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30839` → after: `L29826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29826) · [Before (L30839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30839)

```diff
-         this.eF.model.meshes.setFlag(this.row, Hb.d.pickable, bb)
+         this.Ts.model.meshes.setFlag(this.row, Ux.d.pickable, xx)
```

#### 3975. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30846` → after: `L29833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29833) · [Before (L30846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30846)

```diff
-         const Lb = "MultiMaterial" === (null === bb || void 0 === bb ? void 0 : bb.getClassName()) ? bb.DYb : null,
+         const px = "MultiMaterial" === (null === xx || void 0 === xx ? void 0 : xx.getClassName()) ? xx.Sgx : null,
```

#### 3976. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30850` → after: `L29837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29837) · [Before (L30850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30850)

```diff
-             return null !== (Yb = Vb && (0, Sb.cb)(Vb)) && void 0 !== Yb ? Yb : null
+             return null !== (Zx = Px && (0, bx.db)(Px)) && void 0 !== Zx ? Zx : null
```

#### 3977. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30852-L30853` → after: `L29839-L29840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29839-L29840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29839-L29840) · [Before (L30852-L30853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30852-L30853)

```diff
-           Yb = new Hb.e(this, this.model, this.mk, Qb);
-         for (const Vb of [this, ...this.instances]) this.eF.model.meshes.setParts(Vb.row, Yb)
+           Zx = new Ux.e(this, this.model, this.hI, gx);
+         for (const Px of [this, ...this.instances]) this.Ts.model.meshes.setParts(Px.row, Zx)
```

#### 3978. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30855` → after: `L29842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29842) · [Before (L30855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30855)

```diff
-       get KYb() {
+       get Tgx() {
```

#### 3979. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30858` → after: `L29845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29845) · [Before (L30858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30858)

```diff
-       set KYb(bb) {
+       set Tgx(xx) {
```

#### 3980. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30865` → after: `L29852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29852) · [Before (L30865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30865)

```diff
-         return (this.forcedInstanceCount || this.KYb) > 0
+         return (this.forcedInstanceCount || this.Tgx) > 0
```

#### 3981. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30869` → after: `L29856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29856) · [Before (L30869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30869)

```diff
-         return this.eF.N_().MG()
+         return this.Ts.pG().uN()
```

#### 3982. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30872` → after: `L29859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29859) · [Before (L30872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30872)

```diff
-         return this.eF.model.meshes.parts[this.row]
+         return this.Ts.model.meshes.parts[this.row]
```

#### 3983. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30879` → after: `L29866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29866) · [Before (L30879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30879)

```diff
-         } = null !== (bb = this.model) && void 0 !== bb ? bb : {
+         } = null !== (xx = this.model) && void 0 !== xx ? xx : {
```

#### 3984. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30888` → after: `L29875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29875) · [Before (L30888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30888)

```diff
-             fb = .5 * Yb.jG.Distance(bb, Lb);
+             fx = .5 * Zx.rN.Distance(xx, px);
```

#### 3985. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30890` → after: `L29877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29877) · [Before (L30890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30890)

```diff
-             Hb.sYb(Number.MAX_VALUE), Sb.sYb(-Number.MAX_VALUE);
+             Ux.dgx(Number.MAX_VALUE), bx.dgx(-Number.MAX_VALUE);
```

#### 3986. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30895` → after: `L29882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29882) · [Before (L30895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30895)

```diff
-               Yb.jG.CheckExtends(Yb.jG.TransformCoordinatesFromFloatsToRef(rb, fb, mb, Qb, new Yb.jG), Hb, Sb)
+               Zx.rN.CheckExtends(Zx.rN.TransformCoordinatesFromFloatsToRef(Fx, fx, zx, gx, new Zx.rN), Ux, bx)
```

#### 3987. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30897-L30898` → after: `L29884-L29885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29884-L29885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29884-L29885) · [Before (L30897-L30898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30897-L30898)

```diff
-             rb = Yb.jG.TransformCoordinates(Vb, Qb);
-             const Ab = Yb.jG.TransformNormalFromFloatsToRef(1, 1, 1, Qb, new Yb.jG);
+             Fx = Zx.rN.TransformCoordinates(Px, gx);
+             const kx = Zx.rN.TransformNormalFromFloatsToRef(1, 1, 1, gx, new Zx.rN);
```

#### 3988. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30912` → after: `L29899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29899) · [Before (L30912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30912)

```diff
-             tAb: {
+             vzx: {
```

#### 3989. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30920` → after: `L29907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29907) · [Before (L30920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30920)

```diff
-         }(Yb.jG.FromArray(Lb), Yb.jG.FromArray(Qb), this.getWorldMatrix())
+         }(Zx.rN.FromArray(px), Zx.rN.FromArray(gx), this.getWorldMatrix())
```

#### 3990. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30923` → after: `L29910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29910) · [Before (L30923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30923)

```diff
-         return this.W9().tAb.isInFrustum(bb)
+         return this.Wm().vzx.isInFrustum(xx)
```

#### 3991. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30927` → after: `L29914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29914) · [Before (L30927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30927)

```diff
-         return null !== (bb = null === (Lb = this.model) || void 0 === Lb ? void 0 : Lb.vertexCount) && void 0 !== bb ? bb : 0
+         return null !== (xx = null === (px = this.model) || void 0 === px ? void 0 : px.vertexCount) && void 0 !== xx ? xx : 0
```

#### 3992. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30946` → after: `L29933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29933) · [Before (L30946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30946)

```diff
-         return Sb === rb.c && 0 === Yb && Vb === 4 * Hb && (Array.isArray(Qb) || Qb instanceof Float32Array) && Qb.length === this.model.vertexCount * Hb ? Qb : (0, rb.f)(Lb, this.model.vertexCount)
+         return bx === Fx.e && 0 === Zx && Px === 4 * Ux && (Array.isArray(gx) || gx instanceof Float32Array) && gx.length === this.model.vertexCount * Ux ? gx : (0, Fx.l)(px, this.model.vertexCount)
```

#### 3993. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30955` → after: `L29942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29942) · [Before (L30955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30955)

```diff
-         }))) && void 0 !== bb ? bb : []
+         }))) && void 0 !== xx ? xx : []
```

#### 3994. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30957` → after: `L29944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29944) · [Before (L30957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30957)

```diff
-       trb() {
+       qbx() {
```

#### 3995. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30959` → after: `L29946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29946) · [Before (L30959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30959)

```diff
-         return null !== (bb = null === (Lb = this.model) || void 0 === Lb ? void 0 : Lb.indexData) && void 0 !== bb ? bb : []
+         return null !== (xx = null === (px = this.model) || void 0 === px ? void 0 : px.indexData) && void 0 !== xx ? xx : []
```

#### 3996. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30971` → after: `L29958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29958) · [Before (L30971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30971)

```diff
-           return null !== (Lb = this.getVerticesData(bb)) && void 0 !== Lb ? Lb : void 0
+           return null !== (px = this.getVerticesData(xx)) && void 0 !== px ? px : void 0
```

#### 3997. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30977` → after: `L29964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29964) · [Before (L30977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30977)

```diff
-         return (0, fb.f)({
+         return (0, fx.h)({
```

#### 3998. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30980` → after: `L29967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29967) · [Before (L30980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30980)

```diff
-           indices: null !== (Lb = this.model.indexData) && void 0 !== Lb ? Lb : [],
+           indices: null !== (px = this.model.indexData) && void 0 !== px ? px : [],
```

#### 3999. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L30993` → after: `L29980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29980) · [Before (L30993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L30993)

```diff
-         return this.position = Yb.jG.ZeroReadOnly, this.rotation = Yb.jG.ZeroReadOnly, this.gF = Yb.jG.OneReadOnly, bb && (this.rotationQuaternion = {
+         return this.position = Zx.rN.ZeroReadOnly, this.rotation = Zx.rN.ZeroReadOnly, this.os = Zx.rN.OneReadOnly, xx && (this.rotationQuaternion = {
```

#### 4000. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31002` → after: `L29989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29989) · [Before (L31002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31002)

```diff
-         Qb.set(Lb), (0, rb.x)(this.model, Qb)
+         gx.set(px), (0, Fx.u)(this.model, gx)
```

#### 4001. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31005` → after: `L29992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29992) · [Before (L31005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31005)

```diff
-         (0, rb.n)(bb), this.owned && (0, rb.u)(this.model), this.model = bb, this.owned = !0, Lb !== this.mk && (this.mk = Lb, this.materialIndices = new Array(Lb.length / 4).fill(0), this.partBoxes = null), this.eF.model.meshes.setBounds(this.row, bb.boundsMin, bb.boundsMax), th … [truncated]
+         (0, Fx.n)(xx), this.owned && (0, Fx.s)(this.model), this.model = xx, this.owned = !0, px !== this.hI && (this.hI = px, this.materialIndices = new Array(px.length / 4).fill(0), this.partBoxes = null), this.Ts.model.meshes.setBounds(this.row, xx.boundsMin, xx.boundsMax), th … [truncated]
```

#### 4002. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31008` → after: `L29995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29995) · [Before (L31008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31008)

```diff
-         return new Gb(this, this.eF, bb, this.eF.N_().getUniqueId(), this.model, !1, this.mk)
+         return new Nx(this, this.Ts, xx, this.Ts.pG().getUniqueId(), this.model, !1, this.hI)
```

#### 4003. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31011` → after: `L29998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR29998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L29998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L29998) · [Before (L31011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31011)

```diff
-         const Lb = new Fb(this.eF, bb, this.eF.N_().getUniqueId(), this.model, !1, this.mk);
+         const px = new sx(this.Ts, xx, this.Ts.pG().getUniqueId(), this.model, !1, this.hI);
```

#### 4004. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31013` → after: `L30000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30000) · [Before (L31013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31013)

```diff
-         return Xb(Qb = this, Yb = Lb), Yb.parent = Qb.parent, Yb.NK(Qb.isEnabled(!1)),
+         return wx(gx = this, Zx = px), Zx.parent = gx.parent, Zx.pT(gx.isEnabled(!1)),
```

#### 4005. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31021` → after: `L30008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30008) · [Before (L31021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31021)

```diff
-         (0, Vb.b)()
+         (0, Px.d)()
```

#### 4006. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31029` → after: `L30016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30016) · [Before (L31029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31029)

```diff
-         for (const Hb of [this, ...this.instances]) Hb.o9[bb] = null;
+         for (const Ux of [this, ...this.instances]) Ux.Qm[xx] = null;
```

#### 4007. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31052-L31053` → after: `L30039-L30040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30039-L30040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30039-L30040) · [Before (L31052-L31053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31052-L31053)

```diff
-         const Lb = null === (bb = this.rFb) || void 0 === bb ? void 0 : bb.instances;
-         null === Lb || void 0 === Lb || Lb.splice(Lb.indexOf(this), 1), this.owned && (0, rb.u)(this.model)
+         const px = null === (xx = this.Mzx) || void 0 === xx ? void 0 : xx.instances;
+         null === px || void 0 === px || px.splice(px.indexOf(this), 1), this.owned && (0, Fx.s)(this.model)
```

#### 4008. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31069` → after: `L30056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30056) · [Before (L31069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31069)

```diff
-           const bb = null !== Lb && void 0 !== Lb ? Lb : wb.length / Vb;
+           const xx = null !== px && void 0 !== px ? px : ax.length / Px;
```

#### 4009. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31076` → after: `L30063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30063) · [Before (L31076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31076)

```diff
-             glType: rb.c,
+             glType: Fx.e,
```

#### 4010. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31083` → after: `L30070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30070) · [Before (L31083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31083)

```diff
-         this.replaceModel(new rb.e(fb, Yb, Vb, Ab[0], Ab[1]), this.mk)
+         this.replaceModel(new Fx.i(fx, Zx, Px, kx[0], kx[1]), this.hI)
```

#### 4011. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31090` → after: `L30077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30077) · [Before (L31090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31090)

```diff
-         return 0 !== (this.eF.model.meshes.flags[this.row] & bb)
+         return 0 !== (this.Ts.model.meshes.flags[this.row] & xx)
```

#### 4012. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31093` → after: `L30080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30080) · [Before (L31093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31093)

```diff
-     const wb = ["billboardMode", "infiniteDistance", "isVisible", "CT", "oG", "visibility", "renderingGroupId", "sideOrientation", "oHb", "hasVertexAlpha", "applyFog", "useVertexColors", "layerMask", "isUnIndexed", "receiveShadows", "EG", "metadata"];
+     const ax = ["billboardMode", "infiniteDistance", "isVisible", "xI", "iN", "visibility", "renderingGroupId", "sideOrientation", "CPx", "hasVertexAlpha", "applyFog", "useVertexColors", "layerMask", "isUnIndexed", "receiveShadows", "EN", "metadata"];
```

#### 4013. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31096` → after: `L30083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30083) · [Before (L31096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31096)

```diff
-       Lb.position = bb.position, Lb.rotation = bb.rotation, bb.rotationQuaternion && (Lb.rotationQuaternion = bb.rotationQuaternion), Lb.gF = bb.gF
+       px.position = xx.position, px.rotation = xx.rotation, xx.rotationQuaternion && (px.rotationQuaternion = xx.rotationQuaternion), px.os = xx.os
```

#### 4014. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31101` → after: `L30088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30088) · [Before (L31101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31101)

```diff
-         super(...Qb), this.rFb = bb, this.P_ = !0, bb.instances.push(this);
+         super(...gx), this.Mzx = xx, this.wG = !0, xx.instances.push(this);
```

#### 4015. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31104-L31105` → after: `L30091-L30092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30091-L30092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30091-L30092) · [Before (L31104-L31105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31104-L31105)

```diff
-         } = this.eF.model;
-         Vb.setParts(this.row, Vb.parts[bb.row]), this.partBoxes = bb.partBoxes, Vb.setVisibility(this.row, bb.visibility), Vb.setLayer(this.row, bb.renderingGroupId), Xb(bb, this), this.infiniteDistance = bb.infiniteDistance, Object.assign(this.o9, bb.o9), this.parent = bb.parent
+         } = this.Ts.model;
+         Px.setParts(this.row, Px.parts[xx.row]), this.partBoxes = xx.partBoxes, Px.setVisibility(this.row, xx.visibility), Px.setLayer(this.row, xx.renderingGroupId), wx(xx, this), this.infiniteDistance = xx.infiniteDistance, Object.assign(this.Qm, xx.Qm), this.parent = xx.parent
```

#### 4016. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31108` → after: `L30095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30095) · [Before (L31108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31108)

```diff
-         return this.rFb.visibility
+         return this.Mzx.visibility
```

#### 4017. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31112` → after: `L30099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30099) · [Before (L31112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31112)

```diff
-         return this.rFb.renderingGroupId
+         return this.Mzx.renderingGroupId
```

#### 4018. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31116` → after: `L30103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30103) · [Before (L31116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31116)

```diff
-         return this.rFb.material
+         return this.Mzx.material
```

#### 4019. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31121` → after: `L30108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30108) · [Before (L31121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31121)

```diff
-   40886: (bb, Lb, Qb) => {
+   40945: (xx, px, gx) => {
```

#### 4020. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31125` → after: `L30111-L30112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30111-L30112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30111-L30112) · [Before (L31125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31125)

```diff
-       g: () => wb
+       g: () => zx,
+       k: () => ax
```

#### 4021. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31127-L31129` → after: `L30114-L30116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30114-L30116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30114-L30116) · [Before (L31127-L31129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31127-L31129)

```diff
-     var Yb = Qb(40620),
-       Vb = Qb(40893),
-       Hb = Qb(40913);
+     var Zx = gx(40660),
+       Px = gx(40954),
+       Ux = gx(40984);
```

#### 4022. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31131` → after: `L30118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30118) · [Before (L31131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31131)

```diff
-       rb = new Yb.jG;
+       Fx = new Zx.rN;
```

#### 4023. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31155` → after: `L30142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30142) · [Before (L31155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31155)

```diff
-       sYb(bb) {
+       dgx(xx) {
```

#### 4024. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31158` → after: `L30145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30145) · [Before (L31158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31158)

```diff
-       wFb(bb, Lb, Qb) {
+       rzx(xx, px, gx) {
```

#### 4025. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31161` → after: `L30148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30148) · [Before (L31161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31161)

```diff
-       hrb() {
+       dbx() {
```

#### 4026. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31169` → after: `L30156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30156) · [Before (L31169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31169)

```diff
-         return new Yb.jG(this.x, this.y, this.z)
+         return new Zx.rN(this.x, this.y, this.z)
```

#### 4027. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31172` → after: `L30159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30159) · [Before (L31172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31172)

```diff
-         return new Yb.jG(this.x * bb, this.y * bb, this.z * bb)
+         return new Zx.rN(this.x * xx, this.y * xx, this.z * xx)
```

#### 4028. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31212` → after: `L30199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30199) · [Before (L31212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31212)

```diff
-         this.eF = bb, this.name = Lb, this.uniqueId = Qb, this.row = void 0, this.metadata = null, this.scalingDeterminant = 1, this.x_ = new Ab, this.onEffectiveEnabledStateChangedObservable = new Ab, this.kFb = !1, this.rowPosition = void 0, this.rowScaling = void 0, this.rowRo … [truncated]
+         this.Ts = xx, this.name = px, this.uniqueId = gx, this.row = void 0, this.metadata = null, this.scalingDeterminant = 1, this.sG = new kx, this.onEffectiveEnabledStateChangedObservable = new kx, this.Rzx = !1, this.rowPosition = void 0, this.rowScaling = void 0, this.rowRo … [truncated]
```

#### 4029. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31220` → after: `L30207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30207) · [Before (L31220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31220)

```diff
-         })), this.rowScaling = new fb((() => Vb.gF), 3 * Hb, ((bb, Lb, Qb) => {
+         })), this.rowScaling = new fx((() => Px.os), 3 * Ux, ((xx, px, gx) => {
```

#### 4030. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31255` → after: `L30242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30242) · [Before (L31255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31255)

```diff
-         } = this.eF.model, Qb = this.row;
+         } = this.Ts.model, gx = this.row;
```

#### 4031. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31273` → after: `L30260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30260) · [Before (L31273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31273)

```diff
-         return 0 !== (this.eF.model.nodes.flags[this.row] & Hb.h.infiniteDistance)
+         return 0 !== (this.Ts.model.nodes.flags[this.row] & Ux.e.infiniteDistance)
```

#### 4032. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31276` → after: `L30263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30263) · [Before (L31276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31276)

```diff
-         this.eF.model.nodes.setInfiniteDistance(this.row, bb)
+         this.Ts.model.nodes.setInfiniteDistance(this.row, xx)
```

#### 4033. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31283` → after: `L30270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30270) · [Before (L31283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31283)

```diff
-         this.billboard = bb, this.eF.model.nodes.setBillboard(this.row, null !== (Lb = Vb.d[bb]) && void 0 !== Lb ? Lb : Hb.e.none)
+         this.billboard = xx, this.Ts.model.nodes.setBillboard(this.row, null !== (px = Px.d[xx]) && void 0 !== px ? px : Ux.c.none)
```

#### 4034. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31289` → after: `L30276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30276) · [Before (L31289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31289)

```diff
-         if (bb === this.parentNode || this.lG) return;
+         if (xx === this.parentNode || this.DN) return;
```

#### 4035. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31291` → after: `L30278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30278) · [Before (L31291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31291)

```diff
-         this.leaveParent(), this.parentNode = bb, bb && mb(bb) && bb.children.push(this), this.eF.model.nodes.setParent(this.row, -1), (0, Vb.i)(this.eF, this, this.row), this.syncEnabled(Lb)
+         this.leaveParent(), this.parentNode = xx, xx && zx(xx) && xx.children.push(this), this.Ts.model.nodes.setParent(this.row, -1), (0, Px.k)(this.Ts, this, this.row), this.syncEnabled(px)
```

#### 4036. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31299` → after: `L30286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30286) · [Before (L31299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31299)

```diff
-         return 0 !== (this.eF.model.nodes.flags[this.row] & Hb.h.enabled) && (!bb || null === this.parentNode || this.parentNode.isEnabled())
+         return 0 !== (this.Ts.model.nodes.flags[this.row] & Ux.e.enabled) && (!xx || null === this.parentNode || this.parentNode.isEnabled())
```

#### 4037. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31304` → after: `L30291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30291) · [Before (L31304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31304)

```diff
-           this.eF.model.nodes.NK(this.row, bb), this.syncEnabled(Lb)
+           this.Ts.model.nodes.pT(this.row, xx), this.syncEnabled(px)
```

#### 4038. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31308` → after: `L30295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30295) · [Before (L31308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31308)

```diff
-         return this.eF.model.nodes.worldNow(this.row, this.eF.model.view, Sb), Yb.Matrix.FromArrayToRef(Sb, 0, this.IF)
+         return this.Ts.model.nodes.worldNow(this.row, this.Ts.model.view, bx), Zx.Matrix.FromArrayToRef(bx, 0, this.ys)
```

#### 4039. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31317-L31318` → after: `L30304-L30305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30304-L30305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30304-L30305) · [Before (L31317-L31318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31317-L31318)

```diff
-           Sb = Yb.jG.TransformNormal(this.rowPosition.clone(), Hb.clone().invert()).add(bb.scale(Lb));
-         return this.position = Yb.jG.TransformNormal(Sb, Hb), this
+           bx = Zx.rN.TransformNormal(this.rowPosition.clone(), Ux.clone().invert()).add(xx.scale(px));
+         return this.position = Zx.rN.TransformNormal(bx, Ux), this
```

#### 4040. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31326` → after: `L30313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30313) · [Before (L31326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31326)

```diff
-       qHb() {}
+       KPx() {}
```

#### 4041. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31329-L31330` → after: `L30316-L30317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30316-L30317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30316-L30317) · [Before (L31329-L31330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31329-L31330)

```diff
-         const Qb = wb(this.eF, bb);
-         return this.eF.model.nodes.setWorldSource(Qb.row, Lb), Qb
+         const gx = ax(this.Ts, xx);
+         return this.Ts.model.nodes.setWorldSource(gx.row, px), gx
```

#### 4042. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31342` → after: `L30329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30329) · [Before (L31342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31342)

```diff
-         const bb = new Yb.jG(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+         const xx = new Zx.rN(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
```

#### 4043. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31350-L31351` → after: `L30337-L30338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30337-L30338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30337-L30338) · [Before (L31350-L31351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31350-L31351)

```diff
-             } = Vb.W9();
-             Yb.jG.CheckExtends(Qb.minimumWorld, bb, Lb), Yb.jG.CheckExtends(Qb.maximumWorld, bb, Lb)
+             } = Px.Wm();
+             Zx.rN.CheckExtends(gx.minimumWorld, xx, px), Zx.rN.CheckExtends(gx.maximumWorld, xx, px)
```

#### 4044. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31364` → after: `L30351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30351) · [Before (L31364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31364)

```diff
-         return this.eF.N_()
+         return this.Ts.pG()
```

#### 4045. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31370` → after: `L30357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30357) · [Before (L31370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31370)

```diff
-         return this.lG
+         return this.DN
```

#### 4046. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31375` → after: `L30362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30362) · [Before (L31375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31375)

```diff
-         if (!this.lG) {
+         if (!this.DN) {
```

#### 4047. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31377` → after: `L30364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30364) · [Before (L31377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31377)

```diff
-           this.lG = !0, (0, Vb.k)(this.eF, this), this.leaveParent(), this.release(), this.x_.notify(), this.x_.clear()
+           this.DN = !0, (0, Px.o)(this.Ts, this), this.leaveParent(), this.release(), this.sG.notify(), this.sG.clear()
```

#### 4048. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31397` → after: `L30384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30384) · [Before (L31397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31397)

```diff
-       return new Fb(bb, Lb, bb.N_().getUniqueId())
+       return new sx(xx, px, xx.pG().getUniqueId())
```

#### 4049. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31400` → after: `L30387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30387) · [Before (L31400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31400)

```diff
-   41013: (bb, Lb, Qb) => {
+   41076: (xx, px, gx) => {
```

#### 4050. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31402-L31403` → after: `L30389-L30390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30389-L30390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30389-L30390) · [Before (L31402-L31403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31402-L31403)

```diff
-       e: () => rb,
-       g: () => fb,
+       b: () => Fx,
+       f: () => fx,
```

#### 4051. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31405-L31406` → after: `L30392-L30393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30392-L30393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30392-L30393) · [Before (L31405-L31406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31405-L31406)

```diff
-       j: () => mb,
-       m: () => Gb
+       m: () => zx,
+       p: () => Nx
```

#### 4052. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31408` → after: `L30395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30395) · [Before (L31408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31408)

```diff
-     var Yb = Qb(40999);
+     var Zx = gx(41060);
```

#### 4053. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31412` → after: `L30399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30399) · [Before (L31412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31412)

```diff
-     Yb.m;
+     Zx.l;
```

#### 4054. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31423` → after: `L30410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30410) · [Before (L31423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31423)

```diff
-       const Sb = Yb.q;
+       const bx = Zx.n;
```

#### 4055. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31432` → after: `L30419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30419) · [Before (L31432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31432)

```diff
-         for (let Lb = 0; Lb < Yb.u.length; Lb++) {
+         for (let px = 0; px < Zx.o.length; px++) {
```

#### 4056. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31434-L31435` → after: `L30421-L30422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30421-L30422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30421-L30422) · [Before (L31434-L31435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31434-L31435)

```diff
-           for (let Vb = Lb + 1; Vb <= Yb.u.length; Vb++) {
-             const Hb = 1 << Yb.u[Vb - 1];
+           for (let Px = px + 1; Px <= Zx.o.length; Px++) {
+             const Ux = 1 << Zx.o[Px - 1];
```

#### 4057. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31440` → after: `L30427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30427) · [Before (L31440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31440)

```diff
-               IQ: Qb
+               Gg: gx
```

#### 4058. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31449` → after: `L30436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30436) · [Before (L31449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31449)

```diff
-       const Qb = Yb.j[Lb];
+       const gx = Zx.h[px];
```

#### 4059. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31455` → after: `L30442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30442) · [Before (L31455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31455)

```diff
-       for (let Sb = 0; Sb < Yb.m; Sb++) Xb(bb, Sb) > 0 && (Vb |= 1 << Sb);
+       for (let bx = 0; bx < Zx.l; bx++) wx(xx, bx) > 0 && (Px |= 1 << bx);
```

#### 4060. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31457` → after: `L30444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30444) · [Before (L31457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31457)

```diff
-       if (Lb === Vb) return Qb[0] = 0, Qb[1] = bb[Yb.g], 1;
+       if (px === Px) return gx[0] = 0, gx[1] = xx[Zx.f], 1;
```

#### 4061. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31467` → after: `L30454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30454) · [Before (L31467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31467)

```diff
-                 IQ: bb,
+                 Gg: xx,
```

#### 4062. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31472-L31473` → after: `L30459-L30460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30459-L30460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30459-L30460) · [Before (L31472-L31473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31472-L31473)

```diff
-             if ((Hb.IQ & bb) === bb && Yb(Hb.IQ, [Hb.start, Hb.end]), 0 !== (Hb.IQ & bb))
-               for (const Lb of Fb) Lb.start < Hb.end || 0 !== (Hb.IQ & Lb.IQ) || 0 === (Lb.IQ & bb) || ((Hb.IQ | Lb.IQ) & bb) !== bb || Yb(Hb.IQ | Lb.IQ, [Hb.start, Hb.end, Lb.start, Lb.end]);
+             if ((Ux.Gg & xx) === xx && Zx(Ux.Gg, [Ux.start, Ux.end]), 0 !== (Ux.Gg & xx))
+               for (const px of sx) px.start < Ux.end || 0 !== (Ux.Gg & px.Gg) || 0 === (px.Gg & xx) || ((Ux.Gg | px.Gg) & xx) !== xx || Zx(Ux.Gg | px.Gg, [Ux.start, Ux.end, px.start, px.end]);
```

#### 4063. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31475` → after: `L30462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30462) · [Before (L31475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31475)

```diff
-           return Lb = Vb.filter((bb => !Vb.some((Lb => Lb !== bb && (Lb.IQ & bb.IQ) === Lb.IQ && Lb.windows.length <= bb.windows.length)))), wb[bb] = Lb, Lb
+           return px = Px.filter((xx => !Px.some((px => px !== xx && (px.Gg & xx.Gg) === px.Gg && px.windows.length <= xx.windows.length)))), ax[xx] = px, px
```

#### 4064. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31478-L31479` → after: `L30465-L30466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30465-L30466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30465-L30466) · [Before (L31478-L31479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31478-L31479)

```diff
-         const fb = mb.IQ & ~Lb & Vb;
-         for (let Lb = 0; Lb < Yb.m; Lb++) fb & 1 << Lb && (Qb += Xb(bb, Lb));
+         const fx = zx.Gg & ~px & Px;
+         for (let px = 0; px < Zx.l; px++) fx & 1 << px && (gx += wx(xx, px));
```

#### 4065. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31490` → after: `L30477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30477) · [Before (L31490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31490)

```diff
-   40927: (bb, Lb, Qb) => {
+   40997: (xx, px, gx) => {
```

#### 4066. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31493-L31494` → after: `L30480-L30481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30480-L30481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30480-L30481) · [Before (L31493-L31494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31493-L31494)

```diff
-       f: () => mb,
-       h: () => fb
+       h: () => zx,
+       j: () => fx
```

#### 4067. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31535` → after: `L30522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30522) · [Before (L31535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31535)

```diff
-         this.capacity = void 0, this.count = 0, this.enabled = 0, this.matrices = void 0, this.attributes = void 0, this.rowStride = void 0, this.kinds = void 0, this.hG = void 0, this.stale = void 0, this.released = !1, this.matrixRow = new Float32Array(16), this.attributeRow =  … [truncated]
+         this.capacity = void 0, this.count = 0, this.enabled = 0, this.matrices = void 0, this.attributes = void 0, this.rowStride = void 0, this.kinds = void 0, this.AN = void 0, this.stale = void 0, this.released = !1, this.matrixRow = new Float32Array(16), this.attributeRow =  … [truncated]
```

#### 4068. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31543` → after: `L30530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30530) · [Before (L31543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31543)

```diff
-         this.capacity = bb, this.kinds = Qb, this.rowStride = Sb, this.matrices = new Float32Array(16 * bb), this.attributes = Sb > 0 ? new Float32Array(bb * Sb) : null, this.attributeRow = new Float32Array(Sb), this.hG = new Yb(bb), this.stale = new Vb(bb), Hb++
+         this.capacity = xx, this.kinds = gx, this.rowStride = bx, this.matrices = new Float32Array(16 * xx), this.attributes = bx > 0 ? new Float32Array(xx * bx) : null, this.attributeRow = new Float32Array(bx), this.AN = new Zx(xx), this.stale = new Px(xx), Ux++
```

#### 4069. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31546` → after: `L30533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30533) · [Before (L31546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31546)

```diff
-         this.hG.grow(this.capacity, bb), this.stale.grow(bb);
+         this.AN.grow(this.capacity, xx), this.stale.grow(xx);
```

#### 4070. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31579` → after: `L30566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30566) · [Before (L31579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31579)

```diff
-   41415: (bb, Lb, Qb) => {
+   41434: (xx, px, gx) => {
```

#### 4071. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31581-L31583` → after: `L30568-L30570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30568-L30570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30568-L30570) · [Before (L31581-L31583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31581-L31583)

```diff
-       b: () => wb,
-       c: () => Fb,
-       d: () => Ab
+       d: () => ax,
+       e: () => sx,
+       i: () => kx
```

#### 4072. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31585-L31589` → after: `L30572-L30576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30572-L30576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30572-L30576) · [Before (L31585-L31589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31585-L31589)

```diff
-     var Yb = Qb(40843),
-       Vb = Qb(40758),
-       Hb = Qb(40848),
-       Sb = Qb(40765),
-       rb = Qb(40775);
+     var Zx = gx(40884),
+       Px = gx(40787),
+       Ux = gx(40887),
+       bx = gx(40791),
+       Fx = gx(40803);
```

#### 4073. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31605` → after: `L30592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30592) · [Before (L31605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31605)

```diff
-         ticksPerAnimState: Math.max(1, Lb / Yb.c)
+         ticksPerAnimState: Math.max(1, px / Zx.d)
```

#### 4074. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31610` → after: `L30597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30597) · [Before (L31610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31610)

```diff
-       return `floor(${(0,Sb.N)(bb,"animTick","uAnimTick")} / ${(0,Sb.ub)(bb,"uTicksPerAnimState")})`
+       return `floor(${(0,bx._)(xx,"animTick","uAnimTick")} / ${(0,bx.Cb)(xx,"uTicksPerAnimState")})`
```

#### 4075. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31616-L31617` → after: `L30603-L30604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30603-L30604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30603-L30604) · [Before (L31616-L31617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31616-L31617)

```diff
-       defines: () => (0, Vb.d)("ANIMATED"),
-       getUniforms: bb => (0, Hb.b)((0, Sb.V)(bb) ? mb : fb, "vertex", bb),
+       defines: () => (0, Px.b)("ANIMATED"),
+       getUniforms: xx => (0, Ux.c)((0, bx.bb)(xx) ? zx : fx, "vertex", xx),
```

#### 4076. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31619` → after: `L30606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30606) · [Before (L31619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31619)

```diff
-         bb.updateFloat("uAnimTick", (0, Yb.i)(Lb)), bb.updateFloat("uAnimStatesNum", this.numAnimStates), bb.updateFloat("uTicksPerAnimState", this.ticksPerAnimState)
+         xx.updateFloat("uAnimTick", (0, Zx.j)(px)), xx.updateFloat("uAnimStatesNum", this.numAnimStates), xx.updateFloat("uTicksPerAnimState", this.ticksPerAnimState)
```

#### 4077. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31623-L31624` → after: `L30610-L30611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30610-L30611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30610-L30611) · [Before (L31623-L31624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31623-L31624)

```diff
-         const Qb = (0, Sb.ub)(Lb, "uAnimStatesNum"),
-           Yb = (0, Sb.Bb)(Lb, "vMainUV1");
+         const gx = (0, bx.Cb)(px, "uAnimStatesNum"),
+           Zx = (0, bx.Ob)(px, "vMainUV1");
```

#### 4078. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31626` → after: `L30613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30613) · [Before (L31626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31626)

```diff
-           CUSTOM_VERTEX_MAIN_END: `\n                ${(0,Sb.A)(Lb,"float","frameTick",Fb(Lb))}\n                ${(0,Sb.A)(Lb,"float","animTexIndex",(0,Sb._)(Lb,"frameTick",Qb))}\n                ${Yb}.y = (${Yb}.y + animTexIndex) / ${Qb};\n            `
+           CUSTOM_VERTEX_MAIN_END: `\n                ${(0,bx.A)(px,"float","frameTick",sx(px))}\n                ${(0,bx.A)(px,"float","animTexIndex",(0,bx.eb)(px,"frameTick",gx))}\n                ${Zx}.y = (${Zx}.y + animTexIndex) / ${gx};\n            `
```

#### 4079. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31628` → after: `L30615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30615) · [Before (L31628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31628)

```diff
-           [(0, Sb.B)(Lb)]: `baseColor = ${(0,Sb.hb)(Lb,"diffuseSampler",(0,Sb.L)(Lb,"vMainUV1"))};`
+           [(0, bx.E)(px)]: `baseColor = ${(0,bx.lb)(px,"diffuseSampler",(0,bx.W)(px,"vMainUV1"))};`
```

#### 4080. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31632` → after: `L30619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30619) · [Before (L31632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31632)

```diff
-     (0, rb.n)(wb)
+     (0, Fx.k)(ax)
```

#### 4081. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31634` → after: `L30621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30621) · [Before (L31634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31634)

```diff
-   41601: (bb, Lb, Qb) => {
+   41641: (xx, px, gx) => {
```

#### 4082. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31636` → after: `L30623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30623) · [Before (L31636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31636)

```diff
-       d: () => mb
+       c: () => zx
```

#### 4083. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31638-L31642` → after: `L30625-L30629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30625-L30629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30625-L30629) · [Before (L31638-L31642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31638-L31642)

```diff
-     var Yb = Qb(40863),
-       Vb = Qb(40758),
-       Hb = Qb(40848),
-       Sb = Qb(40765),
-       rb = Qb(40775);
+     var Zx = gx(40908),
+       Px = gx(40787),
+       Ux = gx(40887),
+       bx = gx(40791),
+       Fx = gx(40803);
```

#### 4084. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31651-L31652` → after: `L30638-L30639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30638-L30639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30638-L30639) · [Before (L31651-L31652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31651-L31652)

```diff
-         defines: () => (0, Vb.d)("ARMOUR"),
-         getUniforms: bb => (0, Hb.b)(fb, "vertex", bb),
+         defines: () => (0, Px.b)("ARMOUR"),
+         getUniforms: xx => (0, Ux.c)(fx, "vertex", xx),
```

#### 4085. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31662` → after: `L30649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30649) · [Before (L31662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31662)

```diff
-             const bb = (0, Sb.Bb)(Lb, "vMainUV1");
+             const xx = (0, bx.Ob)(px, "vMainUV1");
```

#### 4086. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31664-L31665` → after: `L30651-L30652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30651-L30652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30651-L30652) · [Before (L31664-L31665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31664-L31665)

```diff
-               CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,Sb.g)(Lb,"aAtlasIdx1","float","highp")}\n\t\t\t\t\t${(0,Sb.g)(Lb,"aArmourTint","vec4","lowp")}\n\n\t\t\t\t\t${(0,Yb.yb)(Lb)}\n\t\t\t\t`,
-               CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t${bb}.x = (${bb}.x + ${(0,Sb.Ab)(Lb,"aAtlasIdx1")}) / ${(0,Sb.ub)(Lb,"uArmourAtlasTexNum")};\n\t\t\t\t\t${(0,Sb.mb)(Lb,(0,Sb.Bb)(Lb,"vTintAndOpacity"),`${(0,Sb.Ab)(Lb,"aArmourTint")}.xyz`)}\n\t\t\t\t`
+               CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,bx.i)(px,"aAtlasIdx1","float","highp")}\n\t\t\t\t\t${(0,bx.i)(px,"aArmourTint","vec4","lowp")}\n\n\t\t\t\t\t${(0,Zx.yb)(px)}\n\t\t\t\t`,
+               CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t${xx}.x = (${xx}.x + ${(0,bx.Kb)(px,"aAtlasIdx1")}) / ${(0,bx.Cb)(px,"uArmourAtlasTexNum")};\n\t\t\t\t\t${(0,bx.qb)(px,(0,bx.Ob)(px,"vTintAndOpacity"),`${(0,bx.Kb)(px,"aArmourTint")}.xyz`)}\n\t\t\t\t`
```

#### 4087. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31669-L31670` → after: `L30656-L30657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30656-L30657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30656-L30657) · [Before (L31669-L31670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31669-L31670)

```diff
-             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,Yb.yb)(Lb)}\n\t\t\t\t`,
-             [(0, Sb.B)(Lb)]: `\n\t\t\t\t\t${(0,Sb.A)(Lb,"vec4","col1",(0,Sb.hb)(Lb,"diffuseSampler",(0,Sb.L)(Lb,"vMainUV1")))}\n\t\t\t\t\tbaseColor = ${(0,Sb.p)(Lb,"vec4",`col1.rgb * ${(0,Sb.L)(Lb,"vTintAndOpacity")}.xyz`,"col1.a")};\n\t\t\t\t`
+             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,Zx.yb)(px)}\n\t\t\t\t`,
+             [(0, bx.E)(px)]: `\n\t\t\t\t\t${(0,bx.A)(px,"vec4","col1",(0,bx.lb)(px,"diffuseSampler",(0,bx.W)(px,"vMainUV1")))}\n\t\t\t\t\tbaseColor = ${(0,bx.n)(px,"vec4",`col1.rgb * ${(0,bx.W)(px,"vTintAndOpacity")}.xyz`,"col1.a")};\n\t\t\t\t`
```

#### 4088. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31673-L31677` → after: `L30660-L30664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30660-L30664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30660-L30664) · [Before (L31673-L31677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31673-L31677)

```diff
-         FG() {
-           const bb = Sb.d.WGSL,
-             Lb = (0, Sb.ub)(bb, "uArmourAtlasTexNum"),
-             Qb = (0, Sb.L)(bb, "vMainUV1"),
-             Yb = `${Qb}.x * ${Lb}`;
+         LN() {
+           const xx = bx.e.WGSL,
+             px = (0, bx.Cb)(xx, "uArmourAtlasTexNum"),
+             gx = (0, bx.W)(xx, "vMainUV1"),
+             Zx = `${gx}.x * ${px}`;
```

#### 4089. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31680-L31682` → after: `L30667-L30669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30667-L30669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30667-L30669) · [Before (L31680-L31682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31680-L31682)

```diff
-               cells: `vec2f(${Lb}, 1.0)`,
-               layers: [`floor(${Yb})`],
-               uv: `vec2f(fract(${Yb}), ${Qb}.y)`,
+               cells: `vec2f(${px}, 1.0)`,
+               layers: [`floor(${Zx})`],
+               uv: `vec2f(fract(${Zx}), ${gx}.y)`,
```

#### 4090. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31685` → after: `L30672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30672) · [Before (L31685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31685)

```diff
-             enchantTier: `${(0,Sb.Ab)(bb,"aArmourTint")}.w`
+             enchantTier: `${(0,bx.Kb)(xx,"aArmourTint")}.w`
```

#### 4091. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31689` → after: `L30676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30676) · [Before (L31689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31689)

```diff
-     (0, rb.n)(mb)
+     (0, Fx.k)(zx)
```

#### 4092. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31691` → after: `L30678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30678) · [Before (L31691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31691)

```diff
-   41420: (bb, Lb, Qb) => {
+   41442: (xx, px, gx) => {
```

#### 4093. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31693-L31695` → after: `L30680-L30682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30680-L30682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30680-L30682) · [Before (L31693-L31695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31693-L31695)

```diff
-       d: () => wb,
-       e: () => ab,
-       f: () => lb
+       c: () => ax,
+       f: () => vx,
+       g: () => dx
```

#### 4094. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31697-L31702` → after: `L30684-L30689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30684-L30689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30684-L30689) · [Before (L31697-L31702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31697-L31702)

```diff
-     var Yb = Qb(40863),
-       Vb = Qb(40758),
-       Hb = Qb(40848),
-       Sb = Qb(40765),
-       rb = Qb(40843),
-       fb = Qb(40775);
+     var Zx = gx(40908),
+       Px = gx(40787),
+       Ux = gx(40887),
+       bx = gx(40791),
+       Fx = gx(40884),
+       fx = gx(40803);
```

#### 4095. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31707` → after: `L30694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30694) · [Before (L31707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31707)

```diff
-       const Lb = (0, Sb.p)(bb, "vec3", (0, Sb.Ab)(bb, "texAtlasIndices")),
+       const px = (0, bx.n)(xx, "vec3", (0, bx.Kb)(xx, "texAtlasIndices")),
```

#### 4096. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L31710-L31711` → after: `L30697-L30698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR30697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L30697-L30698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/99.js#L30697-L30698) · [Before (L31710-L31711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/99.js#L31710-L31711)

```diff
-           const Hb = (0, Sb.p)(bb, "vec3", ...Yb);
-           return (0, Sb.p)(bb, "vec3", (0, Sb.E)(bb, `equal(${Lb}, ${Hb})`, `${Lb} == ${Hb}`))
+           const Ux = (0, bx.n)(xx, "vec3", ...Zx);
+           return (0, bx.n)(xx, "vec3", (0, bx.K)(xx, `equal(${px}, ${Ux})`, `${px} == ${Ux}`))
```
